---
layer: application
type: application
subject: diff-comparison
technique: prove-a-fold-on-what-it-must-keep
stack: node
status: forged
verified_on: 2026-12-08
verified_against: node@24
applied: code
ab_verdict: better
proof: before-after
---

# A cleanup script that deletes a checkout when its diff is "only whitespace"

This registry's `scripts/hygiene-disk.mjs` removes idle scratch checkouts. A checkout goes when its
commits are landed elsewhere and its uncommitted changes are known noise. Both tests are
comparisons in which "same" deletes, and both folded all whitespace. The tests ran on Node 24 and
git 2.56.

## The uncommitted diff

The rule existed because clones came back dirty by line endings alone. It was written as
`git diff HEAD --quiet --ignore-all-space --ignore-cr-at-eol`, and is now
`git diff HEAD --quiet --ignore-cr-at-eol`. Each row is one uncommitted edit in a throwaway clone,
read from the class the script gives the checkout.

| Edit | Before | After |
|---|---|---|
| Python call moved out of its `if` | delete | keep |
| `", "` changed to `","` in a string | delete | keep |
| YAML key moved out of its parent | delete | keep |
| Two trailing spaces, a hard break in Markdown | delete | keep |
| A real edit | keep | keep |
| CRLF line ends only, four file types, and one staged | delete | delete |

`--ignore-space-at-eol` would also have kept the first three. It was not used: trailing spaces can
carry meaning, and the noise on record was line endings. An existing test had asserted that a
staged trailing-space edit is noise. That assertion encoded the fold, and it now covers a staged
line ending instead.

## The landed commit

A clone's commit counts as landed when its patch id is found in the project's main repository.
`git patch-id --stable` strips whitespace by default, so a local commit that added a call inside an
`if` matched a commit that added the same call outside it. The script now asks for `--verbatim`.

That change alone broke true matches. The script's git helper trims trailing whitespace from all
output, so a patch ending in a blank context line no longer matched its own copy. The patches now
reach git untrimmed, and the test holds one such pair.

## What the narrower folds cost

- The six checkouts in the scratch root got the same class from the old and the new script.
- In six repositories' history since 2026-10-15 (9,771 commits with a patch), 24 patch ids were
  shared by more than one commit. `--verbatim` split none of them, so no real landing would have
  been missed.

Both samples are small, and no lost checkout is on record. The change prevents a rare loss that
could not be undone; it does not fix a frequent one.

## What it cannot do

- A clone that a formatter re-indented now waits for a person.
- A change that adds or removes only the newline at the end of a file still reads as clean, because
  git's line-ending option folds that too.
- Files named as generated are skipped by name before any comparison.
