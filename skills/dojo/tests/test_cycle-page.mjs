// The page a parked cycle hands to a person. Builtins only, no runner.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { challengerLeft, cyclePage } from '../tools/cycle-page.mjs';

const TOOL = fileURLToPath(new URL('../tools/cycle-page.mjs', import.meta.url));
const pair = (id, over = {}) => ({ id, scene: `s-${id}`, seed: 7, baseline: { file: `pairs/${id}-b.png`, kind: 'image' }, challenger: { file: `pairs/${id}-c.png`, kind: 'image' }, judge_pick: 'baseline', reason: 'sharper hands', ...over });
const cycle = (pairs) => ({ version: 1, id: 'c1', dimension: 'light', subject: 'x', status: 'awaiting-gate', improvements: [{ id: 'i1', claim: 'when X, do Y', baseline_recipe: 'b', challenger_recipe: 'c', pairs }] });

test('order is scrambled per pair, and arm names and picks appear only inside a folded note', () => {
  const ids = Array.from({ length: 24 }, (_, i) => `p${i}`);
  const lefts = ids.filter((id) => challengerLeft('c1', 'i1', id));
  assert.ok(lefts.length > 4 && lefts.length < 20, `${lefts.length} of 24 on the left`);
  const html = cyclePage(cycle(ids.map((id) => pair(id))));
  const open = html.replace(/<details>.*?<\/details>/gs, '').replace(/(src|poster)="[^"]*"/g, '');
  assert.doesNotMatch(open, /challenger|baseline|sharper hands|when X/i);
  const id = lefts[0];
  assert.ok(html.indexOf(`pairs/${id}-c.png`) < html.indexOf(`pairs/${id}-b.png`));
});

test('a missing render is named, a silent judge is not a tie, and nothing in the cycle is removed', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'dojo-page-'));
  try {
    mkdirSync(path.join(dir, 'pairs'));
    writeFileSync(path.join(dir, 'pairs', 'a-b.png'), 'x');
    writeFileSync(path.join(dir, 'cycle.json'), `\uFEFF${JSON.stringify(cycle([pair('a', { judge_pick: undefined, reason: undefined, gemini_error: '503' })]))}`);
    const out = execFileSync(process.execPath, [TOOL, dir], { encoding: 'utf8' }).trim();
    const html = readFileSync(out, 'utf8');
    assert.match(html, /not on disk: pairs\/a-c\.png/);
    assert.match(html, /Judge: none; second judge did not answer/);
    assert.deepEqual(readdirSync(dir).sort(), ['compare.html', 'cycle.json', 'pairs']);
    assert.ok(existsSync(path.join(dir, 'pairs', 'a-b.png')));
    assert.equal(spawnSync(process.execPath, [TOOL, path.join(dir, 'pairs')]).status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
