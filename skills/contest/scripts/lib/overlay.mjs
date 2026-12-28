// overlay.mjs - the per-repo overlay (.claude/<skill>/config.md) as data, shared by contest and
// hackathon.
//
// WHY this exists: contest's method promised an overlay (vault, seats, panel, the owner's Taste
// appended to every brief) and `init` never read the file. Three repositories recorded the same
// silent fallback: the vault went to `<repo>/.contest`, so the brief quoted no prior winners, and
// hosts pasted the Taste section by hand. Hackathon had a parser; this is that parser, moved here
// because hackathon already imports contest's libraries, with one fix: a comment after a quoted or
// bracketed value (`participants: ""   # empty: the default applies`) used to become the value.
//
// Pure: no fs or process. The caller passes text, cwd, home and an `exists` predicate.
import path from 'node:path';

const unquote = (s) => {
  const t = s.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) return t.slice(1, -1);
  return t;
};

/** Drop a trailing ` # comment` that is outside quotes. */
function stripComment(raw) {
  let q = null;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (q) { if (ch === q) q = null; continue; }
    if ((ch === '"' || ch === "'") && (i === 0 || /[\s[,]/.test(raw[i - 1]))) { q = ch; continue; }
    if (ch === '#' && (i === 0 || /\s/.test(raw[i - 1]))) return raw.slice(0, i);
  }
  return raw;
}

/** One frontmatter value: "quoted", 'quoted', [a, "b"], or a bare scalar (kept as a string). */
export function parseScalar(raw) {
  const t = String(raw).trim();
  if (t.startsWith('[') && t.endsWith(']')) {
    const inner = t.slice(1, -1).trim();
    if (!inner) return [];
    const items = [];
    let cur = '';
    let q = null;
    for (const ch of inner) {
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === ',') { items.push(unquote(cur)); cur = ''; continue; }
      cur += ch;
    }
    items.push(unquote(cur));
    return items.filter((x) => x !== '');
  }
  return unquote(t);
}

/** `---\nkey: value\n---\nbody` -> { data, body }. A file without frontmatter is all body. */
export function parseFrontmatter(text) {
  const src = String(text ?? '').replace(/\r\n/g, '\n').replace(/^\uFEFF/, '');
  const m = src.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const kv = line.match(/^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/);
    if (kv) data[kv[1]] = parseScalar(stripComment(kv[2]));
  }
  return { data, body: src.slice(m[0].length) };
}

/** `## Heading` sections of a markdown body, keyed by lower-cased heading. */
export function sections(body) {
  const out = {};
  let key = null;
  for (const line of String(body).split('\n')) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { key = h[1].toLowerCase(); out[key] = []; continue; }
    if (key) out[key].push(line);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('\n').trim()]));
}

/**
 * The owner's taste for this kind of contest. `## Taste` always counts. A repo that runs both kinds
 * qualifies the heading (`## Taste - UI contests`, `## Taste - design contests`), and a qualified
 * section reaches only its own kind: a UI rule about hover states is noise in an architecture brief.
 */
export function tasteFor(secs, { report = false } = {}) {
  return Object.entries(secs)
    .filter(([k, v]) => /^taste\b/.test(k) && v)
    .filter(([k]) => k === 'taste' || /design|report|backend/.test(k) === report)
    .map(([, v]) => v).join('\n\n');
}

/** The first listed vault that exists, else null. `missing` names the ones that do not. */
export function firstVault(value, { cwd, home, exists }) {
  const list = value === undefined || value === null || value === '' ? [] : (Array.isArray(value) ? value : [value]);
  const missing = [];
  for (const v of list) {
    const p = path.resolve(cwd, home && /^~(?=$|[\\/])/.test(String(v)) ? path.join(home, String(v).slice(1)) : String(v));
    if (exists(p)) return { root: p, missing };
    missing.push(p);
  }
  return { root: null, missing };
}
