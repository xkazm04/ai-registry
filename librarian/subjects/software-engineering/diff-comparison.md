---
subject: diff-comparison
domain: software-engineering
last_touched: 2026-12-08
---
# diff-comparison

## 2026-09-06 — intake sofka-0906

Added `baseline-species-degradation`. The subject's five-species enumeration
states how a baseline is *chosen* and never what happens when the chosen
species does not exist for a whole class of objects — found by interrogating
the enumeration rather than by a slug match, which put the candidate at
`pair-and-baseline-selection` and would have made it an amendment.

The distinguishing point: unavailability is not random. A declared baseline
exists only where some workflow wrote it down, so it is missing for the
population that adopted a different workflow — usually the larger, later one.
The technique covers the ladder, the label carried in the same value as the
content, scope in the label, the empty result carrying it too, and refusal
naming every failed precondition.

Boundary held: absence enters the ladder, malformed must fail fast
(`optional-dependency-degradation#absent-degrades-malformed-fails-fast`). The
source tree gets this wrong in one arm, which is written up in
`applications/rust--baseline-species-degradation.md` as the divergence.

Not landed: nothing. `pair-and-baseline-selection` and `diff-honesty` were
both read in full and neither needed correcting — the new technique cites both
rather than competing with them.

## 2026-12-08 - /shift, review-checks-plus-model

Added `prove-a-fold-on-what-it-must-keep`, from [[../../sources/2026-12-08-sem]]. The subject covered a
fold that is too weak and reports a false "different". It did not cover a fold that is too strong where
"same" deletes, skips or hides. `invisible-differences` now points there for that case.

Applied to this registry's disk cleanup, which treated every whitespace diff as noise: four edits that
change meaning were classed as deletable, and none is now. No real checkout changed class.

Open: the source's tree hash was read and not run, so its collision is derived from the code.
