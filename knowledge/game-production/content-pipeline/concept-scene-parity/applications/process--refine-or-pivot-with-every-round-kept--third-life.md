---
layer: application
type: application
subject: concept-scene-parity
technique: refine-or-pivot-with-every-round-kept
stack: process
status: forged
verified_on: 2026-11-30
---

# A look loop that keeps the better round and sends back a pair of strips, without a pivot verdict

third-life builds small games with an LLM builder and judges each milestone's look with an
LLM critic over rendered captures and motion strips. When the critic says the look is not
good enough, the milestone's packages get revise rounds. The contract for that loop is a
prose specification; the quality findings that shaped it are kept in a separate quality
document. Read at third-life `e80533f40` on 2026-11-30; every anchor below was re-opened at
that commit. This is a process application.

## Keep every round, and branch from the better one: conforms

Rounds are bounded and the pack is snapshotted before each one:

contracts/JOB.md:361 "verdict gives the milestone's packages a revise round with the critic's notes; at most 2 rounds."

contracts/JOB.md:362 "Before each round the Foreman snapshots the pack."

After a round the critic compares the new captures with the previous ones and the loop keeps
the better version, restoring the snapshot when the earlier one wins:

contracts/JOB.md:365 "the Foreman restores the snapshot. A new version the critic scores ok is kept without"

Each round's version, its images and its verdict are kept in their own folder, so a round is
never overwritten by the next:

contracts/JOB.md:368 "each revise round k snapshots to"

And the loop never ends a series by passing it on exhaustion; it stops for a person:

contracts/JOB.md:373 "Quality is never auto-passed."

That is the technique's keep-every-round and branch-from-the-best, with one narrowing: the
compare is between the new round and the kept one, so the current best is implicit in what
was kept rather than named in the record. With two rounds that is enough; with more rounds a
named current-best field would let a reader see which round the series ended on without
replaying the kept decisions.

## Two kinds of not yet: falls short

The critic's verdict is ok or not ok, with notes. Every not-ok round is a refine round: the
same packages, the same approach, the critic's notes as the brief. The critic has no way to
say the approach cannot get there. After round two, the only options are a person's accept
or another round with a note:

contracts/JOB.md:375 "`accept` continues as if ok. `retry` runs one more"

A person can redirect the build through that note, and the reviewer can call stop by not
retrying, so the cap on refine rounds is honest. What is missing is the reviewer's pivot
verdict before the person is asked. The project's own record shows the moment one was owed:
after the build copied the reference game's contact numbers row for row, the look still read
short of it.

docs/GAME-QUALITY.md:495 "contact numbers row for row and still read short of it, so the gap is in how the numbers are played, not in the"

A numeric diff that is empty while the gap persists means refining the numbers cannot close
it. Under the technique, that is a pivot: the next round changes what is being worked on
(the timing of the reaction, the camera, the hold), not the values already matched.

## Upward lesson: a revise round works from a pair, not from notes

docs/GAME-QUALITY.md:490 "A revise round works from a pair, not from notes (day of 22 Nov)."

docs/GAME-QUALITY.md:491 "two rounds of the critic's words. A look sent back now copies the build's contact strip and the house game's strip at"

The proofs had stalled at the same reference-comparison score through two rounds of the
critic's words. The loop now sends back the build's strip and the reference game's strip at
the same contact kind, and puts the diff of the build's contact numbers against the
reference's first in the feedback:

contracts/JOB.md:510 "When a look is sent back and the job has a house strip, the send-back copies the build's"

The technique said what kind of round to run next and which round to branch from. It did not
say what a round works from. This project's answer is that a revise round reads the
evidence pair and a numeric diff before any prose finding, because a builder can act on a
difference it can see and measure, and a critic's sentence about weight is an opinion the
builder must translate. The lesson is written into the technique, together with the empty-diff
pivot signal above.
