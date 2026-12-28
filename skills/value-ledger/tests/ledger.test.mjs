// node --test "skills/value-ledger/tests/*.mjs"
// Pins the model: both axes add up, an abandoned journey is worth 0, a missing input is named and never filled in,
// an unbuilt journey ranks at 0 beside its if-built figure, a guess is tested at half and double, and no money prints.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { compute, score, rowValue } from '../scripts/ledger.mjs';

const row = (o) => ({ journey: 'a', character: 'x', frequency: 10, reach: 1, minutes_without: 60, minutes_with: 0, rate_per_hour: 10, ...o });
const input = () => ({
  assumptions: { b_per_month: { value: 6, source: 'operator estimate' }, cost: { value: 1000, source: 'industry survey 2024' } },
  rows: [
    row({}), // 10 x 10 = 100
    row({ journey: 'b', frequency: '$b_per_month', risk_reduction: 0.01, cost_of_bad: '$cost' }), // 6 x (10 + 10) = 120
    row({ journey: 'c', minutes_with: 50, abandon_minutes: 40 }),
    row({ journey: 'd', built: false, reach: 0.5 }),
    row({ journey: 'e', rate_per_hour: undefined }),
  ],
});
const by = (r, j) => r.journeys.find((x) => x.journey === j);

test('time and risk add up, stay separate, and normalize to the highest journey', () => {
  const r = compute(input());
  assert.equal(r.reference, 'b');
  assert.deepEqual([by(r, 'b').value, by(r, 'b').time, by(r, 'b').risk], [100, 50, 50]);
  assert.equal(by(r, 'a').value, 83);
});

test('risk counts how often the bad outcome could happen, not how often the job is done', () => {
  const v = rowValue(row({ frequency: 34, bad_events: 1.5, reach: 0.6, risk_reduction: 0.05, cost_of_bad: 9000 }), {});
  assert.equal(Math.round(v.risk), 405); // 1.5 x 0.6 x 0.05 x 9000
});

test('past the abandon threshold the journey is worth 0 to that Character, not negative and not discounted', () => {
  assert.deepEqual([by(compute(input()), 'c').value, by(compute(input()), 'c').abandoned_by], [0, ['x']]);
});

test('an unbuilt journey is worth 0 today whatever reach it declares, with the if-built figure beside it', () => {
  const d = by(compute(input()), 'd');
  assert.deepEqual([d.value, d.reach, d.if_built], [0, 0, 67]); // 10 x 0.8 x 10 = 80 of 120
});

test('a missing input is unmodeled and named; a half-filled risk axis is too', () => {
  const e = by(compute(input()), 'e');
  assert.equal(e.value, undefined);
  assert.deepEqual(e.unmodeled, ['x (rate_per_hour)']);
  assert.deepEqual(rowValue(row({ risk_reduction: 0.2 }), {}).missing, ['cost_of_bad']);
});

test('only operator estimates are tested, at half and double, and a flipped rank says on what', () => {
  const r = compute(input());
  assert.deepEqual(by(r, 'b').most_sensitive, { assumption: 'b_per_month', range: [50, 200] });
  assert.equal(by(r, 'b').rank_holds, false);
  assert.deepEqual(by(r, 'a').flips_on, ['b_per_month']);
  assert.equal(by(r, 'c').rank_holds, true);
  const narrow = input(); Object.assign(narrow.assumptions.b_per_month, { low: 5.5, high: 7 });
  assert.equal(by(compute(narrow), 'b').rank_holds, true, 'a stated plausible range replaces half and double');
});

test('items: a lever moves its journey, protection is sized to what it protects, and no journey is worth 0', () => {
  const s = score(input(), [
    { id: 'hygiene' }, { id: 'c-under-threshold', moves: [{ journey: 'c', set: { minutes_with: 30 } }] },
    { id: 'pin-b', protects: ['b'], p_regression: 0.5, share_of_period_broken: 0.1 },
  ]);
  assert.deepEqual(s.map((x) => [x.id, x.value]), [['c-under-threshold', 42], ['pin-b', 5], ['hygiene', 0]]);
});

test('items: a place that a guess can take away says so, and the first says how much of its effect it needs', () => {
  const items = [{ id: 'more-b', moves: [{ journey: 'b', set: { minutes_with: 0, reach: 1, risk_reduction: 0.02 } }] }, { id: 'c-under', moves: [{ journey: 'c', set: { minutes_with: 30 } }] }];
  const s = score(input(), items); // more-b: 6 x 10 = 60, c-under: 10 x 5 = 50; at 3 per month more-b is worth 30
  assert.deepEqual(s.map((x) => [x.id, x.value, x.rank_holds]), [['more-b', 50, false], ['c-under', 42, false]]);
  assert.deepEqual(s[0].flips_on, ['b_per_month']);
  assert.equal(s[0].leads_above, 0.83);
  assert.equal(s[1].leads_above, undefined);
  const zero = score(input(), [...items, { id: 'nothing' }, { id: 'also-nothing' }]).slice(2);
  assert.deepEqual(zero.map((x) => [x.value, 'rank_holds' in x]), [[0, false], [0, false]], 'a place among zeros means nothing');
  const narrow = input(); Object.assign(narrow.assumptions.b_per_month, { low: 5.5, high: 7 });
  assert.deepEqual(score(narrow, items).map((x) => x.rank_holds), [true, true]);
});

test('items: an assumption named in an item is read and tested like one in a row', () => {
  const i = input(); i.assumptions.breaks = { value: 0.5, source: 'operator estimate', low: 0.01, high: 0.6 };
  const items = [{ id: 'pin-b', protects: ['b'], p_regression: '$breaks', share_of_period_broken: 1 }, { id: 'c-under', moves: [{ journey: 'c', set: { minutes_with: 30 } }] }];
  const s = score(i, items); // 120 x 0.5 = 60 against 50
  assert.deepEqual([s[0].id, s[0].value], ['pin-b', 50]);
  assert.ok(s[0].flips_on.includes('breaks'));
  assert.throws(() => score(i, [{ id: 'x', protects: ['b'], p_regression: '$nope' }]), /item x: names assumption "nope"/);
});

test('an unknown assumption, journey or reference is refused, and the printed table carries no money', () => {
  assert.throws(() => compute({ ...input(), rows: [row({ frequency: '$nope' })] }), /"nope", which is not declared/);
  assert.throws(() => score(input(), [{ id: 'i', moves: [{ journey: 'zz', set: {} }] }]), /journey "zz" is not in rows/);
  const dir = mkdtempSync(join(tmpdir(), 'ledger-'));
  try {
    writeFileSync(join(dir, 'i.json'), JSON.stringify(input()));
    const r = spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/ledger.mjs', import.meta.url)), '--inputs', join(dir, 'i.json'), '--json'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.equal('unit' in JSON.parse(r.stdout), false);
    assert.equal(spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/ledger.mjs', import.meta.url))], { encoding: 'utf8' }).status, 2);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
