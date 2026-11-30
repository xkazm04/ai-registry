---
layer: application
type: application
subject: reference-parity-gating
technique: dual-anchor-scoring
stack: process
status: forged
verified_on: 2026-11-30
---

# A shipped character as the drawing reference, held to bars the reference itself can fail

gtai is a top-down action game whose enemies are drawn sprite cards over a rig. Before a new
enemy archetype may enter a combat wave, it is checked against an acceptance list, and the
list names one shipped character, the patrol officer, as the reference for drawing and scale.
Read at gtai `7d9d63690` on 2026-11-30; every anchor below was re-opened at that commit. This
is a process application: the realization is the acceptance list and the audit that records
each archetype against it.

## The reference is named, and its gaps are named with it

docs/art/cast-checklist.md:3 "Use the shipped patrol cop as the drawing and scale reference."

The same line says the reference is not the bar on every row:

docs/art/cast-checklist.md:3 "The patrol itself has gaps, particularly its firing tell."

That is the technique's premise stated by the team: the reference is an anchor for how the
figure is drawn, and it is the authority most likely to be wrong somewhere.

## The second anchor wins where the reference is weak

On the attack row, the reference has no anticipation frames at all. A candidate that matched
it would match a defect. The list holds the candidate to a requirement instead:

docs/art/cast-checklist.md:29 "New threats need an identifiable pre-impact cue."

The planted-feet row uses a bar no drawing supplies, in screen pixels at a stated scale:

docs/art/cast-checklist.md:40 "At 32 px/m every mobile contact must stay within 2 screen px (0.0625 m)."

The audit then grades the reference by the same list, and records its failures rather than
passing it by definition. The reference's own walk failed the feet bar before it was redrawn:

docs/art/cast-audit.md:128 "| patrol_cop | walk (3.2) | 70 | 21.40 / 3.47"

This is the decision rule that the specification wins and the disagreement is recorded, run as
routine: the reference has a row in the audit like any candidate.

## One quantity per anchor, kept apart in the record

The scale row separates the designed height, a specification, from the measured figure on
screen, which the reference anchors:

docs/art/cast-checklist.md:35 "Record the inclusive body-and-gear height separately from designed stature."

Kept as two fields, the two numbers cannot answer the same question, so they never need to be
reconciled. The test for an anchor in [one authority per quantity](../../../_laws.md#one-authority-per-quantity)
holds.

## Where the list has one anchor, not two

Some rows take the reference's own measurements as the bar. The ink row's numbers are the
reference's contour widths, and the palette row's numbers are the reference's fabric means:

docs/art/cast-checklist.md:36 "the runs are 3,3,4 px (70°) and 3,3,3 px (55°)"

docs/art/cast-checklist.md:38 "Measured mean HSV of patrol armed walk is 221.9°/.470/.330 at 70°"

On these rows the reference is both anchors, which is the technique's warning that two anchors
satisfied from the same input are one. That is acceptable where the reference is the approved
look by definition (a house palette, a house line weight), and the list treats it so. It is not
evidence that the reference's ink or palette is right; a defect there would pass every candidate
that copied it.

## Upward lesson: every anchor at every shipped view

The list does not accept a measurement at one camera as a measurement of the figure:

docs/art/cast-checklist.md:21 "Measure the native viewport at both pitches and both review scales."

docs/art/cast-checklist.md:27 "Compare the equipped figure against the owner's chosen plate at 32 and 64 px/m, front and back."

The reference's own figures differ by view (its height is a different pixel count at each
pitch), so a bar read at one pitch is the wrong bar at the other. The technique's procedure
measures each anchor from the candidate's own output; this adds where: at each camera pitch and
each review scale the product ships, each with its own reference figure. The improvement is
written into the technique.
