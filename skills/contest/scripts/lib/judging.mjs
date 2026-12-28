// Pure half of judging: blinding, identity scrubbing, verdict validation, aggregation.
//
// A judge never sees who made an entry. Entries become letters in an order derived from
// the contest id (deterministic, so a rerun of `collect` does not reshuffle under a
// verdict already written), and every model or vendor name a participant let slip into
// its files is redacted in the blinded copy and reported as a leak.

// `utility` joined after the first contest: the panel and the host both ranked first a variant the
// owner called impractical, because nothing in the rubric asked whether anyone would use it daily.
export const DIMENSIONS = ['wow', 'clarity', 'wayfinding', 'interaction', 'craft', 'concept', 'utility'];

// FNV-1a: small, deterministic, dependency-free. Not a security primitive.
const hash32 = (s) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
};

/** ids -> { A: id, B: id, ... } shuffled by a hash of (seed, id). Stable for a given seed. */
export function blindMap(ids, seed) {
  if (ids.length > 26) throw new Error('more than 26 entries - blinding uses one letter per entry');
  const order = [...ids].sort((a, b) => hash32(`${seed}|${a}`) - hash32(`${seed}|${b}`) || a.localeCompare(b));
  const map = {};
  order.forEach((id, i) => { map[String.fromCharCode(65 + i)] = id; });
  return map;
}

export const unblind = (map, letter) => map[letter] ?? null;

/**
 * Words that would tell a judge which family wrote an entry. Participant ids, models
 * and engines are added per contest; the constant part covers vendor and product names.
 */
export const IDENTITY_WORDS = [
  'claude', 'anthropic', 'opus', 'sonnet', 'haiku', 'fable', 'mythos',
  'grok', 'xai', 'x\\.ai', 'codex', 'openai', 'gpt-?[0-9]', 'chatgpt', 'gemini', 'google deepmind',
];

export function identityPattern(extra = []) {
  // Contest-specific words first, so a full model name is redacted whole instead of leaving its version behind.
  const words = [...extra.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), ...IDENTITY_WORDS];
  return new RegExp(`\\b(?:${words.join('|')})\\b`, 'gi');
}

// An identifier that the staged material itself contains - `anthropic/opus@xhigh` as a judge id in
// the data a tracklight brief is ABOUT - is evidence, not a signature: redacting it mangled the core
// quote of the second design contest and hit the most thorough entry hardest (125 redactions against 3).
// This list holds compound identifiers (a `/ @ . - _ :` or a digit beside the word). A bare vendor word
// the material uses is handled by subjectWords below: kept, except where a seat would sign its work.
// So is a product name the material spells with a space - `Claude Code`, `CLAUDE CODE` in an owner's
// toolbox (xkazm04, 2026-10-15: 128 redactions, every one of them the owner's own tool name, in the
// copies the owner reviewed). The exact casing must occur in the material, and the second word must
// not itself be an identity word, so `Claude Opus` stays a signature.
const IDENT_CHARS = '[A-Za-z0-9_./@:-]';
const EDGE = /^[.:_/@-]+|[.:_/@-]+$/g;

/** Compound identifiers and spaced product names in `texts` (the staged material) that contain an identity word, longest first. */
export function materialPhrases(texts, extra = []) {
  const word = identityPattern(extra);
  const inner = word.source.replace(/^\b\(\?:/, '').replace(/\)\b$/, '');
  const token = new RegExp(`${IDENT_CHARS}*(?:${inner})${IDENT_CHARS}*`, 'gi');
  const product = new RegExp(`\\b(?:${inner}) ([A-Za-z][A-Za-z0-9]*)\\b`, 'gi');
  const found = new Set();
  for (const t of texts) {
    for (const m of String(t).matchAll(product)) {
      const next = m[1];
      if (/^[A-Z]/.test(next) && !new RegExp(`^(?:${inner})$`, 'i').test(next)) found.add(m[0]);
    }
    for (const m of String(t).matchAll(token)) {
      const phrase = m[0].replace(EDGE, '');
      const rest = phrase.replace(new RegExp(inner, 'gi'), '');
      if (!(phrase.length > 3 && /[/@._:\d-]/.test(rest))) continue;
      // `google/gemini-2.5-flash` in the data protects a report's bare `gemini-2.5-flash` too.
      const segs = phrase.split('/');
      for (let i = 0; i < segs.length; i += 1) {
        const tail = segs.slice(i).join('/');
        const tailRest = tail.replace(new RegExp(inner, 'gi'), '');
        if (tail.length > 3 && new RegExp(inner, 'i').test(tail) && /[/@._:\d-]/.test(tailRest)) found.add(tail);
      }
    }
  }
  return [...found].sort((a, b) => b.length - a.length);
}

/**
 * The identity words the brief or the staged material itself uses, lower-cased. In such a contest
 * the word is the SUBJECT: `codex` as a provider id in the app's own data, `Claude` in the copy of a
 * product that runs on it. Redacting it corrupted entries in more than a dozen recorded contests
 * (a JS key became `[redacted]:`, which throws at load) and never once caught a signature.
 */
export function subjectWords(texts, extra = []) {
  const re = identityPattern(extra);
  const found = new Set();
  for (const t of texts) for (const m of String(t).matchAll(re)) found.add(m[0].toLowerCase());
  return found;
}

// Where a seat signs its work: "built by X", "made with X", an author or generator field, "I am X".
// A subject word standing here is still a signature and is still redacted.
const SIGNATURE = /(?:\b(?:built|made|created|generated|written|designed|crafted|coded|drawn|authored|produced|submitted|prepared)\s+(?:by|with|using)\b|\b(?:author|generator|co-authored-by|signed|byline)\b["'\s:=]*(?:content=["'])?|\bI(?: am|'m|\u2019m)\b)[^\n.<>]{0,24}$/i;
const URL_RE = /https?:\/\/[^\s"'`<>)\]]+/g;

/**
 * Returns the scrubbed text, how many replacements were made, and how many material phrases were
 * kept. `subject` (from subjectWords) keeps those bare words except in a signature position;
 * `keepNames` treats every identity word as subject. A URL is a source, never a signature, and is
 * always kept. `onSignature` receives a short excerpt of each subject word redacted as a signature.
 */
export function scrubIdentity(text, extra = [], protect = [], { subject = null, keepNames = false, onSignature = null } = {}) {
  let count = 0;
  let kept = 0;
  let masked = text;
  const word = identityPattern(extra);
  const slots = [...protect];
  protect.forEach((phrase, i) => {
    const parts = masked.split(phrase);
    kept += parts.length - 1;
    masked = parts.join(`\u0000${i}\u0000`);
  });
  masked = masked.replace(URL_RE, (u) => {
    word.lastIndex = 0;
    if (!word.test(u)) return u;
    kept += 1;
    slots.push(u);
    return `\u0000${slots.length - 1}\u0000`;
  });
  const restore = (s) => { let t = s; while (/\u0000\d+\u0000/.test(t)) t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[Number(i)]); return t; };
  const out = masked.replace(word, (m, at, whole) => {
    if (keepNames || subject?.has(m.toLowerCase())) {
      const before = whole.slice(Math.max(0, at - 64), at);
      if (!SIGNATURE.test(before)) { kept += 1; return m; }
      onSignature?.(restore(`${before.slice(-28)}${m}`).replace(/\s+/g, ' ').trim());
    }
    count += 1;
    return '[redacted]';
  });
  return { text: restore(out), count, kept };
}

// ---------------------------------------------------------------- verdicts

/**
 * A verdict is one judge's reading of every blinded variant:
 * { judge, entries: { A: { variants: [ { n, scores: {dim: 1..10}, strengths, weaknesses, broken? } ] } },
 *   ranking: ["B/2", ...], patterns: [...], anti_patterns: [...] }
 * Returns the list of problems; an empty list is a usable verdict.
 */
export function validateVerdict(v, expected) {
  const problems = [];
  if (!v || typeof v !== 'object') return ['verdict is not an object'];
  if (!v.entries || typeof v.entries !== 'object') return ['verdict has no entries'];
  for (const [letter, want] of Object.entries(expected)) {
    // `want` is a count (variants 1..n) or the explicit variant numbers a refinement round expects.
    const numbers = Array.isArray(want) ? want : Array.from({ length: want }, (_, k) => k + 1);
    if (!numbers.length) continue;
    const e = v.entries[letter];
    if (!e || !Array.isArray(e.variants)) { problems.push(`entry ${letter}: missing`); continue; }
    for (const i of numbers) {
      const var_ = e.variants.find((x) => Number(x.n) === i);
      if (!var_) { problems.push(`entry ${letter}/${i}: not scored`); continue; }
      if (var_.broken) continue;
      for (const d of DIMENSIONS) {
        const s = Number(var_.scores?.[d]);
        if (!Number.isFinite(s) || s < 1 || s > 10) problems.push(`entry ${letter}/${i}: ${d} is not a score 1..10`);
      }
    }
  }
  if (!Array.isArray(v.ranking) || v.ranking.length === 0) problems.push('ranking missing');
  return problems;
}

export const variantTotal = (scores) => {
  const vals = DIMENSIONS.map((d) => Number(scores?.[d])).filter(Number.isFinite);
  return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 100) / 100 : null;
};

/**
 * Aggregate several verdicts over the same blind map into one scoreboard.
 * Each row: { key: "A/1", letter, n, mean, spread, per_judge: {judge: total}, dims: {dim: mean}, broken_by: [judge] }.
 * Sorted by mean desc; a variant any judge marked broken sinks below every intact one.
 */
export function aggregate(verdicts) {
  const rows = new Map();
  for (const v of verdicts) {
    for (const [letter, e] of Object.entries(v.entries ?? {})) {
      for (const var_ of e.variants ?? []) {
        const key = `${letter}/${var_.n}`;
        if (!rows.has(key)) rows.set(key, { key, letter, n: Number(var_.n), per_judge: {}, dims: {}, broken_by: [], notes: [] });
        const row = rows.get(key);
        if (var_.broken) { row.broken_by.push(v.judge); continue; }
        row.per_judge[v.judge] = variantTotal(var_.scores);
        for (const d of DIMENSIONS) {
          const s = Number(var_.scores?.[d]);
          if (Number.isFinite(s)) (row.dims[d] ??= []).push(s);
        }
        if (var_.strengths) row.notes.push({ judge: v.judge, strengths: var_.strengths, weaknesses: var_.weaknesses ?? '' });
      }
    }
  }
  const out = [];
  for (const row of rows.values()) {
    const totals = Object.values(row.per_judge).filter((x) => x !== null);
    row.mean = totals.length ? Math.round((totals.reduce((a, b) => a + b, 0) / totals.length) * 100) / 100 : null;
    row.spread = totals.length > 1 ? Math.round((Math.max(...totals) - Math.min(...totals)) * 100) / 100 : 0;
    row.dims = Object.fromEntries(Object.entries(row.dims).map(([d, xs]) => [d, Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) / 100]));
    out.push(row);
  }
  out.sort((a, b) => {
    if (a.broken_by.length !== b.broken_by.length) return a.broken_by.length - b.broken_by.length;
    return (b.mean ?? -1) - (a.mean ?? -1) || a.key.localeCompare(b.key);
  });
  return out;
}

/** Judges' pattern statements, tallied by a normalized key so near-duplicates merge. */
export function tallyPatterns(verdicts, field = 'patterns') {
  const tally = new Map();
  for (const v of verdicts) {
    for (const raw of v[field] ?? []) {
      const text = typeof raw === 'string' ? raw : raw?.statement ?? '';
      if (!text.trim()) continue;
      const key = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 6).join('-');
      if (!tally.has(key)) tally.set(key, { key, statement: text.trim(), judges: [], variants: [] });
      const t = tally.get(key);
      t.judges.push(v.judge);
      for (const x of (typeof raw === 'object' && Array.isArray(raw?.variants)) ? raw.variants : []) t.variants.push(x);
    }
  }
  return [...tally.values()].sort((a, b) => b.judges.length - a.judges.length || a.key.localeCompare(b.key));
}

/** The scoreboard as a markdown table a human reads in the vault note. */
export function scoreboardMarkdown(rows, blind, participants = {}) {
  const head = `| # | Entry | Who | Mean | Spread | ${DIMENSIONS.join(' | ')} | Judges |\n|--:|---|---|--:|--:|${DIMENSIONS.map(() => '--:').join('|')}|---|`;
  const lines = rows.map((r, i) => {
    const who = blind ? (participants[unblind(blind, r.letter)]?.spec ?? unblind(blind, r.letter) ?? '?') : '?';
    const dims = DIMENSIONS.map((d) => (r.dims[d] ?? '-')).join(' | ');
    const judges = Object.entries(r.per_judge).map(([j, t]) => `${j}: ${t}`).join(', ') + (r.broken_by.length ? ` (broken per ${r.broken_by.join(', ')})` : '');
    return `| ${i + 1} | ${r.key} | ${who} | ${r.mean ?? '-'} | ${r.spread} | ${dims} | ${judges} |`;
  });
  return [head, ...lines].join('\n');
}

/** The body of a `## <name>` section of the owner's feedback file ("## A/2", "## All"); '' when absent. */
export function feedbackSection(text, name) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((l) => l.startsWith('## ') && l.slice(3).trim().split(/\s+/)[0] === name);
  if (start === -1) return '';
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith('## '));
  return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
}
