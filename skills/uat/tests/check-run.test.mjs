import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { audit, pathsIn } from '../scripts/check-run.mjs';

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'check-run.mjs');
const fsys = { exists: (f) => f === 'shots/a.png', lineCount: (f) => (f === 'src/a.ts' ? 50 : 0) };
const who = { character: 'petra', journey: 'shortlist' };
const finding = (o) => ({
  id: 'P-1', ...who, cert_level: 'L1', type: 'trust', severity: 'major', title: 't', got: 'g',
  evidence: ['src/a.ts:42'], verdict: 'confirmed', resolution: 'open', ...o,
});
const cover = (level, verdict, states) => ({
  planned: [{ ...who, levels: [level] }],
  verdicts: verdict ? [{ ...who, level, ...verdict }] : [],
  criteria: states.map((s, i) => ({ ...who, level, criterion: `c${i}`, evidence: ['shots/a.png'], reason: 'needs a fixture', ...s })),
});
const bad = (findings, coverage) => audit({ findings, coverage }, fsys).bad;
const ok = cover('L2', { verdict: 'L2-pass' }, [{ state: 'pass' }]);

test('a complete record is clean and counted', () => {
  const r = audit({ findings: [finding()], coverage: cover('L1', { verdict: 'L1-pass' }, [{ state: 'pass' }, { state: 'not_evaluated' }]) }, fsys);
  assert.deepEqual(r.bad, []);
  assert.deepEqual(r.tally.L1, { pass: 1, fail: 0, not_evaluated: 1 });
  assert.equal(r.open.length, 1);
});

test('L2-pass over unevaluated criteria is refused; not_provoked never counts as a pass', () => {
  for (const state of ['not_evaluated', 'not_provoked', 'not_evaluable']) {
    assert.match(bad([], cover('L2', { verdict: 'L2-pass' }, [{ state: 'pass' }, { state }])).join(), /nobody evaluated/);
  }
});

test('a planned journey with no verdict, and a gap with no reason, are violations', () => {
  assert.match(bad([], cover('L2', null, [])).join(), /no verdict/);
  assert.match(bad([], cover('L2', { verdict: 'not-run' }, [])).join(), /not-run with no reason/);
  assert.match(bad([], cover('L2', { verdict: 'L2-conditional' }, [{ state: 'not_evaluated', reason: null }])).join(), /no reason/);
});

test('evidence has to resolve', () => {
  assert.match(bad([finding({ evidence: ['src/a.ts:99'] })], ok).join(), /file:line/);
  assert.match(bad([finding({ cert_level: 'L2', evidence: ['it looked wrong'] })], ok).join(), /no capture/);
  assert.deepEqual(bad([finding({ cert_level: 'L2', evidence: ['the badge says 0, shots/a.{png,text.txt}'] })], ok), []);
});

test('resolved needs live evidence and a ceiling; strengths carry no severity', () => {
  const msg = bad([finding({ resolution: 'resolved-verified' })], ok).join();
  assert.match(msg, /no ceiling/);
  assert.match(msg, /no live capture/);
  assert.deepEqual(bad([finding({ type: 'strength', severity: null, verdict: undefined, resolution: undefined })], ok), []);
  assert.match(bad([finding({ severity: 'P1' })], ok).join(), /severity is "P1"/);
});

test('paths are read out of prose', () => {
  assert.deepEqual(pathsIn('see app/[slug]/page.tsx:12 now'), [{ file: 'app/[slug]/page.tsx', line: 12 }]);
  assert.deepEqual(pathsIn('l2/{amy,ben}.log says so').map((p) => p.file), ['l2/amy.log', 'l2/ben.log']);
  assert.deepEqual(pathsIn('shots/a.{png,text.txt}').map((p) => p.file), ['shots/a.png', 'shots/a.text.txt']);
});

test('assemble merges the walkers and refuses to replace a findings.json', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-run-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(path.join(dir, 'a.ts'), 'x\n'.repeat(60));
  for (const c of ['petra', 'jana']) {
    fs.writeFileSync(path.join(dir, `${c}--shortlist.findings.json`), JSON.stringify([finding({ id: `${c}-1`, character: c, evidence: ['a.ts:42'] })]));
    fs.writeFileSync(path.join(dir, `${c}--shortlist.coverage.json`), JSON.stringify({
      planned: [{ character: c, journey: 'shortlist', levels: ['L1'] }],
      verdicts: [{ character: c, journey: 'shortlist', level: 'L1', verdict: 'L1-conditional' }],
      criteria: [{ character: c, journey: 'shortlist', level: 'L1', criterion: 'k', state: 'fail', evidence: ['a.ts:42'] }],
    }));
  }
  fs.writeFileSync(path.join(dir, 'coverage.json'), JSON.stringify({
    planned: ['petra', 'jana', 'silent'].map((character) => ({ character, journey: 'shortlist', levels: ['L1'] })),
  }));
  const go = () => spawnSync(process.execPath, [SCRIPT, dir, '--assemble'], { encoding: 'utf8' });
  const first = go();
  assert.equal(first.status, 1, first.stdout + first.stderr);
  assert.equal(first.stdout.match(/VIOLATION/g).length, 1);
  assert.match(first.stdout, /silent x shortlist L1: planned, no verdict/); // the walker that never reported
  assert.match(first.stdout, /L1: 2 of 2 criteria evaluated/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'findings.json'), 'utf8')).length, 2);
  assert.equal(go().status, 2);
});
