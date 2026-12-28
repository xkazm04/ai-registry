# Friend worktree: continue, dependencies, teardown

Read before linking dependencies into the worktree, when a pending branch of this area exists or
`--on` names one, and again before removing links at the end.

## Continue an earlier branch

A **pending** branch (unmerged, last commit under 14 days old) can take this session's work on top,
so the operator merges one branch and not two. Interactive:

```
Continue on worktree-friend-<area>-<hhmmss> (pending, <n> commits, last <date>)? (Enter = continue)
  1. other -> free text
  2. continue on it   <- default
  3. fresh worktree from <base_branch>
```

- Headless continues only with `--on`. When `--on` names a branch that is merged, missing or not
  `worktree-friend-*`, say so once and cut fresh.
- Reuse that branch's worktree (`git worktree list`). If it was removed, re-add it with
  `git worktree add <path> <branch>`, without `-b`. Look at `git status` there first: uncommitted work
  in it belongs to someone, so show it and leave it alone.
- Keep its slug for the ledger, the session note and the report. Its commits since `<base_branch>`
  count as done this session: they are not proposed again, and the scan summary opens with
  `Since last session: <last commit title>`.

## Dependencies

Borrow the main checkout's installed dependencies; do not install again.

- **No workspaces**: link each dependency directory as a junction or symlink. There is often a second
  one, kept by a tools or app package beside the root.
- **Workspaces** (npm, pnpm or yarn `workspaces`): never link the whole directory. Its entries for the
  repo's own packages point at the **main checkout's** sources, so every gate builds and tests main's
  code and passes. Make the worktree's `node_modules` a real directory, link each entry of main's into
  it, then point the repo's own packages (such as `@scope/*`) at the worktree's.
- **Prove it before the baseline gate**: the path printed must be inside the worktree.

  ```bash
  node -p "require('fs').realpathSync('node_modules/@scope/pkg')"
  ```

- Then run the `builder:` gates once and keep the result as the baseline. A red one now is not this
  session's doing; often a dependency directory is still missing.

## Active-runs entry

With an `active_runs_ledger`, append `### friend - <area>` under its `## Active`, in the main
checkout: `Started:`, `Status: started`, `Branch:`, `Worktree:`, `Paths:` (the area's), `Note: /friend
development loop`. At exit, move it to `## Recently completed` as `completed (branch: worktree-<slug>,
commits: <count>, last: <sha>)`.

## Teardown

Remove every link this session made, one at a time: `rmdir` for a junction, `rm` for a symlink. Never
delete recursively: that follows the link and empties the main checkout's directory. Then confirm the
main checkout's dependency directory is intact. The worktree and branch stay. Say in the exit summary
that the app will not run there until the links are back.
