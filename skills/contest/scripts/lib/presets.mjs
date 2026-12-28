/**
 * Init presets - the part of a contest's shape that is a decision about the kind of brief, not
 * about one idea. Pure: resolves options, touches nothing.
 */

// The seats that carried the first landing contest (2026-09-29, dollar/cinema-portfolio): six of
// six variants delivered, the owner took five of them forward. Sonnet at max effort held level
// with Opus at xhigh on a graphics-heavy brief, at 1.4x the wall time.
export const UI_DEFAULT_PARTICIPANTS = 'claude:claude-sonnet-5-5@max,claude:claude-opus-5-5@xhigh';

export const PRESETS = {
  // A representative / landing page judged first on visual quality, motion and creativity.
  landing: { participants: UI_DEFAULT_PARTICIPANTS, variants: 3, timeout_min: 90, review: 'owner', bar: 'landing-bar.md' },
  // A field of ideas, each drawn: one board page per seat, a row per idea with its own generated
  // images. The seat researches first, draws through the staged Codex drawer, and the owner judges
  // alone - a code-reading panel cannot judge a joke or a picture.
  ideas: { variants: 1, timeout_min: 150, review: 'owner', template: 'ideas-brief.md', tools: ['codex-draw.mjs'] },
  // A design report that opens in a browser: an architecture, a business case, a pitch. Ten recorded
  // runs replaced the UI template's lines by hand, identically in every PARTICIPANT.md; this is
  // that edit, plus the owner's bar for how a report carries its argument.
  report: { variants: 3, timeout_min: 60, review: 'owner', template: 'report-brief.md', bar: 'design-report-craft.md#The bar for the report itself' },
};

/** The bar a refine or fuse round restates. A report or a board of ideas is held to its own brief, not to UI rules. */
export function roundBar(preset) {
  if (preset === 'report' || preset === 'ideas') return "- **The brief's own bar applies unchanged**, and the owner's review above outranks it.";
  return `- **Practical first.** The owner will use this to find and read real material. A view that is
  beautiful and slow to read has failed. Body text at 14 px or larger at a 1280 x 800 window;
  nothing the user must read below 12 px; no label truncated mid-word where a shorter label or
  a second line would fit.
- **Levels, not one layer.** Do not fit the whole corpus into one frame at the cost of type
  size. Give each level the space it needs and make moving between levels obvious and smooth.
- **Heavy content gets its own surface.** Anything the reader has to read through is a document, not
  a sidebar. Give it room.`;
}

/** The text of a preset's bar: a whole reference file, or one `## ` section of it (`file.md#Heading`). */
export function barText(bar, readFile) {
  const [file, heading] = bar.split('#');
  const text = readFile(file).replace(/\r\n/g, '\n');
  if (!heading) return text.trim();
  const at = text.indexOf(`## ${heading}`);
  if (at === -1) throw new Error(`${file} has no "## ${heading}" section`);
  const next = text.indexOf('\n## ', at + 3);
  return text.slice(at, next === -1 ? undefined : next).trim();
}

/**
 * A seat ceiling in minutes from `opts[key]`, or `fallback` when the call does not name it.
 * Throws on a bare flag or anything that is not a positive number: `Number('abc')` is NaN, and a
 * NaN timer fires at once, so every seat of the round was killed the moment it started; a bare
 * `--timeout-min` was `Number(true)`, a one-minute ceiling.
 */
export function minutesOpt(opts, key, fallback) {
  const v = opts[key];
  if (v === undefined) return fallback;
  const n = Number(v);
  if (v === true || typeof v !== 'string' || !v.trim() || !Number.isFinite(n) || n <= 0) {
    throw new Error(`--${key} needs a positive number of minutes, got ${v === true ? 'no value' : JSON.stringify(v)}`);
  }
  return n;
}

/** A positive whole count from `opts[key]` (string from argv), or `fallback` when it is not given. */
function countOpt(opts, key, fallback) {
  const v = opts[key];
  if (v === undefined) return fallback;
  const n = Number(v);
  if (v === true || typeof v !== 'string' || !Number.isInteger(n) || n < 1) {
    throw new Error(`--${key} needs a whole number of at least 1, got ${v === true ? 'no value' : JSON.stringify(v)}`);
  }
  return n;
}

/**
 * The init shape. An option the call names wins, then the preset, then the repo's overlay
 * (`overlay`: its parsed frontmatter), then the default. `from` says where the seats came from, so
 * init can print it: an overlay's seat list goes stale silently when models move.
 */
export function resolveInit(opts, overlay = {}) {
  const flag = ['landing', 'ideas', 'report'].find((k) => opts[k]);
  const name = flag ?? (opts.preset && opts.preset !== true ? String(opts.preset) : null);
  if (name && !PRESETS[name]) throw new Error(`unknown preset "${name}" (${Object.keys(PRESETS).join(', ')})`);
  const preset = name ? PRESETS[name] : {};
  const given = (k) => opts[k] !== undefined && opts[k] !== true;
  const over = (k) => (overlay[k] === undefined || overlay[k] === '' ? undefined : String(Array.isArray(overlay[k]) ? overlay[k].join(',') : overlay[k]));
  const review = given('review') ? String(opts.review) : (preset.review ?? over('review') ?? 'panel');
  if (!['panel', 'owner'].includes(review)) throw new Error(`--review is panel or owner, got "${review}"`);
  const from = given('participants') ? 'call' : preset.participants ? 'preset' : over('participants') ? 'overlay' : 'UI default';
  return {
    preset: name,
    participants: { call: () => String(opts.participants), preset: () => preset.participants, overlay: () => over('participants'), 'UI default': () => UI_DEFAULT_PARTICIPANTS }[from](),
    participantsDefaulted: !given('participants'),
    from,
    variants: countOpt(opts, 'variants', preset.variants ?? countOpt({ variants: over('variants') }, 'variants', 3)),
    timeout_min: minutesOpt(opts, 'timeout-min', preset.timeout_min ?? minutesOpt({ 'timeout-min': over('timeout_min') }, 'timeout-min', 60)),
    review,
    bar: preset.bar ?? null,
    template: preset.template ?? null,
    tools: preset.tools ?? [],
  };
}

// What a seat delivers, in the brief's words. The default is a page that opens from disk; a contest
// whose artefact is something else (a GitHub README and its SVGs, a report rendered by a staged
// tool) passes `--deliverable <file>` with any of `## Layout`, `## Entry`, `## Data`, `## Test`.
// `index.html` stays the page the owner and the router open, so a non-page deliverable must still
// say how each variant's index.html is produced. Measured on xkazm04 2026-10-15: without this, five
// identical hand edits to every PARTICIPANT.md.
const DELIVERABLE_DEFAULTS = {
  layout: (n) => Array.from({ length: n }, (_, i) => `variant-${i + 1}/index.html     variant-${i + 1}/NOTES.md`).join('\n'),
  entry: (_, __, offline) => `\`index.html\` opens directly from disk (\`file://\`), with no build step and no server. Inline\n  your CSS and JS, or keep them in files beside it. ${offline
    ? 'It must work with no network: every library\n  and font is inlined or kept beside it, and nothing loads from a CDN.'
    : 'Libraries only from a public CDN\n  (jsdelivr, cdnjs, unpkg) and only when they earn their weight; a variant that also works\n  offline is worth more than one that does not.'}`,
  data: (_, hasData) => (hasData
    ? 'The input data is in `data/` beside the variant directories, with `data/SCHEMA.md` describing it. Reference it by relative path from `index.html` (for example `<script src="../data/<name>.js">`), or inline it. Never modify `data/`.'
    : 'No input data is provided; build your own realistic dataset inside the variant and say in `NOTES.md` how it was made.'),
  test: () => 'Test what you can without a browser: the file exists, the script parses, the data path\n  resolves relative to `index.html`.',
};

/**
 * The deliverable lines of the participant brief: the defaults, with any section of an override
 * file (`## Layout`, `## Entry`, `## Data`, `## Test`) replacing its line. Unknown sections throw.
 */
export function deliverableLines(override, { variants, hasData, offline = false }) {
  const sections = {};
  if (override) {
    for (const part of String(override).split(/^## +/m).slice(1)) {
      const [head, ...body] = part.split('\n');
      const key = head.trim().toLowerCase();
      if (!(key in DELIVERABLE_DEFAULTS)) throw new Error(`--deliverable: unknown section "## ${head.trim()}" (Layout, Entry, Data, Test)`);
      sections[key] = body.join('\n').trim();
    }
  }
  const line = (k) => sections[k] || DELIVERABLE_DEFAULTS[k](variants, hasData, offline);
  return { layout: line('layout'), entry_line: line('entry'), data_line: line('data'), test_line: line('test') };
}

/** The two template sentences that depend on who decides: a blind panel, or the owner alone. */
export function reviewLines(review) {
  return review === 'owner'
    ? {
      review_line: 'the owner will open every variant in a browser, blind, and choose',
      rubric_intro: 'Every variant is reviewed on seven dimensions, equally weighted:',
    }
    : {
      review_line: 'a blind panel will score every variant, and one will win',
      rubric_intro: 'The panel scores each variant 1 to 10 on seven dimensions, equally weighted:',
    };
}
