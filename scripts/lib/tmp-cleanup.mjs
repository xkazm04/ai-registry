/**
 * tmp-cleanup - temp directories for tests that are removed when the test process exits.
 *
 * A test that calls `fs.mkdtempSync(os.tmpdir() ...)` and never removes it leaves one directory
 * per run: by 2026-11-16 the shift and backlog suites had left ~27,000 of them on a developer
 * machine (hygiene-disk's `temp-leak` rows). Each `node --test` file runs in its own process, so
 * one `exit` hook per process covers every directory the file made, including a directory a
 * failing test abandoned. Removal goes through safe-remove: git marks object files read-only,
 * and a junction inside a fixture is unlinked, never followed.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { removeTree } from './safe-remove.mjs';

const made = new Set();
let hooked = false;

export function tmpDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  made.add(dir);
  if (!hooked) {
    hooked = true;
    process.on('exit', () => { for (const d of made) { try { removeTree(d); } catch { /* best effort at exit */ } } });
  }
  return dir;
}
