---
name: ci-gate-check
description: "Run the exact checks CI enforces before you push, so a red pipeline is never how you find out. Use before every push, before opening a PR, and after an agent finishes a batch of edits. Judges the whole repository gate once and ends in one VERDICT line; whether a single change has a test that can fail is test-before-commit."
category: ci-cd
memory: project
listing: on
version: 1.8.0
tags: pre-push, gate, lint, typecheck, tests
argument-hint: "[--fix]"
---

# CI gate check

One verdict before a push: would CI pass? Two things go wrong when the checks are simply run: the
list of checks is guessed instead of read from the repo, and a green result is believed although
nothing was checked. This skill is about those two.

**Boundary.** `test-before-commit` owns one change: is there a test that fails without it? This
skill owns the push: does the whole gate pass? Run it once per push, not once per edit. It writes
no tests.

## 1. Get the list of stages

**The repo's own gate outranks any default.** Read, in this order:

1. The repository's own gate script (`scripts/gates.sh`, `make ci`, a `justfile` `ci` recipe).
   If one exists, run **that** - it IS the list of checks, and every stage in it is a stage here.
2. `.ai/manifest.yaml` -> `capabilities`. Every capability it declares is a stage, whatever its
   name: secret scans, dependency and policy audits, conformance.
3. `package.json` scripts, `Makefile` targets, `justfile` recipes, `pyproject.toml` tool config.
4. The CI workflow itself (`.github/workflows/*.yml`). Read it even when 1 exists: any job CI marks
   **required** is a stage, whether or not the sources above name it.

Only a repo that declares nothing gets the default order: format, lint, typecheck, test, build. If
the repo has a build command it is part of the gate; a project can typecheck clean and still fail to
build. Five green stages while a required secret scan is red is not a gate.

- **Environment step first.** Where the repo declares a dependency/sync/install step, run it before
  the stages that need it, as CI does. A manifest whose `build` is `uv sync --extra dev` or `npm ci`
  is the environment step, not the last stage.
- **Never invent a command.** A stage with no command in this repo is **not configured**: report it
  as that and move on.

Run the stages in order and stop at the first hard failure.

## 2. Read each result: ok, FAIL, or could not run

- **ok** - the check ran, on something, and passed.
- **FAIL** - the check ran and the code did not pass.
- **could not run** - its toolchain is missing: dependencies not installed, the tool not on PATH or
  resolved outside the lockfile, a required variable unset. Run the repo's setup step and retry
  once. Setup breakage is not code health, so it is never reported as FAIL.

A green result that proves nothing looks exactly like a pass. Check for these:

| Trap | What to do |
| --- | --- |
| `check \| tail`, `check \| grep`, or `echo $?` after a pipe reports the status of the last program, so a red check reads as 0 | Send output to a log file, take the check's own exit status, then read the log. Never chain a push after a pipe |
| Zero tests collected, zero files matched, a filter that matched nothing: many tools exit 0 | Put the count in the report line. A count of zero is **could not run** |
| The stage does not cover what its name suggests, such as a test runner that strips types without checking them | Keep typecheck as its own stage; green tests do not stand in for it |
| The pre-push hook is counted as the gate, but in a fresh clone or worktree `core.hooksPath` can name a directory that only the install step creates. Git then runs no hook and prints nothing | Count a hook only if you saw its output. Otherwise run the stages yourself |
| The push sends commits, but the stages read the working tree, so a file you forgot to add makes them pass here and fail in CI | If `git status` is not empty, say in the verdict which files the pushed commits lack, or run the gate in a clean checkout of the commit |

## 3. Report

One line per stage and one verdict. Do not paste whole logs.

```
gate       scripts/gates.sh @ 1a2b3c4, tree clean
format     ok      0.8s   212 files
lint       ok      4.1s   212 files
typecheck  FAIL    9.2s   src/api/user.ts:41  Type 'string | null' is not assignable to 'string'
test       -       not run (earlier stage failed)
build      -       not run

VERDICT: do not push. 1 failing stage, first error above. Stages test, build were not run and are unverified.
```

The last line is a **required literal**, not an example: `VERDICT: ` then one of `safe to push`,
`not yet - <stage> unverified`, or `do not push`, then the reason. Unadorned plain text on its own
line - no markdown emphasis, no bullet, no wrapping, no prose paraphrase.

- `safe to push` needs every configured stage to be `ok`. Name the stages that are not configured.
- A stage that could not run gives `not yet - <stage> unverified`, never "safe to push" and never
  "do not push".
- A stopped gate is not a full gate: name every stage that was not run.
- If the full suite takes longer than a few minutes, run the affected subset and say so in the
  stage line and the verdict (`test  ok (subset: src/api)`).

**On failure.** With `--fix`, or when the failing change is yours to finish: fix the first error,
then re-run the gate from the top. Do not fix errors in bulk across stages; a lint fix routinely
changes what the type checker sees. Otherwise stop at the verdict.

## Rules

- **Never** push with a failing stage because "CI will catch it".
- **Never** disable a check to make the gate green. If a rule is wrong, change it in its config
  file, in its own commit, with a reason.
- A flaky test is a failing test until it is quarantined deliberately and tracked (`flake-register`).
- **A gate run is a read.** Record `git status` before the first stage. Afterwards restore what the
  gate wrote (regenerated files, line-ending churn, caches), but only files that were clean in that
  first status: a file that was already modified holds somebody's work, so name it instead. If a
  stage cannot run without modifying the tree, name the touched files in the verdict.

## Related

- `test-before-commit` - the inner loop, one change at a time. `ci-triage` - a gate already red in CI.
- Practice `ci-gates` (D3) - the CI side of the same contract.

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
node <registry>/scripts/log-run.mjs --skill ci-gate-check --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"ci-gate-check","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
