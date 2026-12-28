---
name: kpi-sim
contexts: tracked
category: testing
memory: project
description: "KPI simulation for a repo managed by the Personas app: check every KPI's stored measurement against the real tree, simulate user behavior with UAT-style Characters, and propose real-world targets from cited benchmarks. Use when a KPI dashboard shows values nobody trusts, KPIs with no working measurement, or targets with no source. Needs kpi-sim/snapshot.json, which only the app writes. Produces a report led by the decisions the operator must make, and a result.json the app ingests as env-tagged simulated values and proposals a person accepts. The app can dispatch the same contract into a repo itself, so most repos never need this skill installed. Invoke with /kpi-sim run [--l2] [--kpi <id>] [--project-root <path>] or /kpi-sim predict."
version: 1.6.0
argument-hint: "run [--l2] [--kpi <id>] [--project-root <path>] | predict"
---

# KPI simulation

**Authority:** the Personas app's dispatch prompt (`src/features/teams/sub_kpis/kpiSimPrompt.ts`
in the Personas repo) and its ingester (`kpi_sim.rs`). When this file and they disagree, fix
THIS file. The app normally sends that prompt into a managed repo itself. This skill is the same
work run by hand, and a hand run has two jobs the app otherwise does: get the snapshot, and get
the result ingested.

## Before you start

1. **`kpi-sim/snapshot.json` must exist at the repo root.** It holds the project identity and
   every managed KPI, and only the app writes it. Missing, or older than the last KPI change: with
   the Personas app running, `POST /dev-tools/kpi-sim/prepare` `{"project_id": "<id>"}` writes it
   (`/project-populate` documents that bridge, its port and its token). Otherwise stop and ask the
   user to start a simulation from the KPI dashboard once. Never write a snapshot yourself.
   **No KPI to measure is the end of this method, not a reason to improvise one.** Say it in the first
   line, and name what fits the question: `/value-ledger` for which journey is worth most, `/mvp` for
   what stops a release. Asked to go on all the same: measure only goals the owner wrote down, quote each.
2. **Pick the ref you measure and record it.** Fetch, then use the overlay's `measure_ref`
   (default `origin/<default branch>`). If the checkout is behind it, measure in a throwaway
   worktree of that ref. A checkout 70 commits behind has changed two of nineteen values.
3. **Read the last run**: the newest `kpi-sim/runs/*/report.md` and `result.json`. This run reports
   what moved since, and does not raise a proposal or finding again that is still open.
4. KPI ids come from the snapshot verbatim. A KPI with status `proposed` awaits review: never
   measure it and never propose it again, by id or by name.

**Your only writes** are the run directory and a `kpi-sim/` line in `.gitignore`, plus the memory
outbox below. Never touch app code, config or KPIs.

## The three classes (never blend them)

Put every KPI in the snapshot into exactly one.

| Class | KPIs | What you do | Lands as |
|---|---|---|---|
| 1 - measurable locally | technical and quality numbers a command can read | Run the stored `measure_config`. If it works and measures what the KPI's name claims, record the value. If it is missing or wrong, author one, run it, and propose it | a measurement (`env: "local"`), or an `adopt_measure_config` proposal with payload `{"cmd", "parse"}` and the verified value in the rationale |
| 2 - simulated behavior | outcomes a user reaches (completion, time to value) | 3-5 Characters walk the KPI's journey over the CODE (L1). Reuse `uat/characters/` when present; never invent a second cast. `--l2` adds live driving | a measurement (`env: "test"`), evidence `{"characters": N, "completed": M, "journals": [...], "cert": "L1"}` and a confidence |
| 3 - real traffic or value | users, revenue, retention, conversion | Research 2-4 named comparable products. NEVER emit a measurement | `adjust_target`, `new_kpi` or `retire` proposals with citations |

What none of the three can reach is one finding that says why. **Never invent a number.** Two
numbers that look measured and are not: a rate worked out from which code is reachable (that is not
how often people do it), and usage counts read from a seeded or demo database.

## Reading a value (class 1)

- **See the tool's own line before you accept a number.** The app does not treat a non-zero exit as
  a failure, because linters exit 1 with a real count. So a crash can match a loose pattern: a
  missing script once put `1459`, a line number from Node's crash trace, on two safety KPIs.
- **Author commands for the shell the app uses**: `cmd /C` on Windows, `sh -c` elsewhere, from the
  repo root, stdout and stderr joined. Run the exact stored string through that shell. Avoid
  backslash escapes, which are lost on the way through JSON and shells.
- `parse` is `coverage_pct`, `count_lines`, `regex:<one capture group>` (the first match wins) or
  `json_path:<dot.path>` (reads the last line that is JSON on its own, so not pretty-printed
  output). Anchor a regex to a label the tool prints (`regex:leaks=([0-9]+)`), never a bare number.
- **Prove an authored probe can fail**: point it at one known case and see it counted.
- Check the denominator against the KPI's name. A command that runs and counts the wrong thing is a
  finding and an `adopt_measure_config` proposal, not a measurement.

## Modes

- `run`: the full pass, L1 only. `--kpi <id>` limits it to one KPI. `--project-root <path>` when run
  from outside the repo.
- `run --l2` also drives the app. Look for a way in this order: a documented test harness,
  Playwright or Puppeteer already in devDependencies, plain HTTP. Act, wait until it settles,
  capture the REAL output and judge that. If nothing works or the app will not start, write one
  "no live-simulation path" finding and fall back to L1. Never fake L2. L2 rows carry
  `"cert": "L2"`.
- `predict`: class 3 only. **`"measurements": []` is required** and every proposal needs at least one
  citation. No repo commands, no journey walks.

Fan research out to subagents when the harness has them; keep classification and judgment in this
session.

## Output: `kpi-sim/runs/<YYYY-MM-DD-HHmm>/`

**`report.md`**, in this order, so that the first screen is enough to act on:

1. **Headline**: the one thing that is wrong or moved most, in a sentence.
2. **Decisions for you**, ranked: first KPIs whose recorded value is wrong (recorded, true, why),
   then targets with no basis, then KPIs to add or retire. Each says what happens if you accept.
3. The table: KPI, class, value, recorded value, last run, instrument, confidence.
4. What could not be measured, and why.
5. The ref and sha measured, and the counts of measurements, proposals and findings.

**`result.json`**:

```
{ "sim_run_id": "<run dir name>",
  "measurements": [ { "kpi_id", "value", "env": "local"|"test", "confidence": 0-1,
                      "evidence": { "cmd", "output_tail", "ref", ... }, "note" } ],
  "proposals":    [ { "kind": "adopt_measure_config"|"adjust_target"|"retire"|"new_kpi",
                      "kpi_id", "payload", "rationale", "citations": [] } ],
  "findings":     [ { "title", "description", "kpi_id"?, "evidence" } ] }
```

- `adjust_target` payload: `{"target_value": <n>, "target_date"?: "YYYY-MM-DD"}`.
- `new_kpi` payload: `name`, `description`, `category` (technical, quality, traffic, value),
  `measure_kind` (codebase, manual, derived, connector), `measure_config`, `unit`, `direction` (up,
  down), `baseline_value`, `target_value`, `cadence` (manual, daily, weekly).

What the ingester drops, and reports in `skipped`: a row without `evidence`, a `production` env, a
non-finite value, a KPI id from another project, measurements after the 50th, a new KPI whose name
already exists in any status, and new KPIs past the budget. That budget is 8 per run, or 10 minus
the KPIs already `proposed`, whichever is smaller: with 10 waiting, every `new_kpi` is refused, so
write those as one finding instead. One proposal of a kind per KPI, ever: a second one is
dropped as a duplicate even when an earlier run raised the first and it was declined. When you
have new evidence for one already raised, write it as a finding with its own title. The file may
not exceed 1 MiB. Everything that lands is a proposal a person accepts, or
a simulated value that never moves the real one.

## Finish: check it, then get it read

1. Re-check `result.json` as an opponent: delete every value you cannot trace to its evidence,
   validate that it parses, print the three counts.
2. **Get it ingested.** With the app running, `POST /dev-tools/kpi-sim/ingest` `{"project_id":
   "<id>"}` takes the newest run once. Report what it recorded and every `skipped` reason. Without
   the app, end the report and your answer with: `NOT INGESTED: open the KPI dashboard and press
   Import`. A run nobody imports changed nothing.

## Project overlay

Optional `.claude/kpi-sim/config.md`; each key has a default.

| Section | Carries | Default |
|---|---|---|
| `## Measure` | `measure_ref`, extra setup a command needs (install, env NAMES) | `origin/<default branch>`, none |
| `## Characters` | Where the Characters and journeys are, and which journey serves which KPI | `uat/characters/`, `uat/journeys/`; also `kpi-sim/bindings/` when present |
| `## Live driving` | How `--l2` starts and drives the app | probe in the order above |
| `## Not measurable here` | KPIs earlier runs could not measure, with the reason; do not retry until the reason is gone | none |
| `## Skill improvement log` | Dated lines from earlier runs; read them first | none |

## App context coverage (Personas-managed repos)

Before finishing, append 3-6 JSON lines to `.personas/memory-outbox.jsonl` at the repo root
(append, never rewrite) with what the next run needs: which commands worked, what misled you, what
was decided. Skip this silently when there is no `.personas/` directory.

```json
{"type":"node","kind":"progress|gotcha|decision|fact","title":"<= 200 chars","body":"optional detail","context":"<exact context name>","skill":"kpi-sim"}
```

Always set `skill` and `context`. A context name the app does not know is stored without a context
and never counts. Take names from `node <registry>/scripts/personas-door.mjs sql "select name from
dev_contexts where project_id=(select id from dev_projects where root_path like '%<repo>')"`
(read-only), or from `.claude/codebase-context.md`.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"kpi-sim@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill kpi-sim --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"kpi-sim","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
