// Tests for scripts/hygiene-disk.mjs - the disk lane's rules, and its git facts on real
// throwaway repositories (never the fleet's). Builtins only.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { classifyCheckout, classifyPlain, classifyTemp, leakFamilies, checkoutFacts, scratchRootOf, BUILD_OUTPUT, scan, reclassify, renderMarkdown, modelWaste, buildRepos } from '../hygiene-disk.mjs';

// Fixture git never sees a hook's GIT_DIR (2026-09-19: fixtures wrote into real repositories).
const ENV = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t.invalid', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t.invalid' };
const g = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

function repos() {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  const home = path.join(base, 'home');
  fs.mkdirSync(home);
  g(home, 'init', '-q', '-b', 'main');
  fs.writeFileSync(path.join(home, 'a.txt'), 'one\n');
  g(home, 'add', 'a.txt');
  g(home, 'commit', '-q', '-m', 'one');
  const clone = path.join(base, 'cn1-home');
  execFileSync('git', ['clone', '-q', home, clone], { env: ENV, stdio: 'ignore' });
  const homes = [{ slug: 'home', path: home, keys: [home.toLowerCase().replace(/\\/g, '/')] }];
  return { base, home, clone, homes, cleanup: () => fs.rmSync(base, { recursive: true, force: true }) };
}

test('classifyCheckout: live is hands-off, hyg is the operator, WIP and unlanded stay, landed+clean goes', () => {
  const ok = { name: 'cn1-kp', ageH: 30, dirtyOther: [], headLanded: true };
  assert.equal(classifyCheckout({ ...ok, ageH: 2 }).class, 'hands-off');
  assert.equal(classifyCheckout({ ...ok, name: 'hyg-ascent-pr23' }).kind, 'scratch-hyg-worktree');
  assert.equal(classifyCheckout({ ...ok, dirtyOther: ['src/x.ts'] }).kind, 'scratch-wip');
  assert.equal(classifyCheckout({ ...ok, headLanded: false }).kind, 'scratch-unlanded');
  assert.equal(classifyCheckout({ ...ok, headLanded: null }).class, 'operator', 'unknown is not landed');
  assert.equal(classifyCheckout(ok).kind, 'remove-scratch-checkout');
});

test('build-output names seen in the scratch root on 2026-10-15 match; ordinary names do not', () => {
  for (const n of ['cn116-target', 'cn93-tl-target', 'cargo-target-b68c', 'personas-cargo-target-2', 'personas-target-mesh-test', 'tgt-x', 'pumper-ctrl-target', 'node_modules']) assert.ok(BUILD_OUTPUT.test(n), n);
  for (const n of ['cn198-tl', 'targeting-notes', 'fix-sys', 'integ', 'bm-ctx']) assert.ok(!BUILD_OUTPUT.test(n), n);
  assert.equal(classifyPlain({ name: 'cn116-target', ageH: 30 }).kind, 'remove-build-output');
  assert.equal(classifyPlain({ name: 'cn116-target', ageH: 3 }), null, 'a live build is never touched');
  assert.equal(classifyPlain({ name: 'tmp-sec', ageH: 30 * 24 }).kind, 'scratch-dir', 'unknown content goes to the operator');
  assert.equal(classifyPlain({ name: 'tmp-sec', ageH: 3 * 24 }), null);
});

test('classifyTemp: 7 days, or 2 days and 100 MB', () => {
  assert.equal(classifyTemp({ ageH: 8 * 24, bytes: 10 }).kind, 'remove-temp');
  assert.equal(classifyTemp({ ageH: 50, bytes: 200e6 }).kind, 'remove-temp');
  assert.equal(classifyTemp({ ageH: 50, bytes: 1e6 }), null);
  assert.equal(classifyTemp({ ageH: 20, bytes: 5e9 }), null, 'a fresh big dir is somebody\'s live work');
});

test('classifyTemp honours --idle-hours: nothing written inside the floor is removable', () => {
  // The header's hands-off rule binds every area; the temp lane hard-coded its own 48 h.
  assert.equal(classifyTemp({ ageH: 50, bytes: 200e6 }, { tempDays: 7, idleH: 72 }), null);
  assert.equal(classifyTemp({ ageH: 8 * 24, bytes: 10 }, { tempDays: 7, idleH: 200 }), null);
  assert.equal(classifyTemp({ ageH: 80, bytes: 200e6 }, { tempDays: 7, idleH: 72 })?.kind, 'remove-temp');
});

test('leakFamilies folds ids and counters into one family per leaking suite', () => {
  // fs.mkdtemp(prefix) appends six random [A-Za-z0-9] directly to the prefix
  const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const rnd = () => Array.from({ length: 6 }, () => AL[Math.floor(Math.random() * AL.length)]).join('');
  const names = [];
  for (let i = 0; i < 250; i++) names.push(`pumper-server-e2e${rnd()}`);
  for (let i = 0; i < 30; i++) names.push(`kp-analyze-run-test${rnd()}`);
  const fam = leakFamilies(names, 200);
  assert.equal(fam.length, 1);
  assert.equal(fam[0][1], 250);
  assert.equal(leakFamilies(names, 20).length, 2);
});

test('scratchRootOf is `t` at the root of the fleet drive', () => {
  assert.equal(scratchRootOf(path.join(path.parse(os.homedir()).root, 'Users', 'x')), path.join(path.parse(os.homedir()).root, 't'));
});

test('checkoutFacts: a clean clone is landed; an unpushed commit is not, until its patch is in the home repo', () => {
  const r = repos();
  try {
    let f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, true, f.why);
    assert.deepEqual(f.dirtyOther, []);
    fs.writeFileSync(path.join(r.clone, 'b.txt'), 'work\n');
    g(r.clone, 'add', 'b.txt');
    g(r.clone, 'commit', '-q', '-m', 'unpushed work');
    f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, false, 'a commit only the clone holds');
    assert.match(f.why, /1 of 1 local commits not in home/);
    assert.equal(checkoutFacts(r.clone, []).headLanded, false, 'no home to check in: not landed');
    // the same change lands in the home repository under another sha (an apply flow, a cherry-pick)
    fs.writeFileSync(path.join(r.home, 'b.txt'), 'work\n');
    g(r.home, 'add', 'b.txt');
    g(r.home, 'commit', '-q', '-m', 'landed differently');
    f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, true, f.why);
    assert.match(f.why, /by patch-id/);
  } finally { r.cleanup(); }
});

test('checkoutFacts: a clone is landed only when EVERY local ref is, not just HEAD', () => {
  // Deleting a clone deletes all of its refs: a side branch or a stash holding unpushed
  // commits is lost even when HEAD sits on origin/main.
  const r = repos();
  try {
    g(r.clone, 'checkout', '-q', '-b', 'side');
    fs.writeFileSync(path.join(r.clone, 'side.txt'), 'side work\n');
    g(r.clone, 'add', 'side.txt');
    g(r.clone, 'commit', '-q', '-m', 'side work');
    g(r.clone, 'checkout', '-q', 'main');
    let f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, false, `a side branch with an unpushed commit: ${f.why}`);
    g(r.clone, 'branch', '-q', '-D', 'side');
    assert.equal(checkoutFacts(r.clone, r.homes).headLanded, true, 'nothing left but what origin has');
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'stashed\n');
    g(r.clone, 'stash', '-q');
    f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, false, `a stash is local work: ${f.why}`);
  } finally { r.cleanup(); }
});

// A bare origin, a seed clone that gave it `main`, and the scratch clone under test.
function bareRepos() {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  const origin = path.join(base, 'origin.git');
  execFileSync('git', ['init', '-q', '--bare', '-b', 'main', origin], { env: ENV, stdio: 'ignore' });
  const seed = path.join(base, 'seed');
  execFileSync('git', ['clone', '-q', origin, seed], { env: ENV, stdio: 'ignore' });
  g(seed, 'checkout', '-q', '-b', 'main');
  fs.writeFileSync(path.join(seed, 'a.txt'), 'one\n');
  g(seed, 'add', 'a.txt');
  g(seed, 'commit', '-q', '-m', 'one');
  g(seed, 'push', '-q', 'origin', 'main');
  const clone = path.join(base, 'cn2-origin');
  execFileSync('git', ['clone', '-q', origin, clone], { env: ENV, stdio: 'ignore' });
  const commit = (dir, file, text) => { fs.writeFileSync(path.join(dir, file), text); g(dir, 'add', file); g(dir, 'commit', '-q', '-m', `add ${file}`); };
  return { base, origin, seed, clone, commit, cleanup: () => fs.rmSync(base, { recursive: true, force: true }) };
}

test('checkoutFacts: work on a remote-tracking ref alone is unverified without network, not landed', () => {
  // The lane never fetches, so origin/feature in a clone can name a branch the server deleted
  // (PR closed unmerged). rev-list --not --remotes read that as landed and the clone, holding
  // the only copy, was a mechanical delete.
  const r = bareRepos();
  try {
    g(r.clone, 'checkout', '-q', '-b', 'feature');
    r.commit(r.clone, 'f.txt', 'feature work\n');
    g(r.clone, 'push', '-q', 'origin', 'feature');
    g(r.clone, 'checkout', '-q', 'main');
    // the server drops the branch (PR closed unmerged); the clone's origin/feature stays
    g(r.origin, 'update-ref', '-d', 'refs/heads/feature');
    assert.ok(g(r.clone, 'rev-parse', '--verify', 'refs/remotes/origin/feature'), 'the stale remote-tracking ref is still there');
    const f = checkoutFacts(r.clone, []);
    assert.notEqual(f.headLanded, true, f.why);
    assert.match(f.why, /landed only on remote-tracking refs \(unverified without network\)/);
    assert.equal(classifyCheckout({ name: 'cn2-origin', ageH: 30, ...f }).class, 'operator', 'an operator row, not a mechanical delete');
    // a side branch pushed and checked out is the same work and the same answer
    g(r.clone, 'checkout', '-q', 'feature');
    assert.notEqual(checkoutFacts(r.clone, []).headLanded, true);
  } finally { r.cleanup(); }
});

test('checkoutFacts: remote-only work stays mechanical when it is provably elsewhere without network', () => {
  const r = bareRepos();
  try {
    // control: the work merged into the origin's default branch and was fetched
    g(r.clone, 'checkout', '-q', '-b', 'feature');
    r.commit(r.clone, 'f.txt', 'feature work\n');
    g(r.clone, 'push', '-q', 'origin', 'feature');
    g(r.clone, 'checkout', '-q', 'main');
    g(r.clone, 'merge', '-q', '--ff-only', 'feature');
    g(r.clone, 'push', '-q', 'origin', 'main');
    g(r.origin, 'update-ref', '-d', 'refs/heads/feature');
    g(r.clone, 'branch', '-q', '-D', 'feature');
    let f = checkoutFacts(r.clone, []);
    assert.equal(f.headLanded, true, f.why);
    assert.match(f.why, /origin\/main/);
    assert.equal(classifyCheckout({ name: 'cn2-origin', ageH: 30, ...f }).kind, 'remove-scratch-checkout');
    // the same change sitting in a fleet home on this machine under another sha is also proof
    g(r.clone, 'checkout', '-q', '-b', 'second');
    r.commit(r.clone, 's.txt', 'second work\n');
    g(r.clone, 'push', '-q', 'origin', 'second');
    g(r.clone, 'checkout', '-q', 'main');
    g(r.origin, 'update-ref', '-d', 'refs/heads/second');
    const fleetHome = path.join(r.base, 'fleet-home');
    execFileSync('git', ['clone', '-q', r.origin, fleetHome], { env: ENV, stdio: 'ignore' });
    r.commit(fleetHome, 's.txt', 'second work\n');
    const homes = [{ slug: 'fleet', path: fleetHome, keys: [r.origin.toLowerCase().replace(/\\/g, '/').replace(/\.git$/, '')] }];
    f = checkoutFacts(r.clone, []);
    assert.notEqual(f.headLanded, true, 'no home: the deleted branch is unverified');
    f = checkoutFacts(r.clone, homes);
    assert.equal(f.headLanded, true, f.why);
    assert.match(f.why, /by patch-id/);
  } finally { r.cleanup(); }
});

test('checkoutFacts: install noise is not work; a real untracked or modified file is', () => {
  const r = repos();
  try {
    // as in the systedo clones: .husky is tracked, the installer drops untracked hook shims into it
    fs.mkdirSync(path.join(r.clone, '.husky'));
    fs.writeFileSync(path.join(r.clone, '.husky', 'pre-commit'), 'tracked hook');
    g(r.clone, 'add', '.husky/pre-commit');
    g(r.clone, 'commit', '-q', '-m', 'hooks');
    g(r.clone, 'push', '-q', 'origin', 'HEAD:hooks');
    g(r.home, 'merge', '-q', '--ff-only', 'hooks'); // merged on the server's default branch ...
    g(r.clone, 'fetch', '-q', 'origin'); // ... and fetched, so still landed
    fs.writeFileSync(path.join(r.clone, 'next-env.d.ts'), 'generated');
    fs.writeFileSync(path.join(r.clone, '.husky', 'commit-msg'), 'shim');
    fs.writeFileSync(path.join(r.clone, 'grep.exe.stackdump'), 'crash'); // C:/t/dp-* 2026-10-21
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, []);
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'one\r\n'); // line-ending-only change
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, []);
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'two\n');
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, ['a.txt']);
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'one\n');
    fs.writeFileSync(path.join(r.clone, 'notes.md'), 'mine');
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, ['notes.md']);
  } finally { r.cleanup(); }
});

test('checkoutFacts: staged work is work - a staged new file or edit keeps the clone, a staged line-ending change does not', () => {
  // `git diff` alone compares the tree to the INDEX, so `git add`ed work read as clean and a
  // landed clone holding it was a mechanical delete.
  const r = repos();
  try {
    fs.writeFileSync(path.join(r.clone, 'staged.txt'), 'staged only\n');
    g(r.clone, 'add', 'staged.txt');
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, ['staged.txt'], 'a staged new file');
    g(r.clone, 'rm', '-q', '--cached', 'staged.txt');
    fs.rmSync(path.join(r.clone, 'staged.txt'));
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'two\n');
    g(r.clone, 'add', 'a.txt');
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, ['a.txt'], 'a staged edit');
    g(r.clone, 'config', 'core.autocrlf', 'false'); // or `add` normalises the CR away and this proves nothing
    fs.writeFileSync(path.join(r.clone, 'a.txt'), 'one\r\n');
    g(r.clone, 'add', 'a.txt');
    assert.equal(g(r.clone, 'diff', '--cached', '--name-only'), 'a.txt', 'the CR is really staged');
    assert.deepEqual(checkoutFacts(r.clone, r.homes).dirtyOther, [], 'a staged line-ending-only change is still noise');
  } finally { r.cleanup(); }
});

test('checkoutFacts: only a line ending is noise - whitespace that can carry meaning keeps the checkout', () => {
  // The diff ignored ALL whitespace, so every `kept` edit below but the last read as clean, and
  // a landed, idle clone holding the only copy of it was a mechanical delete.
  const r = repos();
  try {
    const base = {
      'pay.py': 'if ok:\n    log()\n    charge()\n',
      'join.js': 'const s = a.join(", ");\n',
      'ci.yml': 'on:\n  push:\n    jobs: x\n',
      'notes.md': 'one\ntwo\n',
    };
    for (const [f, body] of Object.entries(base)) fs.writeFileSync(path.join(r.home, f), body);
    g(r.home, 'add', ...Object.keys(base));
    g(r.home, 'commit', '-q', '-m', 'base');
    g(r.clone, 'config', 'core.autocrlf', 'false');
    g(r.clone, 'pull', '-q', '--ff-only');
    const kindWith = (f, body) => {
      fs.writeFileSync(path.join(r.clone, f), body);
      assert.match(g(r.clone, 'status', '--porcelain'), new RegExp(f), `${f}: git sees the edit at all`);
      const facts = checkoutFacts(r.clone, r.homes);
      fs.writeFileSync(path.join(r.clone, f), base[f]);
      return classifyCheckout({ name: 'cn1-home', ageH: 30, ...facts }).kind;
    };
    const reindent = 'if ok:\n    log()\ncharge()\n';
    const kept = [
      ['a Python call moved out of its if', 'pay.py', reindent],
      ['a space inside a string', 'join.js', 'const s = a.join(",");\n'],
      ['a YAML key moved out of its parent', 'ci.yml', 'on:\n  push:\n  jobs: x\n'],
      ['trailing spaces, a hard break in Markdown', 'notes.md', 'one  \ntwo\n'],
      ['a real edit', 'pay.py', 'if ok:\n    log()\n    refund()\n'],
    ];
    const crlf = (s) => s.replace(/\n/g, '\r\n');
    assert.deepEqual(kept.filter(([, f, body]) => kindWith(f, body) !== 'scratch-wip').map(([what]) => what), [], 'edits that would be deleted');
    for (const f of Object.keys(base)) assert.equal(kindWith(f, crlf(base[f])), 'remove-scratch-checkout', `${f}: CRLF only`);
    fs.writeFileSync(path.join(r.clone, 'notes.md'), crlf(base['notes.md']));
    assert.equal(kindWith('pay.py', crlf(reindent)), 'scratch-wip', 'line-ending noise does not cover a re-indent');
  } finally { r.cleanup(); }
});

test('checkoutFacts: a commit is landed by patch-id only when its whitespace landed too', () => {
  // `patch-id --stable` strips whitespace: a local commit whose call sits inside the `if` matched a
  // home commit that added the same call outside it, and the clone with the only right copy was landed.
  const r = repos();
  try {
    for (const d of [r.home, r.clone]) g(d, 'config', 'core.autocrlf', 'false');
    const commit = (dir, body, msg) => { fs.writeFileSync(path.join(dir, 'pay.py'), body); g(dir, 'add', 'pay.py'); g(dir, 'commit', '-q', '-m', msg); };
    // blank lines end the context: output trimmed before hashing would never match its own copy
    const body = (call) => `if ok:\n    log()\n${call}\n\n\nend()\n`;
    commit(r.home, 'if ok:\n    log()\n\n\nend()\n', 'base');
    g(r.clone, 'pull', '-q', '--ff-only');
    commit(r.clone, body('    charge()'), 'inside the if');
    commit(r.home, body('charge()'), 'outside the if');
    let f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, false, f.why);
    // control: the same change under another sha is still landed, with its last context line blank
    g(r.home, 'reset', '-q', '--hard', 'HEAD~1');
    commit(r.home, 'if ok:\n    log()\n    charge()\n\n\nend()\n', 'landed differently');
    f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, true, f.why);
    assert.match(f.why, /by patch-id/);
    commit(r.clone, 'if ok:\n    log()\n    charge()\n\n\nend()\n\n', 'a blank last line');
    commit(r.home, 'if ok:\n    log()\n    charge()\n\n\nend()\n\n', 'the same, landed');
    commit(r.home, 'x\n', 'later work');
    f = checkoutFacts(r.clone, r.homes);
    assert.equal(f.headLanded, true, `a patch that ends in a blank line: ${f.why}`);
  } finally { r.cleanup(); }
});

test('scan: a checkout in the temp dir gets the checkout rules, not the temp age rule', () => {
  // Workers and fixtures put worktrees and clones straight into the user temp dir
  // (hygiene-scan's ownerOf calls them `temp`). Age alone made one with WIP a mechanical delete.
  const r = repos();
  try {
    const tmp = path.join(r.base, 'tmp');
    const home = path.join(r.base, 'userhome');
    fs.mkdirSync(tmp); fs.mkdirSync(home);
    const wip = path.join(tmp, 'wt-wip');
    const landed = path.join(tmp, 'cn-landed');
    for (const d of [wip, landed]) execFileSync('git', ['clone', '-q', r.home, d], { env: ENV, stdio: 'ignore' });
    fs.writeFileSync(path.join(wip, 'notes.md'), 'only copy\n');
    fs.mkdirSync(path.join(tmp, 'plain-old'));
    fs.writeFileSync(path.join(tmp, 'plain-old', 'x.bin'), 'x');
    const rows = scan({ fleet: { projects: {} }, idleH: 24, tempDays: 7, scratch: path.join(r.base, 'no-scratch'), tmp, home, now: Date.now() + 10 * 86400e3 });
    const by = Object.fromEntries(rows.map((x) => [path.basename(x.path), x]));
    assert.equal(by['wt-wip'].class, 'operator', JSON.stringify(by['wt-wip']));
    assert.equal(by['wt-wip'].kind, 'scratch-wip');
    assert.equal(by['cn-landed'].kind, 'remove-scratch-checkout', 'landed and clean: removable, with a HEAD to re-check at apply');
    assert.ok(by['cn-landed'].head);
    assert.equal(by['plain-old'].kind, 'remove-temp');
  } finally { r.cleanup(); }
});

test('a typo in a window or an unknown option refuses the run before anything is deleted', () => {
  // Number('24h') is NaN, every `age < NaN` is false, and the liveness floor was off; an
  // unknown flag (`--dry-run`) was ignored and the run deleted.
  const r = repos();
  try {
    const scratch = path.join(r.base, 'scratch');
    fs.mkdirSync(scratch);
    const fresh = path.join(scratch, 'cn9-home');
    execFileSync('git', ['clone', '-q', r.home, fresh], { env: ENV, stdio: 'ignore' }); // landed, clean, written seconds ago
    const SCRIPT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'hygiene-disk.mjs');
    for (const extra of [['--idle-hours', '24h'], ['--idle-hours', '-1'], ['--dry-run']]) {
      const res = spawnSync(process.execPath, [SCRIPT, '--scratch', scratch, '--out', path.join(r.base, 'out'), ...extra, '--reap', fresh], { env: ENV, encoding: 'utf8' });
      assert.equal(res.status, 2, `${extra.join(' ')}: ${res.stdout}${res.stderr}`);
      assert.match(res.stderr, new RegExp(extra[0]));
      assert.equal(fs.existsSync(fresh), true, `${extra.join(' ')} deleted the checkout`);
    }
    const ok = spawnSync(process.execPath, [SCRIPT, '--scratch', scratch, '--out', path.join(r.base, 'out'), '--idle-hours', '24', '--reap', fresh], { env: ENV, encoding: 'utf8' });
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(JSON.parse(ok.stdout.trim()).skipped, /scratch-live/, 'a valid floor keeps a fresh checkout');
  } finally { r.cleanup(); }
});

test('scan: a directory with no files is aged by its own times, never as infinitely old', () => {
  // measureTree ages a tree by its FILES; an empty (or links-only) directory had none, read as
  // "untouched Infinity h", and a dir created a second ago was a mechanical delete.
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  try {
    const tmp = path.join(base, 'tmp'), home = path.join(base, 'home'), scratch = path.join(base, 'scratch');
    for (const d of [tmp, home, scratch, path.join(tmp, 'fresh-empty', 'sub'), path.join(scratch, 'cn5-target')]) fs.mkdirSync(d, { recursive: true });
    const rows = scan({ fleet: { projects: {} }, idleH: 24, tempDays: 7, scratch, tmp, home });
    assert.deepEqual(rows.map((r) => `${r.kind} ${path.basename(r.path)}`), [], JSON.stringify(rows));
    const later = scan({ fleet: { projects: {} }, idleH: 24, tempDays: 7, scratch, tmp, home, now: Date.now() + 10 * 86400e3 });
    assert.deepEqual(later.map((r) => `${r.kind} ${path.basename(r.path)}`).sort(), ['remove-build-output cn5-target', 'remove-temp fresh-empty']);
    assert.ok(later.every((r) => Number.isFinite(r.ageH)), 'an age, not Infinity');
  } finally { fs.rmSync(base, { recursive: true, force: true }); }
});

test('--reap deletes the landed clone and the build output it names, keeps unpushed work, refuses outside the scratch root', () => {
  const r = repos();
  try {
    const scratch = path.join(r.base, 'scratch');
    fs.mkdirSync(scratch);
    const landed = path.join(scratch, 'cn7-home');
    const unpushed = path.join(scratch, 'cn8-home');
    for (const d of [landed, unpushed]) execFileSync('git', ['clone', '-q', r.home, d], { env: ENV, stdio: 'ignore' });
    fs.writeFileSync(path.join(unpushed, 'w.txt'), 'only here\n');
    g(unpushed, 'add', 'w.txt');
    g(unpushed, 'commit', '-q', '-m', 'only here');
    const target = path.join(scratch, 'cn7-target');
    fs.mkdirSync(path.join(target, 'debug'), { recursive: true });
    fs.writeFileSync(path.join(target, 'debug', 'x.rlib'), 'bin');
    const SCRIPT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'hygiene-disk.mjs');
    const out = execFileSync(process.execPath, [SCRIPT, '--scratch', scratch, '--out', path.join(r.base, 'out'), '--reap', landed, unpushed, target, r.home], { env: ENV, encoding: 'utf8' });
    const rows = Object.fromEntries(out.trim().split('\n').map((l) => JSON.parse(l)).map((x) => [path.basename(x.path), x]));
    assert.equal(rows['cn7-home'].done, true, JSON.stringify(rows['cn7-home']));
    assert.equal(fs.existsSync(landed), false);
    assert.equal(rows['cn8-home'].done, false);
    assert.match(rows['cn8-home'].skipped, /scratch-unlanded/);
    assert.equal(fs.existsSync(path.join(unpushed, 'w.txt')), true, 'unpushed work survives');
    assert.equal(rows['cn7-target'].done, true);
    assert.equal(fs.existsSync(target), false);
    assert.match(rows.home.skipped, /not a top-level entry of the scratch root/);
    assert.equal(fs.existsSync(path.join(r.home, 'a.txt')), true);
    assert.equal(fs.readFileSync(path.join(r.base, 'out', 'disk-applied.jsonl'), 'utf8').trim().split('\n').length, 4);
  } finally { r.cleanup(); }
});

test('checkoutFacts: a worktree is landed only when its HEAD is on another ref of its repository', () => {
  const r = repos();
  try {
    const wt = path.join(r.base, 'wt');
    g(r.home, 'worktree', 'add', '-q', '-b', 'feature', wt);
    let f = checkoutFacts(wt, r.homes);
    assert.equal(f.headLanded, true, 'branch tip equals main');
    assert.equal(path.resolve(f.mainRepo).toLowerCase(), path.resolve(r.home).toLowerCase());
    fs.writeFileSync(path.join(wt, 'c.txt'), 'feature work\n');
    g(wt, 'add', 'c.txt');
    g(wt, 'commit', '-q', '-m', 'feature work');
    f = checkoutFacts(wt, r.homes);
    assert.equal(f.headLanded, false, 'its own branch is the only holder');
    g(r.home, 'merge', '-q', '--ff-only', 'feature');
    assert.equal(checkoutFacts(wt, r.homes).headLanded, true, 'merged into main');
  } finally { r.cleanup(); }
});

test('--apply re-checks that a plain row is still not a checkout before deleting it', () => {
  // The scan routes anything with a .git to the checkout rules; --apply's re-classification of
  // build-output and temp rows checked only age, so a clone or worktree made at that path
  // between scan and apply was deleted as build output.
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  try {
    const later = Date.now() + 10 * 86400e3;
    const rows = [
      { area: 'build', kind: 'remove-build-output', name: 'pumper-target' },
      { area: 'scratch', kind: 'remove-build-output', name: 'cn5-target' },
      { area: 'temp', kind: 'remove-temp', name: 'wt-xyz' },
      { area: 'temp', kind: 'remove-session-temp', name: 'session-1' },
    ];
    for (const r of rows) {
      const abs = path.join(base, r.name);
      fs.mkdirSync(abs);
      fs.writeFileSync(path.join(abs, 'f.bin'), 'x');
      assert.equal(reclassify({ ...r, path: abs }, { fleet: { projects: {} }, idleH: 24, tempDays: 7, now: later }).ok, true, `${r.name} plain`);
      g(abs, 'init', '-q');
      const v = reclassify({ ...r, path: abs }, { fleet: { projects: {} }, idleH: 24, tempDays: 7, now: later });
      assert.ok(!v.ok, `${r.name} became a checkout: ${JSON.stringify(v)}`);
      assert.match(v.skip, /\.git/);
    }
  } finally { fs.rmSync(base, { recursive: true, force: true }); }
});

test('disk.md says how many operator rows it did not show', () => {
  // The list stops at 40; the operator decides from this page, so a silent cut reads as "that is all".
  const rows = Array.from({ length: 45 }, (_, i) => ({ area: 'scratch', path: `x${i}`, class: 'operator', kind: 'scratch-wip', reason: 'r', bytes: 1e9 - i }));
  const md = renderMarkdown({ generatedAt: new Date().toISOString(), freeBytes: 0, scratch: 's', rows });
  assert.equal(md.split('\n').filter((l) => l.startsWith('- `')).length, 40);
  assert.match(md, /5 more operator rows in disk\.json/);
  assert.doesNotMatch(renderMarkdown({ generatedAt: new Date().toISOString(), freeBytes: 0, scratch: 's', rows: rows.slice(0, 3) }), /more operator rows/);
});

test('the default scratch root is on the fleet\'s drive, not the home drive', { skip: process.platform !== 'win32' && 'drive letters are a win32 notion' }, () => {
  // The call site read fleet.root, which loadFleet never returns, so the home drive always won.
  assert.equal(scratchRootOf({ projects: { kp: { slug: 'kp', path: 'D:/dev/kp' } } }), path.join('D:/', 't'));
  assert.equal(scratchRootOf({ projects: {} }), path.join(path.parse(os.homedir()).root, 't'), 'no checkouts: the home drive');
});

test('scan: a temp dir in use reports its stale per-run children; fresh children do not count', () => {
  // 2026-11-02: <tmp>/bp-lens was touched by every run while 30 orphan mirrors (15.8 GB) aged inside it.
  // Birthtimes cannot be backdated, so the scan clock moves forward 72 h and the live parts are
  // stamped at that future time instead.
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  try {
    const tmp = path.join(base, 'tmp'), home = path.join(base, 'home'), scratch = path.join(base, 'scratch');
    for (const d of [tmp, home, scratch]) fs.mkdirSync(d, { recursive: true });
    const later = Date.now() + 72 * 3600e3, live = later / 1000;
    const box = path.join(tmp, 'tool-mirrors');
    const child = (k, bytes, t) => { fs.mkdirSync(path.join(box, k), { recursive: true }); const p = path.join(box, k, 'blob'); fs.writeFileSync(p, ''); fs.truncateSync(p, bytes); if (t) fs.utimesSync(p, t, t); };
    child('old-a', 10, null); child('old-b', 10, null); child('fresh', 10, live);
    fs.utimesSync(box, live, live);
    const at = () => scan({ fleet: { projects: {} }, idleH: 24, tempDays: 7, scratch, tmp, home, now: later });
    const small = at();
    assert.deepEqual(small.map((r) => r.kind), [], 'container in use: no remove-temp; stale children under 1 GB: no row');
    child('old-a', 600e6, null); child('old-b', 600e6, null); child('fresh', 600e6, live);
    fs.utimesSync(box, live, live);
    const c = at();
    assert.deepEqual(c.map((r) => r.kind), ['temp-container']);
    assert.equal(c[0].count, 2, 'the fresh child is not counted');
    assert.equal(c[0].class, 'operator');
    assert.ok(c[0].bytes >= 1.2e9 && c[0].bytes < 1.3e9, String(c[0].bytes));
  } finally { fs.rmSync(base, { recursive: true, force: true }); }
});

test('modelWaste: stale partials and unreferenced Ollama blobs, never a referenced blob or a live download', () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'hdisk-'));
  try {
    const now = Date.now(), old = (now - 100 * 3600e3) / 1000;
    const hf = path.join(base, 'hf', 'hub', 'models--x', 'blobs');
    fs.mkdirSync(hf, { recursive: true });
    for (const [n, t] of [['a.incomplete', old], ['b.incomplete', now / 1000], ['c', old]]) { const f = path.join(hf, n); fs.writeFileSync(f, 'xx'); fs.utimesSync(f, t, t); }
    const part = modelWaste(path.join(base, 'hf'), now);
    assert.deepEqual(part.map((w) => [w.kind, w.count]), [['model-partial', 1]], 'only the stale partial, found inside an HF blobs/');

    const oll = path.join(base, 'ollama');
    fs.mkdirSync(path.join(oll, 'blobs'), { recursive: true });
    fs.mkdirSync(path.join(oll, 'manifests', 'r', 'lib', 'm'), { recursive: true });
    const keep = 'sha256-' + 'a'.repeat(64), orphan = 'sha256-' + 'b'.repeat(64);
    for (const b of [keep, orphan]) { const f = path.join(oll, 'blobs', b); fs.writeFileSync(f, ''); fs.truncateSync(f, 1.1e9); }
    fs.writeFileSync(path.join(oll, 'manifests', 'r', 'lib', 'm', 'tag'), JSON.stringify({ layers: [{ digest: 'sha256:' + 'a'.repeat(64) }] }));
    const w = modelWaste(oll, now);
    assert.deepEqual(w.map((x) => [x.kind, x.count]), [['model-orphan-blobs', 1]]);
    fs.writeFileSync(path.join(oll, 'manifests', 'r', 'lib', 'm', 'tag2'), JSON.stringify({ layers: [{ digest: 'sha256:' + 'b'.repeat(64) }] }));
    assert.deepEqual(modelWaste(oll, now), [], 'every blob referenced: no row');
  } finally { fs.rmSync(base, { recursive: true, force: true }); }
});

test('scan: an idle worktree target, an idle primary target and a headless orphan are mechanical; live or registered ones are not', () => {
  // 2026-11-01/02: every worktree built its own 36-137 GB cargo target, and headless runs left
  // directories with no .git behind. Only build output and orphans go, never a registered worktree's source.
  const r = repos();
  try {
    const userHome = path.join(r.base, 'userhome');
    const headless = path.join(userHome, '.personas', 'headless-masters', 'worktrees', 'proj');
    fs.mkdirSync(headless, { recursive: true });
    const wt = path.join(r.base, 'wt-feature');
    g(r.home, 'worktree', 'add', '-q', '-b', 'feat', wt);
    const registered = path.join(headless, 'reg0001');
    g(r.home, 'worktree', 'add', '-q', '-b', 'feat2', registered);
    const orphan = path.join(headless, 'orph001');
    fs.mkdirSync(path.join(orphan, 'target'), { recursive: true });
    fs.writeFileSync(path.join(orphan, 'target', 'x.pdb'), 'x');
    for (const d of [r.home, wt]) { fs.mkdirSync(path.join(d, 'target', 'debug'), { recursive: true }); fs.writeFileSync(path.join(d, 'target', 'debug', 'a.pdb'), 'x'); }
    const fleet = { projects: { home: { path: r.home } } };
    fs.mkdirSync(path.join(r.base, 'tmp-none'));
    const run = (extra) => Object.fromEntries(scan({ fleet, idleH: 24, tempDays: 7, scratch: path.join(r.base, 'none'), tmp: path.join(r.base, 'tmp-none'), home: userHome, ...extra }).map((x) => [x.path, x]));
    const kind = (rows, p) => rows[p]?.kind;

    const old = run({ now: Date.now() + 10 * 86400e3 });
    assert.equal(kind(old, path.join(wt, 'target')), 'prune-worktree-target');
    assert.equal(kind(old, path.join(r.home, 'target')), 'prune-primary-target');
    assert.equal(kind(old, orphan), 'remove-orphan-worktree');
    assert.equal(old[registered], undefined, 'a registered worktree (it has a .git) is never an orphan');

    const young = run({ now: Date.now() + 2 * 3600e3 });
    assert.equal(young[path.join(wt, 'target')], undefined, '2 h idle is inside the 8 h floor');
    assert.equal(young[path.join(r.home, 'target')], undefined, 'a primary target needs days');
    assert.equal(young[orphan], undefined, 'an orphan inside the idle floor is left');

    const lowDisk = run({ now: Date.now() + 2 * 3600e3, targetIdleH: 1 });
    assert.equal(kind(lowDisk, path.join(wt, 'target')), 'prune-worktree-target', 'the low-disk floor is 1 h');
    assert.equal(lowDisk[path.join(r.home, 'target')], undefined, 'low disk does not touch a primary');

    // apply re-checks: touched again since the scan -> no longer mechanical
    const row = old[path.join(wt, 'target')];
    assert.ok(reclassify(row, { fleet, idleH: 24, tempDays: 7, targetIdleH: 8 }).skip, 'fresh target: SKIP');
    assert.ok(reclassify(row, { fleet, idleH: 24, tempDays: 7, targetIdleH: 8, now: Date.now() + 10 * 86400e3 }).ok);
    assert.ok(reclassify(old[orphan], { fleet, idleH: 24, tempDays: 7, now: Date.now() + 10 * 86400e3 }).ok);
  } finally { r.cleanup(); }
});

test('buildRepos: buildRoots children that are git checkouts get the build-output rules, fleet or not', () => {
  const r = repos();
  try {
    const root = path.join(r.base, 'outside');
    fs.mkdirSync(path.join(root, 'plain'), { recursive: true });
    fs.mkdirSync(path.join(root, 'notes'), { recursive: true });
    const proj = path.join(root, 'proj');
    execFileSync('git', ['clone', '-q', r.home, proj], { env: ENV, stdio: 'ignore' });
    const wt = path.join(r.base, 'proj-wt');
    g(proj, 'worktree', 'add', '-q', '-b', 'feat', wt);
    fs.mkdirSync(path.join(wt, 'target'), { recursive: true });
    fs.writeFileSync(path.join(wt, 'target', 'a.pdb'), 'x');
    const mf = path.join(r.base, 'machine.json');
    fs.writeFileSync(mf, JSON.stringify({ root: r.base, buildRoots: ['outside', 'missing'] }));
    const found = buildRepos({}, mf);
    assert.deepEqual(found.map((x) => path.basename(x)), ['proj'], 'only git checkouts, and a missing root is skipped');
    assert.deepEqual(buildRepos({}, path.join(r.base, 'no-such.json')), []);
    const tmp = path.join(r.base, 'tmpd'); fs.mkdirSync(tmp);
    const rows = scan({ fleet: { projects: {} }, idleH: 24, tempDays: 7, scratch: path.join(r.base, 'none'), tmp, home: path.join(r.base, 'h'), now: Date.now() + 2 * 86400e3, extraRepos: found });
    assert.equal(rows.find((x) => x.path === path.join(wt, 'target'))?.kind, 'prune-worktree-target');
  } finally { r.cleanup(); }
});
