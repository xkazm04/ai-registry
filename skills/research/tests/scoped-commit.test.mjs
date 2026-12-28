import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'scoped-commit.mjs');

// A fixture repo must never inherit the caller's GIT_DIR (a hook exports it).
function repo(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scoped-commit-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const cfg = path.join(dir, 'gitconfig');
  fs.writeFileSync(cfg, '[user]\n\tname = t\n\temail = t@example.invalid\n[core]\n\tautocrlf = false\n');
  env.GIT_CONFIG_GLOBAL = cfg;
  env.GIT_CONFIG_NOSYSTEM = '1';
  const root = path.join(dir, 'r');
  fs.mkdirSync(root);
  const git = (...a) => {
    const r = spawnSync('git', a, { cwd: root, env, encoding: 'utf8' });
    assert.equal(r.status, 0, `git ${a.join(' ')}: ${r.stderr}`);
    return r.stdout;
  };
  const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
  git('init', '-q');
  write('shared.md', 'top\nmiddle\nbottom\n');
  write('mine.txt', 'one\n');
  write('sib.txt', 'one\n');
  git('add', '-A');
  git('commit', '-qm', 'base');
  const msg = path.join(dir, 'msg.txt');
  fs.writeFileSync(msg, "it's a message with `ticks`\n");
  const scoped = (...a) => spawnSync(process.execPath, [SCRIPT, '--message-file', msg, ...a], { cwd: root, env, encoding: 'utf8' });
  return { dir, root, git, write, scoped };
}

test('a sibling\'s staged file stays staged and out of the commit', (t) => {
  const { git, write, scoped } = repo(t);
  write('sib.txt', 'two\n');
  git('add', 'sib.txt');
  write('mine.txt', 'two\n');
  write('app/[slug]/new.txt', 'new\n');
  const r = scoped('--path', 'mine.txt', '--path', 'app/[slug]/new.txt');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(git('show', '--name-only', '--format=', 'HEAD').trim().split('\n').sort(), ['app/[slug]/new.txt', 'mine.txt']);
  assert.equal(git('status', '--porcelain'), 'M  sib.txt\n');
  assert.equal(git('log', '-1', '--format=%s').trim(), "it's a message with `ticks`");
});

test('--from-head commits only my hunk and leaves the sibling\'s in the working copy', (t) => {
  const { dir, git, write, scoped } = repo(t);
  write('shared.md', 'top SIBLING\nmiddle\nbottom MINE\n');
  const mine = path.join(dir, 'mine.md');
  fs.writeFileSync(mine, 'top\nmiddle\nbottom MINE\n');
  const r = scoped('--from-head', `shared.md=${mine}`);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(git('show', 'HEAD:shared.md'), 'top\nmiddle\nbottom MINE\n');
  // Only the sibling's line is pending, and nothing reads as a staged reversal.
  assert.equal(git('diff', '--cached', '--name-only'), '');
  assert.match(git('diff', '-U0'), /-top\n\+top SIBLING\n$/);
});

test('a deletion commits, and the shared index follows', (t) => {
  const { root, git, scoped } = repo(t);
  fs.rmSync(path.join(root, 'mine.txt'));
  assert.equal(scoped('--path', 'mine.txt').status, 0);
  assert.equal(git('status', '--porcelain'), '');
});

test('content someone staged in a named path is left alone and reported', (t) => {
  const { git, write, scoped } = repo(t);
  write('mine.txt', 'staged by a sibling\n');
  git('add', 'mine.txt');
  write('mine.txt', 'mine\n');
  const r = scoped('--path', 'mine.txt');
  assert.equal(r.status, 3);
  assert.equal(git('show', 'HEAD:mine.txt'), 'mine\n');
  assert.equal(git('show', ':mine.txt'), 'staged by a sibling\n');
});

test('refusals commit nothing', (t) => {
  const { dir, git, write, scoped } = repo(t);
  const head = git('rev-parse', 'HEAD');
  write('app/x.txt', 'x\n');
  assert.equal(scoped('--path', 'mine.txt').status, 1); // unchanged
  assert.equal(scoped('--path', 'app').status, 1); // a directory
  assert.equal(scoped('--from-head', `app/x.txt=${path.join(dir, 'msg.txt')}`).status, 1); // not in HEAD
  assert.equal(scoped().status, 1); // nothing named
  write('.git/hooks/pre-commit', '#!/bin/sh\nexit 1\n');
  fs.chmodSync(path.join(dir, 'r/.git/hooks/pre-commit'), 0o755);
  assert.equal(scoped('--path', 'app/x.txt').status, 2); // hook refused
  assert.equal(git('rev-parse', 'HEAD'), head);
});

test('a merge in progress is refused', (t) => {
  const { git, write, scoped } = repo(t);
  git('checkout', '-qb', 'other');
  write('sib.txt', 'other\n');
  git('commit', '-qam', 'other');
  git('checkout', '-q', '-');
  write('mine.txt', 'ours\n');
  git('commit', '-qam', 'ours');
  git('merge', '-q', '--no-commit', '--no-ff', 'other');
  write('mine.txt', 'more\n');
  assert.equal(scoped('--path', 'mine.txt').status, 1);
});
