# Building the approved items

Read before the first item of Phase 7. When you build every item yourself, one at a time, skip "Before the
first builder starts" and "What every builder's brief says".

## Before the first builder starts

- **Create each builder's worktree yourself, from the run branch:** `git worktree add
  C:/t/<short> -b <item-branch> <run-branch>`. An agent tool's own worktree isolation may branch
  from the session's first commit or from the remote default branch, and then every item needs a
  cherry-pick. If you must use it, the builder's first act is a reset to the run branch.
- **One lane per hot file.** Items that touch the same core file, view model, types file **or
  feature doc** go to one builder in sequence, or wait for the earlier item to land. Parallel
  lanes are for disjoint write sets. When an item needs a hot file only at the end, its builder
  writes the logic and tests in new modules first and wires them in after the other lane merged.
  Moving a helper out of a shared file counts as touching it: tell the other lanes when it lands, or
  two of them extract the same one.
- **Allocate what is counted.** Migration numbers, schema and prompt versions: give each lane its
  range in the brief, and fix the merge order now. The caller owns any version bump that spans
  two lanes.
- **An L item gets a fresh builder.** A builder that reaches one late stops and reports instead of
  starting it.

## Dependencies in a worktree

- In a workspaces repository (npm, pnpm, yarn, Cargo, Go), **never link the whole dependency
  directory** into a worktree. Its entries for the repository's own packages point at the main
  checkout, so the gates test main's code and pass. Make `node_modules` a real directory, link
  each entry of main's into it, then point the workspace packages at the worktree's. Prove it
  before the baseline gate: `node -p "require('fs').realpathSync('node_modules/@scope/pkg')"`.
- **Never create anything inside a dependency directory that is itself a link, and never run the
  package manager's install through such links.** It writes through them and re-points main's own
  packages, with every gate still green. A builder that misses a dependency stops and says so.
- **Give each worktree its own build output directory.** A shared one (a common
  `CARGO_TARGET_DIR`) hides a real compile error behind another lane's stale artefacts.
- Some production builds refuse a linked framework package (a Next build with a linked `next`
  does). Run the browser and performance checks once, on the integration branch, in a worktree
  with a real copy. Until then those checks are "not run", not passed.

## What every builder's brief says

- The item, its anchors, its check, the repository's law, and the constraint that pulls against
  the item. Name the tension and let the builder resolve it.
- When the repository has a golden replay or a census, a digest of its output taken before and
  after: the quickest proof of "no behaviour change" for an item that promises none.
- Do not edit agent instruction or law files (`AGENTS.md`, `CLAUDE.md`, a constitution directory,
  `.claude/rules/`) unless the item names them. If the feature contradicts one, stop and report;
  the caller asks the person.
- Do not install packages. Do not push.
- Report at the end: what you could not finish from inside your write set, defects you found
  outside the item, and any process you started.

## Merging

- Read a lane's diff against its own merge-base, with three dots:
  `git diff <run-branch>...<item-branch>`. Two dots show another lane's merged files as deletions.
- **Run the full gate on the run branch after every merge, even a clean one.** Git merges text,
  not meaning: two lanes add one field with different shapes, or one adds a required field that
  the other's new code does not set. Rerun the item's measured checks too where its change could
  move them.
- After resolving a conflict, run the stack's parser on each resolved file (keeping both sides of
  a hunk that ended in `});` drops one closer), then every suite of the items that own the file.
- A test broken by another item's intended behaviour is changed in its own `test(...)` commit
  that names the item.

## A defect found on the way

A defect that no approved item names is its own `fix(...)` commit, and only when it is small and
provable from the code. Record it in `outcome.md` as found, not as an item, and name it in the
report. Anything larger goes to `backlog.md`.

## Cleanup, in this order

1. Stop every process whose command line or working directory is inside the builder's worktree.
   One that outlives its builder holds the directory open.
2. Remove dependency links without following them. On Windows delete each one non-recursively
   (PowerShell `[IO.Directory]::Delete(path, $false)`); Git Bash `cmd //c rmdir` fails silently.
   A recursive delete must never get the chance to follow a link into main.
3. Remove the worktree, then check with `realpathSync` that main's links still resolve inside
   main.
4. Delete an item branch once `git merge-base --is-ancestor <item-branch> <run-branch>` succeeds,
   with `git branch -D`: plain `-d` compares with the checkout you run it from.

## Shipping - only when the person asks, and only a current branch

Other sessions commit to the base branch during a run of several hours.

1. Merge the base into the run branch in a scratch worktree. Rerun the gate and the measured
   checks there. Then fast-forward the base.
2. The main checkout may hold someone's uncommitted work. Touch only the files the branch also
   changes: save them, fast-forward, then re-apply their diff.
3. In a log other sessions append to (consults, leads), stage only this run's lines.
