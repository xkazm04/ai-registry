---
name: flake-register
description: "Quarantine an intermittently failing test as tracked debt - owner, cause, expiry - instead of deleting it or leaving it to rot. Use before muting or skipping any test, and on a schedule to review the register."
category: testing
memory: project
listing: on
version: 0.5.0
tags: flaky, quarantine, register, debt, review
argument-hint: "[test-id | review]"
---

# Flake register

Deleting a flaky test silences the one thing that saw the problem. Leaving it red trains everyone to
ignore red. The register is the third option: the test is quarantined, and the quarantine is an entry
with an owner, a suspected cause, and an expiry. Debt, not amnesty.

`<test-id>` runs the entry path below; `review` runs the review pass.

## 1. Before you quarantine: is it actually flaky

Three things fail intermittently and only one of them is a flaky test.

- **The test is flaky.** Ordering dependence, shared state between tests, a time or timezone
  assumption, a real sleep, an unawaited async operation.
- **The harness is flaky.** A port collision between parallel workers, a fixture rebuilt when it
  should have been copied, a resource not cleaned up by the previous run, a machine under load.
- **The product is flaky.** A genuine race, a retry that is not idempotent, an ordering assumption in
  real code.

The third is a product defect that a test caught. **Escalate it, do not quarantine it.** Quarantining
a real race keeps the defect and mutes the one thing that would have caught it.

**Count, on one unchanged commit.** Run history on the same code is the first source: how often did
the outcome change, over how many runs? Where history is thin, make some. Run the test about 20 times
alone, then the suite that contains it a few times, with nothing else heavy running, and record both
as failures out of runs:

| alone | in the suite | points at |
| --- | --- | --- |
| fails sometimes | either | timing in the test, or a race in the product: read the code before choosing |
| never fails | fails sometimes | shared state, ordering or parallel workers |
| never fails | never fails | load, or an input that moved: do not quarantine on this evidence |
| always fails | - | broken, not flaky: fix it |

Two failures in a week is not a pattern.

## 2. Choose the form

| form | behaviour | use when |
| --- | --- | --- |
| muted | still runs, result recorded, does not block | almost always |
| skipped | does not run at all | destructive, hangs, or costs real money on failure |

**Default to muted.** A muted test keeps producing the history that will eventually diagnose it; a
skipped one is indistinguishable from a deleted one within a month. Choosing `skipped` requires a
recorded reason.

Most runners have no mute, so muted usually means: excluded from the blocking run by a tag or a list,
and included in a second run that does not block. Name that second run in the entry and check that it
executed the test. A muted test that no job runs is a skipped one.

## 3. The entry

One entry per test, in one file under version control, not in comments scattered through test
sources. Use the register the repo already has (search file names and test config for `flake` and
`quarantine`); otherwise create `docs/flake-register.md`, so the next review finds it.

```
- test: auth/session.spec.ts > refreshes an expired token
  form: muted (runs in job `tests-quarantine`)
  owner: <a person, never a team>
  entered: 2026-08-21
  expires: 2026-09-21
  cause: suspected - test. Shared token fixture not reset between workers.
  evidence: 0 of 20 alone, 3 of 10 in the suite, commit 1a2b3c4; 6 outcome changes in 40 runs on main, 2026-08-07..2026-08-21
```

Every field is required:

- **owner** - a named person. An unowned entry is never reviewed.
- **expires** - what makes this debt. Default 30 days. On expiry it is escalated, never silently
  extended.
- **cause** - which of the three, marked as suspected until confirmed.
- **evidence** - the count with its window and its branch or commit. "It's flaky" is not evidence.

## 4. The review pass

The half that gets skipped, and the half that decides whether the register is a process or a
graveyard. Run it on a cadence. For each entry:

1. **Expired?** Escalate to the owner. Do not extend without a new expiry date and a reason recorded
   on the entry.
2. **Cause confirmed as product?** Move it out of the register into the normal defect track, today.
3. **Stable for a full window?** Release it: unmute, and record what the cause turned out to be.
   **One green run is not a window.** Check that the test really ran in that window.
4. **Fixed?** Remove the entry and record the cause.

Then report the numbers that matter:

```
register: 7 entries (was 5 four weeks ago, trending up)
oldest:   auth/session.spec.ts, 94 days
expired:  2 entries past expiry, owners named: <who>
ceiling:  7 of 10
```

**Age of the oldest entry is more diagnostic than size.** Forty entries none older than a fortnight
is a working process. Six entries with one at fourteen months is a broken one.

**The ceiling.** Set a maximum register size for the repo and treat breaching it as a stop-the-line
event for that suite. Without one the suite quietly stops certifying anything while still being green.

## Rules

- Never delete a flaky test. Quarantine it or fix it.
- Never quarantine as part of making a build green. That needs a human decision, separately, on its
  own merits.
- Never quarantine a suspected product race. Escalate.
- Retries record the original failure. A retry that hides it destroys the only signal this skill
  runs on.

## Related

- `ci-triage` - where a non-reproducing intermittent failure arrives from.
- `test-before-commit` - the loop that keeps new tests from joining the register.
- Knowledge: `test-harness` (flake-lifecycle, isolation-lanes, long-lane-certification),
  `machine-paced-delivery` (proposal-not-push).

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
node <registry>/scripts/log-run.mjs --skill flake-register --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"flake-register","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
