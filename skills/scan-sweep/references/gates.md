# When a gate says no, or cannot say anything

Read when a gate is red on files you did not touch, exits non-zero on a count that FELL, cannot run on this
host, or when the suite itself runs `git`. SKILL.md §7.2 has the rule for the ordinary case. This binds a
coordinator as hard as a builder: a coordinator runs the baseline, the combined gate and the last gate, and
one of those read through a pipe misjudges a whole wave.

## The red is not on your files

1. Get the failing paths and compare them with `git diff --name-only` plus your new files.
2. None are yours: say so in the report. Then verify what you can scope to your own files, and wait for the
   tree to settle before you commit into it. A green whole-tree run under a live sibling proves as little: it
   may depend on their unfinished work.
3. **A shared tree that never settles.** For a TypeScript repo, typecheck your own closure: a scratch tsconfig in
   the OS temp directory that `extends` the repo's by absolute path, with `files` listing your changed files, their
   tests and every consumer, plus the repo's ambient `*.d.ts`. `exclude` does not work for this: excluded files
   come back through imports. Seed a type error once to see that the closure catches it. For another language use
   its narrowest package-level check. Say `closure only` in the commit body.
4. **A warm daemon lies.** A dev server, a watch-mode compiler or an incremental cache can report errors for files
   that are fine, or hold an old result. Re-run cold once before you believe a red that makes no sense.
5. **Timing tests under load are advice.** A test that waits on a clock and fails while other suites run is
   re-run alone before anyone edits code for it.

## The gate is a chain

`check = typecheck && lint && build` with a foreign lint error never ran the build. "The red is not mine" is half
the analysis: run each later stage by itself, assert each, and say which ones passed.

## A ratchet: a count that may not grow

- **It rose on a key you changed**: a breach. Fix it. Never raise a baseline to pass.
- **It fell and the gate exits non-zero** until the baseline is re-recorded: this is a pass for your fix. Read the
  output (`<key> <old> -> <new>`), not only the status. A fall on a key you did not touch is not yours: treat it as
  foreign red.
  1. Commit the fix, its other gates green.
  2. Lower the baseline with the ratchet's own update command, in its OWN commit:
     `chore(<context>): <ratchet> baseline <key> <old> -> <new>`.
  3. Run the ratchet again, exit 0 asserted.
  Under a director, do not lower it: reply `ratchet: <file> <key> <old> -> <new>` (`director.md`).
- **Before a fix that adds to a counted file or key**, measure the headroom (SKILL.md §5, veto 4).
- **Before a rewrite of a scanner or a baseline**, record the counts per key. If all of them move by one factor
  afterwards, the scanned population changed, not the code.

## The gate cannot run here

- Name the gate and the reason, mark the round degraded, and hand its items off naming the gate. A local pass of a
  different gate does not stand in for it.
- **Before a Lane B dispatch**, run each gate the wave's items need once (`ab-lane.md`, "Preflight the gates"). An
  item whose gate cannot run is unmeasurable before a worker is spent on it.
- Never install a toolchain, change a global config or kill another session's process to get a gate running.
  Say what is missing instead.

## Where not to run the gate

Some suites shell out to `git`: hook tests, commit-graph tests, anything that builds a fixture repository. Run from
a checkout with `GIT_DIR` set (every git hook sets it), they write to the REAL repository: branches move, or the
checkout becomes bare. If `git grep -lE "git (init|commit|config|update-ref|reset|worktree)" -- <test globs>` finds
such tests, then:

1. Run whole-suite gates in a detached worktree at the exact commit under test, under a short path outside the repo:
   `git worktree add --detach <temp>/<name> <sha>`. Clear `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE` for the run.
2. Link the dependencies in rather than installing through the link. **Remove the link itself before the worktree**
   (`cmd /c rmdir <worktree>\node_modules` on Windows): `git worktree remove` follows a junction and empties the real
   dependency folder.
3. After any whole-suite run, in the main checkout: `git rev-parse --is-bare-repository` prints `false`, and the
   branch tip is the sha you left it at. A mismatch means stop and tell the operator. Do not repair it with a reset.
4. A gate that verifies a push is run against the commit being pushed, not against the working tree.

## A gate that was green and proves nothing

- It loaded no config for this directory, so markers and exclusions were off: read its header.
- Its filter matched no test: read the count.
- It never opens this file's language or folder: seed one violation in the changed file and see it go red.
- It pins the OLD expression: §7.5, strengthen it in the same commit.
- It matched the prose about the rule: §7.7, strip comments.
