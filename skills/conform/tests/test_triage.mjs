import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { anchorsIn, bucketOf, contextFiles, relocate, triage } from '../scripts/triage.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

test('anchors: every path:line once, with brackets and route groups kept', () => {
  const a = anchorsIn('src/a.ts:4 is unguarded (src/a.ts:4, app/(shop)/[slug]/page.tsx:12); see routes/$id.tsx:3');
  assert.deepEqual(a.map((x) => `${x.path}:${x.line}`), ['src/a.ts:4', 'app/(shop)/[slug]/page.tsx:12', 'routes/$id.tsx:3']);
  assert.deepEqual(anchorsIn('the repo has no worker tier'), []);
});

test('relocate: moved, ambiguous, gone, and a brace identifies nothing', () => {
  const old = ['import x', 'const limit = 5;', '}'];
  assert.equal(relocate(2, old, ['', '', 'const limit = 5;']).line, 3);
  assert.equal(relocate(2, old, ['const limit = 5;', '', 'const limit = 5;']).status, 'ambiguous');
  assert.equal(relocate(2, old, ['nothing']).status, 'gone');
  assert.equal(relocate(3, old, ['x', 'y', 'z', '}']).status, 'unknown');
});

test('bucket: uncertainty never settles a verdict', () => {
  const settled = { hasCode: true, state: 'conformant', rules: 'same', sameDigest: true };
  assert.equal(bucketOf(settled), 'settled');
  assert.equal(bucketOf({ ...settled, sameDigest: false }), 'restamp');
  assert.equal(bucketOf({ ...settled, rules: 'unreadable' }), 'rejudge');
  assert.equal(bucketOf({ ...settled, historyUnreadable: true }), 'recheck');
  assert.equal(bucketOf({ ...settled, contextChanged: true }), 'context-moved');
  assert.equal(bucketOf({ ...settled, sameDigest: false, contextChanged: true }), 'recheck');
  assert.equal(bucketOf({ hasCode: true, state: 'unknown', weak: true }), 'weak');
  assert.equal(bucketOf({ hasCode: false, state: 'unknown' }), 'no-code');
});

test('contextFiles reads the flat and the nested context map', () => {
  assert.deepEqual(contextFiles({ contexts: [{ id: 'c1', name: 'a', file_paths: ['x\\y.ts'] }] }).get('c1'), ['x/y.ts']);
  assert.deepEqual(contextFiles({ groups: [{ name: 'g', contexts: [{ name: 'a', filePaths: ['z.ts'] }] }] }).get('g/a'), ['z.ts']);
});

// ---- end to end, on a throwaway registry and project

const clean = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_/.test(k)));
function repo(root) {
  fs.mkdirSync(root, { recursive: true });
  const git = (args, date) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args],
    { encoding: 'utf8', env: { ...clean, ...(date ? { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : {}) } });
  git(['init', '-q', '-b', 'main']);
  return {
    root, git,
    put(rel, text) { const p = path.join(root, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); },
    commit(date) { git(['add', '-A']); git(['commit', '-q', '-m', 'c'], date); },
  };
}

test('end to end: each kind of movement lands in its bucket, and nothing is written', (t) => {
  for (const k of Object.keys(process.env)) if (/^GIT_/.test(k)) delete process.env[k];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'triage-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const reg = repo(path.join(tmp, 'reg'));
  const dir = (s) => `knowledge/b/g/${s}`;
  const early = '2026-01-01T00:00:00Z', late = '2026-03-01T00:00:00Z';
  for (const s of ['held', 'ruled', 'applied']) {
    reg.put(`${dir(s)}/${s}.md`, `# ${s}\n`);
    reg.put(`${dir(s)}/techniques/one.md`, 'when X, do Y\n');
  }
  const index = (d) => reg.put('knowledge/b/index.json', JSON.stringify({ subjects: Object.fromEntries(['held', 'ruled', 'applied'].map((s) => [s, { file: `${dir(s)}/${s}.md`, ...d[s] }])) }));
  index({ held: { digest: 'h1', revision: 1 }, ruled: { digest: 'r1', revision: 1 }, applied: { digest: 'a1', revision: 1 } });
  reg.commit(early);
  reg.put(`${dir('ruled')}/techniques/one.md`, 'when X, do Z\n');
  reg.put(`${dir('applied')}/applications/node--one.md`, 'example\n');
  index({ held: { digest: 'h1', revision: 1 }, ruled: { digest: 'r2', revision: 2 }, applied: { digest: 'a2', revision: 2 } });
  reg.commit(late);

  const proj = repo(path.join(tmp, 'proj'));
  for (const c of ['still', 'edited', 'neighbour']) proj.put(`src/${c}/main.ts`, `export const ${c} = 1;\n`);
  proj.put('context-map.json', JSON.stringify({ contexts: ['still', 'edited', 'neighbour', 'empty'].map((c) => ({ id: c, name: `${c}-context`, file_paths: c === 'empty' ? [] : [`src/${c}/main.ts`] })) }));
  const pair = (subject, digest, c, extra) => ({ subject, bundle: 'b', confidence: 'strong', state: 'deviation', evidence: `src/${c}/main.ts:1 falls short`, evaluatedAt: '2026-02-01', evaluatedAgainst: digest, evaluatedRevision: 1, ...extra });
  const fresh = { state: 'unknown', evidence: null, evaluatedAt: null, evaluatedAgainst: null };
  proj.put('.ai/registry-map.json', JSON.stringify({
    project: 'proj', bundleDigests: { b: 'x' }, orphans: [], contexts: [
      { context: 'still', name: 'still-context', paths: ['src/still/main.ts'], subjects: [pair('held', 'h1', 'still'), pair('ruled', 'r1', 'still'), pair('applied', 'a1', 'still', { stale: true })] },
      { context: 'edited', name: 'edited-context', paths: ['src/edited/main.ts'], subjects: [pair('held', 'h1', 'edited')] },
      { context: 'neighbour', name: 'neighbour-context', paths: ['src/neighbour/main.ts'], subjects: [pair('held', 'h1', 'neighbour'), pair('applied', 'a1', 'neighbour', fresh)] },
      { context: 'empty', name: 'empty-context', paths: [], subjects: [pair('held', 'h1', 'empty', fresh)] },
    ],
  }));
  proj.commit(early);
  proj.put('src/edited/main.ts', '// a new first line\nexport const edited = 1;\n');
  proj.put('src/neighbour/guard.ts', 'export const guard = 1;\n');
  proj.commit(late);

  const run = (o = {}) => triage({ project: proj.root, registry: reg.root, ...o });
  const r = run();
  const at = (c, s) => r.rows.find((x) => x.context === c && x.subject === s);
  assert.equal(at('still', 'held').bucket, 'settled');
  assert.equal(at('still', 'ruled').bucket, 'rejudge');
  assert.match(at('still', 'ruled').why[0], /techniques\/one\.md/);
  assert.equal(at('still', 'applied').bucket, 'restamp', 'an added application moves the digest, not the rules');
  assert.equal(at('edited', 'held').bucket, 'recheck');
  assert.equal(at('edited', 'held').anchors[0].since.line, 2, 'the cited line is followed to where it went');
  assert.equal(at('neighbour', 'held').bucket, 'context-moved', 'a new file beside the cited one may hold the fix');
  assert.equal(at('neighbour', 'applied').bucket, 'unjudged');
  assert.equal(at('empty', 'held').bucket, 'no-code');
  assert.deepEqual(r.rows.slice(0, 3).map((x) => x.bucket), ['rejudge', 'recheck', 'unjudged']);
  assert.equal(r.work, 3);

  assert.equal(run({ subject: 'held', context: 'src/still' }).work, 0);
  assert.match(run({ subject: 'nowhere' }).notes.join(), /no bundle this repo declares/);
  assert.deepEqual(run({ stale: true }).rows.map((x) => x.subject), ['ruled', 'applied']);
  assert.equal(proj.git(['status', '--porcelain']), '', 'read-only');

  // A verdict that leans on another context's verdict is only as settled as that one.
  const mapPath = path.join(proj.root, '.ai/registry-map.json');
  const m = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  m.contexts[0].subjects[0].evidence += ', same gap as edited-context';
  fs.writeFileSync(mapPath, JSON.stringify(m));
  assert.equal(run({ subject: 'held' }).rows.find((x) => x.context === 'still').bucket, 'recheck');
  // A revision the history does not hold must not read as unchanged.
  m.contexts[0].subjects[2].evaluatedRevision = 9;
  fs.writeFileSync(mapPath, JSON.stringify(m));
  assert.equal(run({ subject: 'applied' }).rows.find((x) => x.context === 'still').bucket, 'rejudge');
});

test('the run-result template in the reference is one the registry accepts', async (t) => {
  const lib = path.resolve(here, '../../../scripts/lib/run-result.mjs');
  if (!fs.existsSync(lib)) return t.skip('installed without the registry');
  const { validateRunResult } = await import(pathToFileURL(lib).href);
  const text = fs.readFileSync(path.resolve(here, '../references/parallel-workers.md'), 'utf8');
  const doc = JSON.parse(/```json\n(\{ "schema": "rkb-run-result[\s\S]*?)\n```/.exec(text.replace(/\r/g, ''))[1]);
  assert.deepEqual(validateRunResult(doc), []);
});
