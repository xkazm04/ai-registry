import test from 'node:test';
import assert from 'node:assert/strict';
import * as V from '../assets/driver/verdict.mjs';

test('a script that asserts nothing is not a pass', () => {
  assert.deepEqual(V.verdictOf(V.newJournal('r')), { verdict: 'not_evaluated', exit: 3 });
});

test('a precondition that does not hold ends the run as not evaluated', () => {
  const j = V.newJournal('r');
  V.expect(j, 'earlier check', true);
  assert.throws(() => V.precondition(j, 'signed out', false), V.NotEvaluated);
  j.notEvaluated = 'signed out';
  assert.equal(V.verdictOf(j).exit, 3);
});

test('a failed check is a finding even when a later precondition fails', () => {
  const j = V.newJournal('r');
  V.expect(j, 'x', 0);
  j.notEvaluated = 'later';
  assert.equal(V.verdictOf(j).exit, 2);
  j.error = 'boom';
  assert.equal(V.verdictOf(j).exit, 1);
});

test('a promise is not a truthy check', () => {
  const j = V.newJournal('r');
  assert.throws(() => V.expect(j, 'x', Promise.resolve(false)), /await/);
  assert.equal(j.checks.length, 0);
});

test('an error status is refused unless it is the case under test', () => {
  assert.throws(() => V.assertStatus(401, 'get /x'), /401/);
  assert.equal(V.assertStatus(401, 'get /x', [401]), 401);
  assert.equal(V.assertStatus(204, 'get /x'), 204);
});

test('an earlier arm is never overwritten', () => {
  assert.equal(V.freeRunName(new Set(), 'arm'), 'arm');
  assert.equal(V.freeRunName(new Set(['arm', 'arm-2']), 'arm'), 'arm-3');
});
