# A gate is red: classify before acting

Read when any gate fails during Phase 7. Never `--no-verify`, never `--amend`.

| Red because of | Tell | Move |
|---|---|---|
| **your change** | the failure names a file or symbol you touched | fix it before committing |
| **a stale generated file** | the failure names a generated artifact (type stubs, route manifests, codegen) | regenerate it, or delete it and let the build remake it; never hand-edit it |
| **someone else's file** | the failure is in a path you did not touch, **and** it reproduces on a clean export of the base sha (`git archive <sha>` into a scratch dir, run the test there) | run lint and tests on your own paths for a clean signal, commit, report the foreign failure in the commit body and the sweep note; do not touch the foreign source |
| **the checkout itself** | it passes in a clean `git worktree add --detach <sha>` outside the shared tree and fails here | run the gate from that worktree |

- The comparison baseline is a sha, never a branch: a branch moves while you compare.
- "Pre-existing" also has to match the baseline line recorded before the first edit. If that line was
  a scoped run, say so.
- Known-baseline lint warnings are fine. Errors, and new warnings in files you touched, are not.
- A test that scans source text reads your comments too. A comment that quotes the marker string the
  test looks for can turn it red.
- A failing gate is fixed before the next item starts, never stacked.
