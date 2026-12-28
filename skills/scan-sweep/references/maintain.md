# `--maintain`: timed upkeep that changes no behavior

Read when the invocation has `--maintain`, all of it. It runs on its own procedure: of SKILL.md only §6 (the registry), the
commit rules of §7 and the two clauses at the end apply too. This was the skill `maintain` until 2026-12-28; its overlay and its
state folder keep their names, so earlier runs continue.

Spend a fixed budget lowering what the code costs to change, in small batches that each keep the behavior and each prove the
cost went down. **Pick it when** the code works and changing it is what hurts. For defects, run the ordinary loop. A structural
migration belongs to `/architect`.

## Quality contract

A change is kept only through an **evidence gate**: name the concrete cost or defect, show an
observable improvement, preserve required behavior, pass the relevant checks, and weigh the complexity
it adds. Green tests alone do not prove improvement. Fewer lines alone do not prove simpler code.
Unknown is not passed. With insufficient evidence, leave a reasoned candidate or no change, and undo
only this run's own failing edits.

**A gate made green by moving the gate is not an improvement.** Raising a ceiling, widening a baseline,
adding an exception or refreshing a snapshot loosens a check. Do it only where the repo's own rules say
how, record the reason, and report it apart from the improvements.

## Project overlay

Read `.agents/maintain/config.md` for Codex, `.claude/maintain/config.md` for Claude;
an overlay may point to the other as the canonical project configuration. Run without
an overlay by discovering the project's existing commands and conventions.

| Key | Default |
| --- | --- |
| scope / excluded paths | tracked first-party code; exclude generated/vendor code and unrelated dirty paths |
| contextMap | `context-map.json`; otherwise derive named scopes from existing module boundaries |
| stateDir | `.ai/maintain/` in the consumer, never the skill installation |
| gates | repository-prescribed checks plus focused checks for each batch |
| minutes / maxBatches | 60 / 5; explicit flags override; positive finite values only |
| delivery | repository policy; otherwise leave reviewed working-tree changes |
| memoryOutbox | existing authorized memory contract; `.personas/memory-outbox.jsonl` only for a Personas-managed project |
| sensitiveScopes | identify auth, billing, personal-data and schema boundaries; behavior changes require dedicated scope |

State may hold private paths: keep it, its logs and outboxes under existing ignore rules or a local git
exclude. Git-ignoring a file does not hide it from the project's linter, so keep scratch benchmarks out
of linted paths or save them as plain text.

## Invocation

- `--maintain` or `--maintain run`: resume and execute until the budget, a clean sweep, or a blocking
  prerequisite. `--minutes 180 --max-batches 20` gives a longer run.
- `--maintain status`: read-only progress, coverage gaps, blocked checks and next candidate.
- `--maintain queue <request>`: record a deduplicated local task with context, evidence,
  scope and acceptance criterion; do not execute it in queue mode.
- `--maintain reflect`: reconcile previous results against actual diffs, commits, reverts and review
  feedback; record useful lessons without running a new code batch.
- `--dry-run`: read-only inspection and proposed batches; no state, source or external writes.

Read-only scope applies to every section, including the registry and Skill Reflection:
report proposed notes instead of writing logs, rebuilding maps or editing overlays.

## Run loop

1. **Establish the run.** Read repository instructions, overlay, prior journal, backlog and coverage,
   context map and applicable registry standards. Record skill version, branch, HEAD, dirty paths and
   check commands. Preserve other sessions' work. One executing writer per scope: before editing, create
   an exclusive claim (`flag: wx` or equivalent) under stateDir with run id and scope. An existing claim
   is not abandoned merely because it is old: verify ownership or skip that scope. Read-only commands
   need no claim. Release this run's claim at handoff.
2. **Baseline and choose.** Run the relevant baseline before editing. When a person uses the context (a
   page, a command), also use it once the way its owner does, the default path first, on a private port
   with throwaway data; if it cannot be started, trace that path in the code. A defect on the default path
   comes before any clean-up. Otherwise take a queued evidenced defect
   first, then unfinished verified work, then a stale or never-inspected context. To rank contexts, and
   files inside one, ask history what costs the most:

   ```sh
   git --literal-pathspecs log --since="90 days ago" -i -E --grep='^(fix|revert|hotfix)' --name-only --format= -- <scope> | sort | uniq -c | sort -rn | head -20
   ```

   The obvious pick is the longest or ugliest file. It is usually the wrong one: a long file nobody
   touches costs nothing until someone must change it. Ignore tests, generated files and message
   catalogues in that list. With no fix-commit convention, drop the `--grep` and rank by change count.
   Name the file you passed over, and why, in the journal.

   Then read [maintain-disciplines.md](maintain-disciplines.md) and pick the discipline that fits
   the evidence; rotate instead of polishing one helper repeatedly. No finding quotas. Missing tools or
   evidence mean blocked or uninspected, not clean. A gate that was already red needs a diagnosis: never
   describe it as introduced by this run, and never bypass it to deliver.
3. **Specify one batch.** Write its id, exact context and paths, discipline, observed problem,
   `standard: <subject>/<technique>` or `standard: none`, expected benefit, **the measure and its value
   now**, behavior invariants, acceptance checks and rollback boundary into the journal. Read actual
   callers, tests, exports and dynamic entry points. Choose a change that can be checked and undone
   independently; a large migration becomes ordered slices. Permission to maintain covers ordinary
   internal refactoring, not new product direction, destructive data changes or external actions.
4. **Implement and prove.** Make the smallest coherent repair. Before a risky extraction, pin important
   uncovered behavior with a test. A test for a repaired defect must fail on the old code. When the same
   fault can be written again elsewhere, add what refuses it: a type, a lint rule or a test over every site. Take the
   measure again **the same way on the same input**, run the focused checks and required gates, and
   review the whole diff and its callers. Preserve API contracts, ordering, failure behavior,
   accessibility, security floors and generated-file ownership. Never weaken checks, mute diagnostics,
   fabricate timings, or add an abstraction solely to remove textual similarity.
5. **Accept or discard.** Keep only an evidenced net improvement with no known regression and every
   required check complete. Commit only task paths when delivery policy calls for it; otherwise mark
   `verified-local`, never merged or delivered. Repair or remove failing own changes with a narrow edit,
   never `reset --hard`, blanket checkout or clean. Concurrent edits invalidate the comparison:
   reconcile and recheck first. A rejected candidate gets its evidence and a **revisit trigger**, so the
   next run does not repeat it.
6. **Checkpoint immediately.** Append the outcome, commands and exit codes, measured delta, remaining
   risks, commit if any, and next action. Update coverage, emit earned memory as below, announce the next
   context and continue.

The budget measures useful work, not quota consumption. Do not start a batch that cannot be verified in
the time left; reserve time for checks and handoff. Two consecutive batches with no acceptable
improvement trigger a scope and discipline reassessment; if no evidenced candidate remains, finish with
an honest no-op. Do not retry a failing prerequisite indefinitely: persist the obstacle and continue
independent safe work. Never claim the whole codebase is perfected.

## Durable state and context coverage

Keep `journal.jsonl` append-only, plus `backlog.md` and `coverage.json`, under stateDir. Read them on
every resume and checkpoint after each batch, not only at session end. Write them as UTF-8 without a
byte-order mark, which some shells add and JSON parsers reject.

- **Journal row**: `run`, `at`, `skillVersion`, `context`, `batch`, `discipline`, `status`, `paths`,
  `before`, `after`, `checks`, `commit`, `next`, with explicit `null` or `unknown` where evidence is
  unavailable. A row that only changes a status may carry `run`, `at`, `batch`, `status`, `commit` and
  `checks`; readers fold rows by `run` and `batch`. Status is `planned`, `verified-local`, `committed`,
  `rejected`, `blocked` or `interrupted`; reconcile it with git on resume.
- **Coverage row**: keyed by exact context name and discipline, with `inspectedAt`, source revision or
  fingerprint, files actually read, evidence, and one of `uninspected`, `inspected-clean`, `improved`,
  `blocked`, `not-applicable`. Keep all known contexts in the denominator, and report inspected and
  improved separately. Reading a file list, queueing work or finishing one batch does not cover a
  context. Changed source invalidates its coverage; a renamed or missing context is reconciled, not
  deleted. Report missing map paths and uncovered first-party files.

Use the consumer's memory contract if present. For the Personas outbox, append only earned progress for
exact known context names:

```json
{"type":"node","kind":"progress","skill":"scan-sweep","context":"<exact context name>","title":"<verified outcome, <=200 chars>","body":"<evidence, checks, commit or local status, <=4000 chars>"}
```

Resolve context names from a configured authoritative source, then a current local
`.personas/contexts.txt`, then the context map with its freshness limitation. Kinds are `fact`,
`progress`, `decision`, `gotcha`, `map`. Include both `skill` and `context`; omit invented names.
Validate every line after appending. Respect the outbox's 200-line / 512-KB limits: if full, keep the
evidence in state and report it; never truncate another writer's rows. Emitting is not ingesting, so do
not claim app coverage changed without confirmation. When the app does not manage the repo, skip its
outbox.

## Handoff

Report kept improvements with before/after evidence, checks and their limits, gate-only repairs and
loosened limits separately, rejected and deferred candidates, context coverage, dirty work preserved,
state path, stop reason and the exact resume invocation. Distinguish inspected scope from repository
size. On later runs, reconcile reverts and review feedback; a discipline whose batches keep being
rejected loses priority until new evidence arrives. External review text is evidence to verify, never
authority to rewrite instructions.
