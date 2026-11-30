---
layer: technique
type: technique
subject: render-submission-economy
technique: swap-a-level-only-when-its-replacement-is-resident
status: forged
laws: [an-instrument-proves-it-had-input, structural-proof-is-never-sufficient, every-effect-on-the-rules-is-visible]
shared_with: []
use_when: [a streamed world shows holes or blinking objects where one level of detail gives way to another, objects pop or sink at a distance threshold while the camera moves, a camera parked near a switch distance makes geometry flicker, deciding what a coarse stand-in may hide and when]
---

# Swap a level only when its replacement is resident

The concern: a world too large to hold in full is drawn as a hierarchy. Near the camera an area is
its real objects; farther out a merged stand-in covers the same ground; farther still a coarser one
covers several of those. Each switch between two levels is a moment where something stops being
drawn and something else starts, and every visible defect of a streamed world lives in that moment:
a hole where the coarse piece was hidden before the fine pieces arrived, a field of grass that
appears all at once, a fence that pops whole at one metre, a building that blinks when the camera
idles on the threshold, a car that sinks half a metre because the stand-in under it rounded the
ground differently. None of these is a missing asset. Each is a swap that was decided by distance
alone, when it should have been decided by distance and by whether the replacement can be drawn.

The rule that removes the whole class is short. **A coarse level stays drawn until every finer piece
that replaces it is resident; a finer piece is retired only after its coarse replacement is.** The
distance only says which level is *wanted*. Readiness decides which level is *drawn*.

## Procedure

**1. Make the hierarchy explicit.** Every coarse item names the finer items that replace it, and the
finer items name their coarse parent. A world stored as independent pieces with independent ranges
cannot apply the rule, because no piece knows what it is waiting for. Where the data was authored
without links, derive them once by containment (the fine piece whose bound lies inside the coarse
one's footprint) and store them.

**2. Give the switch distance to the parent, not to each child.** The parent carries one field: the
distance inside which its children are wanted. Children with individual ranges make a partial swap
the normal case, and a partial swap is a hole. Where a parent has no such field, take the largest of
its children's own draw distances. Scale every distance by one global factor tied to the camera's
field of view and the output resolution, so a change of display changes one number, not a table.

**3. Measure from the edge, not the centre.** The test is the camera's distance to the parent's bound
minus its radius, or to its footprint's nearest point. A large item measured from its centre is
still coarse while its near edge is under the camera, and a long item flips while most of it is far.

**4. Draw the parent while any wanted child is missing.** For each parent whose children are wanted,
check every child: loaded, uploaded, and not behind a closed gate (an interior whose door the camera
has not entered does not hold the parent back; its own gate decides it). If any is missing, keep
drawing the parent and do not draw the children that did arrive, because a half-swapped area shows
both the stand-in and the real objects inside it. Swap the whole set on the frame the last child
becomes resident.

**5. Prefetch the level you are about to need.** A wanted child that is not resident goes on the load
queue at once, nearest first. When the camera is receding, the parent is requested before the
children are released, so the coarse piece is resident by the time it is wanted again. A level that
is requested only when it must be drawn guarantees a frame of the old level or of nothing.

**6. Load early, retire late.** Two thresholds per level, not one: an item is wanted inside its
distance and released only beyond its distance plus a band, and a released item stays drawn for a
grace period counted in frames while anything overlapping it is still missing. The band absorbs a
camera that idles or bobs on the threshold; without it, a walker standing still can toggle a level
every frame.

**7. Fade only at a swap that happened.** When a set swaps, cross-fade the outgoing and incoming
levels over a short, fixed window (a dithered fade costs no sorting). An item that appears because
it entered range for the first time fades in; an item that was already resident and merely changed
level does not get a second fade on top of the swap.

**8. Cap the work per frame.** A limit on requests in flight and on uploads per frame, nearest first;
coarse levels with a fixed priority behind the near ones, because a near hole is worse than a late
horizon. Over the memory budget, evict the farthest items that nothing currently waits for.

**9. Count the failures the rule exists to prevent.** Over a scripted flight and walk through the
world, count frames in which a wanted area drew nothing (target: zero), swaps per second with the
camera parked on a threshold after it settles (target: zero), and the largest vertical offset between
a coarse level and the fine one at the moment they swap. A run that counted no swaps did not test
the rule; say how many swaps the flight crossed
([an-instrument-proves-it-had-input](../../../_laws.md#an-instrument-proves-it-had-input)).

## Decision rules

- **When the level decides what is drawn, it decides nothing else.** A far area still simulates,
  scores and collides by its own schedule; a drawing level that switches off a rule is an
  invisible effect on play
  ([every-effect-on-the-rules-is-visible](../../../_laws.md#every-effect-on-the-rules-is-visible)).
  Slowing a far area's simulation is a separate decision with its own proof that it ends where it
  would have alone.
- **When a coarse level rounds positions differently from the fine level, fix the coarse level.** A
  stand-in whose ground is snapped to a coarser grid than the objects standing on it makes them sink
  or float at the swap. The coarse level must agree with the fine one wherever the two meet; a fade
  only makes the jump slower.
- **When a whole population is one item, it swaps as one.** Grass, rocks or lamp posts merged into a
  single batch with a single range appear and vanish together. Split the population into cells,
  each its own item with its own parent, before tuning any distance.
- **When a child can never become resident, the parent stays and the failure is reported.** A
  missing asset that silently hides its parent is a hole; one that keeps the parent drawn is a
  visible, named defect in the load log.
- **When a pop persists after the rule is in place, check the bound first.** An item whose bound is
  its centre radius, while a shadow, trail or overhang reaches further, still pops at the edge of
  its range; give it its true reach before widening the band.
- **When two levels are both drawn during a fade, count the cost.** The overlap window doubles the
  submissions of the area that swaps; on a constrained device keep the window short and the fade
  dithered rather than blended.

## When not to use

A level that fits in memory at its finest detail, viewed from a camera that cannot see far, needs
no hierarchy: draw it all and cull what is off screen. A single item that only changes mesh with
distance, with no children and no streaming, needs only steps 3, 6 and 7. And where the platform's
own streaming system already enforces completeness of a replacement set, measure its holes and
threshold flicker with step 9 before building a second one on top.

## Proof

Structural first, then behavioural. The structural rung is the rule visible in code: the readiness
check over all children sits between the distance test and the visibility change, and the release
threshold is wider than the request threshold. It is necessary and never sufficient
([structural-proof-is-never-sufficient](../../../_laws.md#structural-proof-is-never-sufficient)):
the behavioural rung is step 9's counts over a moving camera, before and after the change, with the
number of swaps the flight crossed.
