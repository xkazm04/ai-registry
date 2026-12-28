# Lane B: the A/B wave

Read before you dispatch a wave (`--ab`, `--ab-only`). Lane A builds what is already measured. Lane C
hands a person what only a person owns. Lane B takes the rest: a benefit that is claimed but was never
measured, because the instrument did not exist, the file sat in another context, or the change was too
big to land unread. A worker builds it in isolation, measures both arms with one instrument, and shows
that the instrument can go red. The director merges what measured better and throws the rest away.

## What goes in

Not vetoed, not escalated, not `not-better`, and any of:

| Trigger | Why Lane A could not take it |
| --- | --- |
| `Method: simulation` | Three walked cases are a prediction. The worker's first job is the instrument. |
| `unmeasurable` with a named S or M instrument | The round knew what would decide it and could not afford to build it. |
| `better` by probe, but M with risk 4 or more, or L | True on a sample. The whole change needs its own gate run before it lands. |
| `out-of-scope`: a file outside the round's paths | A worker can own that context; the round could not. |
| In-tree `contract` with no verifier | Letters (a) to (d) in `evidence.md` are the worker's checklist. |
| A carry that lacks its instrument for the second time | Approved twice and unbuilt twice is a wave item. |

**XL never enters.** A change too large to read in one diff is a person's, whatever its figure says.
Neither does a finding two different workers already measured `not-better`.

**Trust.** A merge is the machine landing code on its own measurement, so a card is dispatched only when
its slice reads `lane_a_ok: true`, or when a person accepted it in Approvals. Others go to the hand-off.

**Routing first.** In a loop, an open card whose file belongs to a context the loop has yet to visit is
given to that round as an assigned item. It is ordinary Lane A work there.

### `--ab-only`: reading the pile back

The pile is the register's findings files, plus the cards a person accepted in Approvals. Read those with:

```sh
node <registry>/scripts/personas-door.mjs ideas list --repo <root> --status accepted --limit 50
node <registry>/scripts/personas-door.mjs sql "SELECT id, title, description, evidence, size, lens FROM dev_ideas WHERE id IN ('<id>', ...)"
```

`ideas list` returns ids and titles only; the second call returns the card. Both work with the app down.
Skip a card whose slug `ab.jsonl` already records as `not-better`. For each remaining card, check first that its
Before still holds on today's tree: old cards are often already fixed. That is `already_delivered`, naming
the commit that did it, and not an `fp`.

**An accepted card that corrects the context map** is a hand edit, whatever its text says about a rescan.
Change exactly the approved entries, check the file parses and every path in it exists (use the repo's own
map test where it has one), commit, then `personas-door.mjs contexts sync`.

## Before dispatch

- **Preflight the gates.** Run every gate the wave's items need once on the base tree, exit asserted. A gate that
  cannot run here makes its items unmeasurable before a worker is spent on them. Do not dispatch those. Hand them
  off as Lane B with the `note` FIELD `gate unrunnable on host: <gate> - <reason>` and the operator act that would
  unblock it.
- **A gate that waits is not a gate that cannot run.** A running app may hold a queue or lock the gate joins
  forever. Look for the guard and its documented bypass, and pin it in every prompt from the overlay's `env`.
- **Group by files.** One worker per item, or one per group of items that name the same files, done in order on one
  branch with one commit each. Parallel branches over one file only move the conflict to the director.
- **Know the base.** If the active branch carries another session's uncommitted edits to a file the wave needs,
  the merge will be refused later. That file is veto 3: hold its items.
- Dispatch every group in one message. The cap is `--workers N`, default 4.

## The worker contract

A Sonnet-class subagent (overlay `ab.workerModel` may name another) with the whole card as its spec, in its own worktree
at a short path outside the repo:

```sh
git worktree add <short temp path>/w-<repo>-<slug> -b sweep/<slug>
node -e "require('fs').symlinkSync(require('path').resolve(process.argv[1]), process.argv[2], 'junction')" <base>/node_modules <worktree>/node_modules
```

The second line links dependencies instead of installing them, and runs the same in every shell. **Never run
`npm ci` or `npm install` in that worktree.** `npm ci` deletes `node_modules` first, and through the link that is
the base checkout's: arm A and every other worker's toolchain. A worker that finds it empty reports
`unmeasurable: toolchain` and stops. **Never `git stash`** either: the stash is one list shared by every worktree.

In order, stopping at the first that fails:

1. **Re-measure A.** Take the card's Before on the base tree with the card's own method. It does not reproduce: report
   `fp` and build nothing.
2. **Build the instrument first** when the card is `simulation` or `unmeasurable`. Commit it alone,
   `test(<ctx>): <instrument>`, so it survives if B is thrown. Take Before again at the new rung. If it now reads
   `not-better`, stop with the figure. While the repo is in strict mode this commit is required for every item.
3. **Build B** within the card's size. A third file or a shared surface the card did not name: stop, report `demoted`.
4. **Take the same figure on B**: same instrument, same inputs, same count.
5. **Run the repo's gates**, one run each, exit asserted, never piped. One you could not run did not pass.
6. **Seed the control.** Put the OLD behaviour back in the worktree, run the instrument again, see it go RED on its
   assertion, restore. A change over several surfaces is seeded one surface at a time.
   - It is a re-run, not a memory. Report `control_run: "re-run"`, `control_cmd` and `control_value` (what it printed).
     The step 1 reading is not a control: nothing had shown the instrument can tell A from B. A grep count is re-run on
     the reverted file like any test.
   - **Old behaviour, same signature.** A control that fails because the new symbol is missing (an import or compile
     error, `is not a function`) never ran. Keep the function and restore the old body. Report
     `control_failure: "assertion"`, or honestly `"missing-symbol"` / `"compile"`, which void the control.
   - **When the fix IS a test** (`method: "test-only"`), drift the subject with the test in place: drop the field, rename
     the symbol, add the forbidden import. Before is `drift not caught`, After `drift caught`; report `control_seed`.
   - Check that the seed changed the file before you trust a green.
7. **Commit by path** on the branch, `<type>(<ctx>): <title>`, the type fitting the change (SKILL.md §7.3). The body has the
   lens, both figures, the control's result and the gates' exit codes. Never push. Never `git add -A`.
8. **Return** one JSON object and nothing else:

```json
{"slug":"...","verdict":"better|not-better|unmeasurable|fp|demoted|superseded|partially_superseded","metric":"<what was measured>","unit":"<ms|count|cases|...>",
 "before":"...","after":"...","method":"gate|test-only|probe|experiment","seeded_red":true,"control_run":"re-run|base","control_cmd":"<command run on the reverted tree>","control_value":"<what that re-run printed>","control_failure":"assertion|missing-symbol|compile","control_seed":"<test-only: the drift seeded>","gates":{"typecheck":0,"lint":0,"test":0},
 "base_sha":"<arm A commit>","sha":"...","branch":"sweep/<slug>","size_actual":"S|M|L","files":[...],"superseded_by":"<sibling idea id or sha, superseded / partially_superseded>","superseded_part":"<partially_superseded: what the sibling already did>","remainder":"better|not-better|unmeasurable (partially_superseded only)","note":"<=200 chars"}
```

**Verdicts that need care.** Step 1 runs on the GROUP's branch, after the earlier items' commits.

- `superseded`: an earlier item's commit on that branch already did what this card asks. Name it in `superseded_by`.
  Nothing was built, there is no proof, and it is never an `fp`.
- `partially_superseded`: a sibling did half. Build and measure the remainder like any item; `remainder` carries its own
  verdict and decides the rest.
- `unmeasurable` names the instrument that could not be built, and why. It is the only verdict that goes on to Lane C.

## The director

You dispatch, read and merge. You do not build a B yourself.

1. **Check the base**: `git merge-base <branch> <active branch>` is the commit you dispatched from. A worktree made by the
   harness may start from the remote's default branch instead, and its figures are then about another tree.
2. **Read the diff, not the report.** Exit codes are present. `control_run` is `re-run` with a command you could run
   yourself. The After is something that gate can see. The size did not creep, and only the card's files moved. A void
   control goes back to be re-seeded. A grep verdict without `control_cmd` you re-run on the reverted file yourself.
3. **Merge** a `better` with green gates and `control: red`: `--no-ff`, the message naming the item. Then the overlay's
   `ratchets`, `structuralTests` and `regen`, and a clean `git status --porcelain` (`director.md`, "After every merge").
4. **Remove the worktree, link first**, chained so that a failed unlink stops the removal. `git worktree remove` deletes
   through the link and empties the base checkout's dependencies:

   ```sh
   node -e "require('fs').unlinkSync(process.argv[1])" <worktree>/node_modules && git worktree remove <worktree>
   ```

5. **A red gate**: run it on the active branch without the worker's commits. If it fails identically there, it is that
   branch's red: merge on the worker's own gates, name the red in the message, carry it as a finding. Otherwise never merge
   red. A red or unrunnable gate keeps its branch for a person.
6. **Reject** `not-better` with both figures; delete the branch. **Escalate** `unmeasurable` to Lane C. **Count** `fp` and
   `demoted` (SKILL.md §5, strict mode); keep the branch if something landed on it. `superseded` is not counted.
7. **Post every outcome** once its verdict is final. `outcomeFor` in `scripts/filing.mjs` maps it: `better` to `delivered`
   (commit = the merge), `not-better` and `fp` to `declined`, `unmeasurable` and `demoted` to `blocked`, `superseded` to
   `already_delivered` (commit = the sibling's merge), `partially_superseded` to its remainder's.

   ```
   node ${CLAUDE_SKILL_DIR}/scripts/door.mjs outcome <idea-id> --outcome <o> [--commit <sha>] [--branch <b>] [--note <s>] [--figures <json>] [--choice <json>]
   ```

   With the app down it is queued, exit 0. Exit 1 is a refusal: fix the post, do not repeat it. An item found inside this
   wave has no id yet; `emit.md` §9.1 files it and posts its outcome in one pass.
8. **An open product choice on an approved card is yours**: pick the option that is easier to take back, and record
   `{picked, rejected, why}` in the ab row, in a `Scan-Choice: picked <A>; rejected <B>; why <reason>` trailer on the merge,
   and in `--choice`.
9. Conflicts in append-only ledgers are resolved by union. Never push.

## The ledger

One line per item in `.claude/scan-history/ab.jsonl`. The snapshot's `ab` is summed from it, and the next wave reads it to
avoid dispatching a `not-better` again.

```json
{"at":"<ISO>","scope":"<context>","slug":"<slug>","title":"...","lane":"B","mode":"code|experiment",
 "verdict":"better|not-better|unmeasurable|fp|demoted|superseded|partially_superseded","remainder":"<partially_superseded only>","before":"...","after":"...","seeded_red":true,
 "control_run":"re-run|base","control_cmd":"...","control_value":"...","control_failure":"assertion|missing-symbol|compile","sha":"<merge sha or null>","branch_kept":false,"worker":"<model>",
 "idea_id":"<the app's idea id>","superseded_by":"<superseded only>","choice":{"picked":"...","rejected":"...","why":"..."},"outcome_posted":"y|spooled|n|n/a","note":"<=80 chars"}
```

`outcome_posted` is what the post answered (`posted` is `y`, `spooled` is `spooled`). `n/a` is only for an item found and
rejected inside this wave, which never had a card.

**Every verdict that built something also writes the contract's `proof`** onto its card, through
`proofFromAb(workerReturn, { base_sha })` in `scripts/filing.mjs`, so the two records cannot disagree:

```json
"proof":{"metric":"<worker metric>","method":"gate|probe|experiment","unit":"<worker unit>","before":"<re-measured A>",
         "after":"<B>","verdict":"better|not-better|inconclusive","control":"red|absent","control_value":"<seeded reading>","base_sha":"<arm A>","head_sha":"<worker sha>"}
```

`unmeasurable` becomes `inconclusive`. `fp`, `demoted` and `superseded` write none. `control` is `red` only for a re-run with
its command and its value; a void or remembered control is `absent`, and **a `better` with `control: absent` is not merged**.
Leave out a key the worker did not report.

## The worker prompt (template)

> You are a scan-sweep Lane B worker for `<repo>`. Your worktree is `<path>` on branch `<branch>`; the base tree stays
> untouched. Your spec is the finding card below. Follow the worker contract in `<absolute path to this file>`, steps 1 to 8,
> in order, and stop at the first that fails. Edit only the files the card names, their tests, and generated files the repo
> makes you regenerate. Never run an install in the worktree, never stash, never push.
> Run each gate in its own command, assert its exit code, never pipe it. A count gate that exits 1 because a count FELL is a
> pass: report `ratchet: <file> <key> <old> -> <new>` and leave the baseline alone. A rise is yours to fix.
> Before you commit, put the old behaviour back behind the same signature, re-run the instrument, and return that command
> and its output. If an earlier commit on your branch already did this card's work, report `superseded`, or
> `partially_superseded` with the rest measured. Return exactly one JSON object in the contract's shape.
>
> `<overlay env>`
>
> `<card: body, evidence, size, method, gate, instrument>`
>
> `<repo gates, verbatim, from the overlay>`
