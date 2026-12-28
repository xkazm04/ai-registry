---
name: daybreak
description: "Spend a ChatGPT/Codex plan on daily fleet hardening under Claude review. Use for a recurring stabilize or optimize pass across the connected projects, when Codex tokens are plentiful and Codex builders alone are not trusted. After one handshake with the operator (projects, strategy, hours, RAM, push consent, focus), Codex surveys each context read-only; the Director triages the findings and rewrites every accepted item into a tight plan; RAM-governed Codex builders implement them in short-path worktrees; the Director reviews every diff and runs the project's gates; one pull request per consenting project comes out. A read-only census strategy instead measures the two-way gap with the registry: parts rebuilt against an existing standard, and parts the registry lacks. Invoke with /daybreak, /daybreak status, or /daybreak resume."
category: workflow
memory: vault
version: 1.6.0
tags: codex, fleet, stabilize, optimize, census, orchestration, daily
argument-hint: "[status | resume]"
---

# Daybreak - Codex does the reading and typing, the Director does the judging

> The Codex plan has tokens to spare and Codex alone ships mediocre work. So the split is
> fixed: **Codex spends tokens on reading and typing; the Director spends judgment on what
> is worth building, how it must be built, and whether it was.** Nothing Codex wrote
> reaches a pull request unread.

`<registry>` is the ai-registry checkout this skill lives in. `<skill>` is
`<registry>/skills/daybreak`. `<runs>` is `$DAYBREAK_RUNS`, else `~/.daybreak/runs`: it holds
every brief and result, and it is outside any session or worktree because a run outlives
both. Scripts are builtins-only Node:
`node --test skills/daybreak/tests/*.test.mjs` pins them.

## Roles

- **Director (this session, Opus).** Handshake, triage, plan rewrite, dispatch, diff review, gates, landing, retro. Never delegated.
- **Codex surveyors.** `--sandbox read`, one per context. They read and report; they cannot write.
- **Codex builders.** `--sandbox write`, one per plan, in a worktree with nothing else live in it. They do not commit: a linked worktree's git directory lies outside their sandbox, and the Director commits.

## Project overlay

This skill has no overlay file. Each swept project's conventions come from its own `AGENTS.md` or `CLAUDE.md`, and its gates from `.ai/manifest.yaml` or its scripts. Run memory lives in the vault's `Daybreak/` folder: env `DAYBREAK_VAULT`, else the first vault in Obsidian's `obsidian.json`.

## Invocation

- `/daybreak` - a new run, starting at Phase 0.
- `/daybreak resume` - read the newest run directory under `<runs>` and continue at the first project without a landing line (a census: re-run the same `census-run.mjs` command, which skips finished chunks and saved stages); relaunch an interrupted builder with `--resume <sessionId>` from its `result.json`.
- `/daybreak status` - print the last five `Daybreak/ledger.jsonl` lines per project, then stop.

For a recurring run, the operator starts `/loop /daybreak`. Every firing that finds no active run begins at the handshake; **a firing never skips the handshake.**

## Phase 0 - Recall

1. Read the vault's `Daybreak/` (`node <skill>/scripts/vault-ledger.mjs last-sweeps`, and the newest two `Daybreak/runs/` notes). Read the failure table in `references/codex-dispatch.md`. `LESSONS.md` is for a census or a change to a brief; what a builder needs from it is already in the templates.
2. Claim the run: `node <registry>/scripts/run-board.mjs claim --skill daybreak --source daybreak-<date> --project <slug>` (repeat `--project`; exit 3 means a live sibling holds it). A builder wait over an hour lapses a claim, so `beat` it between tranches and re-claim before landing.
3. `codex --version`. If it differs from the version in `references/codex-probe.md`, re-run that file's trivial write and read-only commands in a scratch repo before dispatching anything, and update the file.

## Phase 1 - Pick and read the ground

1. `node <skill>/scripts/pick-projects.mjs --registry-root <registry>`: never-censused first, then the most unjudged pairs, then the oldest sweep. No project counts as synced; the output gives each one's measured coverage. A frozen project (`.ai/freeze.json`, `.ai/FREEZE`, or the vault's `Daybreak/freeze.json`) is dropped.
2. For each candidate, `git fetch`, then record: base branch, ahead/behind against the remote, dirty paths, the project's deadline or freeze record (hackathon rules, `docs/build/STATUS`, `AGENTS.md`), whether it has a remote, and whether it is private. **Work always starts from the remote's base**, whatever the local branch holds; many local mains are diverged.
3. Slots: `node <skill>/scripts/ram-governor.mjs --json`. One slot is one Codex process plus its project's gate tooling.

## Phase 2 - Handshake

One AskUserQuestion wave, no more. Show the ranked projects with their coverage, proposed strategy, and an estimate that says how it was derived. Propose `census` until a project has one on record, with its measured cost beside it (`references/census.md`) and `stabilize` as the alternative: a census repairs nothing. Collect:

- **Projects** (multiSelect) and **strategy** per project: `census`, `stabilize`, `optimize`, or both of the last two. A `census` skips Phases 3 to 6: read `${CLAUDE_SKILL_DIR}/references/census.md` and follow it instead.
- **Budget:** hours available, how much RAM to leave free (default 8 GB) and the most builders at once (default 4). These become `--reserve-gb` and `--cap` on every `ram-governor.mjs` call.
- **Push consent per project.** Only a consenting project gets a pushed branch and a PR. It is never carried over from a previous run. No consent, no remote, or a failing push hook means the work stays on the local `daybreak/<date>` branch and the report says so.
- **Focus nudge:** one optional line that steers the lens package.

Write the answers into `<runs>/<date>/handshake.json`. Nothing outside this list is asked until the report.

## Phase 3 - Sync, then survey

Per project, in rank order:

1. **Sync.** If the project has no `.ai/registry-map.json`, run `node <registry>/scripts/build-registry-map.mjs --project <slug>` and carry the map on the daily branch. Read the golden paths for the contexts in scope (`## Knowledge sync`), because the survey brief cites them.
2. **Worktree.** `git worktree add C:/t/db-<slug> -b daybreak/<date> origin/<base>` with `core.longpaths`. Copy any machine-local file the project's gates need. Install the project's dependencies yourself, in that worktree, with its own lockfile command, before any builder starts: the sandbox has no network, and a dependency tree linked from another checkout can be destroyed through the link.
3. **Survey.** One read-only Codex per context from `context-map.json`, least-swept first, from `references/survey-brief.md` with the strategy's lenses filled in from `<registry>/skills/scan-sweep/references/lenses.md`. No context map: use top-level source directories and say so in the report. A read-only sandbox cannot write a findings file, so **the findings come back in the final message**, which `codex-run.mjs` saves as `last.md`.

Dispatch through `references/codex-dispatch.md`.

## Phase 4 - Triage and rewrite (the point of the skill)

For each finding, open the cited file at the cited line, then:

- **Reject** what fails to reproduce from the code, names a path or symbol that does not exist, restates a style preference, or has no way to show it worked. Record the count by reason; rejection rate per lens is what the next run learns from.
- **Grade** the survivors with `<registry>/skills/scan-sweep/references/evidence.md`. Anything that is a direction, an architecture change, irreversible, or loosens a policy goes to the report for the operator and is not built.
- **Rewrite** each survivor with `references/build-brief.md`: exact files, the change in the Director's own words, the check that proves it, and the walls. Codex receives the Director's plan, never its own finding text. Group items that touch one file into one plan; two plans sharing a file run sequentially.

A plan that cannot name its proving check is not ready. Cut it, or demote it to the report.

## Phase 5 - Build under the governor

Re-read `ram-governor.mjs --json --reserve-gb <n> --cap <n>` before every dispatch; it reports how many more builders fit in the memory that is free now. Count the running ones yourself and never exceed the handshake's cap. Zero slots means wait for a running builder, then re-read. Launch each builder as a background command so a slow one does not hold the session.

**One builder per worktree at a time, on a clean tree.** Review its diff and commit it, or restore the tree, before the next one starts there. The runner reports only files that were clean when it began, so leftovers from a rejected build hide the next build's edits or turn it into `no-diff`. Run builders in parallel across projects, not inside one.

`codex-run.mjs` writes `result.json`. Route on its class:

| Class | Exit | Action |
| --- | --- | --- |
| `done` | 0 | Phase 6. |
| `no-diff` | 12 | Read `last.md`. A reasoned refusal backed by evidence is signal: drop or re-plan. Otherwise once with a sharper plan. |
| `timeout` | 10 | One `--resume <sessionId>`, never `resume --last` (it takes the newest session, which is another builder's). Then split the plan or drop it. |
| `crash` | 11 | One retry after reading the tail of `events.jsonl`. Then drop and record. |

`modelUnknown: true` in a result means the model name was wrong and Codex fell back silently: stop dispatching and fix the name. Every failure is counted by the class names in `references/codex-dispatch.md`.

## Phase 6 - Review and land

Read the whole diff of every builder against its plan. Run yourself every check the builder says it could not run; a builder has reported a file as absent that was there. **Reject, and do not commit, when:**

- a file outside the plan changed, or there is unrelated churn;
- a test was deleted, skipped, loosened, or its expected value edited to match the new behavior;
- the plan's proving check does not pass when the Director runs it;
- a catch-all, a type escape, or a suppression was added to make a gate pass;
- the project's gates are worse than on the base commit (measure the base first; a red gate on arrival is not this builder's).

A rejected build gets one rebuild, on a restored tree, with the rejection reason appended to the plan; then it is dropped. Accepted work is committed one plan per commit, staged by path, following the project's own commit-message rules.

For a consenting project with commits: push `daybreak/<date>` and open one PR with `gh`. The body lists each item with its proof, what was rejected and why, and the Codex tokens spent. Never auto-merge. A project's pre-push hook runs as it would for anyone; a failure is reported, not bypassed. A fresh worktree may have no hooks at all, because some hook managers create their hook directory only at install. If the push printed no hook output, run the project's full gate yourself and say so in the PR.

## Phase 7 - Clean up and learn

1. Remove each worktree with `node <registry>/scripts/remove-worktree.mjs`, never `git worktree remove` (a Windows dependency junction can delete the source checkout). Keep the branch of unpushed work. Stop anything this run started.
2. Write one ledger record per project: `node <skill>/scripts/vault-ledger.mjs append-run --record <json> --note <md>`, with `{ts, project, strategy, contexts[], findings, accepted, built, merged, pr, codexFailures{class:count}, tokensCodexEst, minutes}`. `tokensCodexEst` is the sum of `usage.input_tokens + usage.output_tokens` across this project's `result.json` files. **Omit a value you do not have; never write 0 for unknown.**
3. Report per project: found, rejected by reason, built, landed, PR or branch, Codex tokens, failure classes, and what awaits the operator.
4. **Learn.** A lesson is a measured change in what to look for or how to direct Codex. Record it in `LESSONS.md` against the version used. **A failure class or a rejection reason seen in two runs is promoted**: a new clause in the brief template that would have prevented it, or a lens dropped or sharpened in `survey-brief.md`, plus a row in the failure table, plus a version bump in the same commit. A lesson that lives only in `LESSONS.md` never reaches the next builder. The bump lands through the registry's own gates; it is never made in an installed copy.
5. Release the run-board claim.

## Invariants

- The handshake runs on every run, and push consent never carries over.
- Codex never receives its own finding as its plan, never commits, and never reviews itself.
- `-c model_reasoning_effort=medium` is passed per run. `~/.codex/config.toml` is never edited.
- Every number in a report comes from a file the run wrote. An estimate is labeled as one.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"daybreak@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill daybreak --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"daybreak","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
