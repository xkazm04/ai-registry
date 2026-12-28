# Execute - building approved items into a pack

Read before `run-start --phase execute` (`/lens-scan execute [--proposals a,b] [--base <ref>]`). `<skill>` is the
skill's directory; `store.mjs`, `harness.py` and `control.mjs` below are `<skill>/scripts/<name>`.

An execute builds a **pack**: one branch `pack/<short>-<n>` in one worktree, cut from the **release base**, holding
**one squashed commit per item**, stacked in run order. **A pack never merges into main.** Every item ends `done`
(built, measured, waiting for a person's triage) or `failed` (did not build, broke a gate, or did not move its metric),
each with exact evidence. Nothing is reverted on main, because nothing lands there. A person then triages each item
(`accepted`, `rework`, `descoped`) and a [release](release.md) ships the accepted ones.

**Never** `git stash`, `git add -A` (or `git add .`), a force push, or a checkout, reset or commit in the main working
tree. Everything happens in the pack worktree; stage only the files the item changed, by name.

**Never tune a change silently until it passes**, never edit a test or a gate to make a metric move, and never
widen an item past what was approved: a second change is a new proposal.

## 1. Which items

Without `--proposals`, every `approved` item of the lens. **`--proposals a,b,c`** narrows it: read them with
`store.mjs proposals --ids a,b,c` and record the run as `run-start --phase execute --scope '{"proposals":["a","b","c"]}'`.
In scope are:

- `approved` items;
- **rework** items the list names: the person sent them back. `rework-attempt --id <p> --run <run>` creates the new
  attempt (`approved`, `attempt_of` = p; the old row stays `rework`), and that **new id** is the one built, in this run's
  pack. The person's `triage_note` on the old row is the brief: build what it asks, within the approved item's scope. The
  store refuses a second attempt of one item;
- a **cut-off** item: one left `executing` by a run that is no longer `running` (a killed or crashed session; no running
  execute run's scope names it). [Reconcile it](#6-cut-off-items) before building anything.

Every other id is skipped with a `note` activity saying why (`p-4d5e6f: proposed, not approved`) and named in the report;
an id missing from the output does not exist. Never approve one to make it eligible.

## 2. The base and the pack

**The release base.** `--base <ref>` when the caller passed one. Else the open release's branch: `releases --status draft`
and `releases --status building`; when one exists and `release/<version>` exists (locally or on origin), that branch. Else
the default branch. Record which in the pack and the run's note.

**The pack.** `git fetch`, read the base sha, then
`pack-create --lens <id> --short <SHORT> --base-ref <ref> --base-sha <sha> --run <run>`
-> `{id: k-<short>-<n>, n, branch: pack/<short>-<n>}`. `SHORT` is the lens manifest's `short` (2-4 capitals), else the
first three letters of the id's last segment, upper-cased. Then one worktree,
`git worktree add -b pack/<short>-<n> <dir> <base sha>`, under the
[Lane B worktree doctrine](../../scan-sweep/references/ab-lane.md). It stays after the run, so the person can run it during
triage; `release --finish` removes it once the pack closes.

**`node_modules` in a pack worktree**, the step that has cost runs the most:

- Link it, never install through the link: `npm ci` inside the worktree deletes the base checkout's packages.
- **In a workspace monorepo one link for the whole folder is wrong**: the workspace's own packages then resolve to the
  main checkout, so the typecheck reads main's sources, not the pack's. Create a real `node_modules` folder and link its
  entries one by one, pointing the workspace packages at the pack worktree.
- **Unlink before removing a worktree**: `cmd /c rmdir <worktree>\node_modules` (per entry when linked per entry), then
  `git worktree remove`. On Windows `git worktree remove --force` deletes through the link and empties the base checkout.

**A `target: registry` item** goes into a pack of its own, cut in the **registry checkout** (`$AI_REGISTRY_DIR`, else
`registry.local`, else `../ai-registry`). Refuse with `lens-scan refused: registry checkout has uncommitted changes` while
its `git status --porcelain --untracked-files=no` prints anything (untracked files are other work and never block it). A
fresh registry worktree lacks the gitignored machine file; copy it in when the item's command needs it.

## 3. Before: at the base, for every item

Before any item is applied, re-measure each item's metric in the pack worktree at the base sha, with the method it was
measured with: `measure --run <run> --feature <f> --lens <l> --metric <m> --value <n> --unit <u> --method <m>
--evidence <e> --proposal <p> --phase before --commit-sha <base sha>`. If the Before moved since the proposal, say so in
the commit body; an item already moot is recorded `failed` with `--failure-stage before`. Edit nothing in a worktree while
a gate or a reading runs in it.

- **Design lens** (every design item, whatever its metric's method: a person triages design by looking): shots of the
  item's feature at the base whenever the overlay's `## Harness` can render it, in every theme and size it declares.
  Read [harness.md](harness.md) first. `harness.py --root <pack worktree> --overlay <main
  checkout>/.claude/lens-scan/config.md --run <run> --features <f> --port <free port>` writes under the worktree's
  `.ai/lens-scan/shots/<run>/`; move each PNG and its JSON into the store dir as
  `shots/<run>/<p>-before/<feature>-<theme>-<size>.png`, then `shot --run <run> --feature <f> --path <that path>
  --theme <t> --size <s> --module harness.py --report-file <its json> --proposal <p> --phase before`. The after shots the
  same way, `-after`. When no route or steps reach the state the item changes (a failed read, a stale job), say
  `shots do not show this change` in the report: an identical pair is a regression guard, not evidence.
- **Performance lens**: the overlay's `## Probes` entry, at the base and at the commit
  ([metrics.md](metrics.md#probes)). Run probes alone, with no build, judge or other probe beside them, and read the base
  **twice**: when the two base readings differ by as much as the claimed delta, the verdict is `inconclusive`.

## 4. Each item, in run order

Run order is the `proposals` order: tier, then the stored score high first, unscored last.

0. **Re-check the item** (a cut-off item too, after its landed work is reconciled). Against Propose as SKILL.md reads
   today: an item with a delta at the wrong grain or a metric that no longer exists is not built. Against the code at the
   base: re-read its cited lines and confirm the premise ("the check fails at this step", "the route fits as it is"),
   running the test or command it names. An item that cannot stand is recorded `failed` with `--failure-stage recheck` and
   a `note` activity `re-propose: <why>`.
1. `proposal-update --id <p> --status executing --pack <k>` (a cut-off item is already `executing`: skip it);
   `activity --kind executing`.
2. **Build** the change in the pack worktree, on top of the items before it, judged against the item's `standard` as it
   reads today (the house rule wins where one exists). Place an addition apart from an earlier item's lines when you can,
   so its commit applies alone in step 5. **Run the overlay's `## Gates` there, every command verbatim and in its stated
   conditions** (a gate "required whenever the pack touches X" runs when it does), and keep each exit code for the proof:
   `gates: {"<command>": <exit>}`. Only when the overlay has no `## Gates` are the `.ai/manifest.yaml` capabilities'
   commands the gates. With neither, record `activity --kind error --text "no gates declared"` once, write `gates: {}` in
   every proof and say `build gate not run` in the run's note: such items never reach the machine's accept.
3. **Did not build, or broke a gate**: not committed. Discard its changes (`git restore --staged --worktree -- <its
   files>`, delete the files it created), so the next item stacks on a green head. Then `proposal-update --id <p> --status
   failed --run <run> --failure-stage build|gate --failure-reason "<why, in one sentence>" --failure-evidence "<the failing
   command> -> <its first failing line>"`, with no sha. **Every move to `failed` carries its failure**: the store refuses one
   without it (stages `recheck`, `before`, `build`, `gate`, `after`) and shows it on the item. A design call the build ran
   into is the reason, said as the call to make.
4. **Built and green**: one commit, the item's files staged by name:
   ```
   <type>(<ctx>): <title>

   <what changed and why; the Before if it moved since the proposal>

   Lens-Item: p-<id>
   Lens-Pack: k-<short>-<n>
   <attribution lines, as the repo's rule says>
   ```
   `<type>` is `fix`, `feat` or `refactor` as the change is, `<ctx>` the feature's context.
5. **After, isolated per item**: the same method as before, on the base with **only this item's commit** applied. A
   scratch worktree `git worktree add --detach <scratch> <base sha>`, then `git -C <scratch> cherry-pick --no-commit <sha>`;
   record with `--proposal <p> --phase after --commit-sha <sha>` (shots and probes as in section 3); remove the scratch
   worktree after, link first. For the first item of a pack the pack commit is that state already; read it there. When the
   commit does not apply on the base alone, read the after at its pack commit and write **`stacked: true`** in its proof;
   say so in the report and in the run's note. An isolated after writes `stacked: false`. A stacked after mixes earlier
   items' effect into this delta, so the machine never accepts one.
6. **Record it.** Moved its metric in the expected direction: `proposal-update --id <p> --status done --after-value <n>
   --commit-sha <sha> --result-sha <sha> --pack <k>`, with a `committed` activity. Did not move it: the same with `--status
   failed --run <run> --failure-stage after --failure-reason "<metric> <before> -> <after>: <why>" --failure-evidence "<the
   after reading's evidence>"`. **That commit stays on the pack**, so the person can look and still accept it with a note.
   **A `work-item` has no metric** (an imported ticket, a sweep finding): it is `done` when the acceptance criteria in its
   body are met and the gates are green at its commit, `failed` otherwise, with no `--after-value`; name in the `committed`
   activity which criteria you checked and how.
7. **Write the proof** (next section) for every item with a metric and a commit, `done` or `failed` at step 6. A step 0 or
   3 failure has no after and so no proof; its `failure` is its record.

The store's current numbers (`latest`, `gaps`) ignore `after` readings, because a pack is not main; a feature's numbers
move when a release ships and re-measures it.

## 5. The proof and its red control

`store.mjs proof --id <p> --json <file>` with `{metric, method, unit, before, after, verdict, control, control_value,
base_sha, head_sha, gates, stacked}`. The store refuses numbers that are not the item's recorded `before`/`after` rows, two
rows recorded with different methods, or a `method` that is not theirs.

**The method is the instrument that produced the number.** A before and after read by running a command (a test file, a
check or drive script, the steps script, `footprint.mjs`) are recorded `method: static` with the command verbatim as
evidence, even under a lens whose field declares `judgement`. Only a reader's count stays `judgement`.

**`verdict`** follows the metric's Better column: `better` moved that way (any amount for a count; outside the probe's
spread for a probe), `not-better` did not, `inconclusive` when the method cannot tell.

**The red control** shows the instrument would have noticed the defect:

| Method | Control | Written |
| --- | --- | --- |
| `static`, `harness` | **a step, not an option.** In a scratch worktree at the item's commit (`git worktree add --detach <scratch> <sha>`; remove it after, link first), re-seed the defect: reverse-apply the item's own diff (`git -C <scratch> diff <base>..<sha> -- <its files> \| git -C <scratch> apply -R`), or point the instrument at a known-bad fixture. Run the **same** command; it must read on the before side of the after | `control: red`, `control_value: <that reading>`, and `activity --kind note --text "control p-<id>: <command> -> <reading>"`. Reads the after instead: `control: absent`, and why in the commit body. The store answers an `absent` here with `control_owed` |
| `probe`, `judgement` | none exists: a probe's samples have no trustworthy re-seeded twin, and a reader's count is not an instrument | always `absent`; the item waits for a person's triage |
| `test` (proof only) | the item's own new or extended test, below | `method: test`, `control: red` |

**An item whose diff adds or extends tests proves itself with `method: test`**, whatever method its count was read with
(the rows keep `judgement` or `static`; the store refuses a `test` proof over `probe` or `harness` rows):

```
node <skill>/scripts/control.mjs classify --repo <pack worktree> --base <base sha> --sha <sha>
node <skill>/scripts/control.mjs run --repo <pack worktree> --sha <sha> --test "<the new test's command>" --revert-production --base <base sha>
node <skill>/scripts/control.mjs run --repo <pack worktree> --sha <sha> --test "<command>" --patch <file>
```

`classify` says whether the diff holds a test file and which production files it has. `run` needs the worktree at the
item's commit and clean. `--revert-production` is for an item that also changed the production line; `--patch` is a diff that
drifts the guarded line, for a test-only item (drop the check, loosen the rule, flip the status). It proves the test green
unmutated, requires a non-zero exit **with an assertion line** when mutated (a crash or import error is not red), then undoes
the mutation. Exit 0: merge its `proof_fields` whole into the proof (the store refuses a `test` proof without them) and write the `control p-<id>:` note. Exit 1: its `why` goes in
the commit body and the proof keeps the count's own method with `control: absent`.

**A secondary reading** credits what the metric's grain cannot: an item that repaired its own instrument reads `not-better`
on its metric while the checks that run went from 0 to 28. Record the second count as readings of its own (`measure --metric
checksRun --proposal <p> --phase before|after`, same instrument) and name it: `secondary: [{metric, unit, before, after,
better: up|down}]`. It never changes the proof's `verdict` or the item's status, and the machine never accepts on it; a
person may, and the accept's note names it.

**What the machine may accept** without a person: `better`, control `red`, `gates` recorded and all 0, `stacked` not true,
in a slice the store puts at L2 ([driving.md](driving.md#the-trust-ladder)). Everything else waits. Re-measuring an accepted
or released item later and writing its proof `not-better` demotes its slice (the store does it).

## 6. Cut-off items

The item's pack is its `pack_id` (`packs`); look for its commit by trailer, `git log pack/<short>-<n> --grep "Lens-Item:
p-<id>"`, and at the pack's worktree (`git worktree list`). Committed: skip the build, measure the after at that commit if no
after row exists, and record as in step 6. Half-built in the worktree: discard the uncommitted change and build it again on
its pack's head. Nothing: build it. Never move it back to `approved`. A cut-off item is finished in its own pack (while that
pack is `open`); new items go into this run's pack.

## 7. Report

Name the pack (id, branch, base ref and sha) and, per item: `done` or `failed` (with its `failure`: stage, reason,
evidence); its commit or "no commit"; `before -> after unit` and whether the after is stacked; its proof (`verdict`,
`control`, and `secondary: <metric> <before> -> <after> (<verdict>)` when there is one); the gates it ran with their exit
codes, or `build gate not run`. Never say an item "landed" or "merged": nothing of a pack reaches main until a release.
