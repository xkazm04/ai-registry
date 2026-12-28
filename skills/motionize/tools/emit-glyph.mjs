#!/usr/bin/env node
/**
 * SVG → animatable data module for motionize. Parses a traced SVG's <path>s and
 * emits a TS array of `{ d, fill, delay }` the component maps over — so a
 * many-path trace becomes an orchestrated, per-element reveal without
 * hand-classifying paths.
 *
 * Handles the trace gotchas automatically:
 *  - recolors (never drops) the surface-coloured background and large near-white or
 *    near-black regions to `var(--background)`; `dropped` counts only <path>s it could
 *    not read (no `d`, or a `transform` it does not apply),
 *  - recolors interior near-white "negative space" paths to `var(--background)`
 *    (so links/holes read as thin lines, not solid),
 *  - assigns each path a `delay` (0..1) from its distance to the canvas centre —
 *    the reveal radiates center-out (hub → links → figures → outer accents).
 *
 * Usage:
 *   node emit-glyph.mjs --input traced.svg --output data.ts --name NETWORK_GLYPH \
 *     [--order radial|angular] [--white-keep 0.1] [--slab-min-area 0.25] \
 *     [--surface-fill "#F4B214" | "#F4B214>#7C3AED"] [--surface-tolerance 40] \
 *     [--type-import "@/path/to/the/renderer"]   # module that exports the TracedGlyph type
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, resolve } from "path";
import { pathToFileURL } from "url";

function parseArgs(argv) {
  const a = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--")) { const k = argv[i].slice(2), n = argv[i + 1]; if (n && !n.startsWith("--")) { a[k] = n; i++; } else a[k] = true; }
  }
  return a;
}
// #rgb as well as #rrggbb: svgo's convertColors (shorthex) turns #FFFFFF / #000000 into #fff / #000,
// so the two surface colours reach this function in the short form.
const rgb = (hex) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
// "Light" = high luminance (catches white AND light lavender/panel highlights)
// without touching saturated neon accents (amber/cyan/violet sit well below 0.82).
const nearWhite = (hex) => { const c = rgb(hex); return c ? (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255 > 0.82 : false; };
// "Near-black" = all channels very dark. STRICT (< 26) so a black BACKGROUND is
// caught but dark line-work like navy (#0D1F51, blue channel 0x51) is NOT.
const nearBlack = (hex) => { const c = rgb(hex); return c ? Math.max(c[0], c[1], c[2]) < 26 : false; };
// Either extreme reads as surface (white-bg or black-bg source art).
const isSurface = (hex) => nearWhite(hex) || nearBlack(hex);
// Distance in RGB space — the tracer quantizes one flat slab into a dozen
// near-identical hexes, so an exact match never works.
const near = (hex, target, tol) => {
  const a = rgb(hex), b = rgb(target);
  return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) <= tol : false;
};
// rough bbox from all numbers in a path (exact enough to spot the full-canvas rect)
function roughBox(d) {
  const nums = (d.match(/-?\d*\.?\d+/g) || []).map(Number);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    minX = Math.min(minX, nums[i]); maxX = Math.max(maxX, nums[i]);
    minY = Math.min(minY, nums[i + 1]); maxY = Math.max(maxY, nums[i + 1]);
  }
  return { minX, maxX, minY, maxY };
}
// accurate-ish anchor: the first absolute M coordinate (element position)
function anchor(d) {
  const m = /M\s*(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/.exec(d);
  return m ? { x: +m[1], y: +m[2] } : { x: 512, y: 512 };
}

/** Where the consuming app exports `TracedGlyph`. An app that keeps its renderer elsewhere passes --type-import. */
export const DEFAULT_TYPE_IMPORT = "@/features/shared/components/display/MotionizedGlyph";
export const typeImportLine = (from) => `import type { TracedGlyph } from '${from || DEFAULT_TYPE_IMPORT}';`;

const escHtml = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/**
 * The page a person opens to judge a trace before it is wired in: the source image, then the traced
 * glyph on a dark and on a light surface with `--background` set to that surface, which is where a
 * filled-in ring, a lost outline or a fused accent shows. rows: [{ name, source, viewBox, data }],
 * `source` a URL relative to the page.
 */
export function buildCompareHtml(rows) {
  const fills = (data) => new Set(data.map((p) => p.fill)).size;
  const svg = (r, bg) => `<td style="--background:${bg};background:${bg}"><svg viewBox="${escHtml(r.viewBox)}" width="260">${r.data.map((p) => `<path fill="${escHtml(p.fill)}" d="${escHtml(p.d)}"/>`).join("")}</svg></td>`;
  return `<!doctype html><meta charset="utf-8"><title>trace compare</title>
<style>body{font:14px system-ui;margin:24px}td,th{padding:12px;text-align:center}img{width:260px}</style>
<table><tr><th>glyph</th><th>source</th><th>trace, dark surface</th><th>trace, light surface</th></tr>
${rows.map((r) => `<tr><td>${escHtml(r.name)}<br>${r.data.length} paths, ${fills(r.data)} fills</td><td>${r.source ? `<img src="${escHtml(r.source)}" alt="">` : ""}</td>${svg(r, "#0b0d12")}${svg(r, "#ffffff")}</tr>`).join("\n")}
</table>
`;
}

/**
 * Core: SVG string → { ts, elements, dropped }. Exported so trace.mjs can emit
 * the component data in one pass (--emit) as well as this standalone CLI.
 */
export function svgToGlyphData(svg, { name, order = "radial", whiteKeep = 0.1, surfaceFill = null, surfaceTolerance = 40, slabMinArea = null, typeImport = null } = {}) {
  const vb = /viewBox="([^"]+)"/.exec(svg);
  const wh = /width="(\d+)"\s+height="(\d+)"/.exec(svg);
  const [W, H] = vb ? vb[1].split(/\s+/).slice(2).map(Number) : wh ? [+wh[1], +wh[2]] : [1024, 1024];
  const cx = W / 2, cy = H / 2, maxR = Math.hypot(cx, cy), canvasArea = W * H;

  // "#F4B214" → demote big amber to the surface; "#F4B214>#7C3AED" → repaint it violet.
  const [slabFrom, slabTo] = String(surfaceFill ?? "").split(">");
  const slabArea = slabMinArea ?? whiteKeep;

  // Attributes in any order, any fill syntax (svgo's convertColors may name a colour: #000080 ->
  // navy), absent fill = SVG's default black. A path this writer cannot place - no `d`, or a
  // `transform` it does not apply (raw VTracer output, --no-optimize) - is COUNTED in `dropped`
  // rather than vanishing: the old exact-shape matcher lost such paths and reported dropped: 0.
  const paths = [];
  let unread = 0;
  for (const m of svg.matchAll(/<path\b([^>]*?)\/?>/g)) {
    const attrs = Object.fromEntries([...m[1].matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((a) => [a[1], a[2]]));
    if (!attrs.d || attrs.transform) { unread += 1; continue; }
    paths.push({ fill: attrs.fill ?? "#000000", d: attrs.d });
  }

  // Paint order (z-order) is PRESERVED — VTracer stacks fills over outlines, so
  // reordering hides colored fills behind navy. `delay` drives timing only.
  const out = [];
  for (const p of paths) {
    const raw = roughBox(p.d);
    // Clamp to the canvas — spline control points can sit far outside it and
    // otherwise inflate the bbox, corrupting the coversCanvas / areaFrac tests.
    const box = { minX: Math.max(0, raw.minX), minY: Math.max(0, raw.minY), maxX: Math.min(W, raw.maxX), maxY: Math.min(H, raw.maxY) };
    const coversCanvas = box.minX <= 4 && box.minY <= 4 && box.maxX >= W - 4 && box.maxY >= H - 4;
    // Surface-coloured regions (white OR black) that are the bg / large negative-
    // space are RECOLORED to `var(--background)` — NOT dropped: VTracer's stacked
    // output relies on them painting over accents to carve line gaps (linework art),
    // and they follow the theme for free. Small surface paths (sparks, highlights,
    // thin holes) stay as-is. Lower `whiteKeep` (e.g. 0.02) for wireframe/lattice.
    // `surfaceFill` extends the same idea to an arbitrary SLAB colour: art whose hero
    // is one big saturated fill (an amber shield, say) reads as a blob on a dark
    // surface. Naming that hex repaints its LARGE regions — to `var(--background)`
    // by default, or to a target hue with `from>to` — while small regions of the same
    // colour (droplets, dots, sparks) keep it, so the accent stays sparse. Generation
    // rarely lands the exact palette; we own the coloring, the raster is only geometry.
    const areaFrac = ((box.maxX - box.minX) * (box.maxY - box.minY)) / canvasArea;
    // NOTE: a full-canvas rect is NOT automatically the background. VTracer's Stacked
    // mode sometimes lays the darkest quantized layer down first as an exact canvas
    // rect and paints the white page over it — there, the rect IS the line-work, and
    // the outlines are it showing through gaps in the layer above. Demote by COLOUR
    // (surface-like) and never by geometry alone, or every outline disappears.
    let fill = p.fill;
    if (isSurface(p.fill) && (coversCanvas || areaFrac > whiteKeep)) fill = "var(--background)";
    else if (slabFrom && near(p.fill, slabFrom, surfaceTolerance) && (coversCanvas || areaFrac > slabArea)) fill = slabTo || "var(--background)";
    const a = anchor(p.d);
    const dist = Math.hypot(a.x - cx, a.y - cy) / maxR; // 0 (center) .. 1 (corner)
    const ang = (Math.atan2(a.y - cy, a.x - cx) + Math.PI) / (2 * Math.PI); // 0..1 clockwise
    out.push({ d: p.d, fill, delay: Number((order === "angular" ? ang : dist).toFixed(3)) });
  }

  // Emit the SAME `TracedGlyph` shape trace-set.mjs does. The two writers used to
  // disagree (this one exported a bare array + a separate _VIEWBOX const), which
  // meant a single-glyph trace produced a module no consumer could feed straight
  // into <MotionizedGlyph data viewBox> like the committed set-traced glyphs.
  const ts = `// AUTO-GENERATED by .claude/skills/motionize (trace.mjs --emit / emit-glyph.mjs) — do not edit by hand.
${typeImportLine(typeImport)}

export const ${name}: TracedGlyph = { viewBox: "0 0 ${W} ${H}", data: ${JSON.stringify(out, null, 0)} };
`;
  return { ts, elements: out.length, dropped: unread, viewBox: `0 0 ${W} ${H}`, data: out };
}

/**
 * argv flags -> svgToGlyphData options: the ONE mapping emit-glyph, trace --emit and trace-set use,
 * so a flag documented for one reaches all three (trace.mjs's hand copy once dropped --slab-min-area).
 * `overrides` win - trace-set passes its per-key surface fill and the scratch name.
 */
export function glyphOptions(args, overrides = {}) {
  return {
    name: args.name,
    order: args.order,
    whiteKeep: args["white-keep"] ? Number(args["white-keep"]) : undefined,
    surfaceFill: args["surface-fill"] || null,
    surfaceTolerance: args["surface-tolerance"] ? Number(args["surface-tolerance"]) : undefined,
    slabMinArea: args["slab-min-area"] ? Number(args["slab-min-area"]) : null,
    ...(args["type-import"] ? { typeImport: args["type-import"] } : {}),
    ...overrides,
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.input || !args.output || !args.name) { console.error("Usage: --input svg --output data.ts --name NAME"); process.exit(1); }
  const svg = readFileSync(args.input, "utf8");
  const { ts, elements, dropped } = svgToGlyphData(svg, glyphOptions(args));
  const abs = resolve(args.output);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, ts);
  console.log(JSON.stringify({ success: true, output: abs, elements, dropped }, null, 2));
}

// Run as CLI only when invoked directly (not when imported by trace.mjs or a test).
// `file://${argv[1]}` never matches on Windows (a drive path is not a URL path), which
// is why an `endsWith` fallback was bolted on - and that fallback fires for ANY entry
// point whose name ends in "emit-glyph.mjs", including `tests/test_emit-glyph.mjs`,
// so importing the pure core ran the CLI and exited. pathToFileURL compares the two
// the way the runtime does, on every platform, with no substring guess.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
