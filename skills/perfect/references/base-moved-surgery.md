# Exception path — surgery for a base branch that moves under you

Read this when a file you must commit carries another session's uncommitted edit, when the base conflicts
with the wave, or after any isolated-index commit. Otherwise the one-branch wave needs none of it.

- **Union-merge discipline:** both-append conflicts are usually safe to keep-both — but only when each
  side is a complete declaration. NEVER blind-union hunks whose sides end mid-function (a glued
  function and a swallowed closing brace turned master red for two picks). Read every seam.
- **Concurrent-session DIRTY files:** never stash, never wait — commit *around* them.
  (a) Dirty generated/append file (a locale file, a barrel): stage `HEAD + your changes` straight into
  the index (`git hash-object -w` + `git update-index --cacheinfo`) and write
  `their-working-copy + your changes` to disk — their uncommitted work stays theirs, and their later
  commit can't revert your change.
  (b) Dirty source file: same index trick, content built by `git merge-file` (base=branch-fork,
  ours=HEAD, theirs=branch), plus a second merge-file for the working copy.
  (c) After re-applying another session's delta, **diff the result against the captured patch and
  require an exact match** — a reverted value edit leaves both a clean `git status` and a
  grep-for-the-key satisfied.
- **After an isolated-index commit** (`GIT_INDEX_FILE` seeded by `git read-tree HEAD`): check that its
  parent is the commit you expected and that `git show --stat` lists only your files. Two such commits
  racing in one tree have reverted a sibling. The SHARED index is now stale: `git status` shows phantom
  `MM` and `D` rows and `git diff HEAD` reports new files as deleted. Never read that as loss; verify with
  `git show`. Reset your own paths only (`git reset -- <paths>`), and only after `git diff --cached
  --name-status` shows nothing of a sibling's on them.
- **Branch against base is a three-dot diff.** After a squash merge neither form answers "did this land":
  grep for a signature symbol.
- **Shared append-files** (registry tables, barrel exports, generated name lists, generated locale
  artifacts): never wholesale-`checkout` a branch's version across sequential operations — it clobbers
  earlier ones' registrations and the typecheck catches it too late. Patch-union
  (`git diff branch~..branch -- file | git apply --3way`) or regenerate from source, always.
- **Regenerate generated files at merge conflicts** rather than taking either side. Taking either
  side drops one of the two sources; the generator reconciles both.
- **Locale re-application:** don't hand-merge JSON. Re-apply the branch's key **adds/removes**
  programmatically over the base's current locales (flatten base vs branch per locale, set/delete on
  current, write), then run the repo's locale codegen and its locale check gate. Anchor any locale Edit
  on ASCII context — consoles render non-ASCII as `�` without the file being corrupted; the repo's
  encoding check, not the console, is the arbiter.
- **Non-interactive history repair** at quiescence works:
  `GIT_SEQUENCE_EDITOR="sed -i '1s/^pick/reword/'"` + `GIT_EDITOR=<script that writes the fixed message>`.
  Do it before any final SHAs are recorded — every descendant SHA changes. Never from inside a
  still-shared tree; only once every builder has reported.
- **A concurrency precondition is a measurement with a shelf life of minutes.** An approval
  given on "no dirty file is touched" has been false 14 minutes later. Re-measure immediately before the mutating
  command, in both directions — **blocked is a timestamp, not a state**, and so is approved.
- **Slow pre-commit gates** (an LLM-backed hook that takes ~10 minutes on certain paths): run that
  commit `run_in_background`, continue reviewing, and read its output before the next state-changing
  action — never assume it passed.
