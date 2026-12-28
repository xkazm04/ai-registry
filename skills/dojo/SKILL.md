---
name: dojo
description: "Training loop for media-generation prompt recipes in a repo that has a gate surface for them: each cycle lands earlier human verdicts in the repo's prompt surfaces, picks the weakest knowledge dimension, takes one candidate technique, generates seed-matched A/B pairs with the stack the overlay declares, machine-judges them blind, and parks the cycle for a person to gate in the app. Verdicts are consumed by the NEXT cycle, never immediately; approved improvements return to the registry as leads. Probes the declared runner first: where it is absent or does not answer it reflects, writes one plan and stops, or fabricates a marked cycle with --fixture to exercise the surface. Use to improve image/video prompt recipes unattended, or to drain parked verdicts into code. Not for one-off image generation. Invoke with /dojo [run|status|reflect|--fixture]."
argument-hint: "[run|status|reflect] [--fixture] [--resume <cycle-id>]"
category: ai-native
memory: project
version: 1.6.0
tags: training, media-generation, ab-testing, judge, foundry, loop, craft
allowed-tools: Read, Write, Edit, Bash, PowerShell, Glob, Grep, Monitor, WebSearch, Agent
---
# Dojo - the training loop for prompt recipes

The loop trains craft, not weights. The unit of improvement is one technique injected into a
prompt recipe, tested against the current recipe in seed-matched pairs, gated by a person,
written into the repo's prompt surface, and returned to the registry as a lead.

- **A machine score is a pre-filter. The person's pick is the verdict**, and where the two
  disagree is the finding worth keeping.
- **The loop never waits for the person.** Cycles park in `awaiting-gate`; whichever later cycle
  runs Phase 0 consumes the verdicts.
- **The loop never writes `knowledge/`** and never deletes media it generated, whatever the
  judges said. Only a person's commit in the app removes files.

## Invocation

```
/dojo run                 # reflect, then cycle until the budget or the breaker stops it
/dojo status              # read manifests and ledger, change nothing
/dojo reflect             # Phase 0 only
/dojo run --fixture       # fabricate a marked cycle end to end; no runner needed
/dojo run --resume <id>   # continue a cycle stopped by budget or a dead process
```

## Project overlay

Reads `.claude/dojo/config.md` in the consuming repo. The loop cannot generate without one.

| Key | Meaning | Default when absent |
|---|---|---|
| `runner` | command templates per stack for image and video, and a `probe` for each | none: `runner: absent` |
| `judges` | the judges, their models, and which one is pinned | a fresh subagent that sees both images |
| `budget` | spend and time ceiling per window | no paid call at all; ask before local runs over an hour |
| `dimensions` | the subjects this repo trains | the media-generation subjects its prompt surfaces already cite |
| `promptSurfaces` | which file owns which recipe decision | none: reflection stops and asks |
| `status` | the repo's own command for the state of ledger rows | read the ledger as Phase 1 says |

State lives in the consuming repo, never in this skill:

- `foundry-out/training/<cycle-id>/cycle.json`: the manifest, the one source of a cycle's state.
- `pipeline/foundry/training-ledger.json`: the tracked verdict ledger that machines share.
- `pipeline/foundry/training/thumbs/`: one tracked image per approved improvement.

**Read `${CLAUDE_SKILL_DIR}/references/cycle-contract.md` before you write a manifest or a ledger
row.** Where the app's own types differ from it, the app wins: use the app's shape and report the
difference.

## Before the first cycle: does the stack answer?

A declaration is not a runner. For the stack this cycle would use, check all three and write the
results to the manifest log:

1. The engine answers: run the overlay's `probe`, else one request to its status endpoint, else
   the runner's `--dry`.
2. The model it names is installed: its weights exist, or the engine lists it.
3. Each judge or annotator answers with the declared model, or its key is set.

| Result | Then |
|---|---|
| Engine or model missing | `runner: absent`. Run Phase 0, write **one** plan through Phase 3, say what is missing and where the overlay is wrong, and stop. Do not write a second plan |
| A judge missing | The first judge: a fresh subagent that sees both images picks instead, and the log says so. The second: go on without it. Its picks are **absent**, never recorded as ties |
| Local stack missing, a paid stack declared with a budget | Say so and use the paid one inside that budget. Without a declared budget, never switch to it |

`--fixture` ignores the probe. A fixture cycle is marked in its log and never reaches the ledger
as evidence.

## The cycle

Announce each one: `-- Cycle <n>: <dimension>/<subject> --`. Write its manifest before choosing
the next, so an interruption loses only the cycle in flight.

### Phase 0 - Reflect (always first)

For each ledger row that has a human verdict and no reflection yet:

- **Approved**: edit the DECISION part of the surface that `promptSurfaces` names, citing the
  technique. Add or extend a **regression control** that fails if the rule leaves the prompt.
  Commit on a branch for the operator; the loop never merges a prompt edit. Record sha and branch
  on the row, then file one lead.
- **Rejected**: record `not-better`, do not edit the prompt, avoid that direction in the next plan,
  and file the lead. A technique the literature praises and a person refused is the most valuable
  row.
- **Control arm** (the challenger broke a standing rule on purpose): a rejection *confirms* the
  rule. The claim must say so in words, or the row reads backwards.

A row or a note that says something landed is a claim. Confirm it in the code first.

### Phase 1 - Choose

In the registry run `node scripts/check-bundles.mjs`, `node scripts/build-index.mjs --check`, and
`node scripts/librarian-scan.mjs --json`. Never count by hand, and spot-check one number against a
real file.

- **This repo's demand outranks scan points**: its `.ai/conform-detail.json`, or a dimension that
  keeps coming back not-better. The scan's deviation counts are for the whole fleet.
- One dimension and one subject per cycle, from the allowed set. A dimension whose recent cycles
  were all not-better, with no new technique, is saturated: say so and move on.
- **Count the parked cycles and put the number at the top of the report.** Check that each
  recorded reflection sha is an ancestor of the main branch; a sha on an unmerged branch is
  backlog. When nothing has been gated for a while, prefer a cycle that needs no human verdict,
  then a subject with nothing parked.

### Phase 2 - One candidate

Open leads in `librarian/subjects/media-generation/*.md` first. For new research dispatch
`/deepen`; do not repeat its work here. The output is one claim that can lose: *when X, do Y,
because Z*. A lead that asks for a measurement fits too: make the baseline arm what the pipeline
does today, and that arm is the probe.

### Phase 3 - Plan

Before writing the plan, confirm three things in the code:

1. **The instrument can see the property.** Read the annotator's fields and the judge's brief. A
   property that crosses frames, or that no field covers, needs another instrument first.
2. **The engine can receive the technique.** A rule about reference images needs a real reference
   channel, not an image used as a starting latent.
3. **It is the engine the product ships.** A lab engine proves nothing about the product's prompts
   until the result is repeated there. An engine without seeds needs repeats per arm.

Then write `cycle.json` with `status: "planning"` and 1-2 improvements, each with:

- `baseline_recipe` printed by the repo's **live** prompt compiler, never retyped or remembered;
- `challenger_recipe`: the same recipe plus the technique, and nothing else changed;
- a scene roster and a fixed seed list, **at least 4 pairs per improvement**. A claim about
  continuity across video shots needs at least 4 seeds per arm.

State pair count, worst-case cost and time before anything is spent. Over budget: stop.

### Phase 4 - Generate

Only through the overlay's templates, with the same scene and seed in both arms. A video always
gets a poster still.

- **Check who holds the engine before launching.** A foreign run id is `runner: busy`: stop the
  way `absent` stops, name the owner, and never recycle another job's engine.
- Start long runs as a detached process with output and engine log redirected to files, and follow
  them with Monitor. Make each unit resumable; a file on disk is a finished render.
- A unit over three times its measured time: check the owner again. No foreign job, and the engine
  restarting between units, means host memory; waiting will not help.
- **Breaker: 3 failures in a row** set `status: "failed"` and stop the cycle. A failed cycle keeps
  its renders and its log.

### Phase 5 - Judge

Blind, pairwise, one pick and one reason. Never a 1-10 score. Read
`${CLAUDE_SKILL_DIR}/references/judge-protocol.md` before the first judged pair, and before you pin
or drop a judge. Where the property has a number (an edge density, a face distance), measure it on
the files and give the judge the number without the arm. **Nearly identical arms are a null result,
not a loss.** Failures that are the same in both arms mean the variable is not the lever: record
`unmeasurable` and name the next instrument.

### Phase 6 - Park, with something to open

```bash
node "${CLAUDE_SKILL_DIR}/tools/cycle-page.mjs" foundry-out/training/<cycle-id>
```

It writes `compare.html` in the cycle directory: every pair side by side in scrambled order, with
the arms and the judges' picks folded away until the person has looked. Then set
`status: "awaiting-gate"` and go to Phase 1. Write the page for a failed cycle that has complete
pairs too, but do not park it:

- **A cycle with no complete pair never parks.** It stays `failed`.
- **Nor does a cycle that fixed in advance which cells decide the claim and lost some of them.**
  Ask what the remaining pairs can conclude, not how many there are.

The person gates in the app. Their commit is **destructive**: decided pairs are deleted except one
thumbnail per approved improvement, and undecided media stays. Tell them to copy
the cycle directory first if they want the pairs.

## The report

Backlog count first; then per cycle the claim, what was measured, the picks and where the judges
disagreed, the spend, and the absolute path of `compare.html`; then rows reflected, with branch and
sha; then leads filed, or "none".

## Safety rails

- Do not touch another session's files, or resume a cycle whose `lease` someone else holds.
- One dojo loop per machine. Phase 4's owner check is what enforces it.
- The budget window is a hard stop. `--resume` continues only after it has moved.
- Never edit the style catalogue (`styles.json`) by hand; the app's commit path writes it.
- Reflection commits go to a branch, never to main.

## Knowledge sync

Dojo reads the **media-generation** bundle and pays back on its own terms:

- **Find subjects with `registry_query`** (or `node scripts/registry-query.mjs "<decision>"` in the
  registry) and open the path it returns. Never build a path from a slug, and never read the
  bundle's `index.json`.
- **Log each consult**, one line per cycle in `.ai/consults.jsonl`:
  `{"ts":"<ISO>","bundle":"media-generation","subjects":["<slug>"],"techniques":["<slug>"],"deviations":<n>}`.
  Slugs and counts only.
- **File a lead only for a gated result**: approved and landed with its sha, or rejected. One line
  in `.ai/registry-leads.jsonl`:
  `{"ts":"<ISO>","bundle":"media-generation","nearest":"<subject-slug or null>","kind":"technique|application","claim":"<when X, do Y, because Z>","because":"<pick rate, agreement, human verdict>","confidence":"low|medium|high","from":"dojo@<version>"}`.
  Verdict words are `better`, `not-better`, `unmeasurable`.
- `/deepen` and `/intake` decide what enters the corpus. Dojo only supplies evidence.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill dojo --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"dojo","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
