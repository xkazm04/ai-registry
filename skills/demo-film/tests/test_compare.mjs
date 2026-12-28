// The page an operator picks a balance from. Builtins only, no render.
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { writeCompare } from '../tools/lib/compare.mjs';

const report = (balance, gates = 'pass') => JSON.stringify({ balance, durationS: 90, loudnessLUFS: -14.1, truePeakDbtp: -1.2, gates });

test('every cut in the folder is on the page in balance order, a failed one marked and kept', () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'film-compare-'));
  try {
    for (const [f, r] of [['a-led.mp4', report('led', ['true peak -0.8 dBTP > -1'])], ['a-overlay.mp4', report('overlay')], ['a sandwich.mp4', report('sandwich')]]) {
      writeFileSync(path.join(dir, f), 'v');
      writeFileSync(path.join(dir, `${f}.json`), r);
    }
    writeFileSync(path.join(dir, 'gone.mp4.json'), report('led'));
    const html = readFileSync(writeCompare(dir), 'utf8');
    assert.deepEqual([...html.matchAll(/<video src="([^"]+)"/g)].map((m) => m[1]), ['a-overlay.mp4', 'a%20sandwich.mp4', 'a-led.mp4']);
    assert.match(html, /gate failed: true peak -0\.8 dBTP &gt; -1/);
    assert.ok(existsSync(path.join(dir, 'a-led.mp4')));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
