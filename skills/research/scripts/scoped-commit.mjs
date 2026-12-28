#!/usr/bin/env node
/**
 * scoped-commit - commit exactly the paths you name, from a checkout other sessions share.
 *
 * The isolated-index ritual (seed a private index from HEAD, stage into it, commit from it)
 * only holds inside ONE process: an exported GIT_INDEX_FILE does not survive to the next
 * shell call, so a ritual split over two calls commits from the shared index and carries
 * whatever a sibling had staged. This is that ritual as one command, plus two steps the
 * hand-typed form leaves out: it checks the staged set before committing, and it moves the
 * shared index forward afterwards so the commit does not read there as a staged reversal.
 *
 *   node scoped-commit.mjs --message-file <file> [--path <p>]... [--from-head <p>=<file>]... [--dry-run]
 *
 *   --path <p>              commit the working-tree state of <p> (new, changed or deleted)
 *   --from-head <p>=<file>  commit <file> as <p>; use it when <p> also holds someone else's
 *                           uncommitted edit. <file> is `git show HEAD:<p>` plus your change only.
 *
 * Hooks run. Exit: 0 committed (or a clean dry run), 1 refused and nothing committed,
 * 2 git or a hook failed and nothing committed, 3 committed but something needs a look.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const stop = (code, msg) => { console.error(`scoped-commit: ${msg}`); process.exit(code); };

const argv = process.argv.slice(2);
const whole = [];
const fromHead = [];
let messageFile = null;
let dryRun = false;
for (let i = 0; i < argv.length; i += 1) {
  const a = argv[i];
  if (a === '--dry-run') { dryRun = true; continue; }
  if (!['--path', '--from-head', '--message-file'].includes(a)) stop(1, `unknown argument ${JSON.stringify(a)}`);
  const v = argv[i += 1];
  if (!v) stop(1, `${a} needs a value`);
  if (a === '--path') whole.push(v);
  else if (a === '--message-file') messageFile = v;
  else {
    const eq = v.indexOf('=');
    if (eq < 1) stop(1, `--from-head needs <path>=<file>, got ${JSON.stringify(v)}`);
    fromHead.push({ p: v.slice(0, eq), file: path.resolve(v.slice(eq + 1)) });
  }
}
if (!whole.length && !fromHead.length) stop(1, 'name at least one --path or --from-head');
if (!dryRun && (!messageFile || !fs.existsSync(messageFile))) stop(1, '--message-file must name an existing file');

const here = process.cwd();
let root = here;
const shared = { ...process.env };
delete shared.GIT_INDEX_FILE;
const run = (args, env = shared, cwd = root) =>
  spawnSync('git', ['--literal-pathspecs', ...args], { cwd, env, encoding: 'utf8', maxBuffer: 1 << 28 });
const git = (args, env) => {
  const r = run(args, env);
  if (r.status !== 0) stop(2, `git ${args[0]} failed: ${(r.stderr || r.error?.message || '').trim()}`);
  return r.stdout;
};
root = git(['rev-parse', '--show-toplevel']).trim();
const rel = (p) => path.relative(fs.realpathSync.native(root), path.join(fs.realpathSync.native(here), p)).split(path.sep).join('/');
const zlist = (s) => s.split('\0').filter(Boolean);

if (run(['rev-parse', '-q', '--verify', 'MERGE_HEAD']).status === 0) {
  stop(1, 'a merge is in progress in this checkout; a commit now would conclude it with the wrong tree');
}
const paths = whole.map(rel);
const heads = fromHead.map((h) => ({ ...h, p: rel(h.p) }));
const declared = [...paths, ...heads.map((h) => h.p)];
if (new Set(declared).size !== declared.length) stop(1, 'a path is named twice');
for (const p of paths) {
  const abs = path.join(root, p);
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) stop(1, `${p} is a directory; name files`);
}

// `mode sha` of a path in a tree or an index, '' when absent.
const inTree = (rev, p) => { const m = /^(\d+) blob ([0-9a-f]+)/.exec(git(['ls-tree', rev, '--', p])); return m ? `${m[1]} ${m[2]}` : ''; };
const inIndex = (p) => { const m = /^(\d+) ([0-9a-f]+) 0/.exec(git(['ls-files', '-s', '--', p])); return m ? `${m[1]} ${m[2]}` : ''; };

const head = git(['rev-parse', 'HEAD']).trim();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'scoped-commit-'));
process.on('exit', () => fs.rmSync(tmp, { recursive: true, force: true }));
const own = { ...shared, GIT_INDEX_FILE: path.join(tmp, 'index') };

git(['read-tree', head], own);
for (const p of paths) git(['add', '-A', '--', p], own);
for (const { p, file } of heads) {
  const entry = inTree(head, p);
  if (!entry) stop(1, `${p} is not in HEAD; use --path for a new file`);
  if (!fs.existsSync(file)) stop(1, `${file} does not exist`);
  const blob = git(['hash-object', '-w', `--path=${p}`, file]).trim();
  git(['update-index', '--cacheinfo', `${entry.split(' ')[0]},${blob},${p}`], own);
}
const staged = zlist(git(['diff', '--cached', '--name-only', '--no-renames', '-z', head], own));
const idle = declared.filter((p) => !staged.includes(p));
if (idle.length) stop(1, `no change to commit in: ${idle.join(', ')}`);
if (dryRun) { process.stdout.write(git(['diff', '--cached', '--stat', head], own)); process.exit(0); }
if (git(['rev-parse', 'HEAD']).trim() !== head) stop(1, 'HEAD moved while staging; run it again');

const before = new Map(declared.map((p) => [p, { index: inIndex(p), tree: inTree(head, p) }]));
const commit = run(['commit', '-F', path.resolve(messageFile)], own);
if (commit.status !== 0) stop(2, `commit failed, nothing committed:\n${(commit.stderr + commit.stdout).trim()}`);

const sha = git(['rev-parse', 'HEAD']).trim();
const notes = [];
if (git(['rev-parse', 'HEAD^']).trim() !== head) {
  notes.push(`another commit landed during this one and ${sha} may undo it: compare \`git show --stat ${sha}\` with the paths you named`);
}
const landed = zlist(git(['diff-tree', '--no-commit-id', '--name-only', '--no-renames', '-r', '-z', sha]));
const extra = landed.filter((p) => !declared.includes(p));
if (extra.length) notes.push(`the commit also carries ${extra.join(', ')} (a hook staged it?)`);
for (const p of declared) {
  const now = inTree(sha, p);
  const { index, tree } = before.get(p);
  if (index === now) continue;
  if (index !== tree) { notes.push(`${p} had other content staged in the shared index; left as it was`); continue; }
  if (now) git(['update-index', '--add', '--cacheinfo', `${now.replace(' ', ',')},${p}`]);
  else git(['update-index', '--force-remove', '--', p]);
}
console.log(`committed ${sha.slice(0, 12)}: ${landed.join(', ')}`);
for (const n of notes) console.error(`scoped-commit: LOOK - ${n}`);
process.exit(notes.length ? 3 : 0);
