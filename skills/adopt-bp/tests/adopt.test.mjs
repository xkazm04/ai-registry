// End-to-end on a throwaway git repo: check -> seed -> tree -> events -> measure -> judge -> validate.
// Needs a bp checkout for the lens manifests, the DDL and the validator (ADOPT_BP_ROOT, or a sibling
// ../bp of the registry checkout); skipped without one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ADOPT = path.join(HERE, '..', 'scripts', 'adopt.mjs');
const BP = [process.env.ADOPT_BP_ROOT, path.join(HERE, '..', '..', '..', '..', 'bp')].filter(Boolean)
  .find((p) => fs.existsSync(path.join(p, 'docs', 'standard', 'lenses', 'development.json')));

const run = (root, ...a) => spawnSync(process.execPath, [ADOPT, ...a, '--root', root, '--bp', BP], { encoding: 'utf8' });
const write = (root, rel, text) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };

test('adopts a tiny repo end to end', { skip: !BP && 'no bp checkout' }, () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'adopt-bp-'));
  const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' });
  git('init', '-q');
  git('config', 'user.email', 't@t'); git('config', 'user.name', 't');
  write(root, 'src/app/page.tsx', "import { Editor } from '../editor/Editor';\nexport default function P() { return <Editor />; }\n");
  write(root, 'src/editor/Editor.tsx', "import React from 'react';\nexport function Editor() { return <div style={{ color: '#ff0000' }}>x</div>; }\n");
  write(root, 'src/editor/Editor.test.tsx', "test('x', () => {});\n");
  write(root, 'src/api/route.ts', "export function GET() { return eval('1'); }\n");
  // a duplicate context name and a directory entry, as real maps carry
  write(root, 'context-map.json', JSON.stringify({ version: 2, project: { name: 'Tiny' }, groups: [{ name: 'App', domain: 'feature' }, { name: 'Api', domain: 'feature' }],
    contexts: [
      { name: 'editor', group: 'App', category: 'ui', file_paths: ['src/editor/'], entry_points: ['src/app/page.tsx'], api_surface: [] },
      { name: 'editor', group: 'Api', category: 'api', file_paths: ['src/api/route.ts'], api_surface: ['GET /api'] },
      { name: 'shell', group: 'App', category: 'ui', file_paths: ['src/app/page.tsx'] },
    ] }));
  git('add', '-A'); git('commit', '-qm', 'init');

  let r = run(root, 'check');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /duplicate names: editor/);
  write(root, '.ai/lens-scan/work/product-tree.d/01-old.json', '{}');
  r = run(root, 'seed', '--slug', 'tiny', '--name', 'Tiny');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.existsSync(path.join(root, '.ai/lens-scan/work/product-tree.d')), false, 'seed clears the last tree\'s per-domain files (1.8.0)');
  // bp's validator wants api_surface as a string: an empty list used to fail it after every judgement was paid for
  const seeded = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8')).contexts;
  assert.deepEqual(seeded.map((c) => c.api_surface), [undefined, 'GET /api', undefined]);
  const inv = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/work/inventory.json'), 'utf8'));
  assert.deepEqual(inv.contexts.map((c) => c.name), ['editor', 'editor-api', 'shell']);
  assert.equal(inv.contexts[0].files, 2, 'the directory entry expands to its tracked files');

  // a broken tree is refused by name
  write(root, '.ai/lens-scan/work/product-tree.json', JSON.stringify({ domains: [{ slug: 'app', name: 'App' }], capabilities: [{ slug: 'edit', name: 'Edit', domain: 'nope' }], features: [] }));
  r = run(root, 'tree');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /unknown domain "nope"/);

  write(root, '.ai/lens-scan/work/product-tree.json', JSON.stringify({
    domains: [{ slug: 'app', name: 'App' }], capabilities: [{ slug: 'edit', name: 'Edit', domain: 'app' }],
    features: [
      { slug: 'editor', name: 'Editor', summary: 's', capability: 'edit', contexts: ['editor', 'shell'], primary_context: 'editor', stage: 'live', stage_evidence: 'mounted at src/app/page.tsx:2' },
      { slug: 'api', name: 'Api', summary: 's', capability: 'edit', contexts: ['editor-api'], stage: 'in-dev', stage_evidence: 'not called' },
    ] }));
  for (const c of ['tree', 'events', 'measure']) { r = run(root, c); assert.equal(r.status, 0, `${c}: ${r.stderr}`); }
  const map = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  assert.equal(map.facets.editor.development.values.testRatioPct > 0, true);
  assert.equal(map.facets.editor.design.values.rawLiterals, 1);
  assert.equal(map.facets.api.security.values.unsafeSinks, 1);
  assert.equal(map.facets.api.design.applicable, false);

  // a proposal that moves no metric is refused, and a refused judgement writes nothing
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: {}, proposals: [{ feature: 'api', lens: 'security', title: 'Vague' }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /names feature, lens, title, the metric it moves/);

  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({
    features: {
      editor: { development: { dupSites: 0, techDebt: 1, standardsPct: 99 }, security: { findingsCritical: 0, findingsHigh: 0, findingsMedium: 0, findingsLow: 0 } },
      api: { development: { dupSites: 0 }, security: { findingsCritical: 0, findingsHigh: 1, findingsMedium: 0, findingsLow: 0, evidence: 'src/api/route.ts:1 eval' }, design: { applicable: false } },
    },
    coverage: [
      { feature: 'editor', lens: 'development', standard: 'react-patterns/typed-props', state: 'conformant', evidence: 'src/editor/Editor.tsx:2' },
      { feature: 'editor', lens: 'development', standard: 'react-patterns/no-inline-style', state: 'deviation', evidence: 'src/editor/Editor.tsx:2' },
      { feature: 'editor', lens: 'development', standard: 'house:ui/tokens', state: 'not-applicable' },
      { feature: 'editor', lens: 'quality', standard: 'test-harness/assert-through-the-reader', state: 'conformant', evidence: 'src/editor/Editor.tsx:2' },
    ],
    proposals: [{ feature: 'api', lens: 'security', metric: 'unsafeSinks', title: 'Drop eval', body: 'src/api/route.ts:1', expected_delta: -1, size: 'XS', risk: 2 }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /standardsPct ignored - it is derived/);
  assert.match(r.stdout, /1 proposals \(1 ranked, 0 reserve\)/, 'every filed proposal is banded by the store (1.7.0)');
  assert.match(r.stderr, /judgement gaps: design missing on 1 \(no undesignedStates: editor\)/, 'the editor has a UI and no design judgement');
  assert.match(r.stderr, /1 of 1 proposals name no impact: the store leaves them unscored/);
  let m = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  assert.equal(m.facets.editor.development.values.standardsPct, 50, 'derived: 1 conformant / (1 + 1 deviation)');
  assert.equal(m.facets.editor.development.values.techDebt, 1, 'a non-metric field lands in the facet');
  assert.equal('standardsPct' in (m.facets.editor.quality?.values ?? {}), false, 'a quality coverage row is accepted (refused before 1.6.1) but derives no key its manifest does not declare');
  assert.equal(m.facets.api.security.values.findingsHigh, 1);
  assert.equal('standardsPct' in m.facets.api.security.values, false, 'no coverage rows: unmeasured, never guessed');
  r = run(root, 'judge', '--model', 'test');
  assert.match(r.stdout, /1 already open or declined, not re-proposed/);

  // /lens-scan phase 1 after adoption merges: the declared tree survives a structure run
  const structure = path.join(HERE, '..', '..', 'lens-scan', 'scripts', 'structure.mjs');
  const s1 = spawnSync(process.execPath, [structure, '--map', 'context-map.json', '--lenses', path.join(BP, 'docs', 'standard', 'lenses')], { cwd: root, encoding: 'utf8' });
  assert.equal(s1.status, 0, s1.stderr);
  assert.equal(JSON.parse(s1.stdout).mode, 'merge');
  m = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  assert.deepEqual(m.features.map((f) => [f.slug, f.stage]), [['editor', 'live'], ['api', 'in-dev']]);
  assert.equal(m.facets.api.design.applicable, false);

  r = run(root, 'validate');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  // measure found no web component file and marked design inapplicable; a judge's reading takes that back (1.8.0)
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: { api: { design: { undesignedStates: 2, evidence: 'src/api/route.ts:1' } } } }));
  r = run(root, 'judge', '--model', 'test');
  assert.equal(r.status, 0, r.stderr);
  m = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  assert.deepEqual([m.facets.api.design.applicable, m.facets.api.design.values.undesignedStates], [undefined, 2]);
  r = run(root, 'register', '--slug', 'tiny-adopt-test', '--name', 'Tiny');
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(root, '.claude/lens-scan/config.md'), 'utf8'), /project_slug: tiny-adopt-test/);
  // leave bp's registry as it was
  const reg = path.join(BP, 'bp.products.local.json');
  const doc = JSON.parse(fs.readFileSync(reg, 'utf8'));
  doc.products = doc.products.filter((p) => p.slug !== 'tiny-adopt-test');
  fs.writeFileSync(reg, `${JSON.stringify(doc, null, 2)}
`);
  fs.rmSync(root, { recursive: true, force: true });
});

test('a nested context map is read as v2; a judge sets choice facets and triage; register respects info/exclude', { skip: !BP && 'no bp checkout' }, () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'adopt-bp-nested-'));
  const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' });
  git('init', '-q');
  git('config', 'user.email', 't@t'); git('config', 'user.name', 't');
  write(root, 'src/app/page.tsx', "import { List } from '../list/List';\nexport default function P() { return <List />; }\n");
  write(root, 'src/list/List.tsx', "export function List() { return <ul />; }\n");
  write(root, 'src/lib/util.ts', 'export const x = 1;\n');
  write(root, 'src/vendor/big.ts', 'export const v = 1;\n'.repeat(500));
  write(root, '.claude/lens-scan/config.md', '---\nvendored: src/vendor/  # copied, never edited\n---\n');
  // Vibeman's shape: contexts nested in their group, camelCase keys, an ungrouped one
  write(root, 'context-map.json', JSON.stringify({ projectName: 'Nested', version: '2.0.0',
    groups: [{ name: 'App', domain: 'feature', contexts: [
      { name: 'list', category: 'ui', businessFeature: 'Lists', filePaths: ['src/app/page.tsx', 'src/list/List.tsx', 'src/vendor/big.ts'] }] }],
    ungrouped: [{ name: 'util', category: 'lib', filePaths: ['src/lib/util.ts'] }] }));
  git('add', '-A'); git('commit', '-qm', 'init');
  fs.appendFileSync(path.join(root, '.git', 'info', 'exclude'), '.ai/lens-scan/\n');

  let r = run(root, 'check');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /nested groups\[\]\.contexts\[\], read as v2\), 2 contexts/);
  r = run(root, 'seed', '--slug', 'nested', '--name', 'Nested');
  assert.equal(r.status, 0, r.stderr);
  const inv = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/work/inventory.json'), 'utf8'));
  assert.deepEqual(inv.contexts.map((c) => [c.name, c.group, c.files]), [['list', 'App', 3], ['util', undefined, 1]]);
  assert.deepEqual(inv.contexts[0].entry_points, ['src/app/page.tsx'], 'a framework entry file stands in for undeclared entry points');

  write(root, '.ai/lens-scan/work/product-tree.json', JSON.stringify({
    domains: [{ slug: 'app', name: 'App' }], capabilities: [{ slug: 'see', name: 'See', domain: 'app' }],
    features: [{ slug: 'list', name: 'List', summary: 's', capability: 'see', contexts: ['list', 'util'], stage: 'live' }] }));
  for (const c of ['tree', 'events', 'measure']) { r = run(root, c); assert.equal(r.status, 0, `${c}: ${r.stderr}`); }

  assert.ok(JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8')).facets.list.development.values.loc < 10, "the overlay's vendored paths are not the product's lines (1.8.0)");

  // an enum value outside the manifest's list, or a tier outside 0..3, is refused by name
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: { list: { design: { undesignedStates: 1, a11y: 'great' } } } }));
  r = run(root, 'judge', '--model', 'test');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /list\.design\.a11y = "great" is not unknown \| fail \| partial \| pass/);
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: {}, proposals: [{ feature: 'list', lens: 'design', metric: 'undesignedStates', title: 'x', expected_delta: -1, tier: 5 }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.match(r.stderr, /proposal tier 5 is not 0\.\.3/);
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: {}, proposals: [{ feature: 'list', lens: 'design', metric: 'undesignedStates', title: 'x', expected_delta: -1, impact: 12 }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.match(r.stderr, /proposal impact 12 is not an integer 1-10/);

  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({
    features: { list: { development: { dupSites: 0 }, security: { findingsCritical: 0, findingsHigh: 0, findingsMedium: 0, findingsLow: 0, dataClass: 'internal' },
      design: { undesignedStates: 1, status: 'implemented', a11y: 'partial', specDrift: true, evidence: 'src/list/List.tsx:1 no empty state' } } },
    proposals: [{ feature: 'list', lens: 'design', metric: 'undesignedStates', title: 'Give the list an empty state', body: 'src/list/List.tsx:1', expected_delta: -1, size: 'S', risk: 2, tier: 2, risk_class: 'ux', impact: 5, impact_why: 'a new user sees a blank page', confidence: 'medium', category: 'technical' }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.equal(r.status, 0, r.stderr);
  const m = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  const d = m.facets.list.design.values;
  assert.deepEqual([d.status, d.a11y, d.specDrift], ['implemented', 'partial', true]);
  assert.equal(m.facets.list.security.values.dataClass, 'internal');
  const db = new (require('node:sqlite').DatabaseSync)(path.join(root, '.ai/lens-scan/scan.db'), { readOnly: true });
  assert.deepEqual({ ...db.prepare('SELECT tier, risk_class, impact, confidence, category FROM proposals').get() }, { tier: 2, risk_class: 'ux', impact: 5, confidence: 'medium', category: 'technical' });
  assert.ok(db.prepare('SELECT score FROM proposals').get().score > 0, 'a judged impact gives the item a score, so allocate can rank it (1.8.0)');
  const head = git('rev-parse', 'HEAD').trim();
  assert.deepEqual(db.prepare('SELECT DISTINCT commit_sha s FROM measurements').all().map((x) => x.s), [head], 'every reading names its commit, judged ones too');
  db.close();

  r = run(root, 'register', '--slug', 'nested-adopt-test', '--name', 'Nested');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /already ignored \(.*info\/exclude\); \.gitignore left as it is/);
  assert.equal(fs.existsSync(path.join(root, '.gitignore')), false);
  const reg = path.join(BP, 'bp.products.local.json');
  const doc = JSON.parse(fs.readFileSync(reg, 'utf8'));
  doc.products = doc.products.filter((p) => p.slug !== 'nested-adopt-test');
  fs.writeFileSync(reg, `${JSON.stringify(doc, null, 2)}\n`);
  fs.rmSync(root, { recursive: true, force: true });
});

test('a partial map is caught and supplemented; judgement lenses go through judge', { skip: !BP && 'no bp checkout' }, () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'adopt-bp-partial-'));
  const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' });
  git('init', '-q');
  git('config', 'user.email', 't@t'); git('config', 'user.name', 't');
  write(root, 'src/app/page.tsx', "import { List } from '../features/list/List';\nexport default function P() { return <List />; }\n");
  write(root, 'src/features/list/List.tsx', 'export function List() { return <ul />; }\n');
  write(root, 'src/features/list/Row.tsx', 'export function Row() { return <li />; }\n');
  write(root, 'src/features/list/rows.ts', 'export const rows = [];\n');
  write(root, 'runner/main.ts', 'export const main = () => 1;\n');
  write(root, 'runner/lane.ts', 'export const lane = () => 2;\n');
  // the map predates the runner and two list files: 3 of 6 source files mapped
  write(root, 'context-map.json', JSON.stringify({ version: 2, project: { name: 'Partial' }, groups: [{ name: 'App', domain: 'feature' }],
    contexts: [
      { name: 'list', group: 'App', category: 'ui', file_paths: ['src/features/list/List.tsx'] },
      { name: 'shell', group: 'App', category: 'ui', file_paths: ['src/app/page.tsx'] },
    ] }));
  git('add', '-A'); git('commit', '-qm', 'init');

  let r = run(root, 'check');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /context-map-coverage\s+2\/6 tracked source files mapped \(4 unmapped/);
  r = run(root, 'supplement');
  assert.equal(r.status, 0, r.stderr);
  const sup = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/work/context-supplement.json'), 'utf8'));
  const by = Object.fromEntries(sup.contexts.map((c) => [c.name, c]));
  assert.deepEqual(by['list-supplement'].file_paths, ['src/features/list/Row.tsx', 'src/features/list/rows.ts'], 'files beside a curated context join it');
  assert.equal(by['list-supplement'].group, 'App');
  assert.deepEqual(by.runner.file_paths, ['runner/lane.ts', 'runner/main.ts']);
  assert.match(by.runner.description, /^UNNAMED/);
  r = run(root, 'check');
  assert.match(r.stdout, /context-map-coverage\s+6\/6/);
  assert.match(r.stdout, /1 drafted contexts still UNNAMED: runner/);
  // the model names it; seed then carries all four contexts
  by.runner.description = 'The background runner.'; by.runner.group = 'App'; by.runner.category = 'lib';
  fs.writeFileSync(path.join(root, '.ai/lens-scan/work/context-supplement.json'), JSON.stringify(sup));
  r = run(root, 'seed', '--slug', 'partial', '--name', 'Partial');
  assert.equal(r.status, 0, r.stderr);
  write(root, '.ai/lens-scan/work/product-tree.json', JSON.stringify({
    domains: [{ slug: 'app', name: 'App' }], capabilities: [{ slug: 'see', name: 'See', domain: 'app' }],
    features: [
      { slug: 'list', name: 'List', summary: 's', capability: 'see', contexts: ['list', 'list-supplement', 'shell'], stage: 'live', stage_evidence: 'src/app/page.tsx:2' },
      { slug: 'runner', name: 'Runner', summary: 's', capability: 'see', contexts: ['runner'], stage: 'deprecated', stage_evidence: 'not mounted' },
    ] }));
  for (const c of ['tree', 'events', 'measure', 'batches']) { r = run(root, c); assert.equal(r.status, 0, `${c}: ${r.stderr}`); }
  const batch = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/work/batches/01.json'), 'utf8'));
  assert.equal(batch.commit_sha, git('rev-parse', 'HEAD').trim());
  assert.deepEqual(batch.lenses.map((l) => l.id).sort(), ['business', 'operations', 'quality']);
  assert.ok(batch.lenses.find((l) => l.id === 'quality').fields.some((f) => f.key === 'flowTests' && f.unit === 'tests'));

  // a judgement lens needs a reason to be inapplicable, and a proposal one of its own metrics
  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({ features: { runner: { operations: { applicable: false } } },
    proposals: [{ feature: 'list', lens: 'quality', metric: 'findingsHigh', title: 'x', expected_delta: -1 }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /runner\.operations: applicable:false needs a reason/);
  assert.match(r.stderr, /"findingsHigh" is not a judgement metric of quality/);

  write(root, '.ai/lens-scan/work/judgement/01.json', JSON.stringify({
    features: {
      list: { quality: { flowTests: 0, untestedPaths: 1, brokenTests: 0, evidence: { untestedPaths: 'src/features/list/List.tsx:1 empty list' } },
        business: { valuePathSteps: 1, hardcodedRules: 0, unhandledCases: 0, evidence: 'src/app/page.tsx:2 one screen' } },
      runner: { operations: { applicable: false, reason: 'not mounted, no runtime yet' }, quality: { flowTests: 0, untestedPaths: 1, brokenTests: 0 } },
    },
    proposals: [{ feature: 'list', lens: 'quality', metric: 'untestedPaths', title: 'Test the empty list', body: 'src/features/list/List.tsx:1', expected_delta: -1, size: 'XS', risk: 1, tier: 3, risk_class: 'ux' }] }));
  r = run(root, 'judge', '--model', 'test');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /quality 1\/1/, 'a deprecated feature is judged for security only, so quality is due on one (1.8.0)');
  assert.match(r.stderr, /development missing on 1 \(no dupSites: list\)/);
  assert.match(r.stderr, /security missing on 2 /);
  const m = JSON.parse(fs.readFileSync(path.join(root, '.ai/lens-scan/app-structure.json'), 'utf8'));
  assert.equal(m.facets.list.quality.values.untestedPaths, 1);
  assert.equal(m.facets.list.business.values.valuePathSteps, 1);
  assert.deepEqual([m.facets.runner.operations.applicable, m.facets.runner.operations.reason], [false, 'not mounted, no runtime yet']);
  const db = new (require('node:sqlite').DatabaseSync)(path.join(root, '.ai/lens-scan/scan.db'), { readOnly: true });
  assert.equal(db.prepare("SELECT unit FROM measurements WHERE lens = 'quality' AND metric = 'flowTests' LIMIT 1").get().unit, 'tests');
  assert.equal(db.prepare("SELECT evidence FROM measurements WHERE feature = 'list' AND metric = 'untestedPaths'").get().evidence, 'src/features/list/List.tsx:1 empty list');
  assert.equal(db.prepare("SELECT COUNT(*) n FROM proposals WHERE lens = 'quality'").get().n, 1);
  db.close();
  r = run(root, 'validate');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  fs.rmSync(root, { recursive: true, force: true });
});
