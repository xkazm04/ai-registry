---
name: friend
description: "Steady product momentum in ONE area of a codebase. Each cycle proposes 5 ranked directions a user of the product would notice, each with its files, its outcome and a check that fails today; builds the picked one in a worktree as atomic commits; reports; proposes 5 more. Directions are seeded from the area's registry deviations, filtered by what was already refused, and shaped by which earlier friend branches got merged. Use when the operator wants to keep adding UX or product value to one corner with the least typing, or headless: /friend <area> [goal] [--verify] [--pick N|auto|all|N,M] [--cycles N] [--on <branch>]. Not for defects or cleanup (explorer for one area, scan-sweep for all), behavior-preserving refactors (scan-sweep --maintain), new capability across contexts (scan-sweep --develop), or multi-area arcs with builders and review gates (perfect)."
argument-hint: "[area] [goal] [--verify] [--pick N|auto|all|N,M] [--cycles N] [--on <branch>]"
category: workflow
memory: vault
contexts: tracked
version: 1.10.1
model: sonnet
---
# Friend

One area, one direction per cycle: evidence -> 5 directions -> pick -> build in a worktree -> report
-> 5 more. One session, no builder fleet. Directions are product work a user would notice; the branch
is left for the operator to merge, and what they merged is what the next session learns from.

**Pick it when** the goal is new or better product in one area, one direction at a time. Defects,
cleanup, dead code or test-only work: `/explorer` (one area) or `/scan-sweep`. Refactors that keep
behavior: `/scan-sweep --maintain`. New capability across many contexts: `/scan-sweep --develop`. A direction that
outgrows one area **graduates** to `/perfect`.

## Project overlay

Everything a repo *is* lives in **`.claude/friend/config.md` in the consuming repo** (tracked). The
loop runs with no overlay; say `overlay: defaults` once. Scalars: `product`, `stack`, `vault`,
`vault_subdir`, `base_branch`, `worktree_dir`, `active_runs_ledger`, `context_taxonomy`,
`context_outbox`, `verify_url`, `locale_count`, `commit_types`. Sections: `## Areas`, `## Gates`,
`## Contracts`, `## Repo law`, `## Codegen`, `## Docs`, `## Verified mode`, `## Context sources`,
`## Direction taste`, `## Skill improvement log`. Read `${CLAUDE_SKILL_DIR}/references/overlay.md` when
a key you need is missing or when writing one. Never paste one repo's overlay into this file.

## Input

| Argument | Effect |
|---|---|
| `area` (first bare word) | an `## Areas` row, or a hint: path fragment, keyword, context id |
| `goal` (other bare words) | a prior over the 5 directions, never a replacement for them; `surprise` = one bolder option, no scan summary |
| `--verify` | verified mode; needs `verify_url`, else say so once and go on with checklists |
| `--pick N` / `auto` | take menu option N (2-6), or the top-ranked direction, with no prompt |
| `--pick all` / `N,M` | run several directions of one menu, one cycle each |
| `--cycles N` | stop cleanly after cycle N |
| `--on <branch>` | continue that `worktree-friend-*` branch instead of cutting a fresh one |

- **Unanswered inputs are asked in ONE prompt**, each a numbered menu whose default is Enter: area
  (default: pick for me), goal (default: scan and propose), and verify when `verify_url` is set
  (default: no). Pick for me = the area with the oldest visit in `Friend/coverage.md`, then the higher
  `Kept/shipped`; with no coverage, round-robin over the areas.
- **`--pick` makes the run headless**: nothing is ever asked, and every prompt takes its default unless
  a headless one is stated. `--pick` alone implies `--cycles 1`; a multi-pick implies the number
  picked. An unattended loop is never unbounded.
- The menu has no exit option. The loop ends at `--cycles`, on a stop word (`stop`, `done`, `bye`,
  `quit`, `exit`), on an interrupt, or when the context window forces a wrap. Each runs Phase 6.

## Phase 0: Setup

1. **Vault** = the first `vault` candidate that exists, else `<repo>/.friend/` (git-ignore it when a
   parallel session shares the branch). Create nothing yet: a session that runs no cycle leaves the
   vault untouched. `Friend/` below means `$VAULT/<vault_subdir>/`.
2. **Learn from merges.** Read `${CLAUDE_SKILL_DIR}/references/evidence.md`, then judge this area's
   earlier friend branches:

   ```bash
   git branch --list "worktree-friend-*" --format="%(refname:short) %(committerdate:short)"
   git branch --merged <base_branch> --list "worktree-friend-*"
   ```

   **Shipped** shapes weigh up, **soft-rejected** titles (unmerged for 14 days, or deleted without
   shipping) are skipped this session, **pending** ones carry no verdict. Nobody has to answer a
   question for this signal to exist.
3. **Collision.** An active-runs entry under 2 hours old whose paths overlap (with no ledger, `git
   worktree list` and `git status`): show it and ask proceed / switch area / abort, default proceed.
   Headless: print the line and proceed; the worktree isolates.
4. **Worktree.** Always name the base branch, or it branches from whatever the main checkout has out:

   ```bash
   SLUG="friend-<area>-$(date +%H%M%S)"
   git worktree add "<worktree_dir>/$SLUG" -b "worktree-$SLUG" <base_branch>
   ```

   Read `${CLAUDE_SKILL_DIR}/references/worktree.md` before you link dependencies into it, when step 2
   found a pending branch of this area, or with `--on`. The trap it covers: in a workspace repo a
   linked `node_modules` makes every gate test the **main checkout's** code and pass. The whole loop
   runs inside the worktree. With an `active_runs_ledger`, register there.
5. **Area -> paths -> contexts.** Paths come from the `## Areas` row, else from top-level source
   directories (say so). Contexts in scope are the `contexts[]` of `.ai/registry-map.json` with a path
   under them.
6. **Verified mode** (`--verify`, a yes to the question, or `verify on` typed later): read
   `${CLAUDE_SKILL_DIR}/references/verified.md` and boot the instance.

## Phase 1: Evidence, then scan

**1a. Read once per session, before proposing.** Skip what is absent. Matching rules and match keys
are in `evidence.md`.

- **Repo law**: `## Repo law` and the rules file it names, `## Gates`, `## Codegen`, `## Docs`.
- **The `## Knowledge sync` read**, here and not at the end: a standard read after the menu shapes
  nothing on it.
- **Registry deviations**: pairs with `state: "deviation"` in scope. **Filter by the rejection set
  first, then rank and keep 5.** Choose each one's technique from the subject's golden path.
- **The rejection set**: the directions ledger, `Friend/passes.md`, `$VAULT/Explorer/passes.md`, the
  scan-sweep backlog digest, `/perfect`'s rejected directions, step 2's soft rejects. All of these
  are read-only here.
- **Taste**: `$VAULT/Patterns/friend-preferences.md` (hard constraints), `## Direction taste`,
  shipped shapes, the last 3 `$VAULT/Lessons/*-friend.md`, `$VAULT/Architect/strong-patterns.md`.

Gitignored evidence is read from, and the consults line and run log are written to, the **main
checkout**; a fresh worktree does not have those files. Log the consult before the first commit.

**1b. Scan**, about 20-40 files, weighted to UI surfaces, deviation evidence and recent work.

- What moves: `git log --since="14 days ago" --name-only --format= -- <area-paths> | sort | uniq -c |
  sort -rn | head`. Never sort by mtime: a fresh worktree stamps every file with the checkout time.
- The area's entry points, its TODOs, and every kept deviation's `file:line`, confirmed to still hold.
- **The tests that pin the area from outside it.** Start from `## Contracts`, then grep the browser
  tours, smoke, evidence and golden suites outside the area for its entry points, screen names and
  view fields. Each assertion is a **contract**. These break only at the integration gate, so hold
  the list all session.

## Phase 2: Propose 5

```
N. <verb-led title, 3-6 words>  (S | M | L)
   What:      <the concrete UX or product change>
   Why:       <what the user can see or do afterwards>
   Files:     <the actual files>
   Done when: <one observable check that fails today>
   Standard:  <subject>/<technique> | none
```

A direction with no files, no outcome, no `Done when` or no standard line is malformed: rework or drop
it. **Confirm in the code that each `Done when` fails now.** One that already passes has landed, however
open its backlog row looks: drop it.

- **User-visible product only.** Not cleanup, dead code, test-only, a dependency bump, a refactor, or
  restyling with no payoff.
- **Best first.** Rank by user-visible value per hour, so Enter takes the strongest. Under the menu, one
  `Left out:` line names up to three candidates you dropped, and why.
- **One slot for a registry deviation** whose fix changes what a user sees or can do; the golden-path
  technique is the fix shape. An internal one belongs to `/scan-sweep` or `/conform`. None qualifies:
  fill the slot normally and print `standard slot: empty - <reason>`.
- **Mix**: 1 small (<1h), 2 medium (1-3h), 2 stretch (a vertical slice in one cycle, ordered commits:
  data, API, UI, states). `surprise` swaps the small for a stretch; a user who keeps choosing small
  gets 2 small, 2 medium, 1 stretch. Split into stages only when a person must look midway.
- **Deepen before adding**: at most 1 of 5 is a net-new surface (tab, rail, page-level panel).
- **Keep the contracts.** Add beside what a test asserts (a new field goes next to a compared object,
  not inside it). A direction that must change one says so in `What:` and trips Phase 3.
- **Never re-propose a rejection.** The same file at a new angle may return, marked `(previously
  passed; resurfacing because <reason>)`, but never for a declined ledger row or a hard reject. Count
  what was dropped. Nothing run or rejected this session returns; a title a person skipped twice stops. When no person
  chose (`auto`, `--pick`, nobody there), a title left behind was not refused: it stays in the pool.
- **Too big for one cycle in one area** (many contexts, a rippling schema break, days, a review gate):
  one slot may read `N. <title> - graduate to /perfect` with `What:` and `Why big:`. Picked, it is
  recorded in the session note and handed over (`/perfect propose`), never built here.

```
Area: <area>  Worktree: <slug>  Cycle: <n>[/<cycles>]
Evidence: <d> deviations in scope, standard slot <subject/technique | empty>; <r> prior rejections loaded, <f> filtered; friend branches <s>/<j> shipped

<two sentences: what is here, what has been moving; from cycle 2, the last commit and its files>

Next? (pick a number - Enter = 2)
  1. other -> describe a direction in free text
  2-6. <the five directions, best first>
  7. refresh - rescan and propose 5 new directions
  8. all - run 2-6 back to back (or type several numbers: 2 4 5)
```

Headless prints the same block, then its pick instead of waiting. **`--pick auto`** takes the
top-ranked direction Phase 3 would not trip; ties go to the standards slot, then to a shape that
shipped before. It prints `auto-pick: <N> <title> - <why this beats the other four>`.
**Several picks**: read `${CLAUDE_SKILL_DIR}/references/multi-pick.md` before starting the first.

## Phase 3: Risk gate

Judge silently whether the pick touches: schema, migration or table shape; a public command, API
contract or generated binding; behavior a contract test asserts; credentials or encrypted fields;
another area; more than 50 deleted lines in one file, or a removed module; an active scheduler, runner
or cron path; a production-only path nobody can check locally.

- **Not tripped**: build at once. Routine product work never asks.
- **Tripped**: one sentence on the risk, one on the safer shape, then proceed (default) / narrower /
  skip / other.
- **Tripped, headless**: never build it. Print `blocked: risk gate - <reason>` and move on.

## Phase 4: Build

`## Repo law` is binding. Four obligations get missed:

- **Reuse before building**: the component catalogue, else a grep of the shared directory.
- **Every locale in the same commit** when `locale_count` is above 1. A changed string catalogue always
  runs codegen (the `## Codegen` entry, else the generators the typecheck depends on), and the output
  goes in the same commit. Never hand-edit a generated tree.
- **The doc `## Docs` maps** to this area, in the same commit.
- **A standards-backed direction** follows the technique as written; the standard is not lowered to fit.

Then, in order: review your own diff for empty, error and null states, races, hardcoded strings, and
files this direction did not need (for a vertical slice, one independent review subagent on the diff);
run the `builder:` gates for what was touched, plus any test the direction changed, reading lint
**against the baseline**; and check `Done when`. A failure is fixed in this cycle, never carried over.

**Commit** one logical step at a time, each compiling and lint-clean, with never more than 30 minutes
uncommitted. Read the commit-msg hook first. Type from `commit_types` (default `feat`, `polish`);
reaching for `fix` or `refactor` means the direction was not product work, except in the standards
slot. End with `Co-Authored-By:` naming the model actually running. Stage by path, never `-A`, `.` or
`-u`, and read `git diff --cached --stat` before each commit; `git restore --staged` what you did not
write. Never `--no-verify`, never `--no-gpg-sign`.

## Phase 5: Report, then the next 5

```
OK <direction title>  (cycle <n>[/<cycles>])
  Commits: <first-sha>..<last-sha>  (<count>)  -  Files: <N>  -  +<a>/-<b>
  Did:       <one sentence, behavior first>
  Done when: <the check> -> <before> / <after>  |  not observed, see To verify
  Standard:  <subject>/<technique> | none
  Checks:    <each gate that ran, with its result>
  Worktree:  <worktree_dir>/<slug>/   Branch: worktree-<slug>
  To verify: <exact clicks and inputs -> expected result>
```

**A user-visible change is never called done on a typecheck.** Either its `Done when` was observed (a
test, or the running app in verified mode), or the report carries `To verify:`. Then print the Phase 2
block again with 5 new directions, unless `--cycles` is reached.

## Phase 6: Exit and learn

Templates are in `${CLAUDE_SKILL_DIR}/references/exit-templates.md`; vault file headers in
`${CLAUDE_SKILL_DIR}/references/learning.md`. Read both before the first vault write.

1. **Stabilize.** Drop an interrupted cycle's uncommitted work instead of committing it broken:
   restore the files this cycle changed and delete the ones it made, **by path**. Interactive asks
   first; headless does it and says so. Remove the dependency links as `worktree.md` says, one by one,
   never with a recursive delete, which follows a link into the main checkout.
2. **Ask why, once, only when a person is there**, for the directions not picked. Only a stated refusal
   is a hard reject and goes to `passes.md`; headless records unpicked directions as soft skips.
3. **Write** the session note, the lesson, and the area's `coverage.md` row with `Kept/shipped` from
   Phase 0. Every session that ran a cycle writes the row, headless included.
4. **Offer a pattern promotion** for an observation seen in 3 or more sessions. A person confirms it;
   headless only names it.
5. **Exit summary.** Never merge, never delete the worktree or the branch: the merge is the operator's,
   and it is the signal the next session reads.
6. When the overlay sets `context_outbox`, read `${CLAUDE_SKILL_DIR}/references/context-coverage.md` and
   append one node per context worked on. Otherwise skip silently.

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"friend@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill friend --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"friend","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
