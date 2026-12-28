// Deterministic tests for the pure half of scripts/hackathon.mjs:
//   node --test skills/hackathon/tests/test_hackathon.mjs
// Builtins only; nothing here spawns a CLI or touches git. The state-lock test writes in a temp dir.
//
// What is pinned is what goes wrong silently and late in a hackathon: a builder restarted after
// the deadline or forever after a seat limit (planSession), a board that names the seat behind an
// idea (buildBoard + leaks), a brief that reaches a seat with a literal {{placeholder}}
// (renderTemplate), a ledger that double-counts on a rerun (seats.json), and an exclude file that
// grows a line per prepare (addExcludeLine).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, parseOverlay, resolveConfig, resolveVault, resolveWorktreesRoot, DEFAULT_IDEATORS } from '../scripts/lib/config.mjs';
import { validateIdea, validateIdeasDoc, recoverFromFinal, buildBoard, leaks, groupIdeas, seatStrings } from '../scripts/lib/ideas.mjs';
import { planSession, planSessionWhy, countedSessions, isoLocal, hhmm, humanDuration, sessionLine } from '../scripts/lib/clock.mjs';
import { renderTemplate, demoteHeadings, markdownToHtml,boardHtml, boardMarkdown, ideaMarkdown, escapeHtml } from '../scripts/lib/render.mjs';
import { seatKey, seatContributions, upsertSeatLedger, seatTotals, renderSeatsMd, upsertIndexRow, renderHackathonNote } from '../scripts/lib/ledger.mjs';
import { addExcludeLine } from '../scripts/lib/git.mjs';
import { validatePacks, packMarkdown, shortlistLabels, sharedIdeas, entryIdeaLabel, PACK_LICENSE, pickAdvice } from '../scripts/lib/packs.mjs';
import { ramCheck, reaperNote, effectiveSpec } from '../scripts/lib/preflight.mjs';
import { acquireLock, withFileLock } from '../scripts/lib/lock.mjs';
import { parseFusion, fusionBase, verdictLabel, wrapPlan } from '../scripts/lib/verdict.mjs';
import { nextAt, deadlineFor, fundingRecord, keySpend, billingFor, fundingOutcome, shouldSwitch, switchReason, CHILD_STRIP, DEFAULT_KEY_ENV, MAX_NIGHT_MS } from '../scripts/lib/funding.mjs';
import { runSeat } from '../../contest/scripts/lib/seat.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REFS = path.join(HERE, '..', 'references');
const MIN = 60000;
const HOUR = 60 * MIN;

const idea = (over = {}) => ({
  title: 'Live diff lens', pitch: 'Shows what changed. For reviewers.', user_moment: 'A reviewer opens a PR and sees the risk map.',
  insight: 'Risk follows churn, not size.', surface: 'frontend', baseline: 'One page renders the map.', mastery: 'Motion and density.',
  stretch: ['export'], grounding: ['src/diff.ts - the parser'], risks: 'Parser speed.', ...over,
});

// ---------------------------------------------------------------- overlay

const OVERLAY = `---
vault: ["~/Missing Vault", C:/also/missing]
vault_subdir: Hacks
ideators: [claude:claude-opus-5-5@high, "codex:gpt-6.1-sol@high"]
ideas: 6   # fewer
hours: 3
build_effort: max
base_port: 4100
# a comment line
baseline_frac: 0.4
---
Intro prose.

## Setup
- \`npm ci\`
- install the browsers first

## Gates
- \`npm test\` - unit
* \`npm run lint\`

## Taste
Quiet interfaces. No modals.

## Repo law
Never touch migrations/.
`;

test('overlay: frontmatter scalars, quoted strings, lists and trailing comments', () => {
  const { data, body } = parseFrontmatter(OVERLAY);
  assert.deepEqual(data.vault, ['~/Missing Vault', 'C:/also/missing']);
  assert.deepEqual(data.ideators, ['claude:claude-opus-5-5@high', 'codex:gpt-6.1-sol@high']);
  assert.equal(data.ideas, '6');
  assert.equal(data.baseline_frac, '0.4');
  assert.ok(body.startsWith('Intro prose.'));
  assert.deepEqual(parseFrontmatter('no frontmatter here').data, {});
});

test('overlay: Setup/Gates bullets carry one backticked command; Taste and Repo law are prose', () => {
  const o = parseOverlay(OVERLAY);
  assert.deepEqual(o.setup, ['npm ci']);
  assert.deepEqual(o.gates, ['npm test', 'npm run lint']);
  assert.equal(o.taste, 'Quiet interfaces. No modals.');
  assert.equal(o.repo_law, 'Never touch migrations/.');
  assert.equal(o.warnings.length, 1);
  assert.match(o.warnings[0], /install the browsers first/);
});

test('config: CLI beats overlay beats default, and every value names its source', () => {
  const base = { id: 'h1', cwd: '/r', home: '/home/u', platform: 'linux', tmpdir: '/tmp', exists: () => false };
  const { config, sources } = resolveConfig({ ...base, overlay: parseOverlay(OVERLAY), cli: { hours: '2', gate: ['make check'] } });
  assert.equal(config.hours, 2); assert.equal(sources.hours, 'cli');
  assert.equal(config.ideas_per_seat, 6); assert.equal(sources.ideas, 'overlay');
  assert.equal(config.sprint_min, 60); assert.equal(sources.sprint_min, 'default');
  assert.deepEqual(config.ideators, ['claude:claude-opus-5-5@high', 'codex:gpt-6.1-sol@high']);
  assert.deepEqual(config.gates, ['make check']); assert.equal(sources.gates, 'cli');
  assert.deepEqual(config.setup, ['npm ci']); assert.equal(sources.setup, 'overlay');
  assert.equal(config.build_effort, 'max');
  assert.equal(config.vault, path.join('/r', '.hackathon'));
  assert.match(sources.vault, /no listed vault exists/);
  assert.equal(config.worktrees_root, '/tmp/hk-h1');
  const d = resolveConfig({ ...base, cli: {} });
  assert.deepEqual(d.config.ideators, DEFAULT_IDEATORS.split(','));
  assert.equal(d.config.mode, 'long');
  assert.throws(() => resolveConfig({ ...base, cli: { ideators: 'claude:opus@ultra' } }), /unknown effort/);
  assert.throws(() => resolveConfig({ ...base, cli: { 'baseline-frac': '1.2' } }), /baseline_frac/);
  assert.throws(() => resolveConfig({ ...base, cli: { hours: true } }), /needs a value/);
});

test('config: the default session cap never cuts a sprint plan short; an explicit one is kept and warned', () => {
  const base = { id: 'h1', cwd: '/r', platform: 'linux', tmpdir: '/tmp' };
  const r = resolveConfig({ ...base, cli: { sprints: true, 'sprint-min': '30' } });
  assert.equal(r.config.mode, 'sprints');
  assert.ok(r.config.max_sessions >= 1 + Math.ceil((300 * 0.65) / 30));
  assert.match(r.warnings.join('\n'), /raised/);
  const k = resolveConfig({ ...base, cli: { sprints: true, 'sprint-min': '30', 'max-sessions': '4' } });
  assert.equal(k.config.max_sessions, 4);
  assert.match(k.warnings.join('\n'), /stops early/);
});

test('config: first existing vault wins; worktrees root is per hackathon', () => {
  const exists = (p) => p === path.resolve('/r', 'b');
  assert.equal(resolveVault(['a', 'b'], { cwd: '/r', exists }).root, path.resolve('/r', 'b'));
  assert.equal(resolveVault('~/v', { cwd: '/r', home: '/h', exists: (p) => p === path.resolve('/h', 'v') }).root, path.resolve('/h', 'v'));
  assert.equal(resolveWorktreesRoot(null, { id: 'x', platform: 'win32' }), 'C:/t/hk-x');
  assert.equal(resolveWorktreesRoot('D:/wt/<id>', { id: 'x', platform: 'win32' }), 'D:/wt/x');
  assert.equal(resolveWorktreesRoot('/wt', { id: 'x', platform: 'linux' }), path.join('/wt', 'hk-x'));
});

// ---------------------------------------------------------------- ideas

test('idea validation: required strings, surface, string arrays; empty grounding warns', () => {
  assert.deepEqual(validateIdea(idea()).problems, []);
  const bad = validateIdea(idea({ pitch: '  ', surface: 'mobile', stretch: 'x' }));
  assert.equal(bad.problems.length, 3);
  assert.match(bad.problems.join(' '), /pitch/); assert.match(bad.problems.join(' '), /surface/); assert.match(bad.problems.join(' '), /stretch/);
  const w = validateIdea(idea({ grounding: [] }));
  assert.deepEqual(w.problems, []); assert.match(w.warnings[0], /grounding is empty/);
  assert.deepEqual(validateIdea(idea({ surface: ' Both ' })).problems, []);
  const doc = validateIdeasDoc({ seat_notes: 'n', ideas: [idea(), idea({ risks: '' }), idea({ grounding: [] })] }, 10);
  assert.equal(doc.valid.length, 2);
  assert.equal(doc.invalid.length, 1); assert.equal(doc.invalid[0].index, 2);
  assert.ok(doc.warnings.some((x) => /3 idea\(s\) proposed, 10 asked for/.test(x)));
  assert.ok(doc.warnings.some((x) => /idea 3: grounding/.test(x)));
  assert.match(validateIdeasDoc({ nope: 1 }).fatal, /no "ideas" array/);
});

test('recovery: the last json fence wins; else the last top-level object with an ideas array', () => {
  const a = { ideas: [idea({ title: 'first' })] };
  const b = { ideas: [idea({ title: 'second {not a brace}' })] };
  const fenced = `Here.\n\`\`\`json\n${JSON.stringify(a)}\n\`\`\`\nRevised:\n\`\`\`json\n${JSON.stringify(b, null, 2)}\n\`\`\`\nDone.`;
  assert.equal(recoverFromFinal(fenced).ideas[0].title, 'second {not a brace}');
  const bare = `I wrote this: ${JSON.stringify({ seat_notes: 'x', ideas: [idea({ title: 'bare' })] })} - bye {oops`;
  assert.equal(recoverFromFinal(bare).ideas[0].title, 'bare');
  const brokenFence = `\`\`\`json\n{ "ideas": [ \n\`\`\`\nbut ${JSON.stringify(a)}`;
  assert.equal(recoverFromFinal(brokenFence).ideas[0].title, 'first');
  assert.equal(recoverFromFinal('no json here {"a": 1}'), null);
  assert.equal(recoverFromFinal(''), null);
});

// ---------------------------------------------------------------- board

const SPECS = ['claude:claude-opus-5-5@high', 'claude:claude-sonnet-5-5@high', 'codex:gpt-6.1-sol@high', 'muse:muse-wonder-1.0@high'];
const seatId = (spec) => spec.replace(':', '-').replace('@', '_');
const leakyIdeas = (spec) => [
  idea({ title: `Built by ${spec.split(':')[1].split('@')[0]}`, pitch: 'As Claude Opus I propose this. Sonnet agrees.', insight: `Seat ${seatId(spec)} via codex and grok and agy and muse.` }),
  idea({ surface: 'backend', grounding: [`src/x.ts - ${spec}`, 'lib/y - plain'], risks: 'OpenAI gpt-6 may differ; Anthropic too.' }),
];

test('board letters are deterministic per hackathon id and every seat string is scrubbed', () => {
  const seats = SPECS.map((spec) => ({ id: seatId(spec), spec, ideas: leakyIdeas(spec) }));
  const material = ['Track: make the claude-opus-5-5 runner observable. We use Claude Code daily.'];
  const one = buildBoard({ hackathonId: 'hk-a', seats, material });
  const two = buildBoard({ hackathonId: 'hk-a', seats: [...seats].reverse(), material });
  assert.deepEqual(one.letters, two.letters);
  assert.deepEqual(Object.keys(one.letters).sort(), ['A', 'B', 'C', 'D']);
  assert.equal(one.ideas.length, 8);
  assert.deepEqual(one.ideas.map((i) => i.id).slice(0, 2), ['A1', 'A2']);
  assert.ok(one.redactions > 0);
  // A material phrase that names one of this hackathon's seats is not protected.
  assert.ok(!one.protect.some((p) => /claude-opus-5-5/i.test(p)));
  const { groups } = groupIdeas(one.ideas);
  const html = boardHtml({ title: 'Observability hackathon', generated: '2026-10-28', groups, ideas: one.ideas, seatCount: 4 });
  const md = boardMarkdown({ title: 'Observability hackathon', generated: '2026-10-28', groups, ideas: one.ideas });
  for (const text of [html, md, JSON.stringify(one.ideas)]) {
    assert.deepEqual(leaks(text, SPECS, { engines: true }), []);
    const lower = text.toLowerCase();
    for (const w of ['claude', 'opus', 'sonnet', 'codex', 'grok', 'agy', 'muse', 'gpt-6', 'openai', 'anthropic', 'wonder']) {
      assert.ok(!lower.includes(w), `board contains "${w}"`);
    }
  }
  const other = buildBoard({ hackathonId: 'hk-b', seats, material });
  assert.equal(Object.keys(other.letters).length, 4);
});

test('leaks names a surviving seat string; seatStrings covers ids, specs and model slugs', () => {
  assert.deepEqual(leaks('built on gpt-6.1-sol', ['codex:gpt-6.1-sol@high']), ['gpt-6.1-sol']);
  assert.deepEqual(leaks('a quiet board', ['codex:gpt-6.1-sol@high']), []);
  const ss = seatStrings(['codex:gpt-6.1-sol@high#b']);
  for (const s of ['codex:gpt-6.1-sol@high#b', 'codex:gpt-6.1-sol', 'gpt-6.1-sol', 'codex', 'codex-gpt-6.1-sol_high-b']) assert.ok(ss.includes(s), s);
  assert.ok(!ss.includes('b'));
});

test('board page: self-contained, filter row, search, light and dark, revealed copy shows seats', () => {
  const ideas = [{ id: 'A1', letter: 'A', n: 1, ...idea() }, { id: 'B1', letter: 'B', n: 1, ...idea({ surface: 'backend', title: '<script>x</script>' }) }];
  const { groups, warnings } = groupIdeas(ideas, { clusters: [{ name: 'Review', note: 'two takes', ideas: ['A1', 'Z9'] }] });
  assert.deepEqual(groups.map((g) => g.name), ['Review', 'Unclustered']);
  assert.match(warnings[0], /Z9/);
  const html = boardHtml({ title: 'T', generated: 'now', groups, ideas, seatCount: 2 });
  assert.ok(!/(?:src|href)=["']https?:/i.test(html) && !/@import|url\(/i.test(html));
  assert.match(html, /prefers-color-scheme: dark/);
  assert.match(html, /position:sticky/);
  assert.match(html, /type="search"/);
  assert.match(html, /data-surface="backend"/);
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
  assert.ok(!html.includes('<script>x</script>'));
  const rev = boardHtml({ title: 'T', generated: 'now', groups, ideas, seatCount: 2, reveal: { seatOf: { A1: 'claude:x@high', B1: 'codex:y@high' }, pickOf: { B1: 'e1' } } });
  assert.match(rev, /claude:x@high/);
  assert.match(rev, /Shortlisted - e1/);
  assert.match(rev, /class="card picked"/);
});

// ---------------------------------------------------------------- clock

test('planSession long: full, continuation, resume, stop near deadline, seat limit, max sessions', () => {
  const started = Date.UTC(2026, 9, 28, 9);
  const deadline = started + 5 * HOUR;
  const base = { mode: 'long', started, deadline, maxSessions: 6, baselineFrac: 0.35, sprintMin: 60 };
  assert.deepEqual(planSession({ ...base, now: started, sessions: 0 }), { end: deadline, kind: 'full' });
  assert.deepEqual(planSession({ ...base, now: started + 2 * HOUR, sessions: 1, lastOutcome: 'completed' }), { end: deadline, kind: 'continuation' });
  assert.deepEqual(planSession({ ...base, now: started + HOUR, sessions: 1, lastOutcome: 'errored' }), { end: deadline, kind: 'resume' });
  assert.deepEqual(planSession({ ...base, now: started + HOUR, sessions: 2, lastOutcome: 'timed-out' }), { end: deadline, kind: 'resume' });
  assert.deepEqual(planSession({ ...base, now: started + HOUR, sessions: 1, lastOutcome: 'interrupted' }), { end: deadline, kind: 'resume' });
  assert.equal(planSession({ ...base, now: deadline - 9 * MIN, sessions: 1, lastOutcome: 'completed' }), null);
  assert.equal(planSession({ ...base, now: deadline + MIN, sessions: 1, lastOutcome: 'timed-out' }), null);
  assert.ok(planSession({ ...base, now: deadline - 11 * MIN, sessions: 1, lastOutcome: 'completed' }));
  assert.equal(planSession({ ...base, now: started + HOUR, sessions: 1, lastOutcome: 'seat-limit' }), null);
  assert.match(planSessionWhy({ ...base, now: started + HOUR, sessions: 1, lastOutcome: 'seat-limit' }).reason, /usage limit/);
  // The host's explicit --resume-limited after the reset: one resume to the same deadline, never past it.
  assert.deepEqual(planSession({ ...base, now: deadline - 30 * MIN, sessions: 2, lastOutcome: 'seat-limit', resumeLimit: true }), { end: deadline, kind: 'resume' });
  assert.equal(planSession({ ...base, now: deadline - 5 * MIN, sessions: 2, lastOutcome: 'seat-limit', resumeLimit: true }), null);
  assert.equal(planSession({ ...base, now: started + HOUR, sessions: 6, lastOutcome: 'completed' }), null);
  assert.equal(planSession({ ...base, now: started + HOUR, sessions: new Array(6).fill({}), lastOutcome: 'completed' }), null);
  assert.match(planSessionWhy({ ...base, now: deadline - MIN, sessions: 1, lastOutcome: 'completed' }).reason, /10 min/);
});

test('planSession sprints: baseline end, sprint chunks clamped to the deadline, resume', () => {
  const started = Date.UTC(2026, 9, 28, 9);
  const deadline = started + 5 * HOUR;
  const base = { mode: 'sprints', started, deadline, maxSessions: 9, baselineFrac: 0.35, sprintMin: 60 };
  const baselineEnd = started + 0.35 * 5 * HOUR; // 105 min
  assert.deepEqual(planSession({ ...base, now: started, sessions: 0 }), { end: baselineEnd, kind: 'baseline' });
  const now = baselineEnd + 2 * MIN;
  assert.deepEqual(planSession({ ...base, now, sessions: 1, lastOutcome: 'timed-out' }), { end: now + 60 * MIN, kind: 'sprint' });
  assert.deepEqual(planSession({ ...base, now, sessions: 1, lastOutcome: 'completed' }), { end: now + 60 * MIN, kind: 'sprint' });
  const late = deadline - 40 * MIN;
  assert.deepEqual(planSession({ ...base, now: late, sessions: 4, lastOutcome: 'timed-out' }), { end: deadline, kind: 'sprint' });
  assert.deepEqual(planSession({ ...base, now: started + 30 * MIN, sessions: 1, lastOutcome: 'errored' }), { end: baselineEnd, kind: 'resume' });
  assert.deepEqual(planSession({ ...base, now: started + 3 * HOUR, sessions: 3, lastOutcome: 'errored' }), { end: started + 4 * HOUR, kind: 'resume' });
  assert.equal(planSession({ ...base, now: deadline - 5 * MIN, sessions: 4, lastOutcome: 'timed-out' }), null);
  // A whole sprint run never plans a session past the deadline.
  let t = started;
  let n = 0;
  let plan;
  while ((plan = planSession({ ...base, now: t, sessions: n, lastOutcome: n ? 'timed-out' : null }))) {
    assert.ok(plan.end <= deadline && plan.end > t);
    t = plan.end; n += 1;
  }
  assert.equal(n, 1 + Math.ceil((5 * HOUR - 105 * MIN) / (60 * MIN)));
});

test('clock formatting: ISO local with offset round-trips; human durations; session lines', () => {
  const ms = Date.UTC(2026, 9, 28, 12, 45, 0);
  const iso = isoLocal(ms);
  assert.match(iso, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
  assert.equal(Date.parse(iso), ms);
  assert.match(hhmm(ms), /^\d{2}:\d{2}$/);
  assert.equal(humanDuration(130 * MIN), '2 h 10 min');
  assert.equal(humanDuration(5 * MIN), '5 min');
  assert.equal(humanDuration(2 * HOUR), '2 h');
  assert.equal(sessionLine({ kind: 'full', n: 1 }), 'Session 1 of a long run: you have the whole clock.');
  assert.equal(sessionLine({ kind: 'continuation', n: 3, now: 0, deadline: 130 * MIN }),
    'Session 3 (continuation): you stopped with 2 h 10 min left. Read .hackathon/HACKLOG.md, then keep mastering - the clock is the point.');
  assert.match(sessionLine({ kind: 'baseline', n: 1, now: 0, end: ms, deadline: ms + HOUR }), /^Sprint 1 - baseline: this session ends at \d{2}:\d{2}; reach the baseline before then\.$/);
  assert.match(sessionLine({ kind: 'resume', n: 2, now: 0, end: HOUR, deadline: 2 * HOUR, lastOutcome: 'errored' }), /resume.*errored.*2 h left/);
});

// ---------------------------------------------------------------- templates

test('renderTemplate throws on an unknown placeholder and on an empty required value', () => {
  assert.equal(renderTemplate('a {{x}} b', { x: 1, unused: 2 }), 'a 1 b');
  assert.throws(() => renderTemplate('a {{x}} {{y}}', { x: 1 }), /no value: y/);
  assert.throws(() => renderTemplate('a {{x}}', { x: '' }), /not optional: x/);
  assert.equal(renderTemplate('a{{taste}}b', { taste: '' }), 'ab');
  // One pass: a value that itself contains a placeholder is not re-expanded.
  assert.equal(renderTemplate('{{x}}', { x: '{{y}}' }), '{{y}}');
});

test('both real templates fill completely', () => {
  const ideator = renderTemplate(fs.readFileSync(path.join(REFS, 'ideator-brief.md'), 'utf8'), {
    ideas: '10', hours: '5', track: 'Make it observable.', dossier: '', baseline_frac_pct: '35', taste: '', out: '.hackathon/IDEAS.json',
  });
  assert.ok(!ideator.includes('{{'), 'ideator brief has a placeholder left');
  assert.match(ideator, /propose 10 projects/);
  const builder = renderTemplate(fs.readFileSync(path.join(REFS, 'builder-brief.md'), 'utf8'), {
    title: 'Live diff lens', track: 'Make it observable.', idea: ideaMarkdown({ id: 'A1', ...idea() }), owner_note: '', hours: '5',
    started: '2026-10-28T09:00:00+01:00 (09:00)', deadline: '2026-10-28T14:00:00+01:00 (14:00)', baseline_by: '2026-10-28T10:45:00+01:00 (10:45)',
    session_line: 'Session 1 of a long run: you have the whole clock.', port: '3301', branch: 'hackathon/h/e1',
    gates: '- `npm test`', taste: '', repo_law: '', dossier_path: '.hackathon/DOSSIER.md',
  });
  assert.ok(!builder.includes('{{'), 'builder brief has a placeholder left');
  assert.match(builder, /port \*\*3301\*\*/);
});

test('markdownToHtml escapes everything and renders headings, lists, code', () => {
  const h = markdownToHtml('# Run it\n\n1. `npm start`\n2. open <b>\n\n```\n<img onerror=x>\n```\n\nPlain **bold** text.');
  assert.match(h, /<h3>Run it<\/h3>/);
  assert.match(h, /<ol>\n<li><code>npm start<\/code><\/li>/);
  assert.ok(h.includes('open &lt;b&gt;'));
  assert.ok(h.includes('<pre><code>&lt;img onerror=x&gt;</code></pre>'));
  assert.match(h, /<strong>bold<\/strong>/);
  assert.equal(escapeHtml(`"'&`), '&quot;&#39;&amp;');
});

test('demoteHeadings pushes a quoted track under the brief heading, never inside a fence', () => {
  assert.equal(demoteHeadings('# Track\ntext\n```sh\n# a comment\n```\n###### deep'), '### Track\ntext\n```sh\n# a comment\n```\n###### deep');
});

// ---------------------------------------------------------------- ledger and exclude

const STATE = {
  id: 'h1', title: 'Hack', created: '2026-10-28T09:00:00+01:00', mode: 'long', hours: 5,
  ideators: ['claude:claude-opus-5-5@high', 'codex:gpt-6.1-sol@high'],
  ideation: {
    a: { spec: 'claude:claude-opus-5-5@high', letter: 'A', count: 10 },
    b: { spec: 'codex:gpt-6.1-sol@high', letter: 'B', count: 8 },
  },
  shortlist: [{ idea: 'A3', entry: 'e1' }, { idea: 'B2', entry: 'e2' }],
  entries: {
    e1: { idea: 'A3', title: 'One', spec: 'claude:claude-opus-5-5@xhigh', sessions: [{ outcome: 'completed' }] },
    e2: { idea: 'B2', title: 'Two', spec: 'claude:claude-opus-5-5@xhigh', sessions: [{ outcome: 'timed-out' }] },
  },
  winner: 'e2', runner_up: 'e1', verdict_note: 'Two felt finished.', owner_note: 'Go small.',
};

test('seat ledger: effort stripped, idempotent per hackathon id', () => {
  assert.equal(seatKey('claude:claude-opus-5-5@xhigh#b'), 'claude:claude-opus-5-5');
  const c = seatContributions(STATE);
  assert.deepEqual(c['claude:claude-opus-5-5'], { proposed: 10, shortlisted: 1, built: 2, won: 1, winning_idea: 0 });
  assert.deepEqual(c['codex:gpt-6.1-sol'], { proposed: 8, shortlisted: 1, built: 0, won: 0, winning_idea: 1 });
  let ledger = upsertSeatLedger(null, 'h1', c);
  const once = renderSeatsMd(ledger);
  ledger = upsertSeatLedger(ledger, 'h1', seatContributions(STATE));
  ledger = upsertSeatLedger(JSON.parse(JSON.stringify(ledger)), 'h1', seatContributions(STATE));
  assert.equal(renderSeatsMd(ledger), once);
  assert.equal(seatTotals(ledger)['claude:claude-opus-5-5'].hackathons, 1);
  ledger = upsertSeatLedger(ledger, 'h2', { 'claude:claude-opus-5-5': { proposed: 5, shortlisted: 0, built: 0, won: 0, winning_idea: 0 } });
  const t = seatTotals(ledger)['claude:claude-opus-5-5'];
  assert.equal(t.hackathons, 2); assert.equal(t.proposed, 15); assert.equal(t.won, 1);
  assert.match(renderSeatsMd(ledger), /\| claude:claude-opus-5-5 \| 2 \| 15 \| 1 \| 2 \| 1 \| 0 \|/);
});

test('index row upserts by id; the note carries both owner notes', () => {
  const row = { date: '2026-10-28', id: 'h1', title: 'Hack', mode: 'long', hours: 5, entries: 2, winner: 'pending', note: 'a | b' };
  const one = upsertIndexRow(null, row);
  assert.equal(upsertIndexRow(one, row), one);
  const two = upsertIndexRow(one, { ...row, winner: 'Two (claude:x@high)' });
  assert.equal(two.split('\n').filter((l) => l.includes('[[hackathons/h1')).length, 1);
  assert.match(two, /Two \(claude:x@high\)/);
  assert.match(two, /a \\\| b/);
  const three = upsertIndexRow(two, { ...row, id: 'h2' });
  assert.equal(three.split('\n').filter((l) => l.includes('[[hackathons/')).length, 2);
  const note = renderHackathonNote({ state: STATE, track: 'T', board: [{ id: 'A3', title: 'One', seat: 'claude:claude-opus-5-5@high', shortlisted: 'e1' }], entries: [] });
  assert.match(note, /\*\*Winner:\*\* e2 - Two/);
  assert.match(note, /Two felt finished\./);
  assert.match(note, /Go small\./);
});

// ---------------------------------------------------------------- packs

const BOARD_IDS = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3'];
const pack = (over = {}) => ({ title: 'Broad sweep', focus: 'broad', ideas: ['A1', 'B2'], builder: 'claude:claude-opus-5-5@xhigh', brief: 'Fuse them.\n\nSecond paragraph.', ...over });

test('packs: parse, validate, overlap allowed', () => {
  const ok = validatePacks({ packs: [pack(), pack({ title: 'Deep one', focus: 'deep', ideas: ['a1', 'B3'], note: 'Go deep.' })] }, BOARD_IDS);
  assert.deepEqual(ok.problems, []);
  assert.equal(ok.packs.length, 2);
  assert.deepEqual(ok.packs[1].ideas, ['A1', 'B3']); // ids normalized; A1 sits in both packs on purpose
  assert.equal(ok.packs[1].note, 'Go deep.');
  const bad = validatePacks({ packs: [pack({ ideas: ['A1', 'Z9'] }), pack({ builder: '' }), pack({ title: 'broad SWEEP' }), pack({ title: 'X', focus: 'wide', brief: ' ' }), pack({ title: 'Y', builder: 'claude:opus@ultra' })] }, BOARD_IDS);
  const text = bad.problems.join('\n');
  assert.match(text, /idea Z9 is not on the board/);
  assert.match(text, /builder is required/);
  assert.match(text, /title repeats pack 1/);
  assert.match(text, /focus "wide"/);
  assert.match(text, /brief is missing/);
  assert.match(text, /unknown effort/);
  assert.deepEqual(bad.packs, []);
  assert.match(validatePacks({ packs: [] }, BOARD_IDS).problems[0], /non-empty "packs"/);
  assert.match(validatePacks({ packs: [pack({ ideas: ['A1', 'a1'] })] }, BOARD_IDS).problems[0], /repeat an id/);
});

test('pack IDEA.md carries the fusion brief, the license and every fused card in full', () => {
  const cards = [{ id: 'A1', ...idea({ title: 'Card one' }) }, { id: 'B2', ...idea({ title: 'Card two', insight: 'Second insight.' }) }];
  const md = packMarkdown({ title: 'Broad sweep', focus: 'broad', brief: 'Fuse them.\n\nSecond paragraph.', note: 'Keep it calm.', cards });
  assert.ok(md.startsWith('# Pack: Broad sweep\n'));
  assert.match(md, /\*\*Focus:\*\* broad/);
  assert.match(md, /Fuse them\.\n\nSecond paragraph\./);
  assert.match(md, /Keep it calm\./);
  assert.ok(md.includes(PACK_LICENSE));
  assert.match(md, /## Ideas fused into this pack/);
  for (const c of cards) {
    assert.ok(md.includes(`### ${c.id} - ${c.title}`));
    for (const f of ['pitch', 'user_moment', 'insight', 'baseline', 'mastery', 'risks']) assert.ok(md.includes(c[f]), `${c.id} ${f}`);
    for (const g of c.grounding) assert.ok(md.includes(g));
  }
});

test('packs ledger: an idea in two packs is shortlisted once; built and won go to the pack builder', () => {
  const state = {
    ...STATE,
    shortlist: [{ entry: 'e1', title: 'Broad', ideas: ['A3', 'B2'] }, { entry: 'e2', title: 'Deep', ideas: ['A3'] }, { entry: 'e3', title: 'Deep B', ideas: ['B2', 'B5'] }],
    entries: {
      e1: { idea: 'A3', ideas: ['A3', 'B2'], pack: { focus: 'broad' }, title: 'Broad', spec: 'grok:grok-4.7@high', sessions: [{ outcome: 'completed' }] },
      e2: { idea: 'A3', ideas: ['A3'], pack: { focus: 'deep' }, title: 'Deep', spec: 'claude:claude-opus-5-5@xhigh', sessions: [] },
      e3: { idea: 'B2', ideas: ['B2', 'B5'], pack: { focus: 'deep' }, title: 'Deep B', spec: 'claude:claude-opus-5-5@xhigh', sessions: [{ outcome: 'timed-out' }] },
    },
    winner: 'e1',
  };
  const c = seatContributions(state);
  assert.equal(c['claude:claude-opus-5-5'].shortlisted, 1); // A3 in two packs counts once
  assert.equal(c['codex:gpt-6.1-sol'].shortlisted, 2); // B2 (two packs) and B5
  assert.deepEqual(c['grok:grok-4.7'], { proposed: 0, shortlisted: 0, built: 1, won: 1, winning_idea: 0 });
  assert.equal(c['claude:claude-opus-5-5'].built, 1);
  assert.equal(c['claude:claude-opus-5-5'].winning_idea, 1);
  assert.equal(c['codex:gpt-6.1-sol'].winning_idea, 1);
  const labels = shortlistLabels(state);
  assert.equal(labels.A3, 'e1 "Broad", e2 "Deep"');
  assert.equal(labels.B5, 'e3 "Deep B"');
  assert.equal(shortlistLabels(STATE).A3, 'e1');
  assert.equal(entryIdeaLabel(state.entries.e3), 'pack [deep]: B2, B5');
  assert.equal(entryIdeaLabel(STATE.entries.e1), 'A3');
});

test('exclude line is appended once', () => {
  const a = addExcludeLine('# git ls-files --others --exclude-from=.git/info/exclude\n*.log');
  assert.ok(a.changed);
  assert.equal(a.text, '# git ls-files --others --exclude-from=.git/info/exclude\n*.log\n.hackathon/\n');
  const b = addExcludeLine(a.text);
  assert.equal(b.changed, false);
  assert.equal(b.text, a.text);
  assert.equal(addExcludeLine('').text, '.hackathon/\n');
  assert.equal(addExcludeLine('x\r\n.hackathon/\r\n').changed, false);
});

// ---------------------------------------------------------------- 1.1.0: lessons of the first run

test('planSession: host-ended sessions do not spend max_sessions; a declared-done builder stops', () => {
  const started = Date.UTC(2026, 9, 28, 9);
  const deadline = started + 5 * HOUR;
  const base = { mode: 'long', started, deadline, maxSessions: 6, baselineFrac: 0.35, sprintMin: 60 };
  const seat = (outcome) => ({ outcome });
  // Five seat sessions and one host death: the sixth slot is still the seat's.
  const six = [seat('completed'), seat('completed'), seat('interrupted'), seat('completed'), seat('completed'), seat('completed')];
  assert.equal(countedSessions(six), 5);
  assert.deepEqual(planSession({ ...base, now: started + 3 * HOUR, sessions: six, lastOutcome: 'completed' }), { end: deadline, kind: 'continuation' });
  assert.equal(planSession({ ...base, now: started + 3 * HOUR, sessions: [...six, seat('completed')], lastOutcome: 'completed' }), null);
  assert.equal(countedSessions([seat('seat-limit'), seat('timed-out')]), 1);
  assert.equal(countedSessions(4), 4);
  // A history of one host death is still a resume, not a fresh full session.
  assert.deepEqual(planSession({ ...base, now: started + HOUR, sessions: [seat('interrupted')], lastOutcome: 'interrupted' }), { end: deadline, kind: 'resume' });
  const done = planSessionWhy({ ...base, now: started + 2 * HOUR, sessions: [seat('completed')], lastOutcome: 'completed', declaredDone: 'the atlas is complete' });
  assert.equal(done.plan, null);
  assert.match(done.reason, /declared the entry done: the atlas is complete/);
  assert.match(planSessionWhy({ ...base, now: started + 2 * HOUR, sessions: 1, lastOutcome: 'completed', declaredDone: true }).reason, /declared the entry done$/);
  // Unsaid done: e3's sessions 5-8 of the first run each ended in 1-4 min.
  const quick = [{ outcome: 'completed', wall_s: 13260 }, { outcome: 'completed', wall_s: 60 }, { outcome: 'completed', wall_s: 240 }];
  assert.match(planSessionWhy({ ...base, now: started + 4 * HOUR, sessions: quick, lastOutcome: 'completed' }).reason, /two sessions in a row within 5 min/);
  assert.ok(planSession({ ...base, now: started + 4 * HOUR, sessions: [quick[0], quick[1]], lastOutcome: 'completed' }), 'one quick session is not a pattern');
  assert.ok(planSession({ ...base, now: started + 4 * HOUR, sessions: [quick[1], { outcome: 'errored', wall_s: 30 }], lastOutcome: 'errored' }), 'an errored quick session is a resume');
});

test('preflight: memory sized to the field, the reaper note, agy effort as it runs', () => {
  const GB = 1024 ** 3;
  const short = ramCheck({ freeBytes: 5.7 * GB, totalBytes: 63 * GB, entries: 3 });
  assert.equal(short.ok, false);
  assert.equal(short.needGb, 13);
  assert.match(short.line, /free RAM 5\.7 of 63 GB; 3 entries x 3 GB \+ 4 GB reserve = 13 GB/);
  assert.equal(ramCheck({ freeBytes: 30 * GB, totalBytes: 63 * GB, entries: 4 }).ok, true);
  assert.match(ramCheck({ freeBytes: GB, totalBytes: 8 * GB, entries: 1, perEntryGb: 2, reserveGb: 1 }).line, /1 entry x 2 GB/);
  assert.equal(reaperNote({}), null);
  assert.equal(reaperNote({ CLAUDECODE: '1', CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP: '1' }), null);
  assert.match(reaperNote({ CLAUDECODE: '1' }), /CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP=1/);
  assert.equal(effectiveSpec('agy:gemini-4-argon@xhigh'), 'agy:gemini-4-argon@high');
  assert.equal(effectiveSpec('agy:gemini-4-argon@max#b'), 'agy:gemini-4-argon@high#b');
  assert.equal(effectiveSpec('agy:gemini-3.8-flash-medium@xhigh'), 'agy:gemini-3.8-flash-medium@medium');
  assert.equal(effectiveSpec('agy:gemini-4-argon@low'), 'agy:gemini-4-argon@low');
  assert.equal(effectiveSpec('claude:claude-opus-5-5@xhigh'), 'claude:claude-opus-5-5@xhigh');
});

test('state lock: one writer, a held lock waits then throws, a stale lock is broken', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hk-lock-'));
  try {
    const file = path.join(dir, 'hackathon.json');
    assert.equal(withFileLock(file, () => fs.existsSync(`${file}.lock`)), true);
    assert.equal(fs.existsSync(`${file}.lock`), false);
    assert.throws(() => withFileLock(file, () => { throw new Error('inner'); }), /inner/);
    assert.equal(fs.existsSync(`${file}.lock`), false, 'released after a throw');
    fs.writeFileSync(`${file}.lock`, '1 held');
    assert.throws(() => acquireLock(`${file}.lock`, { waitMs: 0, sleep: () => {} }), /held for/);
    const old = new Date(Date.now() - 60000);
    fs.utimesSync(`${file}.lock`, old, old);
    assert.equal(withFileLock(file, () => 'ran', { staleMs: 30000, waitMs: 0 }), 'ran');
    assert.equal(fs.existsSync(`${file}.lock`), false);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('verdict fusion: every entry gets a disposition; wrap keeps what the follow-up builds from', () => {
  const ids = ['e1', 'e2', 'e3', 'e4'];
  const ok = parseFusion('e1=base, e2=absorb,e3=defer,E4=Drop', ids);
  assert.deepEqual(ok.problems, []);
  assert.deepEqual(ok.dispositions, { e1: 'base', e2: 'absorb', e3: 'defer', e4: 'drop' });
  assert.equal(fusionBase(ok.dispositions), 'e1');
  const text = (t) => parseFusion(t, ids).problems.join('\n');
  assert.match(text('e1=base,e2=absorb,e3=defer'), /e4 has no disposition/);
  assert.match(text('e1=base,e2=base,e3=drop,e4=drop'), /more than one base/);
  assert.match(text('e1=keep,e2=absorb,e3=drop,e4=drop'), /disposition is one of/);
  assert.match(text('e1=defer,e2=drop,e3=drop,e4=drop'), /needs a base or an absorbed entry/);
  assert.match(text('e9=base'), /e9 is not an entry/);
  assert.match(text(''), /names no entry/);
  assert.deepEqual(parseFusion('e1=base,e1=drop,e2=drop,e3=drop,e4=drop', ids).dispositions, {});
  const state = { entries: { e1: { title: 'A' }, e2: { title: 'B' }, e3: { title: 'C' }, e4: { title: 'D' } }, winner: 'e1', dispositions: ok.dispositions };
  assert.deepEqual(wrapPlan(state), { remove: ['e3', 'e4'], keep: [{ eid: 'e1', why: 'base' }, { eid: 'e2', why: 'absorb' }] });
  assert.deepEqual(wrapPlan(state, { release: true }).remove, ids);
  assert.deepEqual(wrapPlan({ entries: state.entries, winner: 'e2' }), { remove: ['e1', 'e3', 'e4'], keep: [{ eid: 'e2', why: 'winner' }] });
  assert.deepEqual(wrapPlan({ entries: state.entries, closed: 'none' }).keep, []);
  assert.equal(verdictLabel(state), 'fusion: e1 base, e2 absorb, e3 defer, e4 drop');
  assert.equal(verdictLabel({ entries: state.entries, winner: 'e2', runner_up: 'e1' }), 'winner e2 B, runner-up e1');
  assert.equal(verdictLabel({ closed: 'nothing ran' }), 'closed: nothing ran');
  assert.equal(verdictLabel({}), 'undecided');
  const note = renderHackathonNote({ state: { ...STATE, winner: 'e1', runner_up: null, dispositions: { e1: 'base', e2: 'absorb' }, followup: '/spark audio-agent-studio' }, track: 'T', board: [], entries: [] });
  assert.match(note, /dispositions: \{e1: base, e2: absorb\}/);
  assert.match(note, /\*\*Fusion:\*\*.*next: \/spark audio-agent-studio/);
  assert.match(note, /- \*\*absorb\*\* e2 - Two - built by/);
});

test('pick advice: more picks than seats are steered to packs', () => {
  assert.equal(pickAdvice(3, 2), null);
  assert.equal(pickAdvice(12, 4).refuse, true);
  assert.match(pickAdvice(12, 4).message, /shortlist --packs/);
  assert.equal(pickAdvice(5, 6).refuse, false);
  assert.match(pickAdvice(5, 6).message, /consider packs/);
  assert.equal(pickAdvice(1, 2).refuse, false);
});

test('sharedIdeas counts entries, not commas in a pack title', () => {
  const state = { shortlist: [
    { entry: 'e1', title: 'A real AI agent, fenced', ideas: ['B2'] },
    { entry: 'e2', title: 'Say it, then see it', ideas: ['A5', 'B5'] },
    { entry: 'e3', title: 'Broad sweep', ideas: ['B5', 'A7'] },
  ] };
  assert.deepEqual(sharedIdeas(state), { B5: ['e2', 'e3'] });
  assert.deepEqual(sharedIdeas({ shortlist: [{ entry: 'e1', idea: 'A3' }] }), {});
});

// ---------------------------------------------------------------- funding (credit night)

const KEY = 'sk-ant-test-0000';
const keyNight = (over = {}) => ({ ...fundingRecord({ source: 'key', until: '08:00' }), ...over });

test('funding record: --cloud defaults, and the refusals that keep a key off the global env', () => {
  const f = fundingRecord({ source: 'key', until: '08:00' });
  assert.deepEqual(f, { source: 'key', key_env: DEFAULT_KEY_ENV, credit_usd: null, until: '08:00', fallback: 'subscription', switched: null });
  assert.equal(fundingRecord().source, 'plan');
  assert.equal(fundingRecord().key_env, null);
  assert.throws(() => fundingRecord({ source: 'key', keyEnv: 'ANTHROPIC_API_KEY' }), /must not be ANTHROPIC_API_KEY/);
  assert.throws(() => fundingRecord({ source: 'key', keyEnv: 'sk-ant-pasted-key' }), /env var NAME/);
  assert.throws(() => fundingRecord({ source: 'cloud' }), /plan or key/);
  assert.throws(() => fundingRecord({ source: 'key', creditUsd: '0' }), /positive/);
  assert.throws(() => fundingRecord({ source: 'key', until: '8am' }), /HH:MM/);
  assert.equal(fundingRecord({ source: 'key', creditUsd: '120' }).credit_usd, 120);
});

test('night clock: --until is the next local HH:MM; a deadline over 16 h away means the night passed', () => {
  const evening = new Date(2026, 9, 29, 22, 15).getTime();
  assert.equal(nextAt('08:00', evening), new Date(2026, 9, 30, 8, 0).getTime());
  const earlyMorning = new Date(2026, 9, 30, 1, 30).getTime();
  assert.equal(nextAt('08:00', earlyMorning), new Date(2026, 9, 30, 8, 0).getTime(), 'after midnight it is the same morning');
  assert.equal(deadlineFor({ until: '08:00', hours: 5, now: evening }), new Date(2026, 9, 30, 8, 0).getTime());
  assert.equal(deadlineFor({ until: null, hours: 5, now: evening }), evening + 5 * HOUR);
  const lateMorning = new Date(2026, 9, 30, 9, 0).getTime();
  assert.throws(() => deadlineFor({ until: '08:00', hours: 5, now: lateMorning }), /the night has passed/);
  assert.ok(nextAt('08:00', lateMorning) - lateMorning > MAX_NIGHT_MS);
});

test('billing: the key reaches a claude child only, with the competing credentials stripped', () => {
  assert.deepEqual(billingFor({ funding: fundingRecord(), engine: 'claude', keyValue: KEY }), { billing: 'plan', env: {}, maxBudgetUsd: null, reason: null });
  const key = billingFor({ funding: keyNight(), engine: 'claude', keyValue: KEY });
  assert.equal(key.billing, 'key');
  assert.equal(key.env.ANTHROPIC_API_KEY, KEY);
  for (const k of CHILD_STRIP.filter((x) => x !== 'ANTHROPIC_API_KEY')) assert.ok(k in key.env && key.env[k] === undefined, `${k} stripped`);
  assert.ok(DEFAULT_KEY_ENV in key.env && key.env[DEFAULT_KEY_ENV] === undefined, 'the lane var never reaches the child');
  assert.equal(key.maxBudgetUsd, null, 'no cap: until the key is spent');
  const codex = billingFor({ funding: keyNight(), engine: 'codex', keyValue: KEY });
  assert.equal(codex.billing, 'seat');
  assert.equal(codex.env.ANTHROPIC_API_KEY, undefined);
  assert.equal('ANTHROPIC_API_KEY' in codex.env, false, 'a non-claude seat env is left alone apart from the lane var');
});

test('billing: subscription after a switch, without a key, or once the cap is spent; the cap splits by concurrency', () => {
  const switched = billingFor({ funding: keyNight({ switched: { at: '2026-10-30T02:10:00+01:00', reason: 'the key is out of credit (e1 session 2)' } }), engine: 'claude', keyValue: KEY });
  assert.equal(switched.billing, 'subscription');
  assert.ok('ANTHROPIC_API_KEY' in switched.env && switched.env.ANTHROPIC_API_KEY === undefined);
  assert.match(switched.reason, /out of credit/);
  assert.equal(billingFor({ funding: keyNight(), engine: 'claude', keyValue: '  ' }).billing, 'subscription');
  assert.match(billingFor({ funding: keyNight(), engine: 'claude', keyValue: null }).reason, /is not set/);
  const capped = keyNight({ credit_usd: 100 });
  assert.equal(billingFor({ funding: capped, engine: 'claude', keyValue: KEY, spentUsd: 40, concurrent: 4 }).maxBudgetUsd, 15);
  assert.equal(billingFor({ funding: capped, engine: 'claude', keyValue: KEY, spentUsd: 100 }).billing, 'subscription');
  assert.match(billingFor({ funding: capped, engine: 'claude', keyValue: KEY, spentUsd: 101.5 }).reason, /cap \$100 is spent/);
  // A small cap is still a cap, not "already spent" (the first smoke ran a $0.01 night on the subscription).
  const tiny = billingFor({ funding: keyNight({ credit_usd: 0.01 }), engine: 'claude', keyValue: KEY, spentUsd: 0 });
  assert.equal(tiny.billing, 'key');
  assert.equal(tiny.maxBudgetUsd, 0.01);
});

test('funding outcome: key failures are their own outcomes; only a second rate limit in a row switches', () => {
  const k = (errors, outcome = 'errored') => fundingOutcome({ billing: 'key', outcome, errors });
  assert.equal(k(['error_during_execution: Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.']), 'credit-exhausted');
  assert.equal(k(['error_max_budget_usd: ']), 'budget-reached');
  assert.equal(k(['error_during_execution: 401 {"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"}}']), 'key-rejected');
  assert.equal(k(['error_during_execution: API Error: 429 rate limit'], 'seat-limit'), 'key-limited');
  assert.equal(k(['error_during_execution: tests failed']), 'errored');
  assert.equal(k([], 'completed'), 'completed');
  assert.equal(fundingOutcome({ billing: 'subscription', outcome: 'errored', errors: ['credit balance is too low'] }), 'errored', 'a subscription session is never read as a key failure');
  assert.equal(fundingOutcome({ billing: 'subscription', outcome: 'seat-limit', errors: ['usage limit'] }), 'seat-limit');
  assert.equal(shouldSwitch('credit-exhausted'), true);
  assert.equal(shouldSwitch('budget-reached'), true);
  assert.equal(shouldSwitch('key-rejected'), true);
  assert.equal(shouldSwitch('key-limited', 'completed'), false);
  assert.equal(shouldSwitch('key-limited', 'key-limited'), true);
  assert.equal(shouldSwitch('errored'), false);
  // budget-reached is one session's share of the cap: the night switches only when the cap itself is spent.
  assert.equal(shouldSwitch('budget-reached', null, { spentUsd: 51, capUsd: 255 }), false, 'one share spent, $204 left: resume on the key');
  assert.equal(shouldSwitch('budget-reached', null, { spentUsd: 254.5, capUsd: 255 }), true, 'under the $1 floor: switch');
  assert.equal(shouldSwitch('budget-reached', null, { spentUsd: 260, capUsd: 255 }), true);
  assert.match(switchReason('credit-exhausted', { seat: 'e2', n: 3 }), /out of credit \(e2 session 3\)/);
});

test('funding spend counts key-billed ideation and sessions only', () => {
  const s = {
    ideation: { a: { billing: 'key', cost_usd: 1.25 }, b: { billing: 'key', cost_usd: null }, c: { billing: 'subscription', cost_usd: 9 } },
    entries: { e1: { sessions: [{ billing: 'key', cost_usd: 10 }, { billing: 'subscription', cost_usd: 30 }] }, e2: { sessions: [{ cost_usd: 99 }] } },
  };
  assert.equal(keySpend(s), 11.25);
  assert.equal(keySpend({}), 0);
});

test('planSession: a key outcome resumes to the same deadline and does not spend the seat\'s sessions', () => {
  const started = Date.parse('2026-10-29T22:30:00Z');
  const deadline = started + 9 * HOUR;
  const now = started + 3 * HOUR;
  for (const outcome of ['credit-exhausted', 'budget-reached', 'key-rejected', 'key-limited']) {
    const sessions = [{ outcome: 'completed', wall_s: 3600 }, { outcome }];
    const { plan } = planSessionWhy({ started, deadline, now, sessions, maxSessions: 2, lastOutcome: outcome });
    assert.deepEqual(plan, { end: deadline, kind: 'resume' }, outcome);
    assert.equal(countedSessions(sessions), 1, `${outcome} is not the seat's session`);
    const sprint = planSessionWhy({ mode: 'sprints', started, deadline, now, sessions, lastOutcome: outcome });
    assert.equal(sprint.plan.kind, 'resume', `${outcome} in sprints mode`);
  }
});

test('runSeat + billing: the child sees the key on the key and no API credential on the subscription', async () => {
  const logDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hk-fund-'));
  const probe = { argv: [process.execPath, '-e', 'process.stdout.write(JSON.stringify({ key: process.env.ANTHROPIC_API_KEY ?? null, token: process.env.ANTHROPIC_AUTH_TOKEN ?? null, lane: process.env.ANTHROPIC_KEY_LANE_HACKATHON ?? null }))'], stdin: '' };
  const parentEnv = { ...process.env, ANTHROPIC_API_KEY: 'sk-ant-leaked-global', ANTHROPIC_AUTH_TOKEN: 'tok', ANTHROPIC_KEY_LANE_HACKATHON: KEY };
  try {
    const onKey = billingFor({ funding: keyNight(), engine: 'claude', keyValue: KEY });
    const a = await runSeat({ ...probe, env: onKey.env }, { cwd: logDir, timeoutMs: 20000, logDir: path.join(logDir, 'a'), parentEnv });
    assert.deepEqual(JSON.parse(a.stdout), { key: KEY, token: null, lane: null });
    const onSub = billingFor({ funding: keyNight({ switched: { at: 'x', reason: 'y' } }), engine: 'claude', keyValue: KEY });
    const b = await runSeat({ ...probe, env: onSub.env }, { cwd: logDir, timeoutMs: 20000, logDir: path.join(logDir, 'b'), parentEnv });
    assert.deepEqual(JSON.parse(b.stdout), { key: null, token: null, lane: null });
  } finally { fs.rmSync(logDir, { recursive: true, force: true }); }
});

test('entry facts: when the baseline landed, how much of the clock was used, and what no branch carries', async () => {
  const { baselineFact, clockUsed, localCandidates } = await import('../scripts/lib/facts.mjs');
  const { factLines } = await import('../scripts/lib/render.mjs');
  const started = Date.parse('2026-10-30T20:00:00Z');
  const t = { started, deadline: started + 8 * HOUR };
  const at = (min, msg) => `${(started + min * 60000) / 1000} abc${min} ${msg}`;
  const base = baselineFact([at(200, 'baseline: again'), at(40, 'baseline: runs'), at(10, 'wip')], { ...t, baselineFrac: 0.35 });
  assert.deepEqual(base, { sha: 'abc40', minutes: 40, allowedMin: 168, onTime: true }, 'the first baseline commit counts');
  assert.equal(baselineFact([at(200, 'baseline: x')], { ...t, baselineFrac: 0.35 }).onTime, false);
  assert.equal(baselineFact([at(5, 'feat: the baseline: later')], { ...t, baselineFrac: 0.35 }), null);
  assert.equal(clockUsed([{ wall_s: 3600 }, { wall_s: null }], t), 0.125);
  assert.equal(clockUsed([], { started: null, deadline: null }), null);
  const c = localCandidates('Run `source .env.local`, open http://127.0.0.1:3301/x, read data\\samples/a.json and node_modules/x/y.js, then `npm run dev`. See .hackathon/DEMO.md', ['DEMO.md', 'DONE', 'DONE.17.prev', 'instruments.local.json']);
  assert.ok(c.includes('.hackathon/instruments.local.json') && c.includes('.env.local') && c.includes('data/samples/a.json'));
  assert.ok(!c.some((p) => /node_modules|DEMO\.md|DONE/.test(p)), 'installed trees and the briefs are not findings');
  assert.deepEqual(factLines({ baseline: null, clock_used: 0.15, stopped: 'done', local_only: ['.env.local'] }), [
    'No commit starts with "baseline:"', 'Used 15% of the clock; stopped because done', 'Needs local files no branch carries: .env.local']);
  assert.deepEqual(factLines(undefined), [], 'a pack collected before 1.3.0 still renders');
});

test('collect reports the facts end to end on a real repository', async () => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hk-facts-'));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const g = (...a) => { const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: root, encoding: 'utf8', env }); assert.equal(r.status, 0, `git ${a.join(' ')}: ${r.stderr}`); return r.stdout.trim(); };
  try {
    g('init', '-q', '-b', 'main');
    fs.writeFileSync(path.join(root, '.gitignore'), '.hackathon/\n*.local.json\n');
    g('add', '-A'); g('commit', '-q', '-m', 'base');
    const base = g('rev-parse', 'HEAD');
    g('checkout', '-q', '-b', 'hackathon/x/e1');
    fs.writeFileSync(path.join(root, 'app.js'), '1\n');
    g('add', '-A'); g('commit', '-q', '-m', 'baseline: runs');
    const dir = path.join(root, '.hackathon', 'arena', 'x');
    fs.mkdirSync(path.join(dir, 'entries', 'e1'), { recursive: true });
    fs.writeFileSync(path.join(root, 'kit.local.json'), '{}');
    fs.writeFileSync(path.join(root, '.hackathon', 'DEMO.md'), 'Run `node app.js` with kit.local.json.\n');
    const iso = (ms) => new Date(ms).toISOString();
    fs.writeFileSync(path.join(dir, 'hackathon.json'), JSON.stringify({
      id: 'x', title: 'X', repo: root, base, mode: 'long', hours: 5, baseline_frac: 0.35, gates: [], ideation: {},
      entries: { e1: { idea: 'A1', title: 'One', spec: 'claude:m@high', worktree: root, branch: 'hackathon/x/e1', port: 3301, status: 'done', stop_reason: 'the builder declared the entry done', started: iso(Date.now() - 60000), deadline: iso(Date.now() + 5 * HOUR), sessions: [{ n: 1, kind: 'full', outcome: 'completed', wall_s: 1800, started: iso(Date.now()) }] } },
    }));
    const script = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'hackathon.mjs');
    const r = spawnSync(process.execPath, [script, 'collect', '--id', 'x', '--skip-gates'], { cwd: root, encoding: 'utf8', env });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /landed \d+ min in \(105 allowed\)/);
    assert.match(r.stdout, /Used 10% of the clock/);
    assert.match(r.stdout, /no branch carries: kit\.local\.json/);
    assert.doesNotMatch(r.stdout, /carries:.*app\.js/, 'a tracked file travels with the branch');
    assert.match(fs.readFileSync(path.join(dir, 'judging.html'), 'utf8'), /no branch carries/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
