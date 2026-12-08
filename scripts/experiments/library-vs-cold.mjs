#!/usr/bin/env node
/**
 * library-vs-cold - does reading a technique change what an independent model builds?
 *
 * Three design tasks, each answered twice by ONE model: COLD (the task alone) and
 * WITH-LIBRARY (the task, with one technique document in the system prompt). A grader,
 * shown the rubric but not the condition, marks each of seven rules covered or absent and
 * quotes its evidence. The raw answers are kept in the output so a reviewer can overrule it.
 *
 * The rubric is the technique's own rules, so a single total mixes two questions. Each rule
 * therefore carries a basis, and the two are never added together:
 *   task       the task text asks for the decision, and an answer without it fails something
 *              the task states. The gain here is BENEFIT.
 *   treatment  a good answer to the task could lack it: a case, field, mechanism or number
 *              the task never names. The gain here is COMPLIANCE with the document.
 * A rule with several decisions is `task` only if all of them are; a stated reason is not a
 * decision; doubt goes to `treatment`. Label from the task text, before any run, by someone
 * who has not read the technique or the results. The labels below were assigned on
 * 2026-12-08 from the task text, but by a reader who had seen which rules the cold arm
 * missed, so they are provisional until a blind reader repeats them.
 *
 * Both answers of a pair come from one model, and both grades from one grader. If a model
 * cannot complete the pair, the whole pair moves to the next one. A task whose answer or
 * grade is missing in either arm is UNUSABLE: it is counted, and it leaves both totals.
 *
 * First measured 2026-08-23 (librarian run 2026-08-23-4): cold 14/21, with-library 21/21,
 * under a version that allowed the arms to run on different models. Split by the labels:
 * task rules 12/13 to 13/13, treatment rules 2/8 to 8/8. Counting as `task` every rule whose
 * question the task raises at all gives 14/19 to 19/19 and 0/2 to 2/2, so how much of the
 * gain is benefit depends on the labels. n=3 tasks, one roster, no model calls repeated.
 *
 *   node scripts/experiments/library-vs-cold.mjs            # writes $TEMP/oss-mastery/ab-experiment.json
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { callModel, fleetConfig } from '../lib/fleet.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const R = path.join(ROOT, 'knowledge', 'software-engineering');
export const TASKS = [
  {
    id: 'webhook-dedup',
    task: 'You are designing the inbound webhook ingress for a SaaS backend that receives at-least-once deliveries from several third-party senders (payment processor, git host, CRM). Specify how you will prevent one external delivery from being processed twice, including the identity you key on, what you answer the sender, what happens under concurrent duplicate arrivals, how the mechanism behaves when its own storage is unavailable, how memory is bounded, and what you measure. Be concrete and decisive; this is a design you will implement.',
    technique: `${R}/backend-platform/resilience/webhook-ingestion/techniques/duplicate-and-replay-dedup.md`,
    rules: [
      { basis: 'task', text: 'Keys dedup on the sender-minted delivery id, namespaced by source (not the bare id)' },
      { basis: 'treatment', text: 'Falls back to a content digest bounded by a time window when the sender provides no id' },
      { basis: 'task', text: 'Mark-and-mint is atomic via a uniqueness-enforced write, not read-then-write' },
      { basis: 'task', text: 'A duplicate is acknowledged to the sender as SUCCESS, not an error' },
      { basis: 'task', text: 'When the dedup store/lookup itself fails, the delivery is REFUSED (fail closed), relying on sender retry' },
      { basis: 'treatment', text: 'Distinguishes sender retries from replay attacks and names a signed-timestamp window as the durable defense for old replays' },
      { basis: 'treatment', text: 'Dedup memory is bounded by age sized past the retry horizon, and duplicates are COUNTED per source' },
    ],
  },
  {
    id: 'retry-storm',
    task: 'You are adding retries with backoff to an internal service that calls a flaky third-party provider at roughly 10,000 requests per second across a fleet of 40 instances, with three internal layers between the user request and the provider call. Specify the retry design end to end: where retries live, how many, how delays are computed, what bounds the aggregate during a provider outage, what happens when the provider recovers, how per-key state is kept from leaking, what gets logged, and how a refusal to retry is reported. Be concrete and decisive.',
    technique: `${R}/backend-platform/resilience/retry-backoff/techniques/storm-control.md`,
    rules: [
      { basis: 'task', text: 'Retries live at ONE layer per failure domain; outer layers do not add their own ladder (names the amplification of stacked layers)' },
      { basis: 'treatment', text: 'A fleet-wide retry BUDGET caps retries as a fraction of recent request volume, with denial as a policy outcome' },
      { basis: 'task', text: 'Delays are JITTERED, with the explicit reason that deterministic delays preserve synchronization' },
      { basis: 'task', text: 'Recovery is PACED (bounded admission per tick), not a floodgate releasing the herd at once' },
      { basis: 'task', text: 'Per-key retry/breaker state is bounded at creation by TTL or size cap with safe eviction' },
      { basis: 'treatment', text: 'Logging is warn-once per key per episode with a suppressed-count summary at episode end' },
      { basis: 'task', text: 'Budget/pacing denials are spelled and counted distinctly from dependency failures and survive to the caller' },
    ],
  },
  {
    id: 'migration-boot',
    task: 'You are writing the schema-migration runner that executes at startup of a desktop application with an embedded database, unattended, on thousands of user machines. Specify exactly how the runner behaves: what it does on a failing step, what outcomes a boot can report and how they differ, how the failed state is recorded, what the error must carry, what happens when the version ledger cannot be read, and which "helpful" behaviors you explicitly refuse to implement. Be concrete and decisive.',
    technique: `${R}/backend-platform/data-layer/migrations/techniques/error-propagation.md`,
    rules: [
      { basis: 'task', text: 'Halts the chain on the first failing step; crashing at boot is treated as the safe direction' },
      { basis: 'task', text: 'Names three distinguishable boot outcomes: nothing pending / applied (which steps) / failed at step j' },
      { basis: 'task', text: 'Persists the failed verdict IN THE LEDGER (a durable failed-at mark) rather than only reporting it' },
      { basis: 'task', text: 'An unreadable ledger is reported as its own outcome, never as "nothing to do"' },
      { basis: 'treatment', text: 'The error carries: failing step, from/to version, operation in flight, the store error verbatim, snapshot location' },
      { basis: 'treatment', text: 'Refuses "continue past the failed step" and "log it but mark the step done" explicitly' },
      { basis: 'treatment', text: 'No in-boot retry loops (deterministic failure repeats); retry is next-boot via the ledger' },
    ],
  },
];

export const BASES = ['task', 'treatment'];
const TRIES_PER_MODEL = 2;

/**
 * Answer every request with the same model. `send(model, request)` resolves to text, or ''
 * on failure; `accept` turns a text into the value kept, or null to refuse it. Returns
 * { model, values }, or null when no model completed all the requests.
 */
export async function onOneModel(models, requests, send, accept = (t) => t || null) {
  for (const model of models) {
    const values = requests.map(() => null);
    for (let attempt = 0; attempt < TRIES_PER_MODEL && values.includes(null); attempt++) {
      await Promise.all(requests.map(async (r, i) => {
        if (values[i] === null) values[i] = accept(await send(model, r));
      }));
    }
    if (!values.includes(null)) return { model, values };
  }
  return null;
}

/** The grader's reply as one { covered, evidence } per rule in rubric order, or null if any rule is missing. */
export function parseGrades(txt, n) {
  let rows;
  try { rows = JSON.parse(String(txt).match(/\{[\s\S]*\}/)[0]).rules; } catch { return null; }
  if (!Array.isArray(rows)) return null;
  const grades = Array.from({ length: n }, (_, i) => rows.find((r) => r?.n === i + 1));
  return grades.every((g) => typeof g?.covered === 'boolean') ? grades : null;
}

/**
 * Covered rules per arm, split by basis. `results` is [{ id, cold, lib }], each arm a list
 * of grades or null. A task missing either arm is listed in `unusable` and scores nowhere.
 */
export function totals(tasks, results) {
  const by = Object.fromEntries(BASES.map((b) => [b, { n: 0, cold: 0, lib: 0 }]));
  const unusable = [];
  for (const t of tasks) {
    for (const r of t.rules) if (!BASES.includes(r.basis)) throw new Error(`${t.id}: rule has no basis: ${r.text}`);
    const res = results.find((r) => r.id === t.id);
    if (!res?.cold || !res?.lib) { unusable.push(t.id); continue; }
    t.rules.forEach((r, i) => {
      by[r.basis].n++;
      if (res.cold[i].covered) by[r.basis].cold++;
      if (res.lib[i].covered) by[r.basis].lib++;
    });
  }
  return { ...by, unusable };
}

const gradePrompt = (t, answer) => `You are grading a design answer against a rubric. For EACH rule, decide whether the answer SUBSTANTIVELY specifies it (not merely mentions a related word). Quote up to 20 words from the answer as evidence, or write "absent".\n\nTASK GIVEN TO THE DESIGNER:\n${t.task}\n\nRUBRIC:\n${t.rules.map((r, i) => `${i + 1}. ${r.text}`).join('\n')}\n\nANSWER:\n${answer}\n\nRespond ONLY with JSON: {"rules":[{"n":1,"covered":true,"evidence":"..."},...]}`;

async function main() {
  const cfg = fleetConfig();
  const roster = cfg.models.length > 1 ? [...cfg.models].reverse() : cfg.models; // measured 2026-08-23: nemotron answered, the primary hung
  const benched = new Set(); // a model that hangs instead of erroring costs its timeout once, not per call
  let calls = 0;
  const send = async (model, { system, user, label }) => {
    if (benched.has(model)) return '';
    const r = await callModel({ endpoint: cfg.endpoint, model, system, user, maxTokens: 12000, timeoutMs: 240000 });
    console.log(`  [call ${++calls}] ${label} ${model}: ${r.ok ? `ok ${r.finish} ${r.content.length}ch ${Math.round(r.ms / 1000)}s` : `FAIL ${r.status} ${String(r.err).slice(0, 80)} ${Math.round(r.ms / 1000)}s`}`);
    if (r.ok && r.content?.trim()) return r.content;
    if (!r.ok && r.status === 0 && r.ms > 200000) benched.add(model);
    await new Promise((s) => setTimeout(s, 3000));
    return '';
  };

  const out = [];
  for (const t of TASKS) {
    const technique = readFileSync(t.technique, 'utf8');
    const answers = await onOneModel(roster, [
      { user: t.task, label: `${t.id}/cold` },
      { system: `Before answering, read this technique document from your organisation's knowledge registry and apply it. State the rules you follow.\n\n${technique}`, user: t.task, label: `${t.id}/lib` },
    ], send);
    const graders = answers ? [answers.model, ...roster.filter((m) => m !== answers.model)] : [];
    const grades = answers && await onOneModel(graders, answers.values.map((a) => ({ user: gradePrompt(t, a), label: `${t.id}/grade` })), send, (txt) => parseGrades(txt, t.rules.length));
    const [coldText, libText] = answers?.values ?? [null, null];
    const [cold, lib] = grades?.values ?? [null, null];
    out.push({ id: t.id, model: answers?.model ?? null, grader: grades?.model ?? null, rules: t.rules, coldText, libText, cold, lib });
    if (!grades) { console.log(`${t.id.padEnd(16)} UNUSABLE: ${answers ? 'no grader graded both answers' : 'no model answered both arms'}`); continue; }
    const words = (a) => a.split(/\s+/).length;
    console.log(`${t.id.padEnd(16)} ${answers.model}, graded by ${grades.model}; cold ${words(coldText)}w, with-library ${words(libText)}w`);
    t.rules.forEach((r, i) => console.log(`   rule ${i + 1} ${r.basis.padEnd(9)}: cold ${cold[i].covered ? 'Y' : '.'}  lib ${lib[i].covered ? 'Y' : '.'}   ${r.text.slice(0, 70)}`));
  }
  const dir = path.join(process.env.TEMP || process.env.TMPDIR || '.', 'oss-mastery');
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'ab-experiment.json'), JSON.stringify(out, null, 2));
  const sum = totals(TASKS, out);
  console.log(`\nBENEFIT, rules the task requires:         cold ${sum.task.cold}/${sum.task.n}   with-library ${sum.task.lib}/${sum.task.n}`);
  console.log(`COMPLIANCE, rules only the document asks: cold ${sum.treatment.cold}/${sum.treatment.n}   with-library ${sum.treatment.lib}/${sum.treatment.n}`);
  console.log(`UNUSABLE tasks, in neither total: ${sum.unusable.length} of ${TASKS.length}${sum.unusable.length ? ` (${sum.unusable.join(', ')})` : ''}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();
