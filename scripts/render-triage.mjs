#!/usr/bin/env node
/**
 * render-triage - the operator's blind view of a render proof, and the cleanup it gates.
 *
 *   node scripts/render-triage.mjs sheet  <dir> [--allow-indistinct] [--reseal]
 *   node scripts/render-triage.mjs reveal <dir> <pairId>=<label|tie|neither|skip> ... [--force]
 *   node scripts/render-triage.mjs clean  <dir> [--also <path> ...] [--force]
 *
 * /intake's render proof (references/render-proof.md) renders the same brief through
 * two arms - the corpus as it stood before the landing, and the corpus as the landing
 * would leave it - and the operator, not the run, decides which output is better. Three
 * things make that decision worth recording, and each is a step here rather than a
 * sentence in a method nobody re-reads:
 *
 *   0. DISCRIMINABLE. Every pair carries `discrimination: {between, within}` - the arms'
 *      distance from each other and the same approach's distance from itself at a second
 *      seed - and `sheet` refuses a pair whose arms do not clear 1.5x that floor. The first
 *      two pairs ever shown to an operator tied because the arms were two runs of one
 *      process ("basically identical"); a tie between indistinguishable arms is not a
 *      verdict, it is a wasted look.
 *   1. BLIND. The run knows which arm is which and wants one of them to win. `sheet`
 *      hard-links every arm's output to a neutral name (`shot1-X.mp4`), shuffles the
 *      labels per pair, writes the key to a separate file, and then asserts that the
 *      page it wrote contains neither an arm's file name nor an arm's prompt. A sheet
 *      that leaks the arm is refused, not warned about.
 *      The key is the operator's only decoder: a second `sheet` reshuffles it, and an
 *      operator who already read the first page then has their X/Y mapped through the wrong
 *      key by `reveal` - the wrong arm recorded, at exit 0. So `sheet` over an existing
 *      triage/key.json exits 2; replacing the key (and the page with it) takes --reseal.
 *      Each sheet carries a random id in both the page and the key so a stale tab is spotted.
 *   2. REVEALED AFTER. `reveal` takes the operator's picks by label and only then maps
 *      them to arms, writing verdict.json - the durable artifact. Renders are cheap to
 *      remake; the judgement is not. The sheet carries the choices itself (operator rule,
 *      2026-12-10): one radio row per pair (each label, tie, neither, skip) and an optional
 *      comment, assembled live into the exact reveal argument line with a copy button, so
 *      the operator picks on the page instead of retyping pair ids into chat. `skip` records
 *      a pair the operator chose not to judge - it is not a tie, and it counts for no arm.
 *   3. CLEANED ONLY AFTER A VERDICT. Generated media is large and the run's disk is
 *      shared with a pagefile that generation itself grows. `clean` deletes every media
 *      file under <dir> and every --also path that carries the run id, reports the bytes,
 *      and refuses to run before verdict.json exists: deleting before triage throws away
 *      the only thing the test was for. --also never sweeps - a directory whose name
 *      lacks the run id only loses the files inside it whose names START with the run id.
 *
 * <dir>/manifest.json:
 *   { "run": "intake-q5qs", "question": "...", "variable": "...",
 *     "pairs": [ { "id": "shot1", "brief": "...",
 *                  "arms": { "A": { "file": "renders/shot1-armA.mp4", "prompt": "..." },
 *                            "B": { "file": "renders/shot1-armB.mp4", "prompt": "..." } } } ],
 *     "showcase": [ { "file": "renders/s1-character-sheet.png", "caption": "..." } ] }
 *
 * Exits 0 on success, 2 when it could not run (bad usage, missing manifest or key, a
 * leaking sheet, a cleanup requested before a verdict or outside the run's name).
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { EXIT } from './lib/exit-codes.mjs';

const LABELS = ['X', 'Y', 'Z', 'W'];
export const MEDIA = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.mp4', '.webm', '.mov', '.mkv',
  '.wav', '.mp3', '.flac', '.ogg', '.glb', '.gltf', '.obj', '.fbx', '.blend', '.exr', '.hdr', '.latent']);
const VIDEO = new Set(['.mp4', '.webm', '.mov', '.mkv']);
const AUDIO = new Set(['.wav', '.mp3', '.flac', '.ogg']);

function fail(msg) {
  console.error(`render-triage: ${msg}`);
  process.exit(EXIT.FATAL);
}

function readJson(file, what) {
  if (!fs.existsSync(file)) fail(`${what} not found: ${file}`);
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(`${what} is not JSON: ${e.message}`); }
}

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/**
 * Tokens that would tell the operator which arm is which, found in a page.
 *
 * A prompt only identifies its arm if some other arm's prompt does not contain it. The
 * common shape - arm B is the bare brief, arm A is a block plus the same brief - puts B's
 * whole prompt inside A's, and showing that shared brief on the sheet reveals nothing.
 * The first real sheet was refused on exactly that until this rule existed.
 */
export function leaks(html, manifest) {
  const found = [];
  for (const pair of manifest.pairs) {
    const entries = Object.entries(pair.arms);
    for (const [arm, spec] of entries) {
      const base = path.basename(spec.file);
      if (html.includes(base)) found.push(`${pair.id}: file name of arm ${arm}`);
      if (!spec.prompt || spec.prompt.length < 20) continue;
      const shared = entries.every(([other, o]) => other === arm || (o.prompt || '').includes(spec.prompt));
      if (!shared && html.includes(esc(spec.prompt))) found.push(`${pair.id}: prompt of arm ${arm}`);
    }
  }
  return found;
}

export function mediaTag(src) {
  const ext = path.extname(src).toLowerCase();
  // NOT muted. Models now generate sound with the picture, so a pair's variable can BE the
  // sound - a voice reference attached or not - and a muted player hides the one thing the
  // operator was asked to judge. `loop` is dropped with it: a looping clip restarts over the
  // tail of its own line, which is unlistenable. The cost is that an image-shaped pair now
  // needs a click per clip; that is the cheaper error.
  if (VIDEO.has(ext)) return `<video src="${esc(src)}" controls playsinline preload="metadata"></video>`;
  if (AUDIO.has(ext)) return `<audio src="${esc(src)}" controls></audio>`;
  return `<img src="${esc(src)}" alt="">`;
}

function linkOrCopy(from, to) {
  fs.rmSync(to, { force: true });
  try { fs.linkSync(from, to); } catch { fs.copyFileSync(from, to); }
}

/** Arms must differ from each other by this multiple of the same approach's seed noise. */
export const DISCRIMINATION_RATIO = 1.5;

/** Why a pair may not reach the operator, or null. */
export function indistinct(pair) {
  const d = pair.discrimination;
  if (!d || !Number.isFinite(d.between) || !Number.isFinite(d.within)) {
    return `pair ${pair.id} has no discrimination record: render the same approach at a second seed and record {between, within} before triage`;
  }
  // A distance is never negative; one that is was computed wrong, and 0 < 1.5 * -1 is false.
  if (d.between < 0 || d.within < 0) {
    return `pair ${pair.id}: discrimination carries a negative distance (between ${d.between}, within ${d.within}) - the metric is broken, not the pair`;
  }
  // Two arms at distance 0 are one output. With a 0 seed floor the ratio test reads 0 < 0
  // as false and passed them; nothing can be judged between identical renders.
  if (d.between === 0) {
    return `pair ${pair.id}: the arms are identical (between 0) - the operator would be judging two runs of the same process; redesign the arms as different approaches`;
  }
  if (d.between < DISCRIMINATION_RATIO * d.within) {
    return `pair ${pair.id}: arms differ by ${d.between} against a seed-noise floor of ${d.within} (need ${DISCRIMINATION_RATIO}x) - the operator would be judging two runs of the same process; redesign the arms as different approaches`;
  }
  return null;
}

export function sheet(dir, { allowIndistinct = false, reseal = false } = {}) {
  const manifest = readJson(path.join(dir, 'manifest.json'), 'manifest');
  if (!manifest.run || !Array.isArray(manifest.pairs) || !manifest.pairs.length) fail('manifest needs run and pairs[]');
  const refused = manifest.pairs.map(indistinct).filter(Boolean);
  if (refused.length && !allowIndistinct) fail(refused.join('\n  '));
  const out = path.join(dir, 'triage');
  // Checked before any write: a refused re-seal must leave the sealed page and key as they were.
  if (!reseal && fs.existsSync(path.join(out, 'key.json'))) {
    fail(`${path.join(out, 'key.json')} already seals a sheet the operator may have read; re-running sheet reshuffles the labels and reveal would record the wrong arm. Pass --reseal to replace the sheet and its key`);
  }
  fs.mkdirSync(out, { recursive: true });
  const sheetId = crypto.randomBytes(4).toString('hex');
  const key = { run: manifest.run, sheet: sheetId, created: new Date().toISOString(), pairs: {} };
  const sections = [];
  for (const pair of manifest.pairs) {
    const arms = Object.keys(pair.arms);
    if (arms.length < 2 || arms.length > LABELS.length) fail(`pair ${pair.id} needs 2-${LABELS.length} arms`);
    const order = [...arms];
    for (let i = order.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
    key.pairs[pair.id] = {};
    const cells = order.map((arm, i) => {
      const label = LABELS[i];
      const src = path.join(dir, pair.arms[arm].file);
      if (!fs.existsSync(src)) fail(`pair ${pair.id} arm ${arm}: missing ${src}`);
      const neutral = `${pair.id}-${label}${path.extname(src).toLowerCase()}`;
      linkOrCopy(src, path.join(out, neutral));
      key.pairs[pair.id][label] = arm;
      return `<figure><figcaption>${label}</figcaption>${mediaTag(neutral)}</figure>`;
    });
    const opts = [...order.map((_, i) => LABELS[i]), 'tie', 'neither', 'skip'];
    const choice = `<form class="pick" data-pair="${esc(pair.id)}">`
      + opts.map((o) => `<label><input type="radio" name="p-${esc(pair.id)}" value="${o}">${o}</label>`).join('')
      + `<input type="text" class="note" placeholder="optional comment"></form>`;
    // The ratio travels WITH the pair, and a refused one is labelled rather than hidden.
    // The gate decides whether a pair may author a landing; it does not decide whether the
    // operator may look, and they cannot overrule a number they were never shown.
    const why = indistinct(pair);
    const d = pair.discrimination;
    const ratio = d && d.within ? (d.between / d.within) : null;
    const band = ratio === null ? ''
      : `<p class="disc${why ? ' refused' : ''}">discrimination ${ratio.toFixed(2)}x `
        + `(between ${d.between}, within ${d.within}; floor ${DISCRIMINATION_RATIO}x)`
        + (why ? ' &mdash; <b>below the floor: this pair may not author a landing.</b> '
              + 'Shown so you can disagree with the measurement, not so it can be cited.' : '')
        + '</p>';
    sections.push(`<section><h2>${esc(pair.id)}</h2><p class="brief">${esc(pair.brief || '')}</p>${band}<div class="row">${cells.join('')}</div>${choice}</section>`);
  }
  const showcase = (manifest.showcase || []).map((s) => {
    const src = path.join(dir, s.file);
    if (!fs.existsSync(src)) fail(`showcase missing ${src}`);
    const name = `showcase-${path.basename(src)}`;
    linkOrCopy(src, path.join(out, name));
    return `<figure><figcaption>${esc(s.caption || '')}</figcaption>${mediaTag(name)}</figure>`;
  });
  const html = `<!doctype html><meta charset="utf-8"><title>Render triage - ${esc(manifest.run)}</title>
<style>body{font:15px system-ui;margin:0;padding:16px;background:#111;color:#eee}h1{font-size:20px}section{margin:24px 0}
.row{display:flex;gap:12px;flex-wrap:wrap}figure{margin:0;flex:1 1 420px}figcaption{font-weight:700;font-size:22px;margin:4px 0}
video,img{width:100%;border-radius:6px;background:#000}.brief,.q{color:#bbb;max-width:70ch}
.disc{color:#8a8;font-size:13px;max-width:70ch}.disc.refused{color:#d99}
.pick{display:flex;gap:14px;align-items:center;margin:10px 0;flex-wrap:wrap}.pick label{font-size:17px;cursor:pointer}
.pick .note{flex:1 1 260px;background:#222;color:#eee;border:1px solid #444;border-radius:4px;padding:6px}
#out{position:sticky;bottom:0;background:#1b1b1b;border-top:1px solid #444;padding:10px;margin:24px -16px -16px}
#out code{display:block;white-space:pre-wrap;color:#9cf;margin:6px 0}</style>
<h1>Render triage: ${esc(manifest.run)}</h1><p class="q">${esc(manifest.question || 'Which output is better?')}</p>
<p class="q">Arms are shuffled per pair. Pick a letter, tie, neither, or skip (not judged) under each pair; paste the line at the bottom back. Sheet ${sheetId}.</p>
${sections.join('\n')}
${showcase.length ? `<h2>Context (not blind, not judged)</h2><div class="row">${showcase.join('')}</div>` : ''}
<div id="out"><b>Your picks</b> <button id="cp">copy</button><code id="line"></code></div>
<script>
const forms=[...document.querySelectorAll('form.pick')];
function upd(){const picks=[],notes=[];for(const f of forms){const id=f.dataset.pair,v=f.querySelector('input:checked');picks.push(id+'='+(v?v.value:'?'));const n=f.querySelector('.note').value.trim();if(n)notes.push(id+': '+n);}
document.getElementById('line').textContent='sheet ${sheetId}\n'+picks.join(' ')+(notes.length?'\n'+notes.join('\n'):'');}
forms.forEach(f=>f.addEventListener('input',upd));upd();
document.getElementById('cp').onclick=()=>navigator.clipboard.writeText(document.getElementById('line').textContent);
</script>`;
  const leaked = leaks(html, manifest);
  if (leaked.length) fail(`sheet would reveal the arms, refusing: ${leaked.join('; ')}`);
  fs.writeFileSync(path.join(out, 'index.html'), html);
  fs.writeFileSync(path.join(out, 'key.json'), JSON.stringify(key, null, 2));
  console.log(`sheet: ${path.join(out, 'index.html')}  (${manifest.pairs.length} pair(s), key sealed in key.json)`);
  return key;
}

export function reveal(dir, picks, { force = false } = {}) {
  const manifest = readJson(path.join(dir, 'manifest.json'), 'manifest');
  const key = readJson(path.join(dir, 'triage', 'key.json'), 'key (run sheet first)');
  // verdict.json is the one artifact here that cannot be remade (see the header): a second
  // reveal - a retyped pick, a replayed command - used to replace the operator's recorded
  // judgement without a word. Replacing it is a decision, so it takes --force.
  if (!force && fs.existsSync(path.join(dir, 'verdict.json'))) {
    fail(`verdict.json already records this run's judgement (${path.join(dir, 'verdict.json')}); pass --force to replace it`);
  }
  // Every pick must name a pair on the sheet, once. A misspelt id used to vanish here (the
  // loop below reads only the manifest's ids), and a repeated id silently kept its last value.
  const known = new Set(manifest.pairs.map((p) => p.id));
  const chosen = {};
  for (const p of picks) {
    const m = /^([^=]+)=(.+)$/.exec(p);
    if (!m) fail(`pick must be <pairId>=<label|tie|neither|skip>, got ${p}`);
    if (!known.has(m[1])) fail(`pick ${p} names no pair in the manifest (pairs: ${[...known].join(', ')})`);
    if (m[1] in chosen) fail(`pair ${m[1]} is picked twice (${chosen[m[1]]} and ${m[2]}); give one pick per pair`);
    chosen[m[1]] = m[2];
  }
  const verdict = { run: manifest.run, variable: manifest.variable || null, decided_on: new Date().toISOString().slice(0, 10), grader: 'operator', pairs: {} };
  for (const pair of manifest.pairs) {
    const pick = chosen[pair.id];
    if (!pick) fail(`no pick for pair ${pair.id}; every pair is decided or none is`);
    const arm = ['tie', 'neither', 'skip'].includes(pick) ? pick : key.pairs[pair.id]?.[pick];
    if (!arm) fail(`pair ${pair.id}: label ${pick} is not on the sheet`);
    verdict.pairs[pair.id] = { operator: pick, arm, key: key.pairs[pair.id] };
  }
  fs.writeFileSync(path.join(dir, 'verdict.json'), JSON.stringify(verdict, null, 2));
  for (const [id, v] of Object.entries(verdict.pairs)) console.log(`${id.padEnd(16)} picked ${v.operator.padEnd(8)} -> arm ${v.arm}`);
  return verdict;
}

function sizeOf(p) {
  const st = fs.statSync(p);
  if (!st.isDirectory()) return st.size;
  return fs.readdirSync(p).reduce((n, e) => n + sizeOf(path.join(p, e)), 0);
}

/**
 * The run id as a whole token: bounded by the name's edges or by a non-alphanumeric, so
 * `intake-test1` claims `intake-test1_ref.png` and `renders-intake-test1` but not
 * `intake-test10_ref.png` or `intake-test1b.png` - those are another run's media, and a
 * bare `includes`/`startsWith` deleted them. Escaped, because ids are data, not patterns.
 */
const runToken = (run) => {
  const id = run.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return { anywhere: new RegExp(`(?:^|[^A-Za-z0-9])${id}(?:$|[^A-Za-z0-9])`), leading: new RegExp(`^${id}(?:$|[^A-Za-z0-9])`) };
};

export function clean(dir, also = [], force = false) {
  const manifest = readJson(path.join(dir, 'manifest.json'), 'manifest');
  const run = manifest.run;
  // An empty or missing id is a prefix of every name: with --also it would delete everything
  // the target holds. sheet already refuses such a manifest; cleanup must refuse it too.
  if (typeof run !== 'string' || !/[A-Za-z0-9]/.test(run)) fail(`manifest has no usable run id (${JSON.stringify(run ?? null)}): cleanup scopes by it and refuses to run without one`);
  const token = runToken(run);
  if (!force && !fs.existsSync(path.join(dir, 'verdict.json'))) fail('no verdict.json: triage before cleanup (reveal first, or --force)');
  const doomed = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (MEDIA.has(path.extname(e.name).toLowerCase())) doomed.push(p);
    }
  };
  walk(dir);
  for (const target of also) {
    if (!fs.existsSync(target)) continue;
    if (token.anywhere.test(path.basename(target))) { doomed.push(target); continue; }
    if (!fs.statSync(target).isDirectory()) fail(`--also ${target} does not carry the run id ${run}`);
    const hits = fs.readdirSync(target).filter((n) => token.leading.test(n)).map((n) => path.join(target, n));
    if (!hits.length) console.log(`clean: nothing in ${target} starts with ${run}`);
    doomed.push(...hits);
  }
  let bytes = 0, removed = 0;
  for (const p of new Set(doomed.map((d) => path.resolve(d)))) {
    if (!fs.existsSync(p)) continue;
    bytes += sizeOf(p); removed++;
    fs.rmSync(p, { recursive: true, force: true });
  }
  console.log(`clean: removed ${removed} path(s), ${(bytes / 1048576).toFixed(1)} MB`);
  return { removed, bytes };
}

function main(argv) {
  const [cmd, dir, ...rest] = argv;
  if (!cmd || !dir || !['sheet', 'reveal', 'clean'].includes(cmd)) fail('usage: sheet <dir> [--allow-indistinct] [--reseal] | reveal <dir> <pair>=<label> ... [--force] | clean <dir> [--also <path>] [--force]');
  if (!fs.existsSync(dir)) fail(`no such directory: ${dir}`);
  // Assert the leak detector before trusting it with a page.
  const planted = { pairs: [{ id: 'p', arms: { A: { file: 'r/p-armA.mp4', prompt: 'a prompt long enough to count' } } }] };
  if (leaks('<video src="p-armA.mp4">', planted).length !== 1) fail('leak detector failed its planted positive');
  if (cmd === 'sheet') {
    const bad = rest.filter((a) => a !== '--allow-indistinct' && a !== '--reseal');
    if (bad.length) fail(`unknown sheet argument ${bad[0]}`);
    sheet(dir, { allowIndistinct: rest.includes('--allow-indistinct'), reseal: rest.includes('--reseal') });
  }
  else if (cmd === 'reveal') reveal(dir, rest.filter((a) => a !== '--force'), { force: rest.includes('--force') });
  else {
    const also = [];
    let force = false;
    for (let i = 0; i < rest.length; i++) {
      if (rest[i] === '--also' && rest[i + 1]) also.push(rest[++i]);
      else if (rest[i] === '--force') force = true;
      else fail(`unknown clean argument ${rest[i]}`);
    }
    clean(dir, also, force);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
