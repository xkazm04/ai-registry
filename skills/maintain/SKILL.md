---
name: maintain
description: "Time-budgeted, resumable upkeep of code that grew fast. Keeps a behavior-preserving change only when a recorded before/after shows it lowered a real cost (fewer places to change, a repaired defect with a test that failed first, a dependency gone, a measured slow path), and undoes its own batch otherwise. Picks work by what the code costs, such as files that keep getting fixed, not by what looks untidy, and keeps a journal, a queue and per-context coverage so the next run continues. Use after a burst of rapid development, or to spend N minutes on code health: run | status | queue | reflect, with --minutes, --max-batches, --dry-run. Not for a quick bug sweep of one area (explorer), every context through every lens (scan-sweep), anything a user would notice as new (friend for one area, perfect for many), or a structural migration (architect)."
category: workflow
memory: project
version: 1.3.0
tags: maintenance, refactoring, quality, regression, context-coverage
argument-hint: "[run|status|queue|reflect] [context] [--minutes N] [--max-batches N] [--dry-run]"
contexts: tracked
license: MIT (upstream portions; see LICENSE)
---

# Maintain

Spend a fixed budget lowering what the code costs to change, in small batches that each keep the
behavior and each prove the cost went down. State on disk lets the next run continue instead of
starting over. This is an agent procedure, not a background service: installing it schedules nothing.

**Pick it when** the code works and changing it is what hurts. For defects in one area today use
`/explorer`; for defects everywhere, `/scan-sweep`. Anything a user would notice as new belongs to
`/friend` or `/perfect`, and a structural migration to `/architect`.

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

- `/maintain` or `/maintain run`: resume and execute until the budget, a clean sweep, or a blocking
  prerequisite. `--minutes 180 --max-batches 20` gives a longer run.
- `/maintain status`: read-only progress, coverage gaps, blocked checks and next candidate.
- `/maintain queue <request>`: record a deduplicated local task with context, evidence,
  scope and acceptance criterion; do not execute it in queue mode.
- `/maintain reflect`: reconcile previous results against actual diffs, commits, reverts and review
  feedback; record useful lessons without running a new code batch.
- `--dry-run`: read-only inspection and proposed batches; no state, source or external writes.

Read-only scope applies to every section, including Knowledge sync and Skill Reflection:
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

   Then read [references/disciplines.md](references/disciplines.md) and pick the discipline that fits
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
{"type":"node","kind":"progress","skill":"maintain","context":"<exact context name>","title":"<verified outcome, <=200 chars>","body":"<evidence, checks, commit or local status, <=4000 chars>"}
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

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"maintain@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
<!-- /clause: knowledge-sync -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill maintain --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"maintain","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

- `outcome`: `shipped` (the goal landed) / `partial` / `no-op` (ran correctly, nothing to do) /
  `parked` (designed or staged, deliberately not landed) / `failed` / `aborted`.
- `difficulty`: 1 mechanical; 2 the method as written; 3 real judgment calls or one detour;
  4 dead ends, rework or an operator course-correction; 5 partial or failed on the merits.
- `effort` and `tokens-est` (the drop in the harness's remaining-token counter since the skill
  was invoked) only when your harness shows them. Never guess one.
- `result` is at most 240 characters. `comment`, at most 2000, tells a reviewer what worked,
  what the method made harder, and which instructions were wrong, missing or ignored. No
  filesystem paths or email addresses in either.
- Never read run logs during a run. They are evidence about this skill for its reviewer, and
  reading them contaminates the next measurement.

**Project learning.** Only an observation that would change a future run: one dated line under
`## Skill improvement log` in the overlay that `## Project overlay` names, as a comment if that
file is YAML, TOML or JSON. Write only into an overlay that already exists, and only when local
edits are in scope; otherwise put it in the response. Write to a memory store only when that
is authorized.

**Method learning.** Identify the installation before editing anything. Read
`.ai/registry-installation.local.json`. Verify any link's actual target. For a pinned release, a
marketplace cache, a copy or an unknown installation, report a proposal and do not edit or
relink it. For a development link, edit the registry only when that checkout is within the task's
scope, run its gates, and commit only when authorized; otherwise report a proposal.
- A lesson goes into `LESSONS.md` as `## <version used> - <YYYY-MM-DD> - <project>` with short
  bullets. Label a proposal as a proposal. Passing structural checks is not field evidence.
- Every applied change bumps the version: patch for wording, minor for a changed step, major
  for a redesign. A lesson alone needs no bump. Stamped clauses are edited in the registry's
  `docs/skill-clauses/` and re-stamped, never in one skill.
- Keep project details out of the shared method.

**Domain learning** follows `## Knowledge sync` when present. Never invent a lesson or a lead to
fill a quota.
<!-- /clause: skill-reflection -->
