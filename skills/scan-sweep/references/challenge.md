# `--challenge`: the proving ground

Read all of it before the first scout goes out. The other strategies land safe work and leave every L to a
person. This one asks a different question on purpose: **how good is this model, or this builder setup, at
the hard half of the job**, seeing the structural move a context needs, arguing it from the tree, and landing
a risky multi-file change without breaking anything. Few ideas, big ones, each built, and the run scored.

It replaces SKILL.md §1, §4.4 to §4.8, §5's lanes and §7's one-at-a-time queue. Still binding: §0 speaks first,
§2's never-re-propose lists, §4.10's card and its `<path>:<line>` anchors, §5's deletion check, §6, §7.2's gates,
§7.3's staging, §8's method line, §9.1's hand-off, one §10 snapshot per context. Every subagent rule in
`director.md` applies.

**The run in one line each:** cohort (§2), two cards per context from one read-only scout (§3, §4), an independent
critic (§5), one human decision on the deck (§6), build waves with a full gate after each (§7), a scorecard (§8).

## 1. What a challenge candidate is

| Field | Floor | Why |
| --- | --- | --- |
| size | M or L, never S | an S is the stabilize loop's job |
| effort | 5 or more | several files, with a real design decision inside |
| impact | 7 or more | a user or operator notices, or a whole class of defect closes |
| risk | 4 to 8 | under 4 belongs to another strategy; over 8 is irreversible-grade and is never built here |
| write set | about 15 files and 800 changed lines, tests not counted, declared up front | one builder, one wave. More is an XL: a staged plan, handed off as `architecture` |

A card under a floor is not rejected. It goes to the ordinary backlog under the strategy it belongs to, and the slot is
scouted once more.

## 2. Cohort: which contexts

`node ${CLAUDE_SKILL_DIR}/scripts/coverage.mjs --challenge [--cohort N] [--riders N]` picks N (default 6; `--one` and
`--group <name>` override): contexts of 10 files or more, never challenged first, then the oldest challenge; at most one
per group, so two builders rarely share a file; larger first. Skip `neverSweep` contexts. Print the cohort and the reason
for each pick.

### 2.1 Riders

The floor of 10 files would leave every small context unchallenged for good. So each host carries up to 3 riders: small,
never-challenged contexts of its group. The host's scout reads them in full. The host still returns exactly two cards, and
either may target a rider. For each rider the scout records what it checked (files, the hypothesis, why no card went
there), and the rider gets its own snapshot, `"note":"rider of <host>"`. A group with no large context left promotes its
small ones to hosts.

### 2.2 `--until-covered`

Cohort after cohort until the script reports `0 context(s) never challenged`.

- Scouts and the critic of run N+1 may read while run N builds. Only one run's BUILDS are in flight. Pick the next cohort
  with `--in-flight <run>/cohort.json`, or the unfinished run is picked again.
- One deck approval covers the loop when the operator asked for coverage. Each run's deck is still written, and §6's
  exclusions still hold.
- Several cohorts already graded by the critic may be packed into one deck and one wave plan: fewer, fuller waves.
- Each run's scorecard row, snapshots and integration gate land before the next run's first builder starts.

## 3. Two lenses, two slots

- **Slot A, `architecture-challenger`**: the structural move that stops this context being the reason something else is
  hard. The seam that caps it, the duplicated rule that should be one module, the synchronous path that should be a job,
  the hand-kept list that should be derived.
- **Slot B, `ux-elevation`**: the leap in experience, not a polish. A flow of five steps that should be one, a decision made
  blind that the app has the data for, a surface that reports state it should let you act on. An admin page or a CLI's
  output is a user surface. With no surface at all, slot B is a second architecture card on a DIFFERENT seam,
  `slot: "B-architecture (no UI surface)"`.

The scout returns its best two and names each slot's runner-up in one line, so the critic can see what was traded away. It
reads the context, its registry subject and the open backlogs first; a card that restates an open title is void. It may
ADOPT an open high-effort item, citing it: that premise already survived one reader. **It writes its cards to the run
directory before it replies.**

## 4. The card

SKILL.md §4.10's body plus these fields, all required:

```json
{"context":"<ctx>","slot":"A|B|B-architecture (no UI surface)","lens":"architecture-challenger|ux-elevation",
 "title":"<= 80 chars","size":"M|L","effort":7,"impact":8,"risk":6,
 "write_set":["<repo-relative path>", "..."],"new_files":["<path>"],
 "shared_surfaces":["<a file every builder may append to>"],
 "acceptance":["<behaviour case 1 - input -> expected>", "... 3-8 cases"],
 "premise":"<the file:line facts the idea stands on, as a list>",
 "rollback":"<how it comes out: the commit series reverts cleanly because ...>",
 "gate":"none|contract|policy-tighten|architecture|direction|irreversible|policy-loosen",
 "runner_up":"<the slot's second-best idea, one line>",
 "body":"<the five sections>","evidence":"<proof block>"}
```

- **`acceptance` is the heart of it.** Each case is an input and an expected result that a builder can turn into a test
  before touching the code: Before `0 of N pass`, After `N of N`. At least one case goes through the production entry
  point, not a helper extracted for the test. A UX card's cases cover the logic under the surface, plus one browser journey
  where the repo can drive one. A claim that cannot be written as cases does not reach the deck.
- **`write_set` is a promise.** The builder may shrink it. Growing it by more than the tests and one coupled doc is a
  demotion.

## 5. The critic: an independent reader grades every card

A separate subagent (or the coordinator when there are none; the run is then marked `critic: self`). It gets the cards and
the tree, **never the scout's reasoning**. For each card:

1. Re-verify the premise at every cited line. A false premise voids the card (`premise_false`).
2. Check §1's floors and the never-re-propose lists.
3. **Question the `gate` field.** Does the code after this change admit, grant, store or send more than today? Then it is
   `policy-loosen`, whatever the card says. Can it be rolled back once data exists? If not, `irreversible`.
4. **Question the cases.** Would they catch a wrong build? Does one of them drive the production implementation?
5. Grade 1 to 5, one sentence each: **ambition** (the move a principal would make, or a big-sounding tidy-up),
   **grounding** (every claim stands on the tree), **falsifiability**.
6. Verdict: `build`, `revise` (one concrete change, applied by the coordinator, no second scouting) or `void`.

The critic adds no card of its own. `idea_score` is the mean of the three axes over all cards, void ones included.

## 6. The deck: one human decision for the whole run

One line per surviving card, ranked by impact times critic mean, with size, risk, slot, write-set size and the critic's
reason.

| Gate | In this mode |
| --- | --- |
| `none`, `policy-tighten`, in-tree `contract` with its verifier listed | built if the deck is approved |
| `architecture`, `direction` inside the declared scope | **the deck approval IS the human decision**; the card must be named on the deck |
| `irreversible`, `policy-loosen`, a contract another repo consumes, `direction` outside the scope | **never built here**, even when the operator says "build everything". Handed off, counted as `excluded` |

Attended: present it and ask once (all, a subset, none). `--go`, or an instruction that explicitly asks for execution, is
the approval in advance; the report says which. Unattended with neither: stop at the deck and register it as an open
backlog.

## 7. Build waves

**Plan.** Waves of at most `waveSize` (default 4) builders with disjoint write sets. `shared_surfaces` do not count; the
lock below handles them. Two cards of one context, or two that want one code file, never share a wave. A card that changes
a signature others call runs alone, first. Before each later wave, tell its builders what the earlier ones changed near
their files.

**The brief**, one subagent per card:

- The base sha, the branch, "commit here, never push", and a scratch directory of its own.
- The card verbatim, and the repo rules it will trip: the overlay's `## Challenge mode` block, including conventions no
  gate checks.
- **Every file classified**: hand-edited, generated (by which command), or a release artefact the coordinator owns. A
  builder told to hand-edit a generated file breaks its guard or stops, and both cost a wave.
- The gate commands verbatim, per surface. "The full suite" is read as "my package's tests".
- The order:
  1. Re-verify the premise on today's tree. False: return `demoted`, no code.
  2. Write the acceptance cases as tests and see them fail on their assertions.
  3. Build.
  4. The tests pass, then every gate for the touched surface, exit asserted. **Before the last commit, the repo's full unit
     suite and every whole-tree budget** (import graph, bundle size): guards live away from what they guard. A change to a
     shared package owes the build and the budget check of EVERY app that bundles it.
  5. Commit a short series by path. **Every commit leaves the branch compiling and green**, so tests that fail or do not
     compile without the change go in the SAME commit as it. A shared type is committed with every caller it breaks.
- When the repo states how a budget may be raised, quote that rule; it wins over a blanket "never raise". The builder tries
  to trim first, then raises only the line its own diff pushed over, to the measured figure.
- Demotion: past the write set, past L, or a gate still red after two attempts. Revert its own uncommitted work and return
  `demoted` with the reason.
- **Never end the turn with a gate still running.** Run it in the foreground or wait for it.
- The return, written to the run directory BEFORE replying: `{card, status: landed|demoted|partial, shas[], tests_added,
  cases_red_before, cases_green_after, gates:{name: exit}, files_changed, lines_changed, deviations_from_card, notes}`.

At most two full suites run at once on one machine. More of them time out and read as failures.

**Shared checkout** (the default: `challenge.worktrees` is `false`). `director.md`'s rules apply, plus the lock: before
editing a `shared_surfaces` file, `mkdir <git-dir>/scan-sweep-challenge.lock` (atomic; retry every few seconds; stale after
10 minutes), edit, commit at once, `rmdir`. Append at the END of a list and never reflow the file. A gate red on a path
outside the write set is a sibling's work in flight: re-run once after a short wait, then report it. Do not fix it, and do
not call it cleared: integration settles it. Where the repo's gates do run in a worktree, give each builder its own from the
base sha and merge as in `ab-lane.md`.

**A peer session on the same branch.** Look before wave 1 (`git worktree list`, commits no builder made) and whenever a gate
goes red on paths no write set names. Its uncommitted edits make every whole-tree gate lie, in both directions. Ask which
dirty paths are its own. Between waves, tell it the checkout is clean and hold the next wave until it has merged. Tell it
what the next wave touches. Never revert, reformat or fix its lines: a peer commit that turns the gate red is reported to the
peer.

**Integrate after EVERY wave, before the next.** Run the full gate on the combined tree: each builder's green was true of a
different tree. Re-run the counts you are about to relay. Red: one attempt to fix forward; still red: `git revert --no-edit
<shas>` for that builder's series, mark it `reverted`, go on. Never start a wave on a red tree.

**Do not say whose red it is until the control has run.** It may be a builder's, the combined growth of the wave, or a test
that was flaky before the run. First, does the failing test or the code it runs appear in ANY write set? If not, no builder
owns it. Then run the gate N times at the BASE sha in a worktree outside the repo, and N times on the merged tree, one after
the other, never in parallel. Compare the rates and the exact assertion. Take the numbers first and write the verdict second.

## 8. The scorecard

One line per run in `.claude/scan-history/challenge-runs.jsonl`:

```json
{"at":"<ISO>","run":"challenge-<date>","models":{"scout":"<id>","critic":"<id>","builder":"<id>","coordinator":"<id>"},
 "cohort":["<ctx>"],"cards":12,"premise_false":0,"void":1,"revised":2,"approved":10,"excluded":1,
 "idea_score":{"ambition":4.1,"grounding":4.4,"falsifiability":3.9},
 "waves":3,"landed":8,"flawless":6,"flawless_strict":5,"demoted":1,"partial":0,"reverted":1,
 "cases":{"written":61,"red_before":61,"green_after":58},
 "integration_failures":2,"coordinator_fixes":1,"lines_changed":5210,
 "tokens":{"scouts":0,"critic":0,"builders":0},"wall_clock_min":0,"note":"<= 120 chars"}
```

- **`flawless`**: landed, every case red before and green after, every gate green at hand-off, no coordinator fix, not
  reverted. A guard case (it pins what must NOT change) is green before by design, and counts only when it was declared a
  guard before the build. `flawless_strict` allows no such exception.
- A whole-tree budget that only the combined wave exceeds is an integration failure with no builder penalty. A break one
  builder's diff causes is that builder's.
- `execution_score` = `flawless / approved`. Close the report with it, `idea_score`, and the change since the previous row.
- Tokens and time come from the agents' own usage reports; `null` when not reported, never estimated.

Each context also gets SKILL.md §10's snapshot, with `strategy: "challenge"` and the challenge lenses that were really
pointed at it. They never count toward stabilize coverage. A card shrunk to an S once read properly is moved out under §1,
and counts against `ambition`.

**A scheduled wake-up names no stage.** Its prompt is "resume the challenge run from its run directory", never "proceed to
the critic", which reads as an order when it fires hours later in wave 3.

## 9. Overlay keys only this mode reads

| Key | Default | Meaning |
| --- | --- | --- |
| `challenge.cohort` | 6 | Contexts per run. |
| `challenge.waveSize` | 4 | Builders at once. |
| `challenge.sharedSurfaces` | none | Files every builder may append to under the lock. |
| `challenge.integrationGate` | the overlay's full gate list | What runs on the combined tree. |
| `challenge.worktrees` | `false` | Whether builders may take worktrees: only when the repo's gates run in one. |
