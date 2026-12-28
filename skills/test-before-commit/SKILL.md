---
name: test-before-commit
description: "Prove a change works before it is committed by writing or extending a test that fails first and then passes. Use whenever you change behaviour, fix a bug, or accept AI-generated code. Covers one change and the tests beside it; running the full repository gate before a push is ci-gate-check."
category: testing
memory: project
listing: on
version: 2.6.0
tags: verification, regression, red-green, review
argument-hint: "[change description]"
---

# Test before commit

**A change is not done until something automated would have caught it being wrong.** The proof is a
pair of observed runs: one test, red without the change and green with it.

**Boundary.** This skill owns one change, its test and the tests beside it. `ci-gate-check` owns the
full gate, once, before the push.

## The loop

1. **Name the behaviour.** One sentence, in the caller's words, not the code's:
   "an expired token is rejected with 401", not "checkAuth returns false".
2. **Write the failing test first.** Run it. It must fail, and it must fail for the reason you
   expect: the assertion about the behaviour, not an import error or a typo in the fixture. For a
   bug, write it from the report before reading the buggy code, so it states the requirement and
   not the implementation.
3. **Make it pass** with the smallest change.
4. **Run the neighbours.** The whole file's suite, then the module's. A green new test beside two
   freshly-red old ones is a regression. When the suite is slow, narrow to the module; do not drop
   the step.
5. **Commit test and change together.** A deferred test is a test that never gets written.

**Count what ran.** A name filter that matches no test exits 0 in several runners. The output must
show your test, or a count of at least one, in both the red run and the green one.

**When the code already exists** (generated, or written before the test), get the red run
afterwards. Check the commit before the change out with `git worktree add --detach <short-path>
<commit>`, install its dependencies there, copy in only the new test, and run the same command. Or,
in a checkout nobody else is using, undo the change by hand for one run and put it back; `git diff`
must be the same before and after. A test that passes on both versions asserts nothing.

- Do not use `git stash` for this where another session or worktree may be active: every worktree of
  a repository shares one stash.
- Do not link the dependency folder in from another checkout: removing the worktree can delete the
  original through the link.

**When the repo has no tests**, do not stop at step 4 and do not add a framework nobody asked for.
Use the runtime's built-in runner if it has one, test the boundary you are changing, wire one
command, and report that there were no neighbours to run.

## What the test must assert

- The contract at the boundary a caller uses, the error paths, and the edge that caused the bug.
- An observable result. A test that asserts only on a mock (`expect(mockSave).toHaveBeenCalled()`)
  tests your own wiring; it is the most common fault in generated tests.
- The requirement, not the code. A pass that wrote the bug will write a test that asserts the bug,
  so read each generated assertion against step 1's sentence before trusting it.

## Before the commit

Fill this in and report it, with the evidence on lines 1 and 2:

```
1. the new test fails without the change   yes / no   <the failing assertion>
2. the new test passes with the change     yes / no   <tests run, passed>
3. the module's existing tests pass - or
   every failure among them was proved to
   fail at HEAD without your change        yes / no
4. test and change are in the same commit  yes / no
5. the repo's format and lint gates pass
   on the changed files                    yes / no
6. no existing test was edited to keep it
   green - or the report names the
   behaviour change it accommodates        yes / no
```

Six yeses, or it is not ready.

**Line 3: a pre-existing failure is proved, not asserted.** "It looks unrelated" and "it passed on a
re-run" are not proofs. Check HEAD out into a scratch worktree as above, run the *same* command, and
quote both results. Without that pair, it is your failure.

**Line 5 is the repo's own gates, not your judgement of the diff**: the format check as well as the
linter.

**Line 6 is disclosure, not permission.** Editing an existing test or fixture is sometimes right;
doing it silently never is. The report and the commit body name the behaviour change it
accommodates and why the new behaviour is correct. An edit whose only effect is turning a red test
green is the regression, ratified.

## Rules

- **Never** commit with `.skip`, `.only`, or a commented-out assertion.
- **Never** change an assertion to match new output without first deciding whether the new output is
  correct.
- If a change is genuinely untestable (a config value, a copy string), say so in one line of the
  commit body. The exception should be visible and rare.

## Related

- `ci-gate-check` - runs the full gate before the push. Practice `test-discipline` (D2).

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
node <registry>/scripts/log-run.mjs --skill test-before-commit --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"test-before-commit","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
