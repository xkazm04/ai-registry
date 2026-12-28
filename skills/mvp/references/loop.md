# `/mvp loop`: milestones toward a ship bar, over many sessions

Read when the invocation is `/mvp loop`, all of it. It has its own state, scorecard and rhythm; of SKILL.md only the hard rules,
the builder rules and the two shared clauses apply too. This was the skill `ship-loop` until 2026-12-28. **Its folder
`.claude/ship-loop/` keeps that name**, so a loop that was under way goes on where it stopped.

One question, run after run: **how close is this app to its ship bar, and what is the highest-impact next batch of work?** Any session can resume the loop. The state files are the single source of truth; this file is the procedure.

**The flow:** BOOT -> GATE -> AUDIT (parallel lenses) -> journey ledger (if journeys are declared) + scorecard -> append-only backlog -> CP0 -> milestones (each: work -> gate -> checkpoint CPn).

**The rule at every fork:** decide reversible work yourself and log it as re-askable; leave existential and product decisions to the user at a checkpoint.

**When the loop ends.** It is finished when the ship bar is met. It is **waiting** when every remaining item needs a decision or an act only the user can make (a key to rotate, a price, a push). Then stop and hand over that list, most blocking first, with what each answer unlocks. Do not invent hygiene work to keep the loop busy.

## Project overlay

Read `.claude/ship-loop/config.md` at the start of every run. It is the only file in that directory a person maintains. **The loop runs with no overlay present**, on the defaults below, and Boot drafts one for the user to confirm at CP0.

| Key (a `## ` section) | Carries | Default when absent |
|---|---|---|
| `Stack` | One-line stack profile; fixes which gate steps and lenses make sense. | Inferred at boot from manifests and scripts. |
| `Cadence` | `milestone` (batch -> gate -> checkpoint), `continuous` (work down the backlog, stop only for blockers and product calls), `per-item`. | `milestone`; asked at CP0. |
| `Ship bar` | What "done" means, in one sentence someone could check. | Asked at CP0. |
| `Gates` | **Ordered** table `step / command / ratchet / when`. The order matters (see Gate). Slow steps last, with their trigger. | From the repo's scripts: typecheck, lint (0 errors), unit tests, build, then e2e if a script exists. |
| `Value journeys` | Optional table `tag / journey / what the loop certifies / owner persona / docs`. Declaring it turns on the ledger and the journey tags. | None: the scorecard alone, with dimension 9 as the value case. |
| `Dimensions` | Renamed or re-pointed dimensions. | The names below. |
| `Conventions` | Repo rules to respect while working: file-size limits, context-map upkeep, framework docs to read first, docs in sync, the parallel-session ledger, theme variants, push policy. | Only this skill's invariants. |
| `Lenses` | Extra or renamed lenses and their dimension. | The default lenses in `references/loop-lenses.md`. |
| `Skill improvement log` | Dated lines from earlier runs. | None. |

Template with examples: `${CLAUDE_SKILL_DIR}/references/loop-overlay.md`. Read it only when drafting or changing the overlay.

## State files (in `.claude/ship-loop/`, repo root)

| File | Contract |
|---|---|
| `config.md` | The overlay. Propose edits at a checkpoint; never rewrite it silently. |
| `state.md` | Current truth: ship bar, ledger, scorecard, milestones, checkpoint history, harness notes. Rewrite freely; keep it to one screen. |
| `backlog.md` | Item table. **Numbering is append-only: never renumber.** Statuses: ☐ todo, ◐ in progress, ☑ done, ✕ cut (with a reason). |
| `journal.md` | Append-only, one line per event. Never edit past lines. |
| `decisions.md` | The user's answers, plus what you decided while they were away (each marked for review). |
| `value-case.md` | Dimension-9 synthesis. With journeys declared it is only a pointer to the ledger. |
| `archive-*/` | Frozen state of previous loops. Read-only. |

Exact shapes: read `${CLAUDE_SKILL_DIR}/references/loop-state-formats.md` before you write one of these files for the first time in a session. Some repos kept this state in a `state/` directory next to a project copy of the skill: on first resume move it to `.claude/ship-loop/` once and journal the move.

## The two axes

**Scorecard.** Nine dimensions, each 🔴/🟡/🟢 with **evidence** (`file:line`, gate output or a lens verdict) and its top gaps as backlog numbers: 1-Build and types, 2-Functional completeness (things actually *produce*, claims match the docs), 3-Tests, 4-Simulated UAT / e2e, 5-Value capture (billing, packaging, install), 6-Security, 7-UX polish, 8-Ops (CI, release, migrations, docs in sync), 9-Value and market. A dimension with no surface in this product (no auth, no billing) is **re-pointed at the product's nearest real trust or value surface** in the overlay, never scored 🟢 by vacancy. Every dimension is a **ratchet**: a green that goes red files a backlog item.

**Journey ledger (only when the overlay declares journeys).** A scorecard alone optimizes hygiene while the product's actual jobs stay red. So `state.md` carries one row per journey: 🔴 broken or absent, 🟡 runs but a load-bearing step is missing, dishonest or manual, 🟢 runs end to end, evidence-backed and tested. Each row states what the journey can and cannot do today and names the *next slice*, the smallest change that moves the light. Every backlog item carries one journey tag or `hyg` (hygiene), and **a milestone is the next slice of one journey**; hygiene items are picked when they block a slice or when the gate is red. Declaring journeys on a running loop means one tagging pass over the existing backlog at the next resume, journaled.

## Phases

### Boot (`/mvp loop boot`, only for a fresh loop)

Read `${CLAUDE_SKILL_DIR}/references/loop-lenses.md` first. It holds the boot steps, the lens catalogue, the journey lens and the CP0 questions. In short: archive the old state (never `config.md`), draft the overlay, run the gate once for a baseline, fan out one **read-only** subagent per lens, seed `state.md` and `backlog.md`, then CP0. A `mvp-passport.json` younger than two weeks counts as one more lens: its
blockers enter the backlog first, each after its probe was run again.

### Resume (default)

0. No `state.md` here, in a linked worktree: git ignores it in many repos, so look in the main checkout (`git rev-parse --git-common-dir`, minus `/.git`). Read that copy, never write to it, and say in the journal here where the state came from. None there either: say so and offer `boot`; asked for one item only, rank from the README, the open work list and one walk through the product.
1. Read `state.md`, `backlog.md` and the tail of `journal.md`. Do not re-audit what the scorecard already scores. If many commits have landed since the last journal entry, re-run the gate and premise-check open items before you trust it.
2. Compare with reality before proposing anything: `git status`, and the branch against the default branch. Parallel sessions ship commits outside the loop and leave uncommitted work that is not the loop's.
3. If the repo keeps a parallel-session ledger (overlay `Conventions`), register there.
4. Continue: a milestone in flight, keep executing; a finished one, run its gate; gate green, next checkpoint.

### Checkpoint (CPn, before each milestone)

Present, in this order, on one screen:

1. The ledger delta if any, then the scorecard delta. If no light moved, say so first.
2. The recommended milestone: 3-8 items that form one coherent batch (a journey's next slice, or one theme), each with why it ranks here (frequency x reachability x cost of the failure, not the severity word). **Before a first release, reachability means someone new**: what stops, harms or exposes a person who installs it the documented way today comes before what pays after weeks of use or needs a file only the owner has.
3. **The next items you did not pick**, at least three, each with the reason. A list without its rejects cannot be challenged.
4. Open decisions, one question at a time, each answerable with one key.

**A question deferred twice goes first at the next checkpoint**, with what it blocks, what not deciding costs, and an explicit "accept the risk and drop it" option. A ship bar still unset after two milestones is that question: do not start a third milestone without one, because nothing can be ranked against it.

**When the user does not answer** (or the session has no way to ask): ask once more, then record a provisional pick in `decisions.md`, the least destructive option, marked for re-asking. While they are away, make no boot-path or product-call edits and never commit a destructive change on a provisional pick. Boundaries in the repo's own instructions (what only the user pushes, destructive git, external publishing) are **never** crossed on a timeout; they need explicit consent.

Under **continuous** cadence, work down the backlog by impact without asking; stop only for blockers and product decisions.

### Execute (milestone)

- **Premise-check first.** Audits overstate, backlogs go stale, and parallel sessions close items outside the loop. Verify the claim against current code before you change anything, and correct the backlog item if the premise moved.
- **Prove each item.** Name the check that shows it is done, see it fail on the old code, then see it pass. If nothing can fail for this item (a doc, a config), say what you observed instead. The journal line carries this.
- **An item that fills an empty place** first notes what the empty state offers there (a request, a first step) and keeps it until the user no longer needs it.
- **One backlog item is one atomic commit**, small and reversible, with its SHA in `journal.md`. Fan out subagents only over disjoint paths.
- **Never bundle foreign work in progress.** Treat any modified file you did not touch as someone's live work. Commit by path, so that files another session staged cannot slip into your commit:

  ```
  git add <only files git does not track yet>
  git commit -m "<message>" -- <your paths>
  ```

  Never `git add -A`, and never `git reset` a shared index: it drops what other sessions staged. A commit by path takes the whole working copy of each named file, so read `git diff HEAD -- <your paths>` first. If a file also holds someone else's edits, stage only your hunks (`git apply --cached <patch>`), check that `git diff --cached` shows nothing else, and commit without a path. If the index already holds someone else's work, leave the item uncommitted, journal it and tell the user.
- Defer an item whose files are another session's hot area. Mark it in `backlog.md` with the reason; do not fight over files.
- Respect the overlay's conventions.

### Gate (after every milestone; certifies it)

1. Run the overlay's `Gates` in order. Default: typecheck, lint (0 errors; a warning baseline is out of scope unless the overlay says otherwise), unit tests, build, slow e2e last.
2. **Sequential, never concurrent.** Steps that share generated files read an inconsistent tree when they overlap, and CPU contention alone breaks e2e timing. **When the build rewrites generated type files, typecheck after the build completes**; otherwise it reports errors that are not there. A test-only diff may skip the build.
3. A second language touched: its check, lint and the touched modules' tests. Triage full-suite failures into pre-existing and regression; only regressions block.
4. UI touched: e2e **after the suites**. Warm the e2e target after committing, retry once on a settled machine before you diagnose, and verify new surfaces in every theme the overlay lists. A test-only diff may skip e2e; record why. A full UAT run is a backlog item, not a gate step.
5. Overlay convention checks (such as a file-size check on touched files) return zero rows.
6. **Run the gate before any push.** The gate is the overlay's commands; a product feature that happens to be called "gate" is not it.
7. Journal the gate line, mark the milestone in `state.md`, and re-judge the scorecard and the touched journey's light (the journey lens in `references/loop-lenses.md`). A milestone that neither moved nor protected a light says so.

### Wrap (session end)

Update `state.md` and the journal, leave no uncommitted loop work (or journal why), and close your parallel-session entry if the repo keeps one. The next session resumes from files alone.

### Other verbs

- `/mvp loop gate`: run the gate alone, journal it, update dimensions 1 and 3 only.
- `/mvp loop audit`: re-run the lenses without archiving. New findings append as new numbers; a closed finding that reappears is a **regression**, journaled as such.
- `/mvp loop recall`: read the state files and report the trajectory, with no new scan. A light that moved is the headline; then open, closed and regressed counts, decisions still open and how often each was deferred, and the top of the backlog.

## Invariants

- **The user owns product calls.** Ship bar, scope narrowing, hiding or deleting a feature, pricing, positioning, privacy boundaries and security trade-offs are checkpoint questions. Never decide them; only record a provisional pick.
- **Journeys over dimensions** (when declared). A green scorecard with a red ledger is not progress; report the ledger first.
- **Honesty over green.** A gate that passes while the claim is unverified is not done. Every journal line says **code-verified** or **subagent-claimed**.
- **Grounding.** No scorecard cell or finding without evidence. Never fabricate a benchmark, a test result or a "done". A claim about an external system (a bridge, a device, a service) is not done until you observed it there.
- **Items get numbers, numbers never change.** With journeys declared, every item carries its tag.
- **The user pushes**, unless the overlay says otherwise.
