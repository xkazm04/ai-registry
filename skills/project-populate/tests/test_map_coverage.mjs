// node --test skills/project-populate/tests/test_map_coverage.mjs
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { measure, mappable, DOC_FLOOR } from '../scripts/map-coverage.mjs';

const SCRIPT = fileURLToPath(new URL('../scripts/map-coverage.mjs', import.meta.url));
const made = [];
after(() => { for (const d of made) fs.rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); });

const src = (n, dir = 'src/a') => Array.from({ length: n }, (_, i) => `${dir}/f${i}.ts`);
const ctx = (name, paths, extra = {}) => ({ id: `id-${name}`, name, file_paths: JSON.stringify(paths), ...extra });

test('coverage counts distinct mapped source files, not path slots', () => {
  const tracked = [...src(20), ...src(20, 'src/b'), 'README.md', 'locales/en.json'];
  const r = measure([ctx('one', src(20)), ctx('two', src(10))], tracked);
  assert.equal(r.files, 40);
  assert.equal(r.mapped, 20);
  assert.equal(r.percent, 50);
  assert.deepEqual(r.unmappedDirs, [{ dir: 'src/b', files: 20 }]);
});

test('vendored, hidden and locale trees are not source, in any segment', () => {
  const { files } = mappable([...src(20), 'pkg/node_modules/x.js', '.github/a.js', 'src/locales/en.ts', '.eslintrc.js']);
  assert.equal(files.length, 21);
  assert.ok(files.includes('.eslintrc.js'), 'a dotfile is a file, not a hidden directory');
});

test('a documentation-first repo counts its documents; a code repo does not', () => {
  assert.equal(mappable(['governance.yaml', 'docs/a.md', 'server.js']).files.length, 3);
  assert.equal(mappable([...src(DOC_FLOOR), 'docs/a.md']).files.length, DOC_FLOOR);
});

test('same-named contexts are flagged by whether their files differ', () => {
  const same = measure([ctx('core', ['src/a/f0.ts']), ctx('core', ['src/a/f0.ts'])], src(20));
  assert.equal(same.twins[0].differ, false);
  const split = measure([ctx('core', ['src/a/f0.ts']), ctx('core', ['src/a/f1.ts'])], src(20));
  assert.equal(split.twins[0].differ, true);
});

test('a husk owns nothing alone; a pinned context is never one', () => {
  const r = measure([ctx('old', src(2)), ctx('new', src(3)), ctx('kept', src(2), { pinned: true })], src(20));
  assert.deepEqual(r.husks.map((h) => h.name), ['old']);
});

test('windows separators and array-shaped paths are read', () => {
  const r = measure([{ name: 'x', file_paths: ['src\\a\\f0.ts'] }], src(20));
  assert.equal(r.mapped, 1);
});

test('cli: measures a real git tree, and exits 2 on an error body', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'map-coverage-')); made.push(dir);
  // Ambient GIT_* (a hook runs this suite with GIT_DIR set) would point git at the caller's repo.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const git = (...a) => execFileSync('git', a, { cwd: dir, env, stdio: 'ignore' });
  git('init');
  fs.mkdirSync(path.join(dir, 'src'));
  for (let i = 0; i < 20; i++) fs.writeFileSync(path.join(dir, 'src', `f${i}.ts`), '');
  git('add', '.');
  const body = path.join(dir, 'contexts.json');
  fs.writeFileSync(body, JSON.stringify([ctx('one', ['src/f0.ts', 'src/f1.ts'])]));
  const ok = spawnSync(process.execPath, [SCRIPT, body, '--root', dir], { env, encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /mapped 2 of 20 tracked source files \(10%\)/);
  fs.writeFileSync(body, JSON.stringify({ error: 'the last context scan was refused' }));
  const bad = spawnSync(process.execPath, [SCRIPT, body, '--root', dir], { env, encoding: 'utf8' });
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /holds no context list/);
});
