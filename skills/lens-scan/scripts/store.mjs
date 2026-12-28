#!/usr/bin/env node
// lens-scan store - the only writer of <repo>/.ai/lens-scan/scan.db, so the agent never writes SQL.
// The DDL is ../references/store.sql (user_version 5); this script applies it to a fresh file, migrates
// a v1, v2, v3 or v4 file in place (one transaction per step, on any open, read-only ones included) and refuses a file
// it does not know. Every subcommand prints JSON on stdout; errors go to stderr with exit 2 (bad input) or 1 (refused by
// a store rule) - a refusal that names an existing row also prints {"refused", "existing"} on stdout. NULL columns
// are never printed. The read subcommands (proposals, latest, gaps, coverage-list, packs, releases, release, release-items,
// compare, precedent, run-report, mvp, lessons) never create the store: with no file they answer as an empty one would; so does trust.
//
//   node store.mjs [--db <path>] <subcommand> [flags]        (--db default .ai/lens-scan/scan.db)
//   init
//   run-start --phase measure|propose|execute|propagate --lenses a,b|all [--scope <json> | --features a,b,c]
//             (v5) --lenses all: every enabled lens of the structure lens-scan can measure; the run records the full
//             list, and the answer adds {lenses, skipped?: [{id, why}]}
//             [--structure <app-structure.json>] [--model m] [--note t]
//             --features is the scope {"features":[...]}; a scope naming features (either way) is checked
//             against the structure (default: app-structure.json beside the db) and an unknown slug is
//             refused before any run row exists. BP_JOB_ID in the environment makes the note
//             `bp-job:<id>` (`bp-job:<id> · <note>` with --note): how the blueprint finds its job's run.
//   run-end --run <id> --status done|failed|aborted [--note t]   (--note replaces the note, keeping a bp-job: prefix and a focus: segment)
//   activity --run <id> --kind <k> --text <t> [--feature f] [--lens l]
//   measure --run <id> --feature f --lens l --metric m --value <num> [--unit u] [--method m] [--evidence e]
//           [--proposal p --phase before|after] [--commit-sha s]
//   measure --run <id> --json <file>          (array of {feature, lens, metric, value, unit?, method?, evidence?,
//                                              proposal?, phase?, commit_sha?})
//             (1.15) every reading names the commit it measured: --commit-sha / commit_sha = `git rev-parse HEAD` of
//             the checkout read (footprint.mjs and steps.mjs stamp their own root's; harness.py prints it per row)
//             --proposal and --phase go together: the reading is that item's before/after evidence. An `after`
//             reading is taken on the pack branch, so `latest` and `gaps` never count it as the feature's state.
//   propose --run <id> --feature f --lens l --title t --kind fix|baseline-upgrade|propagation|work-item
//           [--metric m] [--body-file p] [--standard s] [--expected-delta n] [--size XS..XL] [--risk 1-10] [--parent id]
//           [--origin scan|ado|sweep] [--external-ref <origin>:<id>] [--external-url u] [--tier 0-3] [--risk-class c]
//             (v4) a work-item is an imported item: no metric or delta, an --origin other than scan and an
//             --external-ref. A duplicate --external-ref is refused (exit 1) with {"refused", "existing": <id>} on
//             stdout, so an importer updates the existing item instead. `risk` is the risk of the CHANGE; how bad
//             the PROBLEM is goes in --tier (0 stop-ship .. 3 backlog) and --risk-class (references/triage.md).
//           (v5, scan-finding/1) [--impact 1-10] [--impact-why t] [--confidence low|medium|high] [--effort 1-10]
//           [--category technical|product] [--band ranked|reserve] [--mvp true --mvp-rule top-score|override --mvp-why t]
//           [--predicted-verdict accept|reject|defer --predicted-why t [--predicted-by <skill>@<version>:<model>]
//           [--predicted-at <iso>]]
//             effort defaults from --size (XS=1 S=2 M=4 L=7 XL=10); the store computes score and score_parts
//             (scan-score/1) and refuses a --score or --score-parts. A prediction's --predicted-by defaults to
//             lens-scan@<version>:<the run's model>, and its --predicted-why must name by id one of the decided items
//             `precedent` returns for the feature and lens when there are any. One --mvp per lens per run.
//             -> {id, score?}
//   proposals [--status s] [--feature f] [--lens l] [--run r] [--band b] [--kind k] [--pack k] [--release rel]
//             [--origin o] [--tier n | --untriaged] [--ids a,b]
//             ordered by tier (untriaged last), ranked before reserve, score (unscored last, high first), then
//             created_at, id (--ids: those ids only, in that order). score_parts and proof print as objects.
//   rank --id <id> --tier 0-3 --risk-class secret|authz|money|data|llm|perf|reliability|ux|debt [--by <kind:name>] [--note t]
//             (v4) an item's severity, at any status: sets tier, risk_class, ranked_by, ranked_at (--note goes to
//             triage_note). -> {id, tier, risk_class}
//   update-external --id <id> [--title t] [--body-file p] [--external-url u]
//             (v4) an importer refreshes an imported item's text; refused for an origin-scan item
//   proposal-update --id <id> [--status executing|done|failed] [--after-value n] [--result-sha sha]
//             [--commit-sha sha] [--pack k] [--attempt-of p] [--release rel]
//             --pack names an open pack; a person's triage moves (accepted, rework, descoped) and `released`
//             are never proposal-update's. --status failed needs --run <execute run> and the failure:
//             --failure-stage recheck|before|build|gate|after --failure-reason t --failure-evidence t (the failing
//             command and its first failing line); recorded as an `error` activity `failure <id>: {json}`, read back
//             as the item's `failure` by every proposals read (bp's p-bcddc7 failed with no reason on the item)
//   shot --run <id> --feature f --path <rel to store dir> [--size s] [--theme t] [--module m] [--report-file p]
//        [--proposal p --phase before|after]
//   coverage --run <id> --feature f --standard s --state conformant|deviation|not-applicable|unknown [--evidence e]
//   coverage-list [--feature f] [--state s]   the standards already judged, one row per (feature, standard) with its state,
//             evidence, run and date: what a re-measure judges again so standardsPct stays one series. Reads only.
//   latest [--feature f] [--lens l]           latest measurement per (feature, lens, metric), with the commit_sha it measured
//   gaps --lens l [--structure <app-structure.json>]
//             what a caller still has to do for one lens: per feature, the lens's metrics with no reading
//             (`unmeasured`: no done measure run of this lens covered the feature yet; `unmeasurable`: one
//             did and wrote nothing - a "?" a re-run will not fill), readings older than the context map
//             the structure was built over (`provenance.context_map_generated_at`)
//             (`stale`), and the lens's backlog by status. A feature whose facet for this lens says `applicable: false`
//             has nothing to measure: counted in totals.not_applicable, never as a gap. Reads only.
//   decide --ids a,b --decision approve|decline --by <kind:name> [--note t]
//             a caller's decision on `proposed` items, recorded as decided_by <kind:name> (`operator:jane`,
//             `agent:personas`): the door a headless caller uses where no review UI runs. The skill itself
//             never calls it; drive.mjs calls it only on its caller's --approve-proposed. A `--by machine:*` is refused:
//             only the --machine doors below write a machine decision.
//
// scan-finding/1 (v5): ranking, memory and the autonomy ladder - the gate lives here, never in the prompt.
//   allocate --run <id> [--cap n] [--tokens <json {lens: n}>]
//             the contract's slot allocation over the run's findings: each lens's MVP (an override stands, else its
//             top score) ranked, the rest of the cap by score across lenses, everything else band reserve (filed,
//             not discarded). No --cap: max(10, 2 x the run's lenses). -> the run report
//   run-report --run <id> [--tokens <json>]   per lens: ranked, reserve, mvp {id, title, score?}, tokens?; skipped
//             lenses (an `error` activity `lens skipped: <why>` with --lens) as skipped, never zero findings. Reads only.
//   mvp [--run <id>] [--lens <id>]            -> {mvps: [{lens, proposal_id, title, score?, mvp_rule, mvp_why?}]}: each
//             lens's MVP in that run, else in its latest run that named one. Reads only.
//   precedent --feature f --lens l [--standard s] [--title t] [--limit n]
//             the decided items propose quotes before it predicts: {feature, lens, basis, rows: [{id, title, feature,
//             lens, verdict, status, at, by?, note?, triage_note?, triaged_by?, standard?, predicted_verdict?, match}],
//             approved, declined, advice: {say: withdraw|ask|proceed, why}} - bp's brief.ts shape. Reads only.
//   trust [--slice <category|lens|risk_class|size>] [--start technical=n,product=m]
//             -> {slices: [{slice, level, ceiling, start, agreement?, n, changedAt?, reason?}], events: [{slice, from, to,
//             reason, agreement?, n?, itemId?, at}]}. Levels come from the store's history: start technical L2,
//             product L0 (--start, the overlay's trust_start, can only lower); up one at >= 90 % agreement over the
//             last 20 human-decided items (a person's triage of a machine-decided build is one: accept agrees, rework
//             or descope disagrees); down one on a person's reversal of a machine decision (bp's veto included)
//             or a landed proof re-measured not-better; ceiling L1 for secret|authz|money and product, L2 otherwise
//             (a release stays human). Every transition is appended to trust_events. Writes those, never a store.
//   decide --machine --ids a,b [--start ...] [--max-size XS..XL]
//             L1: each `proposed` item's predicted verdict becomes its decision,
//             decided_by machine:lens-scan, veto_until now + 24 h - refused per item below L1, unpredicted, defer,
//             vetoed before, band reserve, or sized above --max-size (the overlay's auto_max_size, default M).
//             -> {decision: machine, by, decided: [{id, status, level, veto_until}], skipped}
//   veto --id <id> --by <kind:name> --reason t
//             a person takes back a machine decision inside its veto window: status proposed, decision_note
//             `veto: <reason>` (the write bp makes too); the slice is demoted
//   proof --id <id> --json <file>             a built item's proof {metric, method, unit?, before, after, verdict,
//             control, base_sha, head_sha, control_value?}, checked against its recorded before/after readings (values
//             and method: both rows one method, and the proof's); a red control only for static|harness, with the
//             re-seeded reading on the before side of the after. lens-scan's own keys: gates {"<command>": exit},
//             stacked (bool), secondary [{metric, unit?, before, after, better: up|down}] - each a recorded reading,
//             its verdict stated by the store; the primary verdict stands. A static|harness proof written control
//             absent is answered with control_owed (what it still owes before L2). method `test` (a test-adding
//             item, over judgement|static rows) is always red: test_control {command, mutation, exit != 0,
//             assertion} and control_value = its failing assertions (control.mjs run prints all of them).
//   triage --machine --ids a,b [--start ...]  L2: a `done` technical item in an L2 slice whose proof is better with a
//             red control, gates recorded and all 0, and an after not stacked, is accepted by machine:lens-scan (veto
//             24 h); anything else waits for a person
//   lessons [--run <id>]                      a run's project lessons (activity notes `lesson: ...`): where a run puts
//             what the overlay's improvement log would get, never the overlay itself. Reads only.
//
// The release train (v2): execute builds approved items into a pack, a person triages them, a release ships.
//   pack-create --lens <id> --short <DES> --base-ref <r> --base-sha <s> [--run r]
//             the next pack of that lens: {id: k-des-<n>, n, branch: pack/des-<n>}, status open
//   pack-update --pack k --status open|triaged|closed [--from s]
//             compare-and-set: open->triaged|closed, triaged->open|closed; --from states the status expected
//   packs [--lens l] [--status s]              packs, each with `items` {status: count}
//   triage --ids a,b --decision accept|rework|descope|reopen --by <kind:name> [--note t]
//             a person's call on built items, each a compare-and-set: accept done|failed (failed only with a
//             --note, else skipped `note-required`); rework done|failed|accepted; descope
//             done|failed|accepted|rework|proposed|approved. An item already in a release that is past draft is
//             skipped `in-release`; one in a draft release leaves it, and so does a rework by `skill:*` while the
//             release is building (the release run's cherry-pick conflict). A pack none of whose items is executing,
//             done or failed any more moves open -> triaged in the same transaction. Every move records the
//             status it left in `triaged_from` (v3).
//             reopen (the undo): accepted|rework|descoped -> its triaged_from, clearing the note, triaged_from and a
//             draft release. Skipped `no-prior-status` (nothing recorded), `in-release` (its release left draft),
//             `rebuilt` (a rework item whose rebuild exists) or `pack-closed`. An item back at done|failed moves
//             its triaged pack -> open (packs_reopened). The answer's decision is `reopened`.
//             -> {decision, by, triaged: [ids], skipped: [{id, status, reason?}], packs_triaged: [ids], packs_reopened?: [ids]}
//   rework-attempt --id <p in rework> --run <running run>
//             a fresh `approved` copy of the item (attempt_of = it, no pack, sha or after-value, the decision
//             copied) to rebuild; the old row stays `rework`. One attempt per reworked item. -> {id, attempt_of}
//   release-create --version 1.4.1 --by <kind:name> [--base-sha s]      a draft rel-1.4.1 on release/1.4.1
//   release-add --release rel-x --ids a,b
//             `accepted` items with no release join it, while it is draft or building
//             -> {release, added: [ids], skipped: [{id, status, reason?}]}
//   release-update --release rel-x [--status s] [--from s] [--pr-url u] [--tag t] [--notes t] [--error t] [--base-sha s]
//             [--landed]
//             compare-and-set: draft->building->pr-open->merged->tagged, any state but tagged ->failed. --landed
//             (only with --status tagged) is the one extra move, building -> tagged: a release of items that had
//             already landed on the base branch, tagged on base HEAD with no release branch and no PR (release.md,
//             "Landed"); without --landed building -> tagged is refused, and with it merged -> tagged is. On
//             merged -> tagged (tag defaults to v<version>) the release's accepted items become `released` and
//             every pack whose items are all settled is closed, in one transaction. Settled: released, descoped or
//             declined, or a `rework` item whose rebuild (attempt_of = it) is itself settled - so the pack of a
//             reworked item closes once its rebuild ships, from whichever pack the rebuild was built in.
//             building -> tagged --landed ships the same way.
//   releases [--status s]                      releases, newest first
//   release --id rel-x | release-items --release rel-x
//             one release with its items | the items alone
//   compare --ids a,b | --pack k
//             per item: {proposal, before: [measurements], after: [measurements], shots: [{theme?, size?,
//             before?, after?}]} - shots paired by (theme, size), the latest capture of each phase. Reads only.
//
// Store rules this script owns (SKILL.md and references/metrics.md explain why):
//  - a measurement is a finite number; an unmeasurable metric gets NO row (never a 0 placeholder);
//  - writes go only into a run whose status is `running`;
//  - `approved` and `declined` are decisions the review UI or a caller's `decide --by` writes, never proposal-update;
//  - every status move is a compare-and-set on the status it read, so two executors never build one item;
//  - every write bumps runs.updated_at (or proposals.updated_at), the cursor the review UI polls.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync, existsSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, join, normalize, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
// scan-score/1 lives with scan-sweep, the contract's first producer; imported, never copied (SKILL.md ## Finding contract)
import { scanScore, sizeToEffort } from '../../scan-sweep/scripts/score.mjs';
import { lensMethod } from './structure.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const DDL_PATH = resolve(HERE, '../references/store.sql');
export const DEFAULT_DB = '.ai/lens-scan/scan.db';
export const SCHEMA_VERSION = 5;

export const PHASES = ['measure', 'propose', 'execute', 'propagate'];
export const RUN_END = ['done', 'failed', 'aborted'];
export const METHODS = ['static', 'probe', 'harness', 'judgement'];
export const KINDS = ['fix', 'baseline-upgrade', 'propagation', 'work-item'];
// v4: where an item came from, and the severity of the problem it addresses (never the change's `risk`)
export const ORIGINS = ['scan', 'ado', 'sweep'];
export const RISK_CLASSES = ['secret', 'authz', 'money', 'data', 'llm', 'perf', 'reliability', 'ux', 'debt'];
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const ACTIVITY = ['reading', 'measured', 'proposed', 'executing', 'committed', 'note', 'error'];
export const COVERAGE = ['conformant', 'deviation', 'not-applicable', 'unknown'];
export const PHASE = ['before', 'after'];
export const PACK_STATUS = ['open', 'triaged', 'closed'];
// every status a proposal can hold (the DDL's CHECK): a filter outside it is a typo, never an empty answer
export const PROPOSAL_STATUS = ['proposed', 'approved', 'declined', 'executing', 'done', 'failed', 'accepted', 'rework', 'descoped', 'released'];
export const RELEASE_STATUS = ['draft', 'building', 'pr-open', 'merged', 'tagged', 'failed'];
// a person's triage of a built item: decision -> [target status, the statuses it may come from]. reopen's target
// is each item's own triaged_from (null here).
const TRIAGE = {
  accept: ['accepted', ['done', 'failed']],
  rework: ['rework', ['done', 'failed', 'accepted']],
  descope: ['descoped', ['done', 'failed', 'accepted', 'rework', 'proposed', 'approved']],
  reopen: [null, ['accepted', 'rework', 'descoped']],
};
// compare-and-set chains: target -> the statuses it may come from
const PACK_MOVE = { triaged: ['open'], open: ['triaged'], closed: ['open', 'triaged'] };
const RELEASE_MOVE = { building: ['draft', 'failed'], 'pr-open': ['building'], merged: ['pr-open'], tagged: ['merged'], failed: ['draft', 'building', 'pr-open', 'merged'] };
// statuses only a person's triage or a release writes; proposal-update never does
const NOT_SKILL = ['accepted', 'rework', 'descoped', 'released'];
// v5, scan-finding/1 (SKILL.md ## Finding contract): the vocabularies the contract fixes
export const CATEGORIES = ['technical', 'product'];
export const CONFIDENCES = ['low', 'medium', 'high'];
export const VERDICTS = ['accept', 'reject', 'defer'];
export const BANDS = ['ranked', 'reserve'];
export const MVP_RULES = ['top-score', 'override'];
export const PROOF_VERDICTS = ['better', 'not-better', 'inconclusive'];
export const CONTROLS = ['red', 'absent'];
// (bp cycle 3) A proof's method may also be `test`: the item adds or extends tests, and the new test is the instrument
// its red control runs - re-run with the guarded production line reverted or drifted, it must fail on an assertion.
// Only a proof says `test`: the readings under it stay the count they were (judgement or static; the measurements
// table's method CHECK is the v5 contract, unchanged). bp's cycle-3 qa-4 pack: 5 test commits, every proof judgement.
export const PROOF_METHODS = [...METHODS, 'test'];
/** Where an item's build stopped (references/execute.md: recheck, before, build, gate, after): the stage of its `failure`. */
export const FAILURE_STAGES = ['recheck', 'before', 'build', 'gate', 'after'];
/** Who a machine decision is recorded as. Only `decide --machine` and `triage --machine` write it. */
export const MACHINE = 'machine:lens-scan';
export const VETO_MS = 24 * 60 * 60 * 1000;
/** A run's ranked slots when the caller names no cap (overlay key `propose_cap`). */
export const DEFAULT_CAP = 10;
// The autonomy ladder (the contract's numbers): start by category, a window of the last 20 human-decided items,
// promote at >= 90 % agreement, ceilings. lens-scan's own ceiling is L2: a release (a PR to main) stays a person's.
// product slices stop at L1 here, because execute --auto builds technical items only.
export const TRUST_START = { technical: 2, product: 0 };
export const TRUST_WINDOW = 20;
export const TRUST_PROMOTE = 0.9;
export const TRUST_CEILING = 2;
const CEILING_ONE = ['secret', 'authz', 'money'];
// A measurement method a red control exists for: the instrument can be run where the defect is re-seeded (or on a
// known-bad fixture) and must read worse. probe (noise) and judgement (a reader) have none, so they cap at L1.
export const CONTROLLABLE = ['static', 'harness'];
// Proof keys lens-scan adds to scan-finding/1's proof (bp's first self-scan, 2026-10-30): `gates` {command: exit code}
// the item ran (H-L2), `stacked` true when its after includes earlier items of the pack (H-L2), `secondary` readings that
// credit what the primary metric's grain cannot (H-L6), `test_control` {command, mutation, exit, assertion} the red
// control of a `test` proof (bp cycle 3). The machine's L2 accept needs gates all 0 and an isolated after.
export const PROOF_EXTENSION = ['gates', 'stacked', 'secondary', 'test_control'];
// The largest size `decide --machine` decides on its own (overlay `auto_max_size`): bp's --auto built a reserve L.
export const AUTO_MAX_SIZE = 'M';
/** A run's default ranked slots: never under DEFAULT_CAP, two per lens the run names (bp: 7 lenses, 10 slots was thin). */
export const capFor = (lensCount) => Math.max(DEFAULT_CAP, 2 * (Number.isInteger(lensCount) ? lensCount : 0));
// The skill may move an approved item through execution; it may never decide one.
const SKILL_STATUS = { executing: ['approved'], done: ['executing', 'approved'], failed: ['executing', 'approved'] };
// A metric key is a lens field key (lens-manifest/1 fieldKey: camelCase).
const METRIC_RE = /^[a-z][A-Za-z0-9]*$/;
// '<subject>/<technique>' | 'house:<subject>/<technique>' | 'none'
const STANDARD_RE = /^(?:none|(?:house:)?[a-z0-9][a-z0-9.-]*\/[a-z0-9][a-z0-9.-]*)$/;

export class StoreError extends Error {
  /** `detail`, when given, is printed as JSON on stdout by the cli (e.g. {refused, existing}). */
  constructor(message, code = 1, detail = undefined) { super(message); this.code = code; if (detail !== undefined) this.detail = detail; }
}
const bad = (m) => { throw new StoreError(m, 2); };
const refuse = (m) => { throw new StoreError(m, 1); };

const now = () => new Date().toISOString();
/** The row without NULL/undefined columns: absent is omitted, never null. */
export const clean = (row) => {
  if (!row) return row;
  const out = {};
  for (const [k, v] of Object.entries(row)) if (v !== null && v !== undefined) out[k] = v;
  return out;
};
const pad = (n) => String(n).padStart(2, '0');
export const runId = (d = new Date()) =>
  `r-${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}-${randomBytes(2).toString('hex')}`;
export const proposalId = () => `p-${randomBytes(3).toString('hex')}`;

/** The skill's own version, stamped on every run so a measurement can be traced to the method. */
export function skillVersion() {
  try {
    const m = readFileSync(resolve(HERE, '../SKILL.md'), 'utf8').match(/^version:\s*(\S+)/m);
    return m ? m[1] : undefined;
  } catch { return undefined; }
}

// ------------------------------------------------------------------------------------- open
/**
 * Opens (and on first use creates) the store, migrating an older schema in place. `readOnly` never creates;
 * it reads an older file only after a short write connection has migrated it, so a reader never sees v1.
 */
export function openStore(dbPath = DEFAULT_DB, { readOnly = false } = {}) {
  if (readOnly) {
    if (!existsSync(dbPath)) return null;
    let db = new DatabaseSync(dbPath, { readOnly: true });
    db.exec('PRAGMA busy_timeout = 5000'); // the write path waits too; a read that replaced a write open keeps the wait
    const v =db.prepare('PRAGMA user_version').get().user_version;
    if (v > 0 && v < SCHEMA_VERSION) { db.close(); openStore(dbPath).close(); db = new DatabaseSync(dbPath, { readOnly: true }); }
    assertVersion(db, dbPath);
    return db;
  }
  mkdirSync(dirname(resolve(dbPath)), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000');
  // Parallel runs (the blueprint starts up to 3) may open a new store together. Switching a new file to WAL can
  // answer SQLITE_BUSY without the busy handler, so it retries; the DDL sets user_version before its tables, so it
  // runs in one IMMEDIATE transaction that re-reads the version - nobody sees v1 without the tables.
  for (let i = 0; ; i++) {
    try { db.exec('PRAGMA journal_mode = WAL'); break; } catch (e) { if (e.errcode !== 5 || i >= 100) throw e; sleepSync(20 + Math.random() * 30); }
  }
  if (db.prepare('PRAGMA user_version').get().user_version === 0) {
    db.exec('BEGIN IMMEDIATE');
    try {
      if (db.prepare('PRAGMA user_version').get().user_version === 0) db.exec(readFileSync(DDL_PATH, 'utf8'));
      db.exec('COMMIT');
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  if (db.prepare('PRAGMA user_version').get().user_version === 1) migrateV1(db);
  if (db.prepare('PRAGMA user_version').get().user_version === 2) migrateV2(db);
  if (db.prepare('PRAGMA user_version').get().user_version === 3) migrateV3(db);
  if (db.prepare('PRAGMA user_version').get().user_version === 4) migrateV4(db);
  assertVersion(db, dbPath);
  return db;
}

/**
 * v1 -> the current version in place, in one IMMEDIATE transaction that re-reads the version (a second opener finds it and does
 * nothing). SQLite cannot widen a CHECK, so proposals is renamed aside, the current DDL creates the new proposals
 * (and packs, releases, the new indexes) and every row is copied; measurements and shots gain their columns
 * by ALTER first, so the DDL's CREATE IF NOT EXISTS finds them already in their v2 shape. Old rows get NULL.
 */
function migrateV1(db) {
  const fk = db.prepare('PRAGMA foreign_keys').get().foreign_keys;
  if (fk) db.exec('PRAGMA foreign_keys = OFF'); // a no-op inside a transaction, so set before BEGIN
  db.exec('BEGIN IMMEDIATE');
  try {
    if (db.prepare('PRAGMA user_version').get().user_version === 1) {
      const cols = db.prepare('PRAGMA table_info(proposals)').all().map((c) => `"${c.name}"`).join(', ');
      db.exec(`DROP INDEX IF EXISTS proposals_updated;
        ALTER TABLE proposals RENAME TO proposals_v1;
        ALTER TABLE measurements ADD COLUMN proposal_id TEXT;
        ALTER TABLE measurements ADD COLUMN phase TEXT CHECK (phase IN ('before', 'after'));
        ALTER TABLE measurements ADD COLUMN commit_sha TEXT;
        ALTER TABLE shots ADD COLUMN proposal_id TEXT;
        ALTER TABLE shots ADD COLUMN phase TEXT CHECK (phase IN ('before', 'after'));`);
      db.exec(readFileSync(DDL_PATH, 'utf8')); // sets the current user_version: proposals is born with the v3, v4 and v5 columns
      // copied as they are: a v1 row's references are its own business, the migration neither checks nor fixes them
      db.exec(`INSERT INTO proposals (${cols}) SELECT ${cols} FROM proposals_v1; DROP TABLE proposals_v1;`);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; } finally { if (fk) db.exec('PRAGMA foreign_keys = ON'); }
}
/**
 * v2 -> v3 in place: one nullable column, proposals.triaged_from, the status an item left at its latest triage (what
 * `triage --decision reopen` puts back). Additive, so an ALTER is enough; it lands as the table's last column, where
 * the v3 DDL declares it, so a migrated and a fresh file have one shape. One IMMEDIATE transaction that re-reads the
 * version: a second opener finds v3 and does nothing. Old rows get NULL (nothing to reopen to).
 */
function migrateV2(db) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (db.prepare('PRAGMA user_version').get().user_version === 2) {
      if (!db.prepare('PRAGMA table_info(proposals)').all().some((c) => c.name === 'triaged_from')) db.exec('ALTER TABLE proposals ADD COLUMN triaged_from TEXT');
      db.exec('PRAGMA user_version = 3');
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
}
/**
 * v3 -> v4 in place: proposals gains origin, external_ref, external_url, tier, risk_class, ranked_by, ranked_at, and
 * its kind CHECK takes 'work-item'. SQLite cannot change a CHECK, so it is migrateV1's rebuild: foreign keys off for
 * the copy, one IMMEDIATE transaction that re-reads the version (a second opener finds v4 and does nothing), the
 * old proposals renamed aside, the DDL creates the v4 one (and its indexes), every v3 column is copied; the new
 * columns take their defaults (origin 'scan', the rest NULL: untriaged, unclassified).
 */
function migrateV3(db) {
  const fk = db.prepare('PRAGMA foreign_keys').get().foreign_keys;
  if (fk) db.exec('PRAGMA foreign_keys = OFF'); // a no-op inside a transaction, so set before BEGIN
  db.exec('BEGIN IMMEDIATE');
  try {
    if (db.prepare('PRAGMA user_version').get().user_version === 3) {
      const cols = db.prepare('PRAGMA table_info(proposals)').all().map((c) => `"${c.name}"`).join(', ');
      // the indexes move with a renamed table; drop them so the DDL creates them on the new one
      db.exec(`DROP INDEX IF EXISTS proposals_updated; DROP INDEX IF EXISTS proposals_pack; DROP INDEX IF EXISTS proposals_release;
        ALTER TABLE proposals RENAME TO proposals_v3;`);
      db.exec(readFileSync(DDL_PATH, 'utf8')); // sets the current user_version (straight to v5: the v5 columns are born NULL)
      db.exec(`INSERT INTO proposals (${cols}) SELECT ${cols} FROM proposals_v3; DROP TABLE proposals_v3;`);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; } finally { if (fk) db.exec('PRAGMA foreign_keys = ON'); }
}
/**
 * v4 -> v5 in place (scan-finding/1): proposals gains the contract columns, all additive, so ALTER is enough; they
 * land last, in the DDL's order, so a migrated and a fresh file have one shape. trust_events and the score index are
 * CREATE IF NOT EXISTS. One IMMEDIATE transaction that re-reads the version: a second opener finds v5 and does
 * nothing. Old rows take NULL (unscored, unpredicted) and the defaults band 'ranked', mvp 0.
 */
const V5_COLUMNS = [
  ['impact', 'INTEGER CHECK (impact BETWEEN 1 AND 10)'],
  ['impact_why', 'TEXT'],
  ['confidence', "TEXT CHECK (confidence IN ('low', 'medium', 'high'))"],
  ['effort', 'INTEGER CHECK (effort BETWEEN 1 AND 10)'],
  ['score', 'REAL'],
  ['score_parts', 'TEXT'],
  ['band', "TEXT NOT NULL DEFAULT 'ranked' CHECK (band IN ('ranked', 'reserve'))"],
  ['mvp', 'INTEGER NOT NULL DEFAULT 0 CHECK (mvp IN (0, 1))'],
  ['mvp_rule', "TEXT CHECK (mvp_rule IN ('top-score', 'override'))"],
  ['mvp_why', 'TEXT'],
  ['category', "TEXT CHECK (category IN ('technical', 'product'))"],
  ['predicted_verdict', "TEXT CHECK (predicted_verdict IN ('accept', 'reject', 'defer'))"],
  ['predicted_why', 'TEXT'],
  ['predicted_by', 'TEXT'],
  ['predicted_at', 'TEXT'],
  ['veto_until', 'TEXT'],
  ['proof', 'TEXT'],
];
function migrateV4(db) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (db.prepare('PRAGMA user_version').get().user_version === 4) {
      const have = new Set(db.prepare('PRAGMA table_info(proposals)').all().map((c) => c.name));
      for (const [name, decl] of V5_COLUMNS) if (!have.has(name)) db.exec(`ALTER TABLE proposals ADD COLUMN ${name} ${decl}`);
      db.exec(`CREATE INDEX IF NOT EXISTS proposals_score ON proposals (lens, band, score);
        CREATE TABLE IF NOT EXISTS trust_events (
          id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, slice TEXT NOT NULL,
          from_level INTEGER NOT NULL CHECK (from_level BETWEEN 0 AND 3), to_level INTEGER NOT NULL CHECK (to_level BETWEEN 0 AND 3),
          reason TEXT NOT NULL, agreement REAL, n INTEGER, item_id TEXT REFERENCES proposals(id));
        CREATE INDEX IF NOT EXISTS trust_events_slice ON trust_events (slice, id);
        PRAGMA user_version = 5;`);
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
}
function sleepSync(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }
function assertVersion(db, dbPath) {
  const v = db.prepare('PRAGMA user_version').get().user_version;
  if (v !== SCHEMA_VERSION) { db.close(); refuse(`${dbPath}: store schema v${v}, this script knows v${SCHEMA_VERSION} - upgrade the skill, never hand-migrate`); }
}

// ------------------------------------------------------------------------------------- guards
const oneOf = (name, v, set) => { if (!set.includes(v)) bad(`--${name} must be one of ${set.join(', ')} (got ${JSON.stringify(v)})`); return v; };
const need = (name, v) => { if (v === undefined || v === null || v === '' || v === true) bad(`--${name} is required`); return String(v); };
const num = (name, v) => {
  if (v === undefined || v === null) return undefined;
  const n = typeof v === 'number' ? v : Number(v);
  if (v === '' || v === true || !Number.isFinite(n)) bad(`--${name} must be a finite number (got ${JSON.stringify(v)}); an unmeasurable value gets no row, never a placeholder`);
  return n;
};
const standard = (s) => { if (!STANDARD_RE.test(s)) bad(`standard must be '<subject>/<technique>', 'house:<subject>/<technique>' or 'none' (got ${JSON.stringify(s)})`); return s; };
function liveRun(db, id) {
  const run = db.prepare('SELECT id, status FROM runs WHERE id = ?').get(need('run', id));
  if (!run) refuse(`run ${id} does not exist`);
  if (run.status !== 'running') refuse(`run ${id} is ${run.status}; writes go only into a running run`);
  return run.id;
}
const touchRun = (db, id, at) => db.prepare('UPDATE runs SET updated_at = ? WHERE id = ?').run(at, id);

// ------------------------------------------------------------------------------------- writes
/** The blueprint correlates a job with its run by this note prefix (bp src/lib/scan/jobs.ts RUN_NOTE_PREFIX). */
export const BP_JOB_PREFIX = 'bp-job:';
/** A directed run's `focus:<metric> <text>` note segment: the same reading as bp's focusOfRunNote (scan/focus.ts). */
const FOCUS_SEGMENT_RE = /(?:^|·\s*)(focus:[a-z][A-Za-z0-9]*\s+[\s\S]+)$/;
const listOf = (v) => (Array.isArray(v) ? v : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);

/** The feature slugs of an app-structure file; null when there is none to read. */
export function structureFeatures(path) {
  if (!path || !existsSync(path)) return null;
  let s;
  try { s = JSON.parse(readFileSync(path, 'utf8')); } catch (e) { bad(`${path} is not readable JSON (${e.message})`); }
  return new Set((s.features ?? []).map((f) => f?.slug).filter((x) => typeof x === 'string'));
}

/**
 * (v5) The lens set of `--lens all`: every ENABLED lens of an app-structure file that lens-scan measures (a built-in
 * method, or a manifest scan block of judgement or steps), in lenses[] order, and the enabled ones it cannot run with
 * why (no scan method, an invalid steps scan). A switched-off lens is neither: the person turned it off. null when
 * there is no file.
 */
export function structureLenses(path) {
  if (!path || !existsSync(path)) return null;
  let s;
  try { s = JSON.parse(readFileSync(path, 'utf8')); } catch (e) { bad(`${path} is not readable JSON (${e.message})`); }
  const lenses = [], skipped = [];
  for (const entry of s.lenses ?? []) {
    if (typeof entry?.id !== 'string' || entry.enabled === false) continue;
    const m = lensMethod(entry);
    if (m.method === 'none') skipped.push({ id: entry.id, why: 'no scan method (not a built-in, no scan block)' });
    else if (m.method === 'invalid') skipped.push({ id: entry.id, why: m.why });
    else lenses.push(entry.id);
  }
  return { lenses, skipped };
}

/**
 * Opens a run. `features` (array or comma list) is the scope {features: [...]}. A scope that names
 * features is checked against `knownFeatures` (a Set of slugs, or a function that reads one - called only
 * when a scope names features) before anything is written; without one the run is refused.
 * `env.BP_JOB_ID` prefixes the note with `bp-job:<id>`.
 * `lenses: 'all'` (v5) is every enabled lens of the app-structure that lens-scan can measure (`knownLenses`, a
 * function returning {lenses, skipped} like structureLenses): the run records the full list, and the answer names
 * the lenses it expanded to and the ones it skipped (no scan method, or an invalid one) with why.
 */
export function runStart(db, { phase, lenses, scope, features, knownFeatures, knownLenses, model, note, env = process.env } = {}) {
  oneOf('phase', phase, PHASES);
  let list = (Array.isArray(lenses) ? lenses : String(need('lenses', lenses)).split(',')).map((s) => s.trim()).filter(Boolean);
  if (!list.length) bad('--lenses names at least one lens');
  let expanded;
  if (list.includes('all')) {
    if (list.length > 1) bad("--lenses all is the whole set; name no other lens beside it");
    expanded = typeof knownLenses === 'function' ? knownLenses() : knownLenses;
    if (!expanded) bad('--lenses all reads the app-structure, and there is none (pass --structure <path>)');
    if (!expanded.lenses.length) bad(`--lenses all: no enabled lens has a scan method (${expanded.skipped.map((s) => `${s.id}: ${s.why}`).join('; ') || 'lenses[] is empty'})`);
    list = expanded.lenses;
  }
  let sc;
  if (scope !== undefined && features !== undefined) bad('--scope and --features are one scope; pass one of them');
  if (features !== undefined) {
    if (features === true) bad('--features names at least one feature slug');
    sc = { features: [...new Set(listOf(features))] };
  } else if (scope !== undefined) {
    try { sc = typeof scope === 'string' ? JSON.parse(scope) : scope; } catch { bad('--scope must be JSON'); }
  }
  if (sc?.features !== undefined) {
    if (!Array.isArray(sc.features) || !sc.features.length || !sc.features.every((f) => typeof f === 'string' && f)) bad('scope.features is a non-empty list of feature slugs');
    const known = typeof knownFeatures === 'function' ? knownFeatures() : knownFeatures;
    if (!known) bad('a feature scope is checked against the app-structure, and there is none (pass --structure <path>)');
    const unknown = sc.features.filter((f) => !known.has(f));
    if (unknown.length) bad(`unknown feature slug(s) in scope: ${unknown.join(', ')}`);
  }
  const job = typeof env?.BP_JOB_ID === 'string' ? env.BP_JOB_ID.trim() : '';
  const text = job ? `${BP_JOB_PREFIX}${job}${note ? ` · ${note}` : ''}` : note;
  const at = now();
  const id = runId();
  db.prepare(`INSERT INTO runs (id, started_at, updated_at, phase, status, lenses, scope, skill_version, model, note)
    VALUES (?, ?, ?, ?, 'running', ?, ?, ?, ?, ?)`).run(id, at, at, phase, JSON.stringify(list), sc === undefined ? null : JSON.stringify(sc), skillVersion() ?? null, model ?? null, text ?? null);
  return expanded ? { id, lenses: list, ...(expanded.skipped.length ? { skipped: expanded.skipped } : {}) } : { id };
}

export function runEnd(db, { run, status, note } = {}) {
  oneOf('status', status, RUN_END);
  const id = liveRun(db, run);
  const at = now();
  // a closing note replaces the run's note, but never the job prefix the blueprint matches the run by, nor a directed
  // run's focus segment: the note is the focus's durable home, read back after the job has left the registry. The focus
  // goes last because its reader (bp's focusOfRunNote) takes everything after `focus:<metric> ` as the operator's text.
  const prior = db.prepare('SELECT note FROM runs WHERE id = ?').get(id).note ?? '';
  const job = prior.match(/^bp-job:\S+/)?.[0];
  const focus = prior.match(FOCUS_SEGMENT_RE)?.[1];
  let text = note;
  if (note !== undefined && focus && !String(note).includes(focus)) text = `${note} · ${focus}`;
  if (note !== undefined && job && !String(note).startsWith(job)) text = `${job} · ${text}`;
  db.prepare('UPDATE runs SET status = ?, ended_at = ?, updated_at = ?, note = COALESCE(?, note) WHERE id = ?').run(status, at, at, text ?? null, id);
  return getRun(db, id);
}

export const getRun = (db, id) => {
  const r = clean(db.prepare('SELECT * FROM runs WHERE id = ?').get(id));
  if (r?.lenses) r.lenses = JSON.parse(r.lenses);
  if (r?.scope) r.scope = JSON.parse(r.scope);
  return r;
};

export function activity(db, { run, kind, text, feature, lens } = {}) {
  oneOf('kind', kind, ACTIVITY);
  const id = liveRun(db, run);
  const at = now();
  const r = db.prepare('INSERT INTO activity (run_id, at, feature, lens, kind, text) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, at, feature ?? null, lens ?? null, kind, need('text', text));
  touchRun(db, id, at);
  return { id: Number(r.lastInsertRowid) };
}

/**
 * (H-L7) A run's project lessons: its `note` activities whose text starts `lesson:`, oldest first. A run never appends
 * to the overlay's `## Skill improvement log` in the main checkout (an execute's pack may be editing that very file);
 * the lesson waits here until a person or a later session promotes it with a commit.
 */
export function lessons(db, { run } = {}) {
  const rows = db.prepare(`SELECT run_id, at, feature, lens, text FROM activity WHERE kind = 'note' AND text LIKE 'lesson:%'${run !== undefined ? ' AND run_id = ?' : ''}
    ORDER BY at, id`).all(...(run !== undefined ? [need('run', run)] : []));
  return { lessons: rows.map((a) => clean({ run: a.run_id, at: a.at, feature: a.feature, lens: a.lens, text: a.text.replace(/^lesson:\s*/, '') })) };
}

/**
 * (1.15) The commit a checkout is measured at: `git rev-parse HEAD` in `root`, or undefined when root is not a git
 * checkout. Every measurement names the commit it measured (`commit_sha`); the scripts that write measurements stamp
 * it from their own root, and the agent passes it with --commit-sha (SKILL.md, 2. Measure).
 */
export function headSha(root = '.') {
  try {
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true }).trim();
    return /^[0-9a-f]{40,64}$/.test(sha) ? sha : undefined;
  } catch { return undefined; }
}

/** Appends measurements (one object or an array) in one transaction. Returns the row ids. */
export function measure(db, run, rows) {
  const id = liveRun(db, run);
  const list = Array.isArray(rows) ? rows : [rows];
  if (!list.length) bad('nothing to measure');
  const at = now();
  const ins = db.prepare(`INSERT INTO measurements (run_id, feature, lens, metric, value, unit, method, evidence, measured_at, proposal_id, phase, commit_sha)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const ids = [];
  db.exec('BEGIN');
  try {
    for (const m of list) {
      const metric = need('metric', m.metric);
      if (!METRIC_RE.test(metric)) bad(`metric ${JSON.stringify(metric)} is not a lens field key (camelCase)`);
      if (m.method !== undefined) oneOf('method', m.method, METHODS);
      const value = num('value', m.value);
      if (value === undefined) bad('--value is required');
      const link = linkage(db, m.proposal ?? m.proposal_id, m.phase);
      const sha = m.commitSha ?? m.commit_sha;
      if (sha !== undefined) need('commit-sha', sha);
      const r = ins.run(id, need('feature', m.feature), need('lens', m.lens), metric, value, m.unit ?? null, m.method ?? null, m.evidence ?? null, at,
        link.proposal ?? null, link.phase ?? null, sha ?? null);
      ids.push(Number(r.lastInsertRowid));
    }
    touchRun(db, id, at);
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return { ids, measured_at: at };
}

/** A before/after link to one proposal: both or neither, the proposal must exist. */
function linkage(db, proposal, phase) {
  if (proposal === undefined && phase === undefined) return {};
  if (proposal === undefined || phase === undefined) bad('--proposal and --phase go together: a before/after reading belongs to one item');
  oneOf('phase', phase, PHASE);
  const id = need('proposal', proposal);
  if (!db.prepare('SELECT 1 FROM proposals WHERE id = ?').get(id)) refuse(`proposal ${id} does not exist`);
  return { proposal: id, phase };
}

/** A tier is an integer 0-3: 0 stop-ship .. 3 backlog (references/triage.md). */
const tierOf = (v) => {
  const t = num('tier', v);
  if (t !== undefined && (!Number.isInteger(t) || t < 0 || t > 3)) bad('--tier is an integer 0-3 (0 stop-ship .. 3 backlog)');
  return t;
};

export function propose(db, o = {}) {
  const run = liveRun(db, o.run);
  const kind = oneOf('kind', o.kind, KINDS);
  const origin = oneOf('origin', o.origin ?? 'scan', ORIGINS);
  const ref = o.externalRef === undefined ? undefined : need('external-ref', o.externalRef);
  if (kind === 'work-item' && (origin === 'scan' || ref === undefined)) bad('a work-item is imported: it names its --origin (ado, sweep, not scan) and its --external-ref');
  if (ref !== undefined && !(ref.startsWith(`${origin}:`) && ref.length > origin.length + 1)) bad(`--external-ref is '<origin>:<id>' (${origin}:<id> here, got ${JSON.stringify(ref)})`);
  const url = o.externalUrl === undefined ? undefined : need('external-url', o.externalUrl);
  const tier = tierOf(o.tier);
  if (o.riskClass !== undefined) oneOf('risk-class', o.riskClass, RISK_CLASSES);
  const std = standard(o.standard ?? 'none');
  if (o.size !== undefined) oneOf('size', o.size, SIZES);
  const risk = num('risk', o.risk);
  if (risk !== undefined && (!Number.isInteger(risk) || risk < 1 || risk > 10)) bad('--risk is an integer 1-10');
  if (o.metric !== undefined && !METRIC_RE.test(o.metric)) bad(`metric ${JSON.stringify(o.metric)} is not a lens field key (camelCase)`);
  const delta = num('expected-delta', o.expectedDelta);
  if (kind === 'fix' && (o.metric === undefined || delta === undefined)) bad('a fix names the metric it moves and the expected delta (--metric, --expected-delta)');
  if (o.parent !== undefined) {
    const p = db.prepare('SELECT kind FROM proposals WHERE id = ?').get(o.parent);
    if (!p) refuse(`parent ${o.parent} does not exist`);
    if (kind === 'propagation' && p.kind !== 'baseline-upgrade') refuse(`a propagation's parent is a baseline-upgrade (${o.parent} is a ${p.kind})`);
  } else if (kind === 'propagation') bad('a propagation names its baseline-upgrade (--parent)');
  const body = o.body ?? (o.bodyFile !== undefined ? readFileSync(o.bodyFile, 'utf8') : undefined);
  const feature = need('feature', o.feature), lens = need('lens', o.lens), title = need('title', o.title);
  const f = findingFields(db, o, { run, feature, lens, size: o.size, risk, standard: std });
  // the duplicate check and the insert are one IMMEDIATE transaction: two importers never both insert one external_ref
  return tx(db, () => {
    if (ref !== undefined) {
      const dup = db.prepare('SELECT id FROM proposals WHERE external_ref = ?').get(ref);
      if (dup) throw new StoreError(`external ref ${ref} is already proposal ${dup.id}; update it instead`, 1, { refused: `duplicate external_ref ${ref}`, existing: dup.id });
    }
    // exactly one MVP per lens per run (scan-finding/1): a second one is refused, the first stays
    if (f.mvp) {
      const other = db.prepare('SELECT id FROM proposals WHERE run_id = ? AND lens = ? AND mvp = 1').get(run, lens);
      if (other) refuse(`run ${run} already has lens ${lens}'s MVP, ${other.id}; one MVP per lens per run (allocate re-picks it)`);
    }
    const at = now();
    let id;
    for (let i = 0; i < 8 && (!id || db.prepare('SELECT 1 FROM proposals WHERE id = ?').get(id)); i += 1) id = proposalId();
    db.prepare(`INSERT INTO proposals (id, run_id, feature, lens, metric, title, body, standard, expected_delta, size, risk, kind, parent_id, status, created_at, updated_at,
        origin, external_ref, external_url, tier, risk_class,
        impact, impact_why, confidence, effort, score, score_parts, band, mvp, mvp_rule, mvp_why, category, predicted_verdict, predicted_why, predicted_by, predicted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'proposed', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      id, run, feature, lens, o.metric ?? null, title, body ?? null, std,
      delta ?? null, o.size ?? null, risk ?? null, kind, o.parent ?? null, at, at,
      origin, ref ?? null, url ?? null, tier ?? null, o.riskClass ?? null,
      f.impact ?? null, f.impact_why ?? null, f.confidence ?? null, f.effort ?? null, f.score ?? null, f.score_parts ? JSON.stringify(f.score_parts) : null,
      f.band, f.mvp, f.mvp_rule ?? null, f.mvp_why ?? null, f.category ?? null,
      f.predicted_verdict ?? null, f.predicted_why ?? null, f.predicted_by ?? null, f.predicted_verdict ? (f.predicted_at ?? at) : null);
    touchRun(db, run, at);
    const r = f.score === undefined ? { id } : { id, score: f.score };
    if (f.clamped) Object.assign(r, { category: 'product', clamped: true, note: `category clamped technical -> product (lens ${lens} declares product)` });
    return r;
  });
}

let mapCategories;
/** Built-in lens -> category, from references/lenses-map.md "## Lens categories" (the declaration, not a copy). */
function lensMapCategories() {
  if (mapCategories) return mapCategories;
  mapCategories = new Map();
  try {
    const md = readFileSync(resolve(HERE, '../references/lenses-map.md'), 'utf8');
    const sec = md.split(/^## /m).find((s) => s.startsWith('Lens categories'));
    for (const m of (sec ?? '').matchAll(/^\| `([^`]+)` \| (technical|product) \|\s*$/gm)) mapCategories.set(m[1], m[2]);
  } catch { /* no map: every lens falls to the default */ }
  return mapCategories;
}

/**
 * A lens's declared category: its manifest's `category` in the app-structure, else the lenses-map table, else
 * undefined (the documented default `technical`: no clamp). Dowser cycle 2 (2026-10-30) showed why it exists: a judge
 * relabelled a product lens's cards technical and they skipped the human gate.
 */
export function declaredCategory(lens, structurePath) {
  if (structurePath && existsSync(structurePath)) {
    try {
      const s = JSON.parse(readFileSync(structurePath, 'utf8'));
      const c = (s.lenses ?? []).find((x) => x?.id === lens)?.manifest?.category;
      if (CATEGORIES.includes(c)) return c;
    } catch { /* an unreadable structure declares nothing; the map still does */ }
  }
  return lensMapCategories().get(lens);
}

/** An integer 1-10 on the contract's scale, or undefined when absent. */
const scale10 = (name, v) => {
  const n = num(name, v);
  if (n !== undefined && (!Number.isInteger(n) || n < 1 || n > 10)) bad(`--${name} is an integer 1-10 (scan-finding/1)`);
  return n;
};
/** A contract text: absent stays absent, never ""; over its cap is bad input, not a silent cut. */
const text = (name, v, max) => {
  if (v === undefined) return undefined;
  const s = need(name, v);
  if (s.length > max) bad(`--${name} is at most ${max} characters (scan-finding/1; got ${s.length})`);
  return s;
};
const boolOf = (name, v) => {
  if (v === undefined) return undefined;
  if (v === true || v === 'true' || v === 1 || v === '1') return true;
  if (v === false || v === 'false' || v === 0 || v === '0') return false;
  return bad(`--${name} is true or false (got ${JSON.stringify(v)})`);
};
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const PREDICTED_BY_RE = /^[a-z][a-z0-9-]*@[^\s:]+:\S+$/;

/**
 * (v5) The scan-finding/1 fields of a proposal, checked, with the score computed here (scan-score/1, the scan-sweep
 * helper) - a caller-supplied score or score_parts is refused, so every stored score has one formula. effort defaults
 * from the size (XS=1 S=2 M=4 L=7 XL=10). A prediction names who made it (`<skill>@<version>:<model>`, by default
 * lens-scan@<this version>:<the run's model>) and, when the feature and lens have decided items, quotes one of them
 * by id in predicted_why (the store's precedent answer): memory feeds the verdict, and the store checks it did.
 */
function findingFields(db, o, { run, feature, lens, size, risk, standard: std }) {
  if (o.score !== undefined || o.scoreParts !== undefined) bad('score and score_parts are computed by the store (scan-score/1 from impact, confidence, effort and risk); never pass one');
  const out = {};
  out.impact = scale10('impact', o.impact);
  out.impact_why = text('impact-why', o.impactWhy, 200);
  if (o.confidence !== undefined) out.confidence = oneOf('confidence', o.confidence, CONFIDENCES);
  out.effort = o.effort !== undefined ? scale10('effort', o.effort) : sizeToEffort(size);
  if (o.category !== undefined) out.category = oneOf('category', o.category, CATEGORIES);
  // One way only (scan-finding/1): a product lens's finding is product whatever the judge wrote.
  if (out.category === 'technical' && declaredCategory(lens, o.structure) === 'product') { out.category = 'product'; out.clamped = true; }
  out.band = o.band === undefined ? 'ranked' : oneOf('band', o.band, BANDS);
  out.mvp = boolOf('mvp', o.mvp) ? 1 : 0;
  if (o.mvpRule !== undefined) out.mvp_rule = oneOf('mvp-rule', o.mvpRule, MVP_RULES);
  out.mvp_why = text('mvp-why', o.mvpWhy, 200);
  if (!out.mvp && (out.mvp_rule !== undefined || out.mvp_why !== undefined)) bad('--mvp-rule and --mvp-why belong to the MVP (--mvp true)');
  if (out.mvp) out.mvp_rule ??= 'top-score';
  if (out.mvp_rule === 'override' && out.mvp_why === undefined) bad('an override MVP says why (--mvp-why): the top score was not it');
  if (out.mvp && out.band === 'reserve') bad('the MVP holds a ranked slot; it is never reserve');
  if (o.predictedVerdict !== undefined) {
    out.predicted_verdict = oneOf('predicted-verdict', o.predictedVerdict, VERDICTS);
    out.predicted_why = text('predicted-why', o.predictedWhy, 300);
    if (out.predicted_why === undefined) bad('a prediction says why (--predicted-why), quoting the closest precedent when one exists');
    if (o.predictedBy !== undefined) out.predicted_by = need('predicted-by', o.predictedBy);
    else {
      const r = db.prepare('SELECT skill_version, model FROM runs WHERE id = ?').get(run);
      if (!r.model) bad('--predicted-by is <skill>@<version>:<model>, and the run names no model to default it from (run-start --model)');
      out.predicted_by = `lens-scan@${r.skill_version ?? skillVersion() ?? 'unknown'}:${r.model}`;
    }
    if (!PREDICTED_BY_RE.test(out.predicted_by)) bad(`--predicted-by is <skill>@<version>:<model> (got ${JSON.stringify(out.predicted_by)})`);
    if (o.predictedAt !== undefined && !ISO_RE.test(need('predicted-at', o.predictedAt))) bad('--predicted-at is an ISO 8601 UTC time');
    out.predicted_at = o.predictedAt;
    const prec = precedent(db, { feature, lens, standard: std, limit: 50 });
    if (prec.rows.length && !prec.rows.some((r) => out.predicted_why.includes(r.id))) {
      bad(`--predicted-why names the precedent it leaned on: ${feature}/${lens} has decided items (${prec.rows.slice(0, 5).map((r) => r.id).join(', ')}); quote the closest by id (store.mjs precedent)`);
    }
  } else if (o.predictedWhy !== undefined || o.predictedBy !== undefined || o.predictedAt !== undefined) bad('--predicted-why, --predicted-by and --predicted-at belong to a --predicted-verdict');
  let s;
  try { s = scanScore({ impact: out.impact, confidence: out.confidence, effort: out.effort, risk }); } catch (e) { bad(e.message); }
  if (s) { out.score = s.score; out.score_parts = s.score_parts; }
  return out;
}

/**
 * (v4) The severity of the problem an item addresses, at any status: tier and risk_class, who ranked it and when.
 * `note` goes to triage_note only when given. Never touches `risk` (the change's risk).
 */
export function rank(db, { id, tier, riskClass, by: who, note } = {}) {
  const pid = need('id', id);
  const t = tierOf(need('tier', tier));
  const rc = oneOf('risk-class', need('risk-class', riskClass), RISK_CLASSES);
  const ranker = who === undefined ? undefined : by(who);
  if (note !== undefined) need('note', note);
  const at = now();
  const r = db.prepare(`UPDATE proposals SET tier = ?, risk_class = ?, ranked_by = ?, ranked_at = ?, triage_note = COALESCE(?, triage_note), updated_at = ?
    WHERE id = ?`).run(t, rc, ranker ?? null, at, note ?? null, at, pid);
  if (!r.changes) refuse(`proposal ${pid} does not exist`);
  return { id: pid, tier: t, risk_class: rc };
}

/** (v4) An importer refreshes an imported item's title, body or link; an origin-scan item is the skill's own, never refreshed. */
export function updateExternal(db, { id, title, body, bodyFile, externalUrl } = {}) {
  const pid = need('id', id);
  if (title !== undefined) need('title', title);
  if (externalUrl !== undefined) need('external-url', externalUrl);
  const text = body ?? (bodyFile !== undefined ? readFileSync(need('body-file', bodyFile), 'utf8') : undefined);
  if ([title, text, externalUrl].every((v) => v === undefined)) bad('nothing to update (--title, --body-file, --external-url)');
  const p = db.prepare('SELECT origin FROM proposals WHERE id = ?').get(pid);
  if (!p) refuse(`proposal ${pid} does not exist`);
  if (p.origin === 'scan') refuse(`proposal ${pid} is the scan's own (origin scan); only an imported item is refreshed from its source`);
  db.prepare(`UPDATE proposals SET title = COALESCE(?, title), body = COALESCE(?, body), external_url = COALESCE(?, external_url), updated_at = ?
    WHERE id = ?`).run(title ?? null, text ?? null, externalUrl ?? null, now(), pid);
  return getProposal(db, pid);
}

/** A proposals row as JSON: NULLs omitted, the v5 JSON columns (score_parts, proof) parsed. */
export const proposalRow = (r) => {
  const p = clean(r);
  if (!p) return p;
  for (const k of ['score_parts', 'proof']) if (typeof p[k] === 'string') { try { p[k] = JSON.parse(p[k]); } catch { /* kept as text */ } }
  return p;
};
/** The listing order (v5): tier (untriaged last), ranked before reserve, scored before unscored, score high first, then age. */
export const PROPOSAL_ORDER = "tier IS NULL, tier, band = 'reserve', score IS NULL, score DESC, created_at, id";

/** Proposals by status, feature, lens, kind, origin, run, band, tier (or `untriaged`: no tier), in PROPOSAL_ORDER;
 *  `ids` (array or comma list) keeps those ids only, in the order given - an id that is not in the result does not
 *  exist. */
export function proposals(db, { status, feature, lens, run, band, kind, ids, pack, release, origin, tier, untriaged } = {}) {
  const where = [], args = [];
  if (lens !== undefined) { where.push('lens = ?'); args.push(need('lens', lens)); }
  if (run !== undefined) { where.push('run_id = ?'); args.push(need('run', run)); }
  if (band !== undefined) { where.push('band = ?'); args.push(oneOf('band', band, BANDS)); }
  if (origin !== undefined) { where.push('origin = ?'); args.push(oneOf('origin', origin, ORIGINS)); }
  if (tier !== undefined && untriaged !== undefined) bad('--tier and --untriaged are two answers to one question; pass one');
  if (tier !== undefined) { where.push('tier = ?'); args.push(tierOf(need('tier', tier))); }
  if (untriaged !== undefined && untriaged !== false) where.push('tier IS NULL');
  if (status !== undefined) { where.push('status = ?'); args.push(oneOf('status', status, PROPOSAL_STATUS)); }
  if (pack !== undefined) { where.push('pack_id = ?'); args.push(pack); }
  if (release !== undefined) { where.push('release_id = ?'); args.push(release); }
  if (feature !== undefined) { where.push('feature = ?'); args.push(feature); }
  if (kind !== undefined) { where.push('kind = ?'); args.push(oneOf('kind', kind, KINDS)); }
  let order;
  if (ids !== undefined) {
    order = [...new Set(listOf(ids === true ? '' : ids))];
    if (!order.length) bad('--ids names at least one proposal id');
    where.push(`id IN (${order.map(() => '?').join(', ')})`);
    args.push(...order);
  }
  const sql = `SELECT * FROM proposals${where.length ? ` WHERE ${where.join(' AND ')}` : ''} ORDER BY ${PROPOSAL_ORDER}`;
  const rows = db.prepare(sql).all(...args).map((r) => withFailure(db, proposalRow(r)));
  return order ? rows.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)) : rows;
}

export function proposalUpdate(db, { id, status, afterValue, resultSha, commitSha, pack, attemptOf, release, run, failure } = {}) {
  const p = db.prepare('SELECT * FROM proposals WHERE id = ?').get(need('id', id));
  if (!p) refuse(`proposal ${id} does not exist`);
  if (status === 'approved' || status === 'declined') refuse(`'${status}' is a human decision the review UI records; the skill never decides a proposal`);
  if (NOT_SKILL.includes(status)) refuse(`'${status}' is a person's triage or a release's move (triage, release-update); the skill never writes it`);
  if (status !== undefined) {
    oneOf('status', status, Object.keys(SKILL_STATUS));
    if (!SKILL_STATUS[status].includes(p.status)) refuse(`proposal ${id} is ${p.status}; it cannot move to ${status}`);
  }
  // (bp cycle 3) a failed item says why, on the item: p-bcddc7 failed with its cause only in a free-text error
  // activity, so the execute summary and the triage UI showed `failed` and nothing else
  if (failure !== undefined && status !== 'failed') bad('failure belongs to --status failed');
  if (status === 'failed') {
    if (failure === undefined) bad(`a failed item records its failure: --failure-stage ${FAILURE_STAGES.join('|')} --failure-reason <why> --failure-evidence <the failing command and its first failing line>`);
    if (!failure || typeof failure !== 'object' || Array.isArray(failure)) bad('failure is {stage, reason, evidence}');
    oneOf('failure-stage', failure.stage, FAILURE_STAGES);
    need('failure-reason', typeof failure.reason === 'string' ? failure.reason.trim() : failure.reason);
    need('failure-evidence', typeof failure.evidence === 'string' ? failure.evidence.trim() : failure.evidence);
    if (run === undefined) bad('a failure is recorded in the execute run: pass --run <id>');
  }
  const after = num('after-value', afterValue);
  for (const [k, v] of [['result-sha', resultSha], ['commit-sha', commitSha], ['pack', pack], ['attempt-of', attemptOf], ['release', release]]) if (v !== undefined) need(k, v);
  if (pack !== undefined) {
    const k = db.prepare('SELECT status FROM packs WHERE id = ?').get(pack);
    if (!k) refuse(`pack ${pack} does not exist`);
    if (k.status !== 'open') refuse(`pack ${pack} is ${k.status}; items join an open pack only`);
  }
  if (attemptOf !== undefined) {
    if (attemptOf === p.id) bad('--attempt-of names the previous attempt, not the item itself');
    if (!db.prepare('SELECT 1 FROM proposals WHERE id = ?').get(attemptOf)) refuse(`proposal ${attemptOf} does not exist`);
  }
  if (release !== undefined && !db.prepare('SELECT 1 FROM releases WHERE id = ?').get(release)) refuse(`release ${release} does not exist`);
  if ([status, after, resultSha, commitSha, pack, attemptOf, release].every((v) => v === undefined)) {
    bad('nothing to update (--status, --after-value, --result-sha, --commit-sha, --pack, --attempt-of, --release)');
  }
  // compare-and-set on the status read above: a second executor that read the same `approved` row loses here
  const write = () => {
    const at = now();
    const r = db.prepare(`UPDATE proposals SET status = COALESCE(?, status), after_value = COALESCE(?, after_value),
      result_sha = COALESCE(?, result_sha), commit_sha = COALESCE(?, commit_sha), pack_id = COALESCE(?, pack_id),
      attempt_of = COALESCE(?, attempt_of), release_id = COALESCE(?, release_id), updated_at = ? WHERE id = ? AND status = ?`)
      .run(status ?? null, after ?? null, resultSha ?? null, commitSha ?? null, pack ?? null, attemptOf ?? null, release ?? null, at, p.id, p.status);
    if (r.changes === 0) refuse(`proposal ${id} moved on while this update ran (it was ${p.status}); someone else holds it`);
    if (status === 'failed') {
      // the v5 schema has no failure column (bp reads the store's tables directly): the record is an `error` activity
      // in the execute run, keyed by the item, and proposals reads attach it as `failure`
      const runId = liveRun(db, run);
      const rec = { stage: failure.stage, reason: failure.reason.trim(), evidence: failure.evidence.trim() };
      db.prepare('INSERT INTO activity (run_id, at, feature, lens, kind, text) VALUES (?, ?, ?, ?, ?, ?)')
        .run(runId, at, p.feature, p.lens, 'error', `${FAILURE_PREFIX}${p.id}: ${JSON.stringify(rec)}`);
      touchRun(db, runId, at);
    }
  };
  if (status === 'failed') tx(db, write); else write();
  return getProposal(db, p.id);
}
const FAILURE_PREFIX = 'failure ';
/**
 * A failed item's failure {stage, reason, evidence}: its latest `failure <id>:` error activity; for an item failed
 * before 1.14 (no record), the latest error activity whose text starts with its id, stage `unknown` (bp's p-bcddc7:
 * "p-bcddc7 failed, no commit: ..."); with neither, said so - a failed item never reads as failed for no reason.
 */
function failureOf(db, id) {
  const rec = db.prepare("SELECT text FROM activity WHERE kind = 'error' AND text LIKE ? ORDER BY at DESC, id DESC LIMIT 1").get(`${FAILURE_PREFIX}${id}: %`);
  if (rec) { try { return JSON.parse(rec.text.slice(FAILURE_PREFIX.length + id.length + 2)); } catch { /* a hand-written row: read as legacy below */ } }
  const old = db.prepare("SELECT id, text FROM activity WHERE kind = 'error' AND (text LIKE ? OR text LIKE ?) ORDER BY at DESC, id DESC LIMIT 1").get(`${id} %`, `${id}:%`);
  if (old) return { stage: 'unknown', reason: old.text, evidence: `activity ${old.id}` };
  return { stage: 'unknown', reason: 'no failure recorded', evidence: 'none' };
}
const withFailure = (db, p) => (p && p.status === 'failed' ? { ...p, failure: failureOf(db, p.id) } : p);
const getProposal = (db, id) => withFailure(db, proposalRow(db.prepare('SELECT * FROM proposals WHERE id = ?').get(id)));

export function shot(db, { run, feature, path, size, theme, module, report, reportFile, proposal, phase } = {}) {
  const id = liveRun(db, run);
  const rel = need('path', path).replace(/\\/g, '/');
  if (isAbsolute(rel) || /^[A-Za-z]:/.test(rel) || normalize(rel).replace(/\\/g, '/').split('/').includes('..')) bad(`--path is relative to the store dir and stays inside it (got ${JSON.stringify(path)})`);
  const link = linkage(db, proposal, phase);
  let rep = report;
  if (rep === undefined && reportFile !== undefined) {
    try { rep = JSON.parse(readFileSync(reportFile, 'utf8')); } catch (e) { bad(`--report-file is not readable JSON (${e.message})`); }
  }
  const at = now();
  const r = db.prepare('INSERT INTO shots (run_id, feature, path, size, theme, harness_module, captured_at, report, proposal_id, phase) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(id, need('feature', feature), rel, size ?? null, theme ?? null, module ?? null, at, rep === undefined ? null : JSON.stringify(rep), link.proposal ?? null, link.phase ?? null);
  touchRun(db, id, at);
  return { id: Number(r.lastInsertRowid) };
}

export function coverage(db, { run, feature, standard: std, state, evidence } = {}) {
  const id = liveRun(db, run);
  oneOf('state', state, COVERAGE);
  const s = standard(need('standard', std));
  if (s === 'none') bad("coverage is judged against a standard; 'none' has nothing to conform to");
  const at = now();
  db.prepare(`INSERT INTO coverage (feature, standard, state, evidence, judged_at, run_id) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT (feature, standard) DO UPDATE SET state = excluded.state, evidence = excluded.evidence,
    judged_at = excluded.judged_at, run_id = excluded.run_id`).run(need('feature', feature), s, state, evidence ?? null, at, id);
  touchRun(db, id, at);
  return clean(db.prepare('SELECT * FROM coverage WHERE feature = ? AND standard = ?').get(feature, s));
}

/** Every standard judged so far (one row per feature and standard, the latest verdict), so a re-measure judges the same set. */
export function coverageList(db, { feature, state } = {}) {
  if (state !== undefined) oneOf('state', state, COVERAGE);
  const where = [], args = [];
  if (feature !== undefined) { where.push('feature = ?'); args.push(need('feature', feature)); }
  if (state !== undefined) { where.push('state = ?'); args.push(state); }
  return db.prepare(`SELECT feature, standard, state, evidence, judged_at, run_id FROM coverage${where.length ? ` WHERE ${where.join(' AND ')}` : ''} ORDER BY feature, standard`).all(...args).map(clean);
}

/**
 * The latest measurement per (feature, lens, metric): newest measured_at, then newest id. An item's `after`
 * reading is taken on its pack branch, not the product's main line, so it never counts here.
 */
export function latest(db, { feature, lens } = {}) {
  const where = ["(phase IS NULL OR phase = 'before')"], args = [];
  if (feature !== undefined) { where.push('feature = ?'); args.push(feature); }
  if (lens !== undefined) { where.push('lens = ?'); args.push(lens); }
  const sql = `SELECT id, run_id, feature, lens, metric, value, unit, method, evidence, measured_at, commit_sha FROM (
      SELECT *, ROW_NUMBER() OVER (PARTITION BY feature, lens, metric ORDER BY measured_at DESC, id DESC) AS rn FROM measurements
      WHERE ${where.join(' AND ')}) WHERE rn = 1 ORDER BY feature, lens, metric`;
  return db.prepare(sql).all(...args).map(clean);
}

/** A decider is `<kind>:<name>` - who carries the decision when no review UI wrote it. */
const DECIDER_RE = /^[a-z][a-z-]*:[A-Za-z0-9._@-]+$/;

/**
 * A caller's decision on `proposed` items, each a compare-and-set: an item no longer `proposed` is reported,
 * never touched. Returns { decision, by, decided: [ids], skipped: [{ id, status }] } ('not-found' for a missing id).
 */
export function decide(db, { ids, decision, by, note, machine, start, maxSize } = {}) {
  if (machine !== undefined && machine !== false) {
    if (decision !== undefined || by !== undefined || note !== undefined) bad('decide --machine records each item\'s predicted verdict as machine:lens-scan; it takes no --decision, --by or --note');
    return decideMachine(db, { ids, start, maxSize });
  }
  if (maxSize !== undefined) bad('--max-size belongs to decide --machine (the overlay\'s auto_max_size)');
  const list = [...new Set(listOf(need('ids', ids)))];
  oneOf('decision', decision, ['approve', 'decline']);
  const who = human(by);
  const to = decision === 'approve' ? 'approved' : 'declined';
  return tx(db, () => {
    const at = now();
    const upd = db.prepare(`UPDATE proposals SET status = ?, decided_by = ?, decided_at = ?, decision_note = ?, updated_at = ?
      WHERE id = ? AND status = 'proposed'`);
    const read = db.prepare('SELECT * FROM proposals WHERE id = ?');
    const decided = [], skipped = [];
    for (const id of list) {
      const p = read.get(id);
      // a person deciding an item a machine had decided (vetoed back to proposed) reverses that machine decision
      if (p?.status === 'proposed' && isMachine(p.decided_by)) recordReversal(db, p, at);
      if (upd.run(to, who, at, note ?? null, at, id).changes) { decided.push(id); continue; }
      skipped.push({ id, status: p ? p.status : 'not-found' });
    }
    return { decision: to, by: who, decided, skipped };
  });
}

// ------------------------------------------------------------------------------------- scan-finding/1 (v5)
const isMachine = (who) => typeof who === 'string' && who.startsWith('machine:');
/** A person's (or a person's caller's) <kind>:<name>. `machine:*` is written only by the --machine doors. */
const human = (v) => {
  const who = by(v);
  if (isMachine(who)) bad(`--by ${who}: a machine decision is recorded only by decide --machine / triage --machine, never claimed by a caller`);
  return who;
};

/** The slice an item belongs to: `<category>|<lens>|<risk_class>|<size>`, an absent part written `-`. */
export const sliceOf = (p) => [p.category, p.lens, p.risk_class, p.size].map((x) => (x === null || x === undefined || x === '' ? '-' : x)).join('|');
const SLICE_RE = /^(technical|product|-)\|[^|]+\|(secret|authz|money|data|llm|perf|reliability|ux|debt|-)\|(XS|S|M|L|XL|-)$/;
const sliceParts = (s) => { const [category, lens, riskClass, size] = s.split('|'); return { category, lens, riskClass, size }; };
/** The ceiling of a slice in lens-scan: L2 (release stays human), L1 for secret|authz|money and for product. */
export const sliceCeiling = (s) => { const { category, riskClass } = sliceParts(s); return CEILING_ONE.includes(riskClass) || category !== 'technical' ? 1 : TRUST_CEILING; };
/** The start level of a slice with no event: its category's (an unknown category starts at L0), lowered by the overlay, capped by the ceiling. */
export const sliceStart = (s, lower = {}) => {
  const { category } = sliceParts(s);
  const base = TRUST_START[category] ?? 0;
  return Math.min(base, Number.isInteger(lower[category]) ? lower[category] : base, sliceCeiling(s));
};
/** `--start technical=1,product=0` (the overlay's trust_start): it can only LOWER a start level, never raise one. */
export function startOf(v) {
  if (v === undefined || v === null) return {};
  if (typeof v === 'object') return v;
  const out = {};
  for (const part of listOf(v)) {
    const m = /^(technical|product)=([0-3])$/.exec(part);
    if (!m) bad(`--start is technical=<0-3>,product=<0-3> (the overlay's trust_start; got ${JSON.stringify(part)})`);
    out[m[1]] = Number(m[2]);
  }
  return out;
}
const humanVerdict = (p) => (p.status === 'declined' ? 'reject' : 'accept');
/** A person's triage of a machine-approved build: accept (or released) agrees with an `accept`; rework or descope rejects it. */
const triageVerdict = (p) => (['accepted', 'released'].includes(p.status) ? 'accept' : 'reject');
const lastEvent = (db, slice) => db.prepare('SELECT * FROM trust_events WHERE slice = ? ORDER BY id DESC LIMIT 1').get(slice);
const levelNow = (db, slice, lower) => lastEvent(db, slice)?.to_level ?? sliceStart(slice, lower);
function appendEvent(db, { slice, from, to, reason, agreement, n, item, at }) {
  db.prepare('INSERT INTO trust_events (at, slice, from_level, to_level, reason, agreement, n, item_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(at, slice, from, to, reason, agreement ?? null, n ?? null, item ?? null);
}
/** A person reversed a machine decision on `p`: its slice drops one level (never below 0) and its window resets. Once per item. */
function recordReversal(db, p, at, lower = {}) {
  if (db.prepare("SELECT 1 FROM trust_events WHERE item_id = ? AND reason LIKE 'demote: reversal%'").get(p.id)) return false;
  const slice = sliceOf(p), from = levelNow(db, slice, lower);
  appendEvent(db, { slice, from, to: Math.max(0, from - 1), reason: `demote: reversal ${p.id}`, item: p.id, at });
  return true;
}

/**
 * The human-decided items of a slice since its window last reset (its latest event), newest first, at most 20: items
 * with a prediction whose decision a person (not machine:*) made. A reversed machine decision is a disagreement
 * whatever the person decided after it, and so is a `defer` (the person decided; the machine would not have).
 */
function sliceWindow(db, slice, since) {
  // (H-L4) a machine-decided item a person then triaged carries a human verdict too: the triage. bp's first --auto
  // run had 7 such accepts and every technical slice still read n = 0. Its time is the triage's, not the decision's.
  const rows = db.prepare(`SELECT p.*, EXISTS (SELECT 1 FROM trust_events e WHERE e.item_id = p.id AND e.reason LIKE 'demote: reversal%') AS reversed,
      CASE WHEN decided_by LIKE 'machine:%' THEN triaged_at ELSE decided_at END AS judged_at,
      decided_by LIKE 'machine:%' AS by_triage
    FROM proposals p WHERE predicted_verdict IS NOT NULL AND decided_by IS NOT NULL AND status <> 'proposed'
      AND (decided_by NOT LIKE 'machine:%'
        OR (status IN ('accepted', 'rework', 'descoped', 'released') AND triaged_by IS NOT NULL
          AND triaged_by NOT LIKE 'machine:%' AND triaged_by NOT LIKE 'skill:%'))`).all().filter((p) => sliceOf(p) === slice && (!since || p.judged_at > since))
    .sort((a, b) => (b.judged_at > a.judged_at ? 1 : b.judged_at < a.judged_at ? -1 : b.id > a.id ? 1 : -1));
  const window = rows.slice(0, TRUST_WINDOW);
  const agree = window.filter((p) => !p.reversed && p.predicted_verdict === (p.by_triage ? triageVerdict(p) : humanVerdict(p))).length;
  return { n: window.length, agreement: window.length ? Math.round((agree / window.length) * 1000) / 1000 : undefined };
}

/**
 * Brings every slice's level up to date from the store's own history, appending each transition to trust_events,
 * in the caller's transaction: (1) reversals a person made outside this script - bp's veto (status back to
 * `proposed`, decision_note `veto: <reason>`) or a decision over a vetoed item - each demote once; (2) a slice whose
 * window holds >= 20 human-decided items agreeing >= 90 % moves up one, to its ceiling. Returns the slices it knows:
 * those with a prediction or an event, plus `also`.
 */
function refreshTrust(db, { lower = {}, also = [] } = {}) {
  const at = now();
  // a veto is read from its note (whatever bp did with decided_by), or from a machine decision back at proposed
  const missed = db.prepare(`SELECT * FROM proposals WHERE decision_note LIKE 'veto:%'
    OR (status = 'proposed' AND decided_by LIKE 'machine:%' AND veto_until IS NOT NULL) ORDER BY updated_at, id`).all();
  for (const p of missed) recordReversal(db, p, at, lower); // stamped when seen: events stay in time order
  const slices = new Set(also);
  for (const p of db.prepare('SELECT category, lens, risk_class, size FROM proposals WHERE predicted_verdict IS NOT NULL').all()) slices.add(sliceOf(p));
  for (const e of db.prepare('SELECT DISTINCT slice FROM trust_events').all()) slices.add(e.slice);
  for (const slice of slices) {
    const last = lastEvent(db, slice);
    const level = last?.to_level ?? sliceStart(slice, lower);
    const w = sliceWindow(db, slice, last?.at);
    if (w.n >= TRUST_WINDOW && w.agreement >= TRUST_PROMOTE && level < sliceCeiling(slice)) {
      appendEvent(db, { slice, from: level, to: level + 1, reason: 'promote: agreement', agreement: w.agreement, n: w.n, at });
    }
  }
  return [...slices].sort();
}

/** One slice as the trust verb (and Seam A4) prints it: absent values omitted. */
function sliceView(db, slice, lower) {
  const last = lastEvent(db, slice);
  const w = sliceWindow(db, slice, last?.at);
  return clean({ slice, level: last?.to_level ?? sliceStart(slice, lower), ceiling: sliceCeiling(slice), start: sliceStart(slice, lower),
    agreement: w.agreement, n: w.n, changedAt: last?.at, reason: last?.reason });
}
const eventView = (e) => clean({ slice: e.slice, from: e.from_level, to: e.to_level, reason: e.reason, agreement: e.agreement, n: e.n, itemId: e.item_id, at: e.at });

/**
 * `trust [--slice <key>] [--start technical=n,product=m]` -> {slices, events}: every slice with history (a prediction
 * or an event), each level computed from the store's own decisions; `--slice` answers for that slice alone, history
 * or not (its start level by category). Appends the transitions it finds, so it writes - but never creates a store.
 */
export function trust(db, { slice, start } = {}) {
  const lower = startOf(start);
  if (slice !== undefined && !SLICE_RE.test(need('slice', slice))) bad(`--slice is <technical|product|->|<lens>|<risk_class|->|<size|-> (got ${JSON.stringify(slice)})`);
  return tx(db, () => {
    const all = refreshTrust(db, { lower, also: slice ? [slice] : [] });
    const keys = slice ? [slice] : all;
    const events = db.prepare(`SELECT * FROM trust_events${slice ? ' WHERE slice = ?' : ''} ORDER BY id`).all(...(slice ? [slice] : [])).map(eventView);
    return { slices: keys.map((k) => sliceView(db, k, lower)), events };
  });
}

/**
 * L1: records each `proposed` item's predicted verdict as its decision - decided_by machine:lens-scan, a 24 h veto
 * window in veto_until, the prediction's why as the note - when, and only when, the store's level for the item's
 * slice is >= 1. Refused per item (skipped with the reason) at L0, for an unpredicted item and for a `defer`.
 */
export function decideMachine(db, { ids, start, maxSize } = {}) {
  const list = [...new Set(listOf(need('ids', ids)))];
  const lower = startOf(start);
  const max = maxSize === undefined ? AUTO_MAX_SIZE : maxSize;
  if (!SIZES.includes(max)) bad(`--max-size is one of ${SIZES.join(', ')} (the overlay's auto_max_size; default ${AUTO_MAX_SIZE})`);
  return tx(db, () => {
    refreshTrust(db, { lower });
    const at = now(), until = new Date(Date.parse(at) + VETO_MS).toISOString();
    const decided = [], skipped = [];
    const upd = db.prepare(`UPDATE proposals SET status = ?, decided_by = ?, decided_at = ?, decision_note = ?, veto_until = ?, updated_at = ?
      WHERE id = ? AND status = 'proposed'`);
    for (const id of list) {
      const p = db.prepare('SELECT * FROM proposals WHERE id = ?').get(id);
      if (!p) { skipped.push({ id, status: 'not-found' }); continue; }
      if (p.status !== 'proposed') { skipped.push({ id, status: p.status }); continue; }
      if (!p.predicted_verdict) { skipped.push({ id, status: p.status, reason: 'unpredicted' }); continue; }
      if (p.predicted_verdict === 'defer') { skipped.push({ id, status: p.status, reason: 'defer: waits for a person' }); continue; }
      // a vetoed item went back to a person; the machine never decides it again
      if (p.veto_until || /^veto:/.test(p.decision_note ?? '')) { skipped.push({ id, status: p.status, reason: 'vetoed: a person decides' }); continue; }
      // (H-L3) over the run's cap, or bigger than the overlay lets the machine take on: a person's call
      if (p.band === 'reserve') { skipped.push({ id, status: p.status, reason: 'band reserve: a person decides' }); continue; }
      if (p.size && SIZES.indexOf(p.size) > SIZES.indexOf(max)) { skipped.push({ id, status: p.status, reason: `size ${p.size} above the auto size ${max}: a person decides` }); continue; }
      const slice = sliceOf(p), level = levelNow(db, slice, lower);
      if (level < 1) { skipped.push({ id, status: p.status, reason: `refused: slice ${slice} is L${level}` }); continue; }
      const to = p.predicted_verdict === 'accept' ? 'approved' : 'declined';
      if (!upd.run(to, MACHINE, at, `machine L${level} (${slice}): ${p.predicted_why}`.slice(0, 500), until, at, id).changes) { skipped.push({ id, status: p.status }); continue; }
      decided.push({ id, status: to, level, veto_until: until });
    }
    return { decision: 'machine', by: MACHINE, decided, skipped };
  });
}

/**
 * A person's veto of a machine decision inside its veto window (the write bp makes too, Seam B2): status back to
 * `proposed`, decision_note `veto: <reason>`, triaged_from kept; the slice is demoted (a reversal). After the window
 * the decision is reversed through triage (descope) instead, which demotes the same way.
 */
export function veto(db, { id, by: who, reason } = {}) {
  const pid = need('id', id);
  const person = human(who);
  const why = need('reason', reason);
  return tx(db, () => {
    const p = db.prepare('SELECT * FROM proposals WHERE id = ?').get(pid);
    if (!p) refuse(`proposal ${pid} does not exist`);
    if (!isMachine(p.decided_by) || !p.veto_until) refuse(`proposal ${pid} was not decided by a machine (decided_by ${p.decided_by ?? 'nobody'}); nothing to veto`);
    if (!['approved', 'declined'].includes(p.status)) refuse(`proposal ${pid} is ${p.status}; a veto takes back a decision before its build (triage a built item)`);
    const at = now();
    if (at > p.veto_until) refuse(`proposal ${pid}'s veto window closed at ${p.veto_until}; descope it with triage`);
    db.prepare(`UPDATE proposals SET status = 'proposed', decision_note = ?, updated_at = ? WHERE id = ? AND status = ?`).run(`veto: ${why}`.slice(0, 500), at, pid, p.status);
    recordReversal(db, p, at);
    return { id: pid, status: 'proposed', by: person, vetoed: p.status };
  });
}

/**
 * The proof of a built item (scan-finding/1): {metric, method, unit?, before, after, verdict, control, base_sha,
 * head_sha, control_value?}. Checked against the store: before and after are the item's own recorded readings of the
 * metric (its latest `before` and `after` rows, when it has them); `better` moved the number; a `red` control needs a
 * method a control exists for (static, harness) and `control_value` - the instrument's reading where the defect was
 * re-seeded - lying on the before side of the after. Re-measuring a landed item (accepted, released) `not-better`
 * after it was `better` demotes its slice.
 */
export function proof(db, { id, json, proof: given } = {}) {
  const pid = need('id', id);
  let pr = given;
  if (pr === undefined) {
    try { pr = JSON.parse(readFileSync(need('json', json), 'utf8')); } catch (e) { if (e instanceof StoreError) throw e; bad(`--json is not readable JSON (${e.message})`); }
  }
  if (!pr || typeof pr !== 'object' || Array.isArray(pr)) bad('a proof is one object');
  const allowed = ['metric', 'method', 'unit', 'before', 'after', 'verdict', 'control', 'base_sha', 'head_sha', 'control_value', ...PROOF_EXTENSION];
  const extra = Object.keys(pr).filter((k) => !allowed.includes(k));
  if (extra.length) bad(`proof keys are ${allowed.join(', ')} (got ${extra.join(', ')})`);
  pr = Object.fromEntries(Object.entries(pr).filter(([, v]) => v !== undefined));
  if (!METRIC_RE.test(need('proof.metric', pr.metric))) bad('proof.metric is a lens field key');
  oneOf('proof.method', pr.method, PROOF_METHODS);
  for (const k of ['before', 'after']) if (typeof pr[k] !== 'number' || !Number.isFinite(pr[k])) bad(`proof.${k} is a finite number: a proof compares two readings`);
  oneOf('proof.verdict', pr.verdict, PROOF_VERDICTS);
  oneOf('proof.control', pr.control, CONTROLS);
  need('proof.base_sha', pr.base_sha); need('proof.head_sha', pr.head_sha);
  if (pr.unit !== undefined) need('proof.unit', pr.unit);
  if (pr.verdict === 'better' && pr.before === pr.after) bad('proof.verdict better with before = after: the number did not move');
  if (pr.method === 'test') {
    // (bp cycle 3) the new test is the instrument: re-run with the guarded production line reverted or drifted, it
    // failed on an assertion. control_value counts its failing assertions there (control.mjs run prints all four).
    if (pr.control !== 'red') bad('a test proof is its red control: re-run the new test with the guarded production line reverted (control.mjs run) and write control red, or write the count\'s own method with control absent');
    const tc = pr.test_control;
    if (!tc || typeof tc !== 'object' || Array.isArray(tc)) bad('a test proof names test_control {command, mutation, exit, assertion}: what ran, what was seeded, how it failed');
    const tk = Object.keys(tc).filter((k) => !['command', 'mutation', 'exit', 'assertion'].includes(k));
    if (tk.length) bad(`proof.test_control keys are command, mutation, exit, assertion (got ${tk.join(', ')})`);
    for (const k of ['command', 'mutation', 'assertion']) if (typeof tc[k] !== 'string' || !tc[k].trim()) bad(`proof.test_control.${k} is required: ${k === 'assertion' ? 'the failing assertion line, which tells a red control from a crash' : k === 'mutation' ? 'the production line reverted or drifted' : 'the test command, verbatim'}`);
    if (!Number.isInteger(tc.exit) || tc.exit === 0) bad(`proof.test_control.exit ${JSON.stringify(tc.exit)}: the test did not fail under the mutation, so it does not guard the line - no red control`);
    if (!Number.isInteger(pr.control_value) || pr.control_value < 1) bad('proof.control_value of a test proof counts the new test\'s failing assertions under the mutation: at least 1');
  } else if (pr.control === 'red') {
    if (!CONTROLLABLE.includes(pr.method)) bad(`a ${pr.method} reading has no red control (only ${CONTROLLABLE.join(', ')} do); write control absent - such an item caps at L1`);
    if (typeof pr.control_value !== 'number' || !Number.isFinite(pr.control_value)) bad('a red control names control_value: the instrument\'s reading with the defect re-seeded');
    if ((pr.control_value - pr.after) * (pr.before - pr.after) <= 0) bad(`the control did not read red: control_value ${pr.control_value} is not on the before side (${pr.before}) of the after (${pr.after})`);
  } else if (pr.control_value !== undefined && pr.method !== 'test') bad('control_value belongs to a red control');
  if (pr.method !== 'test' && pr.test_control !== undefined) bad('proof.test_control belongs to a test proof (method test)');
  // lens-scan's extension (H-L2, H-L6; outside scan-finding/1, which a consumer that does not know them ignores)
  if (pr.gates !== undefined && (!pr.gates || typeof pr.gates !== 'object' || Array.isArray(pr.gates)
    || Object.entries(pr.gates).some(([k, v]) => !k.trim() || !Number.isInteger(v)))) bad('proof.gates is {"<command>": <exit code>}: each overlay gate the item ran, verbatim, and its exit code');
  if (pr.stacked !== undefined && typeof pr.stacked !== 'boolean') bad('proof.stacked is true or false: true when the after was read with earlier items of the pack applied');
  if (pr.secondary !== undefined) {
    if (!Array.isArray(pr.secondary) || !pr.secondary.length) bad('proof.secondary is a list of {metric, unit?, before, after, better}');
    pr.secondary = pr.secondary.map((s) => {
      if (!s || typeof s !== 'object' || Array.isArray(s)) bad('proof.secondary is a list of {metric, unit?, before, after, better}');
      const keys = Object.keys(s).filter((k) => !['metric', 'unit', 'before', 'after', 'better', 'verdict'].includes(k));
      if (keys.length) bad(`proof.secondary keys are metric, unit, before, after, better (got ${keys.join(', ')})`);
      if (!METRIC_RE.test(need('proof.secondary.metric', s.metric))) bad('proof.secondary.metric is a metric key (camelCase)');
      if (s.metric === pr.metric) bad('proof.secondary names a metric other than the proof\'s: it is a second reading, never the first one twice');
      for (const k of ['before', 'after']) if (typeof s[k] !== 'number' || !Number.isFinite(s[k])) bad(`proof.secondary.${k} is a finite number`);
      if (!['up', 'down'].includes(s.better)) bad('proof.secondary.better is up or down: the direction that metric improves in');
      const verdict = (s.after - s.before) * (s.better === 'up' ? 1 : -1) > 0 ? 'better' : 'not-better';
      if (s.verdict !== undefined && s.verdict !== verdict) bad(`proof.secondary.verdict ${s.verdict} is not what ${s.metric} ${s.before} -> ${s.after} (better ${s.better}) reads: ${verdict}`);
      return clean({ metric: s.metric, unit: s.unit, before: s.before, after: s.after, better: s.better, verdict });
    });
  }
  return tx(db, () => {
    const p = db.prepare('SELECT * FROM proposals WHERE id = ?').get(pid);
    if (!p) refuse(`proposal ${pid} does not exist`);
    if (!['executing', 'done', 'failed', 'accepted', 'rework', 'released'].includes(p.status)) refuse(`proposal ${pid} is ${p.status}; a proof belongs to a built item`);
    const reading = db.prepare('SELECT value, method FROM measurements WHERE proposal_id = ? AND phase = ? AND metric = ? ORDER BY measured_at DESC, id DESC LIMIT 1');
    const methods = {};
    for (const ph of ['before', 'after']) {
      const r = reading.get(pid, ph, pr.metric);
      if (r && r.value !== pr[ph]) bad(`proof.${ph} ${pr[ph]} is not the item's recorded ${ph} reading of ${pr.metric} (${r.value})`);
      if (r?.method) methods[ph] = r.method;
    }
    // (H-L1) the proof's method is the instrument that read the numbers: a judged before/after cannot claim a script's
    // red control, and a before and after read by two instruments compare nothing
    if (methods.before && methods.after && methods.before !== methods.after) bad(`the item's before was read by ${methods.before} and its after by ${methods.after}: re-measure both with one instrument`);
    const recorded = methods.before ?? methods.after;
    // a test proof stands on a count (the reader's, or a command's): the test is the control, not the reading
    if (pr.method === 'test') {
      if (recorded && !['judgement', 'static'].includes(recorded)) bad(`a test proof stands on a count (judgement or static); the item's readings of ${pr.metric} were recorded with method ${recorded}`);
    } else if (recorded && recorded !== pr.method) bad(`proof.method ${pr.method}: the item's readings of ${pr.metric} were recorded with method ${recorded}`);
    for (const s of pr.secondary ?? []) {
      for (const ph of ['before', 'after']) {
        const r = reading.get(pid, ph, s.metric);
        if (!r) bad(`proof.secondary ${s.metric}: the item has no recorded ${ph} reading of it - record the secondary readings first (measure --proposal ${pid} --phase ${ph})`);
        if (r.value !== s[ph]) bad(`proof.secondary ${s.metric} ${ph} ${s[ph]} is not the item's recorded ${ph} reading (${r.value})`);
      }
    }
    const at = now();
    const prev = p.proof ? JSON.parse(p.proof) : undefined;
    db.prepare('UPDATE proposals SET proof = ?, updated_at = ? WHERE id = ?').run(JSON.stringify(pr), at, pid);
    let demoted;
    if (prev?.verdict === 'better' && pr.verdict === 'not-better' && ['accepted', 'released'].includes(p.status)) {
      const slice = sliceOf(p), from = levelNow(db, slice);
      appendEvent(db, { slice, from, to: Math.max(0, from - 1), reason: `demote: not-better ${pid}`, item: pid, at });
      demoted = slice;
    }
    // (H-L1) an instrument a control exists for, written absent: say what the item still owes before L2 can accept it
    const owed = CONTROLLABLE.includes(pr.method) && pr.control === 'absent'
      ? `a ${pr.method} reading: re-seed the defect at the item's commit (its diff reverse-applied in a scratch worktree, or a known-bad fixture), read the same instrument there and write control red with control_value - until then a person triages it`
      : undefined;
    return { id: pid, proof: pr, ...(demoted ? { demoted } : {}), ...(owed ? { control_owed: owed } : {}) };
  });
}

/**
 * L2: a built (`done`) technical item in a slice at L2 whose proof is `better` with a `red` control is triaged
 * `accepted` by machine:lens-scan (veto window 24 h). Anything else waits for a person, skipped with why.
 */
export function triageMachine(db, { ids, start } = {}) {
  const list = [...new Set(listOf(need('ids', ids)))];
  const lower = startOf(start);
  return tx(db, () => {
    refreshTrust(db, { lower });
    const at = now(), until = new Date(Date.parse(at) + VETO_MS).toISOString();
    const triaged = [], skipped = [], touched = [];
    for (const id of list) {
      const p = db.prepare('SELECT * FROM proposals WHERE id = ?').get(id);
      if (!p) { skipped.push({ id, status: 'not-found' }); continue; }
      if (p.status !== 'done') { skipped.push({ id, status: p.status }); continue; }
      if (p.category !== 'technical') { skipped.push({ id, status: p.status, reason: `category ${p.category ?? 'unset'}: a person triages` }); continue; }
      const slice = sliceOf(p), level = levelNow(db, slice, lower);
      if (level < 2) { skipped.push({ id, status: p.status, reason: `refused: slice ${slice} is L${level}` }); continue; }
      const pr = p.proof ? JSON.parse(p.proof) : undefined;
      if (!pr) { skipped.push({ id, status: p.status, reason: 'no proof' }); continue; }
      if (pr.verdict !== 'better' || pr.control !== 'red') { skipped.push({ id, status: p.status, reason: `proof ${pr.verdict}, control ${pr.control}: a person triages` }); continue; }
      // (H-L2) an accept with no person needs the overlay's gates green at the item's commit and an after of its own
      const gates = pr.gates && typeof pr.gates === 'object' ? Object.entries(pr.gates) : [];
      if (!gates.length) { skipped.push({ id, status: p.status, reason: 'no gates recorded on the proof: a person triages' }); continue; }
      const red = gates.find(([, code]) => code !== 0);
      if (red) { skipped.push({ id, status: p.status, reason: `gate ${red[0]} exited ${red[1]}: a person triages` }); continue; }
      if (pr.stacked === true) { skipped.push({ id, status: p.status, reason: 'after stacked on earlier items of the pack: a person triages' }); continue; }
      const control = pr.method === 'test' && pr.test_control
        ? `test control: ${pr.test_control.command} failed ${pr.control_value} under ${pr.test_control.mutation} (${pr.test_control.assertion})`
        : `red control ${pr.control_value}`;
      const note = `machine L${level} (${slice}): ${pr.metric} ${pr.before} -> ${pr.after}${pr.unit ? ` ${pr.unit}` : ''}, ${control}`;
      const r = db.prepare(`UPDATE proposals SET status = 'accepted', triaged_by = ?, triaged_at = ?, triage_note = ?, triaged_from = 'done', veto_until = ?, updated_at = ?
        WHERE id = ? AND status = 'done'`).run(MACHINE, at, note.slice(0, 500), until, at, id);
      if (!r.changes) { skipped.push({ id, status: p.status }); continue; }
      triaged.push({ id, level, veto_until: until });
      if (p.pack_id) touched.push(p.pack_id);
    }
    return { decision: 'accepted', by: MACHINE, triaged, skipped, packs_triaged: settlePacks(db, touched, at) };
  });
}

/**
 * Decided items of one feature and lens (and, with `standard`, the same standard on any feature of the lens): the
 * memory propose reads before it predicts. The UI-side twin is bp's precedent engine (packages/core/src/scan/brief.ts):
 * the rows, counts and advice keep its shape (decision-brief-1: match 'same idea' | 'same standard' | 'same lens';
 * advice withdraw | ask | proceed) without its word matching - `title` matches only an identical title here.
 */
export function precedent(db, { feature, lens, standard: std, title, limit } = {}) {
  const f = need('feature', feature), l = need('lens', lens);
  const n = limit === undefined ? 5 : num('limit', limit);
  if (!Number.isInteger(n) || n < 1 || n > 50) bad('--limit is an integer 1-50');
  const s = std !== undefined && std !== 'none' ? standard(std) : undefined;
  const norm = (t) => String(t ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const wanted = title !== undefined ? norm(title) : undefined;
  const rows = db.prepare(`SELECT * FROM proposals WHERE status <> 'proposed' AND lens = ? AND (feature = ?${s ? ' OR standard = ?' : ''})`).all(l, f, ...(s ? [s] : []));
  const MATCH = ['same idea', 'same standard', 'same lens'];
  const out = rows.map((x) => {
    const match = wanted && x.feature === f && norm(x.title) === wanted ? 'same idea' : s && x.standard === s ? 'same standard' : 'same lens';
    const note = (x.status === 'declined' ? x.decision_note : x.decision_note ?? x.triage_note)?.trim();
    return clean({ id: x.id, title: x.title, feature: x.feature, lens: x.lens, verdict: x.status === 'declined' ? 'declined' : 'approved', status: x.status,
      at: x.decided_at ?? x.updated_at, by: x.decided_by, note: note || undefined, triage_note: x.triage_note && x.triage_note !== note ? x.triage_note : undefined,
      triaged_by: x.triaged_by, standard: x.standard && x.standard !== 'none' ? x.standard : undefined, predicted_verdict: x.predicted_verdict, match });
  }).sort((a, b) => MATCH.indexOf(a.match) - MATCH.indexOf(b.match) || (b.at > a.at ? 1 : b.at < a.at ? -1 : 0));
  const approved = out.filter((r) => r.verdict === 'approved').length, declined = out.length - approved;
  const d = out.find((r) => r.verdict === 'declined' && r.match !== 'same lens');
  const said = (x) => `${x.at.slice(0, 10)}${x.by ? ` by ${x.by}` : ''}${x.note ? `: "${x.note}"` : ' (no note)'}`;
  const advice = d?.match === 'same idea' ? { say: 'withdraw', why: `This idea was declined ${said(d)} (${d.id})` }
    : d ? { say: 'ask', why: `An idea under the same standard was declined on ${d.feature} ${said(d)} (${d.id})` }
      : declined >= 3 && declined > approved ? { say: 'ask', why: `${declined} of ${out.length} decisions on ${f}/${l} were declines` }
        : { say: 'proceed', why: out.length ? `${approved} of ${out.length} decisions on ${f}/${l} were approvals` : 'no precedent yet' };
  return { feature: f, lens: l, ...(s ? { standard: s } : {}), basis: s ? 'the same feature and lens, or the same standard on the lens' : 'the same feature and lens',
    rows: out.slice(0, n), approved, declined, advice };
}

/**
 * The contract's slot allocation over a run's proposals (scan-finding/1 Coverage): (1) each lens with a finding gets
 * one ranked slot, its MVP - an `override` MVP the caller set stands, else the lens's top score; (2) the remaining
 * slots of `cap` go by score across lenses (scored before unscored, then tier, then age); (3) the rest is `band:
 * reserve` - filed, never discarded. Imported work-items are not findings and take no slot. Returns the run report.
 */
export function allocate(db, { run, cap, tokens } = {}) {
  const r = liveRun(db, run);
  // (H-L5) no cap named: two slots per lens the run names, never under the default
  const n = cap === undefined ? capFor(getRun(db, r)?.lenses?.length) : num('cap', cap);
  if (!Number.isInteger(n) || n < 1) bad('--cap is an integer >= 1 (the overlay\'s propose_cap)');
  return tx(db, () => {
    const items = db.prepare(`SELECT * FROM proposals WHERE run_id = ? AND kind <> 'work-item'
      ORDER BY score IS NULL, score DESC, tier IS NULL, tier, created_at, id`).all(r);
    const mvp = new Map();
    for (const p of items) if (p.mvp && p.mvp_rule === 'override') mvp.set(p.lens, p);
    for (const p of items) if (!mvp.has(p.lens)) mvp.set(p.lens, p);
    const mvps = new Set([...mvp.values()].map((p) => p.id));
    let free = Math.max(0, n - mvps.size);
    const at = now();
    const upd = db.prepare('UPDATE proposals SET band = ?, mvp = ?, mvp_rule = ?, mvp_why = ?, updated_at = ? WHERE id = ?');
    for (const p of items) {
      const isMvp = mvps.has(p.id);
      let band = 'ranked';
      if (!isMvp) { if (free > 0) free -= 1; else band = 'reserve'; }
      const rule = isMvp ? (p.mvp_rule === 'override' ? 'override' : 'top-score') : null;
      upd.run(band, isMvp ? 1 : 0, rule, rule === 'override' ? p.mvp_why : null, at, p.id);
    }
    touchRun(db, r, at);
    return runReport(db, { run: r, cap: n, tokens });
  });
}

/**
 * Per lens of a run: ranked and reserve counts, the MVP's title and score, tokens when the caller passes them
 * (`{"<lens>": n}`; omitted otherwise), and the lenses that could not run (an `error` activity whose text starts
 * `lens skipped:`), reported skipped - never as zero findings.
 */
export function runReport(db, { run, cap, tokens } = {}) {
  const r = getRun(db, need('run', run));
  if (!r) refuse(`run ${run} does not exist`);
  let tk = tokens;
  if (typeof tk === 'string') { try { tk = JSON.parse(tk); } catch { bad('--tokens is JSON {"<lens>": <tokens>}'); } }
  if (tk !== undefined && (typeof tk !== 'object' || Array.isArray(tk) || Object.values(tk).some((v) => !Number.isInteger(v) || v < 0))) bad('--tokens is JSON {"<lens>": <tokens>}');
  const skipped = db.prepare("SELECT lens, text FROM activity WHERE run_id = ? AND kind = 'error' AND lens IS NOT NULL AND text LIKE 'lens skipped:%' ORDER BY id").all(r.id)
    .map((a) => ({ lens: a.lens, why: a.text.replace(/^lens skipped:\s*/, '') }));
  const skippedSet = new Set(skipped.map((s) => s.lens));
  const items = db.prepare("SELECT * FROM proposals WHERE run_id = ? AND kind <> 'work-item'").all(r.id);
  const lenses = [...new Set([...(r.lenses ?? []), ...items.map((p) => p.lens)])].filter((l) => !skippedSet.has(l) || items.some((p) => p.lens === l));
  const rows = lenses.map((l) => {
    const mine = items.filter((p) => p.lens === l);
    const m = mine.find((p) => p.mvp);
    return clean({ lens: l, ranked: mine.filter((p) => p.band === 'ranked').length, reserve: mine.filter((p) => p.band === 'reserve').length,
      mvp: m ? clean({ id: m.id, title: m.title, score: m.score, mvp_rule: m.mvp_rule }) : undefined, tokens: tk?.[l] });
  });
  return clean({ run: r.id, cap, lenses: rows, skipped: skipped.length ? skipped : undefined,
    ranked: items.filter((p) => p.band === 'ranked').length, reserve: items.filter((p) => p.band === 'reserve').length });
}

/**
 * `mvp [--run <id>] [--lens <id>]` (Seam B2): each lens's MVP - of the run given, else of the lens's latest run that
 * named one - as {lens, proposal_id, title, score?, mvp_rule, mvp_why?}.
 */
export function mvps(db, { run, lens } = {}) {
  const where = ['mvp = 1'], args = [];
  if (run !== undefined) { where.push('run_id = ?'); args.push(need('run', run)); }
  if (lens !== undefined) { where.push('lens = ?'); args.push(need('lens', lens)); }
  const rows = db.prepare(`SELECT p.* FROM proposals p JOIN runs r ON r.id = p.run_id WHERE ${where.map((w) => `p.${w}`).join(' AND ')}
    ORDER BY p.lens, r.started_at DESC, p.created_at DESC`).all(...args);
  const seen = new Set(), out = [];
  for (const p of rows) {
    if (seen.has(p.lens)) continue;
    seen.add(p.lens);
    out.push(clean({ lens: p.lens, proposal_id: p.id, title: p.title, score: p.score, mvp_rule: p.mvp_rule, mvp_why: p.mvp_why }));
  }
  return { mvps: out };
}

// ------------------------------------------------------------------------------------- the release train (v2)
const by = (v) => {
  const who = need('by', v);
  if (!DECIDER_RE.test(who)) bad(`--by names who decides as <kind>:<name>, e.g. operator:jane or agent:personas (got ${JSON.stringify(who)})`);
  return who;
};
/** Runs `fn` in one IMMEDIATE transaction: every compare-and-set in it and its side effects land together. */
function tx(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try { const out = fn(); db.exec('COMMIT'); return out; } catch (e) { db.exec('ROLLBACK'); throw e; }
}
const getPack = (db, id) => clean(db.prepare('SELECT * FROM packs WHERE id = ?').get(id));
const getRelease = (db, id) => clean(db.prepare('SELECT * FROM releases WHERE id = ?').get(id));
const SHORT_RE = /^[A-Za-z][A-Za-z0-9]*$/;
const VERSION_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

/** Moves each pack open -> triaged once none of its items is executing, done or failed any more. */
function settlePacks(db, packIds, at) {
  const moved = [];
  for (const k of new Set(packIds)) {
    const left = db.prepare(`SELECT COUNT(*) AS n, SUM(status IN ('executing', 'done', 'failed')) AS busy FROM proposals WHERE pack_id = ?`).get(k);
    if (!left.n || left.busy) continue;
    if (db.prepare("UPDATE packs SET status = 'triaged', updated_at = ? WHERE id = ? AND status = 'open'").run(at, k).changes) moved.push(k);
  }
  return moved;
}

/** The next pack of a lens: n is one past the lens's highest, allocated inside the write transaction. */
export function packCreate(db, { lens, short, baseRef, baseSha, run } = {}) {
  const l = need('lens', lens);
  const sh = need('short', short);
  if (!SHORT_RE.test(sh)) bad(`--short is a letter then letters or digits, e.g. DES (got ${JSON.stringify(sh)})`);
  const ref = need('base-ref', baseRef), sha = need('base-sha', baseSha);
  if (run !== undefined && !db.prepare('SELECT 1 FROM runs WHERE id = ?').get(need('run', run))) refuse(`run ${run} does not exist`);
  return tx(db, () => {
    const n = db.prepare('SELECT COALESCE(MAX(n), 0) + 1 AS n FROM packs WHERE lens = ?').get(l).n;
    const s = sh.toLowerCase(), id = `k-${s}-${n}`, branch = `pack/${s}-${n}`;
    const taken = db.prepare('SELECT lens FROM packs WHERE id = ?').get(id);
    if (taken) refuse(`pack ${id} already belongs to lens ${taken.lens}; give lens ${l} a short of its own`);
    const at = now();
    db.prepare(`INSERT INTO packs (id, lens, n, branch, base_ref, base_sha, run_id, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'open', ?, ?)`).run(id, l, n, branch, ref, sha, run ?? null, at, at);
    return { id, n, branch };
  });
}

/** A pack's status, compare-and-set on the status read (or on --from, when the caller states it). */
export function packUpdate(db, { pack, status, from } = {}) {
  const id = need('pack', pack);
  oneOf('status', status, PACK_STATUS);
  if (from !== undefined) oneOf('from', from, PACK_STATUS);
  const cur = db.prepare('SELECT status FROM packs WHERE id = ?').get(id);
  if (!cur) refuse(`pack ${id} does not exist`);
  const expect = from ?? cur.status;
  if (!PACK_MOVE[status].includes(expect)) refuse(`pack ${id}: ${expect} cannot move to ${status}`);
  if (!db.prepare('UPDATE packs SET status = ?, updated_at = ? WHERE id = ? AND status = ?').run(status, now(), id, expect).changes) {
    refuse(`pack ${id} is ${cur.status}, not ${expect}; it moved on`);
  }
  return getPack(db, id);
}

/** Packs, oldest first, each with its items counted by status. */
export function packs(db, { lens, status } = {}) {
  const where = [], args = [];
  if (lens !== undefined) { where.push('lens = ?'); args.push(lens); }
  if (status !== undefined) { where.push('status = ?'); args.push(oneOf('status', status, PACK_STATUS)); }
  const rows = db.prepare(`SELECT * FROM packs${where.length ? ` WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at, lens, n`).all(...args).map(clean);
  const count = db.prepare('SELECT status, COUNT(*) AS n FROM proposals WHERE pack_id = ? GROUP BY status');
  for (const k of rows) k.items = Object.fromEntries(count.all(k.id).map((r) => [r.status, r.n]));
  return rows;
}

/**
 * A person's triage of built items (see the header), each a compare-and-set on the status it read. Refused
 * moves land in `skipped` with the item's status, and a `reason` where the status alone does not say why.
 */
export function triage(db, { ids, decision, by: who, note, machine, start } = {}) {
  if (machine !== undefined && machine !== false) {
    if (decision !== undefined || who !== undefined || note !== undefined) bad('triage --machine accepts a built item on its proof alone; it takes no --decision, --by or --note');
    return triageMachine(db, { ids, start });
  }
  const list = [...new Set(listOf(need('ids', ids)))];
  oneOf('decision', decision, Object.keys(TRIAGE));
  const person = human(who);
  if (note !== undefined && typeof note !== 'string') bad('--note needs a text');
  const text = typeof note === 'string' && note.trim() ? note : undefined;
  const reopen = decision === 'reopen';
  const [to, from] = TRIAGE[decision];
  return tx(db, () => {
    const at = now();
    const triaged = [], skipped = [], touched = [], reopened = [];
    const read = db.prepare(`SELECT p.*, r.status AS rel, k.status AS pack FROM proposals p
      LEFT JOIN releases r ON r.id = p.release_id LEFT JOIN packs k ON k.id = p.pack_id WHERE p.id = ?`);
    const upd = db.prepare(`UPDATE proposals SET status = ?, triaged_by = ?, triaged_at = ?, triage_note = ?, triaged_from = ?, updated_at = ?,
      release_id = CASE WHEN ? THEN NULL ELSE release_id END WHERE id = ? AND status = ?`);
    const rebuilt = db.prepare('SELECT 1 FROM proposals WHERE attempt_of = ?');
    for (const id of list) {
      const p = read.get(id);
      if (!p) { skipped.push({ id, status: 'not-found' }); continue; }
      if (!from.includes(p.status)) { skipped.push({ id, status: p.status }); continue; }
      if (decision === 'accept' && p.status === 'failed' && !text) { skipped.push({ id, status: p.status, reason: 'note-required' }); continue; }
      if (reopen && p.triaged_from === null) { skipped.push({ id, status: p.status, reason: 'no-prior-status' }); continue; }
      // leaving `accepted` takes the item out of its release while that is still a draft, never later
      const leaves = decision !== 'accept' && p.release_id !== null;
      // a person takes an item out of a draft release only; the release run itself (`skill:*`) may also send a
      // conflicted item back while the release is building, so the release never claims a commit it does not hold
      const mayLeave = p.rel === 'draft' || (p.rel === 'building' && decision === 'rework' && person.startsWith('skill:'));
      if (leaves && !mayLeave) { skipped.push({ id, status: p.status, reason: 'in-release' }); continue; }
      // undoing a rework whose rebuild exists would leave the rebuild with no rework behind it; a closed pack stays closed
      if (reopen && p.status === 'rework' && rebuilt.get(id)) { skipped.push({ id, status: p.status, reason: 'rebuilt' }); continue; }
      if (reopen && p.pack === 'closed') { skipped.push({ id, status: p.status, reason: 'pack-closed' }); continue; }
      const target = reopen ? p.triaged_from : to;
      // a move records the status it left (the undo's target); the undo clears it, so undo is one step deep
      if (!upd.run(target, person, at, reopen ? null : text ?? null, reopen ? null : p.status, at, leaves ? 1 : 0, id, p.status).changes) {
        skipped.push({ id, status: read.get(id).status });
        continue;
      }
      // (v5) a person undoing a machine call reverses it, and its slice drops a level: a machine-accepted item
      // reworked, descoped or reopened, or a machine-approved item descoped before its build. The release run's own
      // conflict rework (skill:*) is no person's call.
      if (!person.startsWith('skill:') && decision !== 'accept' && (isMachine(p.triaged_by) || (p.status === 'approved' && isMachine(p.decided_by)))) recordReversal(db, p, at);
      triaged.push(id);
      if (p.pack_id && reopen && (target === 'done' || target === 'failed')) reopened.push(p.pack_id);
      else if (p.pack_id) touched.push(p.pack_id);
    }
    // an item back at done|failed waits for triage again, so its triaged pack is open again (PACK_MOVE triaged -> open)
    const back = [];
    const open = db.prepare("UPDATE packs SET status = 'open', updated_at = ? WHERE id = ? AND status = 'triaged'");
    for (const k of new Set(reopened)) if (open.run(at, k).changes) back.push(k);
    const out = { decision: reopen ? 'reopened' : to, by: person, triaged, skipped, packs_triaged: settlePacks(db, touched, at) };
    return reopen ? { ...out, packs_reopened: back } : out;
  });
}

/** A rebuild of a reworked item: a fresh `approved` copy that names it in attempt_of (see the header). */
export function reworkAttempt(db, { id, run } = {}) {
  const pid = need('id', id);
  const r = liveRun(db, run);
  return tx(db, () => {
    const p = db.prepare('SELECT status FROM proposals WHERE id = ?').get(pid);
    if (!p) refuse(`proposal ${pid} does not exist`);
    if (p.status !== 'rework') refuse(`proposal ${pid} is ${p.status}; only an item triaged rework is rebuilt`);
    const next = db.prepare('SELECT id FROM proposals WHERE attempt_of = ?').get(pid);
    if (next) refuse(`proposal ${pid} already has its rebuild, ${next.id}`);
    const at = now();
    let nid;
    for (let i = 0; i < 8 && (!nid || db.prepare('SELECT 1 FROM proposals WHERE id = ?').get(nid)); i += 1) nid = proposalId();
    // the rebuild keeps the item's origin, link and severity; never its external_ref, the original's idempotency key
    db.prepare(`INSERT INTO proposals (id, run_id, feature, lens, metric, title, body, standard, expected_delta, size, risk, kind, parent_id,
        status, decided_by, decided_at, decision_note, created_at, updated_at, attempt_of, origin, external_url, tier, risk_class, ranked_by, ranked_at,
        impact, impact_why, confidence, effort, score, score_parts, category)
      SELECT ?, ?, feature, lens, metric, title, body, standard, expected_delta, size, risk, kind, parent_id,
        'approved', decided_by, decided_at, decision_note, ?, ?, id, origin, external_url, tier, risk_class, ranked_by, ranked_at,
        impact, impact_why, confidence, effort, score, score_parts, category FROM proposals WHERE id = ?`).run(nid, r, at, at, pid);
    touchRun(db, r, at);
    return { id: nid, attempt_of: pid };
  });
}

export function releaseCreate(db, { version, by: who, baseSha } = {}) {
  const v = need('version', version);
  if (!VERSION_RE.test(v)) bad(`--version is semver without the v, e.g. 1.4.1 (got ${JSON.stringify(v)})`);
  const person = human(who); // a release (a PR to main) stays a person's: no machine creates one
  if (baseSha !== undefined) need('base-sha', baseSha);
  const id = `rel-${v}`;
  return tx(db, () => {
    if (db.prepare('SELECT 1 FROM releases WHERE id = ? OR version = ?').get(id, v)) refuse(`release ${v} already exists`);
    const at = now();
    db.prepare(`INSERT INTO releases (id, version, branch, base_sha, status, created_by, created_at, updated_at)
      VALUES (?, ?, ?, ?, 'draft', ?, ?, ?)`).run(id, v, `release/${v}`, baseSha ?? null, person, at, at);
    return getRelease(db, id);
  });
}

/** Accepted items with no release join this one, while it is draft or building; each a compare-and-set. */
export function releaseAdd(db, { release, ids } = {}) {
  const rid = need('release', release);
  const list = [...new Set(listOf(need('ids', ids)))];
  return tx(db, () => {
    const rel = db.prepare('SELECT status FROM releases WHERE id = ?').get(rid);
    if (!rel) refuse(`release ${rid} does not exist`);
    if (rel.status !== 'draft' && rel.status !== 'building') refuse(`release ${rid} is ${rel.status}; items join a draft or building release only`);
    const at = now();
    const added = [], skipped = [];
    const upd = db.prepare("UPDATE proposals SET release_id = ?, updated_at = ? WHERE id = ? AND status = 'accepted' AND release_id IS NULL");
    const body = db.prepare('SELECT body FROM proposals WHERE id = ?');
    for (const id of list) {
      // a registry-target item's commit lives in the ai-registry checkout: a product release cannot ship it
      if (/^target:\s*registry\b/.test((body.get(id)?.body ?? '').trimStart())) { skipped.push({ id, status: 'accepted', reason: 'registry-target' }); continue; }
      if (upd.run(rid, at, id).changes) { added.push(id); continue; }
      const p = db.prepare('SELECT status, release_id FROM proposals WHERE id = ?').get(id);
      if (!p) skipped.push({ id, status: 'not-found' });
      else if (p.release_id !== null) skipped.push({ id, status: p.status, reason: p.release_id === rid ? 'already-in' : 'in-release' });
      else skipped.push({ id, status: p.status });
    }
    if (added.length) db.prepare('UPDATE releases SET updated_at = ? WHERE id = ?').run(at, rid);
    return { release: rid, added, skipped };
  });
}

/**
 * A release's status and fields, compare-and-set on the status read (or --from). merged -> tagged ships it:
 * its accepted items become `released` and every pack left with only released, descoped or declined items closes.
 * `landed` (only with status tagged) swaps that move for building -> tagged: the items had already landed on the
 * base branch, so there was no release branch, PR or merge; it ships the same way.
 */
export function releaseUpdate(db, { release, status, from, prUrl, tag, notes, error, baseSha, landed } = {}) {
  const rid = need('release', release);
  if (status !== undefined) oneOf('status', status, RELEASE_STATUS);
  if (from !== undefined) oneOf('from', from, RELEASE_STATUS);
  if (landed !== undefined && landed !== false && landed !== true) bad('--landed is a switch (no value)');
  if (landed && status !== 'tagged') bad('--landed goes with --status tagged: building -> tagged for items already on the base branch');
  const moves = landed ? { ...RELEASE_MOVE, tagged: ['building'] } : RELEASE_MOVE;
  const fields = { pr_url: prUrl, tag, notes, error, base_sha: baseSha };
  for (const [k, v] of Object.entries(fields)) if (v !== undefined) need(k.replace('_', '-'), v);
  if (status === undefined && Object.values(fields).every((v) => v === undefined)) bad('nothing to update (--status, --pr-url, --tag, --notes, --error, --base-sha)');
  return tx(db, () => {
    const cur = db.prepare('SELECT status, version FROM releases WHERE id = ?').get(rid);
    if (!cur) refuse(`release ${rid} does not exist`);
    const expect = from ?? cur.status;
    if (status !== undefined && !moves[status]?.includes(expect)) {
      refuse(`release ${rid}: ${expect} cannot move to ${status}${status === 'tagged' && expect === 'building' ? ' (pass --landed when every item already landed on the base branch)' : ''}`);
    }
    if (status === 'tagged' && fields.tag === undefined) fields.tag = `v${cur.version}`;
    const at = now();
    const r = db.prepare(`UPDATE releases SET status = COALESCE(?, status), pr_url = COALESCE(?, pr_url), tag = COALESCE(?, tag), notes = COALESCE(?, notes),
      error = COALESCE(?, error), base_sha = COALESCE(?, base_sha), updated_at = ? WHERE id = ? AND status = ?`)
      .run(status ?? null, fields.pr_url ?? null, fields.tag ?? null, fields.notes ?? null, fields.error ?? null, fields.base_sha ?? null, at, rid, expect);
    if (!r.changes) refuse(`release ${rid} is ${cur.status}, not ${expect}; it moved on`);
    const out = getRelease(db, rid);
    if (status === 'tagged') {
      const items = db.prepare("SELECT id, pack_id FROM proposals WHERE release_id = ? AND status = 'accepted'").all(rid);
      db.prepare("UPDATE proposals SET status = 'released', updated_at = ? WHERE release_id = ? AND status = 'accepted'").run(at, rid);
      out.released = items.map((p) => p.id);
      out.packs_closed = closePacks(db, items.map((p) => p.id), at);
    }
    return out;
  });
}

// a pack item that needs nothing more: it shipped, was dropped or declined
const FINAL = ['released', 'descoped', 'declined'];
/** Settled for closing its pack: FINAL, or a `rework` item whose rebuild (attempt_of = it) is settled, down the chain. */
function settled(db, p, depth = 0) {
  if (FINAL.includes(p.status)) return true;
  if (p.status !== 'rework' || depth > 32) return false;
  return db.prepare('SELECT id, status FROM proposals WHERE attempt_of = ?').all(p.id).some((c) => settled(db, c, depth + 1));
}
/**
 * Closes every open or triaged pack whose items are all settled, among the packs of `ids` and of the items they
 * rebuild (up the attempt_of chain: a rebuild ships from a later pack, and the reworked item's pack waits on it).
 */
function closePacks(db, ids, at) {
  const row = db.prepare('SELECT id, pack_id, attempt_of FROM proposals WHERE id = ?');
  const packsOf = new Set();
  for (const id of ids) {
    let p = row.get(id);
    for (let i = 0; p && i < 32; i += 1) { if (p.pack_id) packsOf.add(p.pack_id); p = p.attempt_of ? row.get(p.attempt_of) : undefined; }
  }
  const members = db.prepare('SELECT id, status FROM proposals WHERE pack_id = ?');
  const close = db.prepare("UPDATE packs SET status = 'closed', updated_at = ? WHERE id = ? AND status IN ('open', 'triaged')");
  const closed = [];
  for (const k of packsOf) if (members.all(k).every((p) => settled(db, p)) && close.run(at, k).changes) closed.push(k);
  return closed;
}

export function releases(db, { status } = {}) {
  if (status !== undefined) oneOf('status', status, RELEASE_STATUS);
  return db.prepare(`SELECT * FROM releases${status !== undefined ? ' WHERE status = ?' : ''} ORDER BY created_at DESC, id DESC`)
    .all(...(status !== undefined ? [status] : [])).map(clean);
}
/** A release's items (proposals rows). */
export function releaseItems(db, { release } = {}) {
  const rid = need('release', release);
  if (!db.prepare('SELECT 1 FROM releases WHERE id = ?').get(rid)) refuse(`release ${rid} does not exist`);
  return proposals(db, { release: rid });
}
/** One release with its items. */
export function releaseGet(db, { id } = {}) {
  const rid = need('id', id);
  const rel = getRelease(db, rid);
  if (!rel) refuse(`release ${rid} does not exist`);
  return { ...rel, items: proposals(db, { release: rid }) };
}

/**
 * Per item, its before/after evidence: the proposal, its before and after measurements, and its shots
 * paired by (theme, size) - the latest capture of each phase. Unknown ids are absent, as in `proposals --ids`.
 */
export function compare(db, { ids, pack } = {}) {
  if ((ids === undefined) === (pack === undefined)) bad('compare reads --ids a,b or --pack k (one of them)');
  let items;
  if (pack !== undefined) {
    if (!db.prepare('SELECT 1 FROM packs WHERE id = ?').get(need('pack', pack))) refuse(`pack ${pack} does not exist`);
    items = proposals(db, { pack });
  } else items = proposals(db, { ids });
  const ms = db.prepare('SELECT * FROM measurements WHERE proposal_id = ? AND phase = ? ORDER BY lens, metric, measured_at, id');
  const ss = db.prepare('SELECT * FROM shots WHERE proposal_id = ? AND phase IS NOT NULL ORDER BY captured_at, id');
  return items.map((p) => {
    const pairs = new Map();
    for (const s of ss.all(p.id)) {
      const k = JSON.stringify([s.theme, s.size]);
      if (!pairs.has(k)) pairs.set(k, clean({ theme: s.theme, size: s.size }));
      const row = clean(s);
      if (row.report) row.report = JSON.parse(row.report);
      pairs.get(k)[s.phase] = row; // ordered by capture: the latest of each phase wins
    }
    return { proposal: p, before: ms.all(p.id, 'before').map(clean), after: ms.all(p.id, 'after').map(clean), shots: [...pairs.values()] };
  });
}

/** One lens of an app-structure file: its metric keys in manifest order, the feature slugs, the structure's date. */
export function structureLens(path, lens) {
  if (!path || !existsSync(path)) bad(`no app-structure at ${path}; gaps are counted against its features and the lens's metrics`);
  let s;
  try { s = JSON.parse(readFileSync(path, 'utf8')); } catch (e) { bad(`${path} is not readable JSON (${e.message})`); }
  const l = (s.lenses ?? []).find((x) => x?.id === lens);
  if (!l) bad(`lens ${lens} is not in ${path}`);
  if (l.enabled === false) bad(`lens ${lens} is disabled in ${path}`);
  const metrics = (l.manifest?.fields ?? []).filter((f) => f?.metric && typeof f.key === 'string').map((f) => f.key);
  if (!metrics.length) bad(`lens ${lens} declares no metric fields`);
  const slugs = (s.features ?? []).map((f) => f?.slug).filter((x) => typeof x === 'string');
  return { metrics, features: slugs, notApplicable: new Set(slugs.filter((f) => s.facets?.[f]?.[lens]?.applicable === false)), // not generated_at: lens-scan rewrites the structure after every measure; the map date moves only when the
  // file lists a reading was taken over change
  mapAt: s.provenance?.context_map_generated_at };
}

/**
 * What a caller still has to do for one lens (see the header). A feature counts as attempted once a `done`
 * measure run of this lens had no feature scope or named it.
 */
export function gaps(db, { lens, structure } = {}) {
  const id = need('lens', lens);
  const st = structureLens(structure, id);
  const mapAt = st.mapAt ? Date.parse(st.mapAt) : undefined;
  const have = new Map();
  for (const m of latest(db, { lens: id })) {
    if (!have.has(m.feature)) have.set(m.feature, new Map());
    have.get(m.feature).set(m.metric, m.measured_at);
  }
  const attempted = new Set();
  let all = false;
  for (const r of db.prepare("SELECT lenses, scope FROM runs WHERE phase = 'measure' AND status = 'done'").all()) {
    if (!JSON.parse(r.lenses).includes(id)) continue;
    const f = r.scope ? JSON.parse(r.scope).features : undefined;
    if (!Array.isArray(f)) { all = true; break; }
    for (const x of f) attempted.add(x);
  }
  const features = [];
  // "the lens does not apply here" is an answer, not a gap: counted as a hole it was re-queued by every cover --retry
  const na = st.notApplicable.size;
  const totals = { features: st.features.length, cells: (st.features.length - na) * st.metrics.length, measured: 0, unmeasured: 0, unmeasurable: 0, stale: 0, ...(na ? { not_applicable: na } : {}) };
  for (const f of st.features) {
    if (st.notApplicable.has(f)) continue;
    const m = have.get(f) ?? new Map();
    const tried = all || attempted.has(f);
    const row = { feature: f, unmeasured: [], unmeasurable: [], stale: [] };
    for (const k of st.metrics) {
      const at = m.get(k);
      if (at === undefined) row[tried ? 'unmeasurable' : 'unmeasured'].push(k);
      else { totals.measured += 1; if (mapAt !== undefined && Date.parse(at) < mapAt) row.stale.push(k); }
    }
    totals.unmeasured += row.unmeasured.length; totals.unmeasurable += row.unmeasurable.length; totals.stale += row.stale.length;
    // absent is omitted: a feature with nothing to do is not listed, an empty list is not printed
    if (row.unmeasured.length || row.unmeasurable.length || row.stale.length) {
      features.push(Object.fromEntries(Object.entries(row).filter(([, v]) => !Array.isArray(v) || v.length)));
    }
  }
  const backlog = {};
  for (const r of db.prepare('SELECT status, COUNT(*) AS n FROM proposals WHERE lens = ? GROUP BY status').all(id)) backlog[r.status] = r.n;
  return clean({ lens: id, metrics: st.metrics, context_map_at: st.mapAt, totals, features, backlog });
}

// ------------------------------------------------------------------------------------- cli
/** `--key value` pairs; a flag with no value is `true`. Kebab keys become camelCase. */
export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const key = a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const next = argv[i + 1];
    if (next === undefined || (next.startsWith('--') && !/^--?\d/.test(next))) out[key] = true;
    else { out[key] = next; i += 1; }
  }
  return out;
}

const HELP = readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^#!.*\n/, '').replace(/^\/\/ ?/gm, '');

/** The subcommands main() answers: checked before the store is opened, which creates the file and its directory. */
export const SUBCOMMANDS = ['init', 'run-start', 'run-end', 'activity', 'measure', 'propose', 'proposals', 'proposal-update', 'rank', 'update-external',
  'shot', 'coverage', 'coverage-list', 'latest', 'gaps', 'decide', 'triage', 'rework-attempt', 'pack-create', 'pack-update', 'packs', 'release-create', 'release-add',
  'release-update', 'releases', 'release', 'release-items', 'compare', 'precedent', 'allocate', 'run-report', 'mvp', 'trust', 'veto', 'proof', 'lessons'];

/** The subcommands that only read: main opens the store read-only for them and never creates it. */
export const READS = ['proposals', 'latest', 'gaps', 'coverage-list', 'packs', 'releases', 'release', 'release-items', 'compare', 'precedent', 'run-report', 'mvp', 'lessons'];
/** (v5) trust appends the transitions it finds, so it opens for writing - but, like a read, never creates a store. */
const NEVER_CREATE = ['trust'];
// the flags that are switches (a bare --x is true); every other flag needs a value
const SWITCHES = ['untriaged', 'machine', 'landed'];

export function main(argv) {
  const a = parseArgs(argv);
  const cmd = a._[0];
  if (!cmd || a.help) return { help: HELP };
  // a typo, or a --db whose path was lost, never opens (and so creates) a store: the default one sits in the cwd
  if (!SUBCOMMANDS.includes(cmd)) bad(`unknown subcommand ${JSON.stringify(cmd)} - run with --help`);
  if (a.db === true) bad('--db needs a path (the default is .ai/lens-scan/scan.db: omit --db to use it)');
  // parseArgs reads a flag with no value as `true`; only SWITCHES are switches. Any other reached SQLite as a
  // boolean ("Provided value cannot be bound to SQLite parameter 4") or was dropped as if it were absent.
  const valueless = Object.keys(a).filter((k) => a[k] === true && !SWITCHES.includes(k));
  if (valueless.length) bad(valueless.map((k) => `--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)} needs a value`).join('; '));
  const dbPath = typeof a.db === 'string' ? a.db : DEFAULT_DB;
  // a read never creates the store (SKILL.md: status mode changes nothing). With no file it answers as an empty store
  // would - [] for the lists, "does not exist" for a named pack or release, every cell unmeasured for gaps - from a
  // scratch in-memory one, so a caller parsing the JSON sees the same shapes and exit codes either way.
  const db = READS.includes(cmd) ? (openStore(dbPath, { readOnly: true }) ?? openStore(':memory:'))
    : NEVER_CREATE.includes(cmd) && !existsSync(dbPath) ? openStore(':memory:') : openStore(dbPath);
  try {
    switch (cmd) {
      case 'init': return { db: resolve(typeof a.db === 'string' ? a.db : DEFAULT_DB), user_version: SCHEMA_VERSION };
      case 'run-start': {
        const dbPath = typeof a.db === 'string' ? a.db : DEFAULT_DB;
        const st = typeof a.structure === 'string' ? a.structure : join(dirname(dbPath), 'app-structure.json');
        const knownFeatures = () => structureFeatures(st);
        const knownLenses = () => structureLenses(st);
        return runStart(db, { phase: a.phase, lenses: a.lenses, scope: a.scope, features: a.features, knownFeatures, knownLenses, model: a.model, note: a.note });
      }
      case 'run-end': return runEnd(db, { run: a.run, status: a.status, note: a.note });
      case 'activity': return activity(db, a);
      case 'measure': {
        let rows;
        if (a.json !== undefined) {
          try { rows = JSON.parse(readFileSync(String(a.json), 'utf8')); } catch (e) { bad(`--json is not readable JSON (${e.message})`); }
          if (!Array.isArray(rows)) bad('--json holds an array of measurements');
        } else rows = { feature: a.feature, lens: a.lens, metric: a.metric, value: a.value, unit: a.unit, method: a.method, evidence: a.evidence,
          proposal: a.proposal, phase: a.phase, commitSha: a.commitSha };
        const r = measure(db, a.run, rows);
        const list = Array.isArray(rows) ? rows : [rows];
        const feats = [...new Set(list.map((m) => m.feature))];
        activity(db, { run: a.run, kind: 'measured', feature: feats.length === 1 ? feats[0] : undefined,
          lens: new Set(list.map((m) => m.lens)).size === 1 ? list[0].lens : undefined,
          text: list.length === 1 ? `${list[0].metric} = ${list[0].value}${list[0].unit ? ` ${list[0].unit}` : ''}` : `${list.length} measurements over ${feats.length} feature(s)` });
        return r;
      }
      case 'propose': {
        const structure = typeof a.structure === 'string' ? a.structure : join(dirname(typeof a.db === 'string' ? a.db : DEFAULT_DB), 'app-structure.json');
        const r = propose(db, { ...a, expectedDelta: a.expectedDelta, structure });
        activity(db, { run: a.run, kind: 'proposed', feature: a.feature, lens: a.lens, text: String(a.title) });
        return r;
      }
      case 'proposals': return proposals(db, a);
      case 'proposal-update': {
        const { failureStage, failureReason, failureEvidence, ...rest } = a;
        const named = [failureStage, failureReason, failureEvidence].some((v) => v !== undefined);
        return proposalUpdate(db, { ...rest, failure: named ? { stage: failureStage, reason: failureReason, evidence: failureEvidence } : undefined });
      }
      case 'rank': return rank(db, a);
      case 'update-external': return updateExternal(db, { id: a.id, title: a.title, bodyFile: a.bodyFile, externalUrl: a.externalUrl });
      case 'shot': return shot(db, a);
      case 'coverage': return coverage(db, a);
      case 'coverage-list': return coverageList(db, { feature: a.feature, state: a.state });
      case 'latest': return latest(db, a);
      case 'gaps': return gaps(db, { lens: a.lens, structure: typeof a.structure === 'string' ? a.structure : join(dirname(typeof a.db === 'string' ? a.db : DEFAULT_DB), 'app-structure.json') });
      case 'decide': return decide(db, a);
      case 'triage': return triage(db, a);
      case 'rework-attempt': return reworkAttempt(db, a);
      case 'pack-create': return packCreate(db, a);
      case 'pack-update': return packUpdate(db, a);
      case 'packs': return packs(db, a);
      case 'release-create': return releaseCreate(db, a);
      case 'release-add': return releaseAdd(db, a);
      case 'release-update': return releaseUpdate(db, a);
      case 'releases': return releases(db, a);
      case 'release': return releaseGet(db, a);
      case 'release-items': return releaseItems(db, a);
      case 'compare': return compare(db, a);
      case 'precedent': return precedent(db, { feature: a.feature, lens: a.lens, standard: a.standard, title: a.title, limit: a.limit });
      case 'allocate': return allocate(db, { run: a.run, cap: a.cap, tokens: a.tokens });
      case 'run-report': return runReport(db, { run: a.run, tokens: a.tokens });
      case 'mvp': return mvps(db, { run: a.run, lens: a.lens });
      case 'trust': return trust(db, { slice: a.slice, start: a.start });
      case 'veto': return veto(db, { id: a.id, by: a.by, reason: a.reason });
      case 'proof': return proof(db, { id: a.id, json: a.json });
      case 'lessons': return lessons(db, { run: a.run });
      default: bad(`unknown subcommand ${JSON.stringify(cmd)} - run with --help`);
    }
  } finally { db.close(); }
}

// run as a script: compare real paths, so a skills folder reached through a junction or symlink still runs
if (process.argv[1] && isEntry(process.argv[1], import.meta.url)) {
  try {
    const out = main(process.argv.slice(2));
    if (out?.help) process.stdout.write(out.help);
    else process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
  } catch (e) {
    if (e instanceof StoreError && e.detail !== undefined) process.stdout.write(`${JSON.stringify(e.detail, null, 2)}\n`);
    process.stderr.write(`store: ${e.message}\n`);
    process.exit(e instanceof StoreError ? e.code : 1);
  }
}

function isEntry(argv1, url) {
  try { return realpathSync(resolve(argv1)) === realpathSync(fileURLToPath(url)); } catch { return resolve(argv1) === fileURLToPath(url); }
}
