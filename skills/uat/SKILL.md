---
name: uat
description: "Use to find out whether a real user could finish their job with this product and would want to, rather than whether the code does what it was told. Characters (durable users kept in the repo, each with scored criteria) walk journeys at two levels: L1 over the code, cheap and parallel, then L2 in the running app. LC covers journeys whose core is a conversation an AI agent holds with the user. Every finding cites evidence, is attacked before it counts, and is ranked by impact; every criterion nobody could evaluate is counted and named. recertify proves a fix reached the user; drain turns a run into a triaged backlog. A periodic pass, never a per-commit gate; it reports and triages, and does not redesign screens (cx). Per-app specifics live in the repo's uat/ overlay. Invoke with `/uat init|update|run|recertify|drain|promote [args]`."
version: 1.12.0
category: testing
memory: project
argument-hint: "init|update|run|recertify|drain|promote [args]"
---

# Simulated UAT: Character-driven acceptance

This asks whether the product is good enough for a person to finish their job. Tests ask whether the
code does what it was told, so they cannot see a missing piece, a poor fit, or a journey where every step
passes and the user still cannot finish.

It costs real model and browser calls. **Run it deliberately and periodically, never as a per-commit
gate.**

## What makes this more than "test it as a user"

An agent told that will click around, feel satisfied, and report a few plausible problems. Five rules
prevent it. If a run drops one, say so in its report.

1. **The bar is written down before the run.** Each Character carries yes/no criteria, applied the same way
   every time. You do not decide during the run what good means.
2. **A live verdict comes from the running product.** A screenshot, the text on screen, a journal. Code
   shows what should happen; it never proves an L2 pass.
3. **What nobody evaluated is counted.** Every planned criterion ends as pass, fail, or not evaluated with
   the reason. "4 of 24 evaluated, all pass" is a different result from "all pass".
4. **Your own findings are attacked.** Each is checked against the code, and then a refuter tries to break
   it. Refuted and uncertain ones are reported too.
5. **Merged is not resolved.** A fix counts when a live check shows this Character can reach it and it
   unblocks their job.

## Words

- **Character** (never "persona"): a durable user committed to the repository, with a background, a voice,
  jobs to be done, pet peeves and their own bar.
- **Journey**: a goal and a definition of done in the user's words. Never a click script.
- **L1, theoretical**: walk the journey over a model of the screens built from the code. No browser, so
  many run in parallel. It finds missing pieces, dead ends, thin AI grounding and unwired features.
- **LC, conversation**: only when the journey's core is a conversation an AI agent holds with the user.
  The real agent runs in text against simulated users, because a conversational defect is a rate.
- **L2, empirical**: the same walk in the running app, one session at a time. It finds what code cannot
  show: rendering, latency, real data, and whether the output is any good.

The order is L1, then LC where it applies, then L2. L1 is the cheap filter. A finding L1 raised and L2
confirmed is the strongest kind; one that L2 found alone shows a gap in the surface model.

**Every Character declares two numbers-first dimensions** beside completion, effort, clarity, trust and
missing pieces:

- **Time saved**: the minutes the job takes without the product, and with it. Every run reports an estimate
  with its confidence ("about 38 minutes, medium"). Slower than by hand is a finding.
- **Senior bar**: output this person would reject as a senior in their role fails, even if it "worked".

## Project overlay

This skill is the engine. Everything about one app lives in **`uat/`** in its repository. Without it,
start with `init`.

```
uat/
  README.md          # cast, journeys, ## Drain homes
  characters/*.md    # who judges, with scored criteria and the surfaces they can reach
  journeys/*.md      # goal + definition of done
  rubric.md          # shared dimensions, severity words, grounding sources and count units
  env.md             # start command, port, auth, language, fixtures, keys: how to reach a known state
  accepted-gaps.md   # known and accepted; not raised again
  driver/            # the L2 driver (shipped with this skill) + app.mjs with this app's seeds
  runs/<date-slug>/  # reports, findings.json, coverage.json, shots/ (images not in git)
```

## Modes

Read the file for your mode before starting it. Paths are under `${CLAUDE_SKILL_DIR}`, which the
reference files call `<skill>`.

| Mode | Does | Read first |
|---|---|---|
| `init` | builds the overlay from the code and research. **If one exists, this is `update`** | `references/init.md` |
| `update` | refreshes the overlay for what the diff touched | `references/init.md` |
| `run` | verifies a selection of `character x journey` | below, plus one file per level |
| `recertify` | re-checks fixed findings live | `references/recertify.md` |
| `drain` | turns a run into a triaged backlog | `references/drain.md` |
| `promote` | freezes a journey as an acceptance check | below |

A first pass on a new app: `init`, settle its open environment questions, `run --l1`, `run`, fix,
`recertify`, `drain`.

## Mode: `run`

Selection: journeys marked `discovery` or `candidate`, or those named, or `--surface <route>`.
`--l1`, `--lc` and `--l2` run one level (`--l2` skips the L1 filter). `--acceptance` re-runs promoted
journeys at L2. The default is every level that applies.

1. **Plan.** Create `uat/runs/<date-slug>/`. Write the planned `character x journey x level` list to
   `coverage.json` before anything runs. Read `references/record.md`: it defines both JSON files. Search
   earlier runs for the same gaps, so that `recurrence` is real.
2. **L1**: read `references/level-l1.md`, dispatch one subagent per pair, and merge their records.
3. **LC**, for `level: LC` journeys: read `references/level-lc.md`.
4. **L2**, for journeys L1 passed or passed conditionally: read `references/level-l2.md`. Begin with the
   questions L1 could not answer. An `L1-fail` journey cannot be certified, but a short live look at its
   blockers is still good evidence.
5. **Reconcile across surfaces.** Take the concepts several screens share (a metric, a margin, a currency,
   a brand name, an id) and check that they agree everywhere. No single journey shows this. A mismatch is a
   `trust` finding.
6. **Check the record**: `node "${CLAUDE_SKILL_DIR}/scripts/check-run.mjs" uat/runs/<id>`. It
   counts what was evaluated and fails on a pass over unevaluated criteria, evidence that does not exist,
   and a resolution nobody verified. Fix what it lists.
7. **Synthesize.** With several Characters, dispatch one more subagent to read all reports and write
   `SUMMARY.md`: themes, a backlog ranked by impact, promised against live time saved and grounding,
   strengths to protect, what the product still cannot do, and the one sentiment the voices share.
8. **Report**, then offer `drain`.

**Files.** `report.md` has, for each journey: the level reached, the verdict, **criteria evaluated out of
planned**, time saved, grounding score, findings by impact with evidence, what passed, and an appendix of
refuted and uncertain findings. Each `<character>--<journey>.md` ends with a first-person verdict in that
person's voice: would I adopt it, what helped or annoyed me, do I trust it, was it worth the wait, what is
missing for my job, would I tell a peer. It is written at L1 and **added to, never replaced**, at L2.

**In chat**, lead with the counts:

```
UAT <run>: {n} journeys. L1 {pass/conditional/fail}, LC {...}, L2 {pass/conditional/fail/not run}
Evaluated {x} of {y} live criteria. Not evaluated: {the largest gaps and what each needs}
{blockers and majors, most impact first, each with file:line or capture}
{the sharpest line from two or three Characters}
```

## Rules in every mode

- **No evidence, no finding.** L1: `file:line`. LC: `transcript:<run>/<conversation>#<turn>`. L2: a capture
  that exists.
- **Landed, reachable and unblocks the job are three verdicts.** Never report one as another.
- **Judge a Character only on what they can open.** Elsewhere the finding is `unreachable`, or the gate is
  the finding.
- **Cannot test it here** means build the missing condition first. If that fails: `uncertain`, not
  evaluated, and name what would close it. Never a pass, never `refuted`.
- **Rank by impact** (how often, how reachable, how much trust it costs), not by the severity word.
- **Never fabricate data or proof to close a finding.** What the product openly labels as not built gets a
  `scope_note`. Every resolved or by-design finding names its `ceiling`: what this person still cannot do.
- `accepted-gaps.md` suppresses known issues. Add to it only when the user accepts one.
- One live session at a time. L1 and LC run in parallel, LC within its provider's limits. If other sessions
  share the checkout, commit run files by path.

## Mode: `promote`

Turn a journey that reached **`L2-pass`** on a stable path into an acceptance check. Write its path, the
criteria it met, its start state and its accepted frictions into the journey file, and set
`promotion: acceptance`. `run --acceptance` repeats these at L2 against what was recorded. Severity varies
between model runs, so repeat a gate 2-3 times and take the majority.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"uat@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill uat --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"uat","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
