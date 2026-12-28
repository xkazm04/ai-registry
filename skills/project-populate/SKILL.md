---
name: project-populate
category: workflow
memory: vault
description: "Fill a repository's records in the Personas app by driving its scan lanes over the local bridge: a context map, a feature (use-case) inventory, a KPI set triaged with the operator, and optionally simulated KPI data before launch. Use when a project was just registered in Personas, when its context map is missing, stale or covers only part of the code, or to continue a KPI sweep. Needs the app running. Run all lanes or name the ones you want. Dispatched by the passport wall, or invoke /project-populate [contexts|features|kpis|simulation ...]."
version: 1.6.0
argument-hint: "[contexts|features|kpis|simulation ...]"
---

# Project Populate

A repository Personas has just adopted is registered but not yet understood: no context map to
scope work by, no feature inventory to plan against, no KPIs to measure. This skill fills those
three tables in that order, because features are slices through the context map and a KPI worth
tracking belongs to a feature someone cares about.

**You do not do the scanning yourself.** The app owns the scan lanes and they already encode how
a context is shaped and what makes a good KPI. You conduct them over the app's loopback bridge,
measure whether they finished, and spend your own turns on what no lane can do: deciding with
the operator which KPIs are worth adopting, and wiring them to what the project already has. Do
not explore the codebase to help a scan: two agents mapping one tree produce two maps, and only
the lane's output reaches the database.

## Lanes and scope

| Lane | Does | Needs | Read before running it |
| --- | --- | --- | --- |
| `contexts` | maps the code into contexts and groups | - | `${CLAUDE_SKILL_DIR}/references/contexts.md` |
| `features` | proposes the use-case inventory | a context map | Phase 2 below |
| `kpis` | proposes KPIs, triages them with the operator, wires monitoring | a context map | `${CLAUDE_SKILL_DIR}/references/kpis.md` |
| `simulation` | simulated values for adopted KPIs before launch | adopted KPIs | `${CLAUDE_SKILL_DIR}/references/simulation.md` |

The dispatch brief names the scope; standalone, the arguments do (`/project-populate contexts`,
or `--scope kpis,simulation`; `kpi-sim` means `simulation`). No scope means contexts + features +
kpis, with simulation offered at the end. A lane outside the scope is **not run and not gated**:
say so in the report and spend no turns on it. If a lane's input is missing, say what is missing
rather than quietly widening the scope.

**Dispatched** (the prompt points at a brief, usually `project-populate/brief.md`): it carries the
project id, repo root, bridge port, scope, per-lane verdicts and connector metadata. Trust its
verdicts; they came from the app's own tables. **Standalone**: derive them as below.

## Before anything else

Read `${CLAUDE_SKILL_DIR}/references/bridge.md`: it holds the connection, the token every request
needs, what each error status means, and how to poll. Then:

1. Confirm the bridge answers `GET /dev-tools/projects` with the token. A 401 is a missing or
   stale token, not a stopped app. If nothing answers, tell the operator Personas is not running
   and stop. **There is no offline path**: do not edit the database or write files that mimic scan
   output.
2. Match this repo to a project by `root_path`, never by name. No match means the repo is not
   registered: say so and stop, because registering it is the operator's call. A mismatched id
   populates the wrong project.
3. For `kpis`, or a sweep that will not finish in one session, open the vault notes (below) and
   read `Sweep.md` before choosing work.

## Phase 1 - Context map

**Gate on age and on coverage.** Age comes from the newest `updated_at` in
`GET /dev-tools/context-groups/{project_id}`, never from the mtime of `context-map.json`, which
any checkout rewrites. Coverage comes from the instrument, in both modes (`$B` and `AUTH` are set by
the block in `bridge.md`, in the same shell call):

```bash
C="$(mktemp -d)/contexts.json"    # never inside the repo
curl -s "${AUTH[@]}" "$B/dev-tools/contexts/<project_id>" > "$C"
node "${CLAUDE_SKILL_DIR}/scripts/map-coverage.mjs" "$C" --root <repo>
```

| State | Verdict |
| --- | --- |
| no groups | `full` - the subtree sweep |
| coverage under 90% | sweep the unmapped directories, whatever the age |
| newest group older than 14 days, coverage fine | `incremental` (`delta_mode: true`) |
| otherwise | `skip` - report group and context counts, age and coverage |

An incremental scan sees only files that changed since the last scan, so it can never reach a
directory no scan ever mapped. In dispatched mode a `skip` verdict with low coverage is put to
the operator with the number; it is not overridden silently.

A rescan of a map that is current and covered costs tokens and churns something already right.
If a scan fails, report the error verbatim and stop the phase; Phase 2 is meaningless without a
map.

## Phase 2 - Features

Runs only when a map exists. Gate on `GET /dev-tools/use-cases/{project_id}`: none, or all older
than 14 days, means scan; otherwise skip. There is no incremental mode.

`POST /dev-tools/scan-use-cases` `{"project_id":"<id>"}`, then poll
`GET /dev-tools/use-case-scan-status/{scan_id}`. The refusal *"Scan the codebase into a context
map first"* means Phase 1 did not produce one: report it.

Features land **active**; the app has no review queue for them. Report the count and names. If
the operator calls one wrong, archive it, which also stops it being proposed again:
`POST /dev-tools/use-case-decision` `{"use_case_id":"<id>","status":"archived"}`.

## Phases 3 to 5 - KPIs, wiring, simulation

This is the part that needs a person. The rules that hold in every mode:

- **Adoption is the operator's.** Recommend, then wait. The only exception is `auto` review mode,
  and only the operator can turn it on.
- **Check each proposal against the code before presenting it.** The lanes propose sound metrics
  with wrong measurements: a column that does not exist, a service the project never integrated.
- **Zero KPIs is the expected answer for most contexts**, and recording it is what stops the next
  session paying for that context again.
- **Decide one at a time.** Send each answer to `POST /dev-tools/kpi-decision` as it arrives, so
  an interrupted run leaves every answered proposal filed.
- **End with a headline tier.** A finished sweep is an inventory, not a dashboard. Propose at most
  10 KPIs to steer by and mark the rest as supporting.

## Sweep memory

A KPI sweep over a large codebase takes many sessions. Its state lives in the vault, in
`<vault>/<vault_subdir>/<project-slug>/`:

```
Sweep.md                 # index: subtree partition, covered / remaining, calibration, next batch
contexts/<slug>.md       # one note per context touched: verdict, KPIs kept, why zero
Decisions.md             # append-only: adopted and rejected with the reason, policies, doctrine
```

A context with a note is done: never re-scan it unless the operator asks or its files changed
materially. The vault is not version-controlled and its file recovery never sees agent writes,
so a clobbered note is gone:

1. Re-read a note immediately before writing it, also when the operator says a context is done.
2. Append; only ever replace a section you own.
3. Update `Sweep.md` after **each context**, not at session end.

Nothing about a project is ever written into this skill's own directory.

## Hard rules

- **Never write to the database directly.** If a route you need does not exist, say so and stop.
- **Never invent a scan result.** If a lane fails, the phase failed.
- **Report skipped phases as skipped.** A run that skipped two gates because the data was current
  is a good run. Same for a lane outside the scope.
- **Never present a simulated number as a measured one.** Every simulated value carries its
  environment tag into every sentence about it.

If the target repo keeps `.claude/active-runs.md`, register at start and move your entry to
`## Recently completed` at the end. Declared paths: `context-map.json`, `CLAUDE.md` and
`.ai/registry-map.json` when `contexts` runs, plus whatever Phase 4 executes.

## Final report

Short and honest: the scope; the context map (verdict, coverage before and after, what is left
unmapped and why); features (count, names, archived); KPIs proposed / adopted / adjusted /
rejected / deferred, how many of the adopted can be measured today, and the headline tier;
simulation run or not; what got wired and the single most valuable thing still unwired; what a
person should do next. When a sweep ran, say **where it stopped**: covered this session,
remaining, and the next batch.

Then this line, alone and last. Use `out_of_scope` for an excluded lane and `unknown` for a gate
you could not determine; never guess a value to fill the field:

```
PROJECT_POPULATE_RESULT: contexts=<full|incremental|skipped|failed|out_of_scope|unknown> features=<scanned|skipped|failed|out_of_scope|unknown> kpis_adopted=<n> kpis_rejected=<n> kpis_deferred=<n> simulation=<run|declined|skipped|out_of_scope> wired=<n> swept=<contexts covered this session> remaining=<uncovered contexts>
```

## Project overlay

Per-repo facts live in **`.claude/project-populate/config.md`** in the consuming repo (YAML
frontmatter). The skill runs without it; say in the report which defaults were in force.

| Key / section | What it carries | Default when absent |
| --- | --- | --- |
| `vault` | list of candidate vault roots, first existing wins | `<repo>/.project-populate/`; keep it out of git unless the operator wants it tracked |
| `vault_subdir` | folder inside the vault | `ProjectPopulate` |
| `project_slug` | the project's folder name there | the repo directory name |
| `stale_after_days` | age gate for contexts and features | 14 |
| `coverage_floor` | percent of tracked source below which the map is unfinished | 90 |
| `batch_size` | contexts per KPI session | 5 |
| `## Skill improvement log` | dated project-lane observations (Skill Reflection) | created on first entry |

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"project-populate@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill project-populate --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"project-populate","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
