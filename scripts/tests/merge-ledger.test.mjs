import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mergeLedger, LedgerConflict } from '../merge-ledger.mjs';

const row = (id, extra = {}) => JSON.stringify({ id, status: 'queued', ...extra });
const jl = (...r) => `${r.join('\n')}\n`;

test('backlog: both sides append different rows, both survive, upstream order first', () => {
  const base = jl(row('a'));
  const ours = jl(row('a'), row('up'));
  const theirs = jl(row('a'), row('mine1'), row('mine2'));
  assert.equal(mergeLedger('librarian/harvest/backlog.jsonl', base, ours, theirs), jl(row('a'), row('up'), row('mine1'), row('mine2')));
});

test('backlog: the incoming side replaces a row in place by id', () => {
  const base = jl(row('a'), row('b'));
  const ours = jl(row('a'), row('b'), row('up'));
  const theirs = jl(row('a'), row('b', { status: 'held' }));
  assert.equal(mergeLedger('librarian/harvest/backlog.jsonl', base, ours, theirs), jl(row('a'), row('b', { status: 'held' }), row('up')));
});

test('backlog: both sides changing one id differently is a conflict, the same change is not', () => {
  const base = jl(row('a'));
  assert.throws(() => mergeLedger('librarian/harvest/backlog.jsonl', base, jl(row('a', { status: 'landed' })), jl(row('a', { status: 'held' }))), LedgerConflict);
  const same = jl(row('a', { status: 'held' }));
  assert.equal(mergeLedger('librarian/harvest/backlog.jsonl', base, same, same), same);
});

test('sources index: incoming rows go under the Mined delimiter, upstream rows stay', () => {
  const head = '# Sources\n\n## Mined\n\n| date | note |\n| --- | --- |\n';
  const base = `${head}| 1 | old |\n`;
  const ours = `${head}| 3 | up |\n| 1 | old |\n`;
  const theirs = `${head}| 2 | mine |\n| 1 | old |\n`;
  assert.equal(mergeLedger('librarian/sources/index.md', base, ours, theirs), `${head}| 2 | mine |\n| 3 | up |\n| 1 | old |\n`);
});

test('scorecard: both sides append a row at the end, both survive', () => {
  const base = '| run | x |\n| --- | --- |\n| r0 | 0 |\n';
  const ours = `${base}| up | 1 |\n`;
  const theirs = `${base}| mine | 2 |\n`;
  assert.equal(mergeLedger('.claude/skills/intake/SCORECARD.md', base, ours, theirs), `${base}| up | 1 |\n| mine | 2 |\n`);
});

test('lessons: an appended block lands after upstream; an edit that is not an append conflicts', () => {
  const base = '# Lessons\n\n## 1.0 - a\n- x\n';
  const ours = `${base}\n## 1.1 - up\n- y\n`;
  const theirs = `${base}\n## 1.2 - mine\n- z\n`;
  assert.equal(mergeLedger('skills/perfect/LESSONS.md', base, ours, theirs), `${ours}\n## 1.2 - mine\n- z\n`);
  assert.throws(() => mergeLedger('skills/perfect/LESSONS.md', base, ours, '# Lessons\n\n## 1.0 - a\n- changed\n'), LedgerConflict);
});

test('a path that is not a ledger is refused', () => {
  assert.throws(() => mergeLedger('README.md', 'a', 'b', 'c'), LedgerConflict);
});

const BACKLOG = 'librarian/harvest/backlog.jsonl';
const INDEX = 'librarian/sources/index.md';
const CARD = '.claude/skills/intake/SCORECARD.md';
const APPLIED = 'librarian/applied.md';
const conflicts = (target, o, a, b, why) => assert.throws(() => mergeLedger(target, o, a, b), (e) => e instanceof LedgerConflict && why.test(e.message));

test('backlog: one id added by both sides conflicts when the rows differ and lands once when they match', () => {
  const base = jl(row('a'));
  conflicts(BACKLOG, base, jl(row('a'), row('n', { status: 'held' })), jl(row('a'), row('n')), /both sides changed row n/);
  assert.equal(mergeLedger(BACKLOG, base, jl(row('a'), row('n'), row('up')), jl(row('a'), row('n'), row('mine'))), jl(row('a'), row('n'), row('up'), row('mine')));
});

test('backlog: a row one side removed and the other changed conflicts, whichever side did which', () => {
  const base = jl(row('a'), row('b'));
  const removed = jl(row('a'));
  const changed = jl(row('a'), row('b', { status: 'held' }));
  conflicts(BACKLOG, base, removed, changed, /row b/);
  conflicts(BACKLOG, base, changed, removed, /row b/);
});

test('backlog: a version with one id twice, or with a line that is no row, conflicts', () => {
  const base = jl(row('a'));
  const ours = jl(row('a'), row('up'));
  for (const bad of [jl(row('a'), row('n'), row('n', { status: 'held' })), jl(row('a'), '{"id":"n","sta')]) {
    conflicts(BACKLOG, base, ours, bad, /twice|not a row/);
    conflicts(BACKLOG, base, bad, ours, /twice|not a row/);
  }
});

// Draws that must collide. Ids come from a pool of 3, so the sides meet on one id in many cases; from a
// wide range they never would, and this property would pass over the two defects found on 2026-12-08.
const STATES = [undefined, 'queued', 'held', 'landed'];
const IDS = ['x', 'y', 'z'];
const textOf = (m) => Object.keys(m).filter((id) => m[id]).map((id) => `${row(id, { status: m[id] })}\n`).join('');
const readBack = (t) => Object.fromEntries(t.split('\n').filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.id, r.status]));
const shipped = (o, a, b) => {
  try { return readBack(mergeLedger(BACKLOG, textOf(o), textOf(a), textOf(b))); } catch (e) { if (e instanceof LedgerConflict) return 'conflict'; throw e; }
};
/** The rule before 2026-12-08: it looked for a conflict only where the base and both sides hold the id. */
const oldRule = (o, a, b) => {
  const out = { ...a };
  for (const id of IDS) {
    if (b[id] === o[id] || a[id] === b[id]) continue;
    if (a[id] && o[id] && a[id] !== o[id]) return 'conflict';
    if (b[id]) out[id] = b[id]; else delete out[id];
  }
  return out;
};
/** Three-way merge by definition. Returns the relations a case holds and whether `merge` got it right. */
function judge(merge, o, a, b) {
  const want = {};
  const relations = new Set();
  let clash = false;
  for (const id of IDS) {
    const [x, y, z] = [o[id], a[id], b[id]];
    if (y !== z && y !== x && z !== x) {
      clash = true;
      relations.add(!x ? 'both added' : !y ? 'ours removed, theirs changed' : !z ? 'theirs removed, ours changed' : 'both changed');
    } else if (y === z && y !== x) relations.add('changed alike');
    else if (y !== z) relations.add('changed by one side');
    const v = y === z || z === x ? y : z;
    if (v) want[id] = v;
  }
  const got = merge(o, a, b);
  let right = clash === (got === 'conflict');
  if (right && !clash) right = IDS.every((id) => got[id] === want[id]);
  return { relations, right };
}

function mulberry(seed) {
  let s = seed >>> 0;
  return (n) => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) % n;
  };
}

function sweep(merge, cases) {
  const draw = mulberry(20261208);
  const seen = {};
  let wrong = 0;
  let first = null;
  for (let i = 0; i < cases; i++) {
    const version = (from) => Object.fromEntries(IDS.map((id) => [id, from && draw(2) ? from[id] : STATES[draw(4)]]));
    const o = version(null);
    const [a, b] = [version(o), version(o)];
    const { relations, right } = judge(merge, o, a, b);
    for (const r of relations) seen[r] = (seen[r] ?? 0) + 1;
    if (!right) { wrong += 1; first ??= JSON.stringify({ o, a, b }); }
  }
  return { seen, wrong, first };
}

test('backlog property: versions that collide on ids merge by the three-way rule, and the old rule fails it', () => {
  const now = sweep(shipped, 2000);
  assert.equal(now.wrong, 0, `first wrong case: ${now.first}`);
  for (const r of ['both added', 'ours removed, theirs changed', 'theirs removed, ours changed', 'both changed', 'changed alike', 'changed by one side']) {
    assert.ok(now.seen[r] >= 50, `the draws reached "${r}" ${now.seen[r] ?? 0} times; the property is not testing it`);
  }
  assert.ok(sweep(oldRule, 2000).wrong > 100, 'negative control: the property must see the old rule');
});

test('backlog, one id, every state in every version: 64 cases right, 12 wrong under the old rule', () => {
  const count = (merge) => {
    let wrong = 0;
    for (const x of STATES) for (const y of STATES) for (const z of STATES) if (!judge(merge, { x }, { x: y }, { x: z }).right) wrong += 1;
    return wrong;
  };
  assert.equal(count(shipped), 0);
  assert.equal(count(oldRule), 12);
});

const CARD0 = '| run | x |\n| --- | --- |\n| r0 | 0 |\n\n**Focus.**\n- same\n';

test('scorecard: an appended entry of several lines survives whole, whatever the file already holds', () => {
  const mine = '| mine | 2 |\n\n**Focus.**\n- same\n\n- new\n';
  assert.equal(mergeLedger(CARD, CARD0, `${CARD0}| up | 1 |\n\n**Focus.**\n`, `${CARD0}${mine}`), `${CARD0}| up | 1 |\n\n**Focus.**\n${mine}`);
});

test('scorecard: the same entry lands once; one row with different text around it conflicts', () => {
  const twin = `${CARD0}| up | 1 |\n| twin | 2 |\n\ntext\n`;
  assert.equal(mergeLedger(CARD, CARD0, twin, `${CARD0}| twin | 2 |\n\ntext\n`), twin);
  assert.equal(mergeLedger(CARD, CARD0, twin, `${CARD0}| twin | 2 |\ntext\n`), twin, 'a copy that lost its blank line is the same entry');
  conflicts(CARD, CARD0, twin, `${CARD0}| twin | 2 |\n\nother\n`, /both sides added this row/);
});

test('table ledgers: an edit on one side stays in place beside rows the other added; edits on both conflict', () => {
  const base = '| d | v |\n| --- | --- |\n| 1 | a |\n| 2 | b |\n';
  const edited = base.replace('| 1 | a |', '| 1 | A |');
  const added = `${base}| 3 | c |\n`;
  for (const target of [APPLIED, CARD]) {
    assert.equal(mergeLedger(target, base, added, edited), `${edited}| 3 | c |\n`);
    assert.equal(mergeLedger(target, base, edited, added), `${edited}| 3 | c |\n`);
    conflicts(target, base, base.replace('| 1 | a |', '| 1 | Z |'), edited, /more than add entries/);
  }
});

const TWO = '# Sources\n\n## Mined\n\n| date | note |\n| --- | --- |\n| 2026-01-01 | old |\n\n## Source classes\n\n| Class | For |\n| --- | --- |\n| talk | structure |\n\n| 2026-01-02 | stray |\n';

test('sources index: a Source classes row never moves into the Mined table', () => {
  const up = TWO.replace('| 2026-01-01', '| 2026-02-01 | up |\n| 2026-01-01');
  const edit = (t) => t.replace('| structure |', '| structure, hazards |');
  const add = (t) => t.replace('| structure |', '| structure |\n| survey | that it moved |');
  for (const change of [edit, add]) {
    assert.equal(mergeLedger(INDEX, TWO, up, change(TWO)), change(up));
    assert.equal(mergeLedger(INDEX, TWO, change(TWO), up), change(up));
  }
  conflicts(INDEX, TWO, edit(TWO), add(TWO), /more than add entries/);
});

test('sources index: a dated row appended at the end of the file is a mined row', () => {
  const up = TWO.replace('| 2026-01-01', '| 2026-02-01 | up |\n| 2026-01-01');
  assert.equal(mergeLedger(INDEX, TWO, up, `${TWO}| 2026-03-01 | mine |\n`), up.replace('| 2026-02-01', '| 2026-03-01 | mine |\n| 2026-02-01'));
});

test('lessons: a block that only starts like one we hold conflicts instead of being dropped', () => {
  const base = '# Lessons\n\n## 1.0 - a\n- x\n';
  conflicts('skills/perfect/LESSONS.md', base, `${base}\n## 1.1 - m\n- zebra\n`, `${base}\n## 1.1 - m\n- z\n`, /already holds/);
});

test('CRLF input and a missing final newline change nothing about the result', () => {
  const cases = [
    [BACKLOG, jl(row('a')), jl(row('a'), row('up')), jl(row('a'), row('mine'))],
    [APPLIED, '| d |\n| --- |\n| 0 |\n', '| d |\n| --- |\n| 0 |\n| up |\n', '| d |\n| --- |\n| 0 |\n| mine |\n'],
    [CARD, CARD0, `${CARD0}| up | 1 |\n`, `${CARD0}| mine | 2 |\n\ntext\n`],
    [INDEX, TWO, TWO.replace('| 2026-01-01', '| 2026-02-01 | up |\n| 2026-01-01'), TWO.replace('| 2026-01-01', '| 2026-03-01 | mine |\n| 2026-01-01')],
  ];
  for (const [target, ...texts] of cases) {
    const want = mergeLedger(target, ...texts);
    for (let mask = 1; mask < 8; mask++) {
      const on = (i) => mask & (1 << i);
      assert.equal(mergeLedger(target, ...texts.map((t, i) => (on(i) ? t.replace(/\n/g, '\r\n') : t))), want, `${target}: CRLF ${mask}`);
      assert.equal(mergeLedger(target, ...texts.map((t, i) => (on(i) ? t.replace(/\n$/, '') : t))).trimEnd(), want.trimEnd(), `${target}: no final newline ${mask}`);
    }
  }
});

test('through git: a rebase keeps both appends, and colliding ids stop it with our side left in the file', (t) => {
  const temp = fs.realpathSync(os.tmpdir());
  const repo = fs.mkdtempSync(path.join(temp, 'merge-ledger-test-'));
  t.after(() => {
    if (!path.relative(temp, repo).startsWith('merge-ledger-test-')) throw new Error('unsafe cleanup');
    fs.rmSync(repo, { recursive: true, force: true });
  });
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: path.join(repo, 'none') };
  for (const k of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_PREFIX', 'GIT_OBJECT_DIRECTORY']) delete env[k];
  const git = (...args) => spawnSync('git', args, { cwd: repo, encoding: 'utf8', env });
  const ok = (...args) => { const r = git(...args); assert.equal(r.status, 0, `git ${args.join(' ')}: ${r.stdout}${r.stderr}`); return r.stdout; };
  const put = (p, text) => { fs.mkdirSync(path.dirname(path.join(repo, p)), { recursive: true }); fs.writeFileSync(path.join(repo, p), text); };
  const commit = (files) => { for (const [p, text] of Object.entries(files)) put(p, text); ok('add', '--', ...Object.keys(files)); ok('commit', '-qm', 'c'); };
  ok('init', '-q', '-b', 'main');
  for (const [k, v] of [['user.name', 't'], ['user.email', 't@example.invalid'], ['merge.registry-ledger.driver', `"${process.execPath.split(path.sep).join('/')}" "${fileURLToPath(new URL('../merge-ledger.mjs', import.meta.url)).split(path.sep).join('/')}" %O %A %B %P`]]) ok('config', k, v);
  commit({ '.gitattributes': `* text=auto eol=lf\n${BACKLOG} merge=registry-ledger\n${CARD} merge=registry-ledger\n`, [BACKLOG]: jl(row('a')), [CARD]: CARD0 });
  ok('checkout', '-qb', 'mine');
  commit({ [BACKLOG]: jl(row('a'), row('mine')), [CARD]: `${CARD0}| mine | 2 |\n\n**Focus.**\n` });
  ok('checkout', '-q', 'main');
  commit({ [BACKLOG]: jl(row('a'), row('up')), [CARD]: `${CARD0}| up | 1 |\n` });
  ok('checkout', '-q', 'mine');
  ok('rebase', '-q', 'main');
  assert.equal(ok('show', `HEAD:${BACKLOG}`), jl(row('a'), row('up'), row('mine')));
  assert.equal(ok('show', `HEAD:${CARD}`), `${CARD0}| up | 1 |\n| mine | 2 |\n\n**Focus.**\n`);

  const held = jl(row('a'), row('up'), row('n', { status: 'held' }));
  const queued = jl(row('a'), row('up'), row('mine'), row('n'));
  commit({ [BACKLOG]: queued });
  ok('checkout', '-q', 'main');
  commit({ [BACKLOG]: held });
  ok('checkout', '-q', 'mine');
  const stopped = git('rebase', 'main');
  assert.notEqual(stopped.status, 0, 'colliding ids must stop the rebase');
  assert.match(`${stopped.stdout}${stopped.stderr}`, /both sides changed row n/);
  assert.equal(ok('diff', '--name-only', '--diff-filter=U').trim(), BACKLOG);
  assert.equal(fs.readFileSync(path.join(repo, BACKLOG), 'utf8').includes('<<<<<<<'), false, 'a custom driver leaves no markers; the header says so');
  assert.equal(ok('show', `:3:${BACKLOG}`), queued);
  ok('rebase', '--abort');
});
