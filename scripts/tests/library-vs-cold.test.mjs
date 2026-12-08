// library-vs-cold: the pairing and the totals, with a fake sender. No model is called.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TASKS, onOneModel, parseGrades, totals } from '../experiments/library-vs-cold.mjs';

const grades = (n, missed = []) => Array.from({ length: n }, (_, i) => ({ n: i + 1, covered: !missed.includes(i + 1) }));
// The rules the cold arm missed on 2026-08-23, as named in librarian/runs/2026-08-23-4.md.
const COLD_MISSES = { 'webhook-dedup': [2, 6], 'retry-storm': [2, 6], 'migration-boot': [3, 5, 6] };
const recorded = () => TASKS.map((t) => ({ id: t.id, cold: grades(7, COLD_MISSES[t.id]), lib: grades(7) }));

test('a retry never splits a pair across two models', async () => {
  const sent = [];
  const send = async (model, r) => { sent.push(`${model}:${r}`); return model === 'a' && r === 'lib' ? '' : `${model} answers ${r}`; };
  const got = await onOneModel(['a', 'b'], ['cold', 'lib'], send);
  assert.deepEqual(got, { model: 'b', values: ['b answers cold', 'b answers lib'] });
  assert.equal(sent.filter((s) => s === 'a:cold').length, 1, 'an arm that answered is not paid for again on the same model');
});

test('a pair no model completes is null, not an empty answer', async () => {
  assert.equal(await onOneModel(['a', 'b'], ['cold', 'lib'], async (m, r) => (r === 'cold' ? 'x' : '')), null);
  assert.equal(await onOneModel([], ['cold', 'lib'], async () => 'x'), null);
});

test('a grade is whole or missing', () => {
  assert.equal(parseGrades(`ok {"rules":${JSON.stringify(grades(2).reverse())}}`, 2)[0].n, 1, 'rubric order, not reply order');
  for (const bad of ['', 'no json', '{"rules":[]}', '{"rules":[{"n":1,"covered":true}]}', '{"rules":[{"n":1,"covered":"yes"},{"n":2,"covered":true}]}']) {
    assert.equal(parseGrades(bad, 2), null, bad);
  }
});

test('a missing grade leaves both totals and is counted', () => {
  const rows = recorded();
  rows[0].cold = null;
  const t = totals(TASKS, rows);
  assert.deepEqual(t.unusable, ['webhook-dedup']);
  assert.equal(t.task.n + t.treatment.n, 14);
  assert.equal(t.task.lib + t.treatment.lib, 14);
});

test('every rule has a basis, and one without is an error', () => {
  assert.doesNotThrow(() => totals(TASKS, recorded()));
  assert.throws(() => totals([{ id: 'x', rules: [{ text: 'r' }] }], []), /no basis/);
});

test('the 2026-08-23 result, split: the parts add up to 14/21 and 21/21', () => {
  const t = totals(TASKS, recorded());
  assert.deepEqual(t, { task: { n: 13, cold: 12, lib: 13 }, treatment: { n: 8, cold: 2, lib: 8 }, unusable: [] });
  assert.equal(t.task.cold + t.treatment.cold, 14);
});
