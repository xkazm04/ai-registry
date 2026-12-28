// check.mjs rules: collisions from source, promise ledger, take errors. No render, no network.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { AudioManifest, FilmScript, Take } from '../tools/src/contract.ts';
import { CUE_TAIL_MS, collisions, cueFaults, promiseLedger, runCheck, takeErrors } from '../tools/check.mjs';
import { buildTimeline } from '../tools/remotion/timeline.ts';

const base = {
  title: 't', voice: { settings: { stability: 0.5, similarity: 0.7, style: 0 } }, maxMs: 60000,
  style: { palette: { bg: '#000', fg: '#fff', accent: '#fc0', accent2: '#0cf', muted: '#888' }, fonts: { display: 'A', body: 'B', mono: 'C' }, logo: 'l.svg', radius: 8, easing: [0.2, 1, 0.3, 1] },
};
const film = (beats, extra = {}) => FilmScript.parse({ ...base, ...extra, beats });
const take = Take.parse({ video: 'v.mp4', width: 1920, height: 1080, fps: 30, offsetUncertaintyMs: 0, beats: [{ id: 'b', startMs: 0, endMs: 4000, rects: { '#a': { x: 1, y: 1, w: 10, h: 10 } } }] });
const plate = (id, at, durMs, extra = {}) => ({ id, tier: 1, kind: 'plate', component: 'LowerThird', at, durMs, ...extra });
const cap = { beat: 'b' };

test('two plates overlapping on one beat collide; back-to-back do not', () => {
  const s = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 4000, capture: cap, moments: [plate('p1', 0, 2000), plate('p2', 1500, 1000)] }]);
  assert.ok(collisions({ script: s, take, balance: 'led' }).some((e) => e.startsWith('plates overlap') && e.includes('p1') && e.includes('p2')));
  const ok = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 4000, capture: cap, moments: [plate('p1', 0, 2000), plate('p2', 2000, 1000)] }]);
  assert.deepEqual(collisions({ script: ok, take, balance: 'led' }), []);
});

test('overlap only counts moments included at the balance', () => {
  const s = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 4000, capture: cap, moments: [plate('p1', 0, 2000), plate('p2', 500, 1000, { tier: 3 })] }]);
  assert.deepEqual(collisions({ script: s, take, balance: 'overlay' }), []);
  assert.equal(collisions({ script: s, take, balance: 'led' }).length, 1);
});

test('a claim longer than its plate draws fails and names the lost words; six words pass', () => {
  const claim = (text) => film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 4000, capture: cap, moments: [{ id: 'k', tier: 1, kind: 'plate', component: 'KineticClaim', props: { text } }] }]);
  const e = collisions({ script: claim('one two three four five six seven eight'), take, balance: 'led' });
  assert.ok(e.some((x) => x.startsWith('text cut by its plate') && x.includes('8 words') && x.includes('"seven eight"')), e.join('\n'));
  assert.deepEqual(collisions({ script: claim('one two three four five six'), take, balance: 'led' }), []);
});

test('a moment outliving its beat fails', () => {
  const s = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 2000, capture: cap, moments: [plate('long', 1000, 5000)] }]);
  assert.ok(collisions({ script: s, take, balance: 'led' }).some((e) => e.startsWith('moment outlives its beat') && e.includes('long')));
});

test('Callout / ZoomToRect naming a selector absent from the take rects fails', () => {
  const s = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 3000, capture: cap, moments: [
    { id: 'c1', tier: 1, kind: 'plate', component: 'Callout', props: { selector: '#missing', label: 'x' } },
    { id: 'z1', tier: 1, kind: 'treatment', component: 'ZoomToRect', props: { selector: '#a' } },
  ] }]);
  const e = collisions({ script: s, take, balance: 'led' });
  assert.ok(e.some((x) => x.includes('selector absent') && x.includes('#missing')));
  assert.ok(!e.some((x) => x.includes('z1')));
});

test('footage components on a pure motion beat, unknown components, a transition on beat 1, total > maxMs', () => {
  const s = film([
    { id: 'm', chapter: 'c', line: 'x', settleMs: 3000, moments: [
      { id: 'w', tier: 1, kind: 'treatment', component: 'WhipPan' },
      { id: 'd', tier: 1, kind: 'treatment', component: 'DeviceFrame' },
      { id: 'u', tier: 1, kind: 'hero', component: 'Nope' },
    ] },
  ], { maxMs: 1000 });
  const e = collisions({ script: s, take, balance: 'led' });
  assert.ok(e.some((x) => x.startsWith('footage component on a pure motion beat') && x.includes('DeviceFrame')));
  assert.ok(e.some((x) => x.startsWith('unknown component') && x.includes('Nope')));
  assert.ok(e.some((x) => x.startsWith('transition on the first beat')));
  assert.ok(e.some((x) => x.startsWith('film runs')));
});

test('two transitions into one beat fail: the timeline keeps only the last', () => {
  // buildTimeline sets beat.transitionIn once per transition moment, so a second one silently
  // replaces the first (one whoosh, one look). check names it instead of rendering half the intent.
  const tr = (id, component) => ({ id, tier: 1, kind: 'treatment', component });
  const s = film([
    { id: 'a', chapter: 'c', line: 'x', settleMs: 2000 },
    { id: 'b', chapter: 'c', line: 'x', settleMs: 2000, moments: [tr('w', 'WhipPan'), tr('z', 'ZoomThrough')] },
  ]);
  assert.ok(collisions({ script: s, take, balance: 'led' }).some((e) => e.startsWith('two transitions into one beat') && e.includes('w') && e.includes('z')));
  const one = film([
    { id: 'a', chapter: 'c', line: 'x', settleMs: 2000 },
    { id: 'b', chapter: 'c', line: 'x', settleMs: 2000, moments: [tr('w', 'WhipPan')] },
  ]);
  assert.deepEqual(collisions({ script: one, take, balance: 'led' }), []);
  const tiered = film([
    { id: 'a', chapter: 'c', line: 'x', settleMs: 2000 },
    { id: 'b', chapter: 'c', line: 'x', settleMs: 2000, moments: [tr('w', 'WhipPan'), { ...tr('m', 'MaskWipe'), tier: 3 }] },
  ]);
  assert.deepEqual(collisions({ script: tiered, take, balance: 'overlay' }), [], 'only transitions in the balance count');
});

test('a local hero is known only through the components map the registry reads', () => {
  // registry.ts resolves `mod.components ?? mod.default`; a bare export is not in that map and the
  // motion lane throws "unknown component" at render. check must say so before the bundle is built.
  const dir = mkdtempSync(path.join(os.tmpdir(), 'df-local-'));
  try {
    const s = film([{ id: 'm', chapter: 'c', line: 'x', settleMs: 3000, moments: [{ id: 'h', tier: 1, kind: 'hero', component: 'Hero' }] }]);
    writeFileSync(path.join(dir, 'index.tsx'), 'export function Hero() { return null; }\n');
    assert.ok(collisions({ script: s, take, balance: 'led', localDir: dir }).some((e) => e.startsWith('unknown component') && e.includes('Hero')), 'a bare export is not resolvable');
    writeFileSync(path.join(dir, 'index.tsx'), "function Hero() { return null; }\nfunction Impl() { return null; }\nexport const components: ComponentMap = { Hero, 'Quoted': Impl };\n");
    assert.deepEqual(collisions({ script: s, take, balance: 'led', localDir: dir }), []);
    const v = film([{ id: 'm', chapter: 'c', line: 'x', settleMs: 3000, moments: [{ id: 'h', tier: 1, kind: 'hero', component: 'Impl' }] }]);
    assert.ok(collisions({ script: v, take, balance: 'led', localDir: dir }).some((e) => e.includes('"Impl"')), 'a map VALUE is not a name');
    writeFileSync(path.join(dir, 'index.tsx'), 'const Hero = () => null;\nexport default { Hero };\n');
    assert.deepEqual(collisions({ script: s, take, balance: 'led', localDir: dir }), [], 'the default-export map counts too');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('promise ledger: a claim needs footage in its beat or the next', () => {
  const claim = (id) => ({ id, tier: 1, kind: 'plate', component: 'KineticClaim', claim: 'it works', props: { text: 'it works' } });
  const s = film([
    { id: 'a', chapter: 'c', line: 'x', settleMs: 1000, moments: [claim('before')] },
    { id: 'b', chapter: 'c', line: 'x', settleMs: 1000, capture: cap, moments: [claim('in')] },
    { id: 'c', chapter: 'c', line: 'x', settleMs: 1000, moments: [claim('after')] },
  ]);
  const e = promiseLedger(s, 'led');
  assert.equal(e.length, 1);
  assert.ok(e[0].includes('after'));
});

test('take errors fail the check; a missing take with capture beats fails', () => {
  const s = film([{ id: 'b', chapter: 'c', line: 'x', settleMs: 1000, capture: cap }]);
  assert.deepEqual(takeErrors(s, take), []);
  const bad = Take.parse({ ...take, beats: [{ ...take.beats[0], error: 'EXPECT banner missing' }] });
  assert.ok(takeErrors(s, bad)[0].includes('EXPECT banner missing'));
  assert.ok(takeErrors(s, undefined)[0].startsWith('no take'));
});

// ---------------------------------------------------------------- phrase cues
const spoken = 'one two three four five';
const cueSetup = (moments, { onsets = Array.from(spoken, (_, i) => i * 100), next = [] } = {}) => {
  const script = film([
    { id: 'b', chapter: 'c', line: spoken, settleMs: 0, moments },
    { id: 'n', chapter: 'c', line: 'x', settleMs: 1000, moments: next },
  ]);
  const manifest = AudioManifest.parse({ clips: { b: { file: 'audio/b.mp3', ms: 2300, hash: 'x', ...(onsets ? { onsets } : {}) } } });
  return { script, manifest, timeline: buildTimeline({ script, manifest, balance: 'led' }) };
};

test('a cue needs its tail before the cut, or before the outgoing transition when there is one', () => {
  // the beat holds 2650 ms; "five" is spoken at 1900, "four" at 1400
  const cue = (phrase) => [plate('p', 0, undefined, { cues: { land: { phrase } } })];
  const whip = [{ id: 'w', tier: 1, kind: 'treatment', component: 'WhipPan', durMs: 800 }];
  assert.equal(CUE_TAIL_MS, 500);
  assert.deepEqual(cueFaults(cueSetup(cue('five')).timeline), []);
  const late = cueFaults(cueSetup(cue('five'), { next: whip }).timeline);
  assert.equal(late.length, 1);
  assert.match(late[0], /b\/p land .*outgoing transition.*500 ms/);
  assert.deepEqual(cueFaults(cueSetup(cue('four'), { next: whip }).timeline), []);
  const onsets = Array.from(spoken, (_, i) => i * 100 + (i >= 19 ? 300 : 0));
  assert.match(cueFaults(cueSetup(cue('five'), { onsets }).timeline)[0], /before the cut/);
  assert.match(cueFaults(cueSetup([plate('p', { phrase: 'five' })], { onsets }).timeline)[0], /b\/p at .*before the cut/, 'a phrase start is held to it too');
  assert.deepEqual(cueFaults(cueSetup([plate('p', 2400, 200)]).timeline), [], 'a typed number is not');
});

test('the collision check sees a phrase start where the film draws it', () => {
  const two = (durMs) => cueSetup([plate('p1', 0, durMs), plate('p2', { phrase: 'three' }, 400)]);
  const hit = collisions({ ...two(900), balance: 'led' });
  assert.equal(hit.length, 1);
  assert.match(hit[0], /plates overlap: b\/p1 \[0-900\] and p2 \[800-1200\]/);
  assert.deepEqual(collisions({ ...two(800), balance: 'led' }), []);
});

test('runCheck fails a film whose phrase cannot be timed, and passes the same film when it can', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'df-cue-'));
  try {
    mkdirSync(path.join(dir, 'audio'));
    writeFileSync(path.join(dir, 'audio', 'b.mp3'), 'x');
    const check = (phrase, onsets) => {
      const { script, manifest } = cueSetup([plate('p', { phrase })], { onsets });
      writeFileSync(path.join(dir, 'film.json'), JSON.stringify(script));
      writeFileSync(path.join(dir, 'audio', 'manifest.json'), JSON.stringify(manifest));
      return runCheck(dir, 'led');
    };
    assert.deepEqual(check('three').errors, []);
    assert.match(check('seven').errors.join(), /"seven" is not in the line/);
    assert.match(check('three', null).errors.join(), /no onsets/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
