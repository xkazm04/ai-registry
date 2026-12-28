---
name: ci-bootstrap
description: "Give a project its first real CI gate, built only from commands the repo already declares, and ratcheted so it goes green on day one. Use when a repo has no CI, has CI that has never passed, or has CI nobody trusts."
category: ci-cd
memory: project
version: 0.5.0
tags: bootstrap, gate, ratchet, workflow, first-ci
argument-hint: "[project-root]"
---

# CI bootstrap

The usual first CI is a copied template that runs commands the repo does not have, or a push that
fails on forty old problems and is switched off within a week. This skill installs a gate that is
**true on the day it lands**: it runs only commands this repository declares, it blocks only on
what passes right now, and each blocking stage has been seen to fail before anyone relies on it.

## Step 1: measure before you gate

Discover the real commands, in this order of authority. **Never invent a command.**

1. `.ai/manifest.yaml` -> `capabilities` (`lint`, `typecheck`, `test`, `build`, and any others)
2. The project's own task definitions: `package.json` scripts, `Makefile` targets,
   `justfile` recipes, `pyproject.toml` tool config, `Cargo.toml`
3. Any existing CI config - whatever it runs IS the current gate, and it wins ties

Run each one locally from a clean install and report the table before writing anything. Read each
command's own exit status, never a pipe's, and record how many files or tests it covered:

```
format     ok        0.8s   npm run format:check   212 files
lint       FAIL      4.1s   npm run lint           37 problems
typecheck  ok        9.2s   npx tsc --noEmit
test       ok       22.0s   npm test               104 passed
build      -         -      not configured
```

`not configured` is a real outcome and is reported as itself.

## Step 2: place each stage on a rung

The measurement decides the rung, not preference.

| rung | goes here when | behaviour |
| --- | --- | --- |
| blocking | the stage passes today | fails the build |
| ratcheted | it fails today and its tool prints a count | fails only when the count rises above a committed baseline |
| reporting | it fails today and gives no usable count | runs, prints, exits 0 |
| absent | no command exists | not in the workflow at all |

An old problem must not block an unrelated change - that is how gates get deleted - but a rung that
only reports lets 37 problems become 370 with a green tick, so prefer `ratcheted` where a count
exists. Keep the baseline in a plain committed file that names the command which recomputes it.
Give every ratcheted or reporting stage a one-line comment in the workflow:
`# 37 lint problems as of <date>; promote to blocking when 0`.

Never use these rungs because a stage is slow or annoying. They are for "currently failing", nothing
else.

## Step 3: write one workflow, with these properties

1. **One job per stage, named for the stage.** A chain in one job aborts at the first failure and
   hides every stage after it.
2. **Path filters that include the workflow itself** and the dependency lockfile. If in doubt,
   filter coarsely. On GitHub, do not combine a path filter with a *required* check: a workflow
   skipped by its filter leaves that check pending, and the pull request can never merge.
3. **A schedule trigger as well as the change trigger**, weekly, reporting only. Without it a repo
   that goes quiet keeps showing its last green result while everything under it drifts. In a public
   GitHub repository a schedule is itself disabled after 60 days without activity, so say in the
   report that the weekly run ends then.
4. **No install step the gate does not need.**
5. **Fail on a stage that did not run.** A missing command, or a glob that matched nothing, is a
   failure of the gate. Zero files checked is never green.
6. **No pipe that can hide a failure.** On GitHub a `run:` step with no `shell:` is `bash -e`, without
   `pipefail`, so `npm test | tee log` passes on a red suite. Set `shell: bash` or drop the pipe.

## Step 4: wire the same commands locally

The gate's commands and the local pre-push commands are the same commands. Add them to whatever hook
system the repo already has - `lefthook`, `husky`, `pre-commit`. **Never add a second hook system.**
If there is none, do not install one; point the author at `ci-gate-check`, which reads the same
declarations.

Confirm the hook runs in a fresh worktree, not only in the checkout where it was installed. A hook
directory that only the install step creates is absent there, and git then skips it in silence.

## Step 5: see it fail, then see it pass

- **Fail.** For each blocking and ratcheted stage, plant one violation on a scratch copy or branch,
  run that stage's exact command, and record the non-zero exit. Remove the violation. A stage that
  stays green here is broken: fix it or take it off the blocking rung.
- **Pass.** Local green is not CI green. When you are authorized to push, open the pull request and
  read the run for that exact commit. Otherwise the report says "not yet seen on CI".

## Step 6: report

```
CI bootstrap complete.

blocking   format, typecheck, test      each seen red on a planted violation
ratcheted  lint (baseline 37, 2026-08-21)
absent     build (no command declared)

triggers   push+PR on <paths>, weekly schedule
local      3 stages wired into existing lefthook pre-push
first run  <url or "not yet seen on CI">
next       fix lint to 0, then promote it to blocking
```

## Rules

- Never land a gate that is red on the day it lands. Ratchet instead.
- Not-run, not-configured and passed are three different outcomes and must render as three.
- Do not add a second lint config, or a second version of any tool the repo already has.
- Do not raise thresholds, raise a baseline or add exemptions to make a stage pass. That changes what
  the gate means, and it needs its own commit and a reason.

## Related

- `ci-gate-check` - runs this same gate locally before a push.
- `ci-triage` - what to do when the gate this skill installed goes red.
- Knowledge: `quality-gates` (gate-laddering, gate-liveness), `metric-gates` (ratchet-design),
  `pipeline-authoring` (change-scoped-work-selection),
  `machine-paced-delivery` (pre-authorship-verification).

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
node <registry>/scripts/log-run.mjs --skill ci-bootstrap --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"ci-bootstrap","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
