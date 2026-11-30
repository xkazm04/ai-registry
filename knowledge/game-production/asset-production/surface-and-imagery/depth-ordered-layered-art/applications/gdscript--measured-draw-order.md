---
layer: application
type: application
subject: depth-ordered-layered-art
technique: measured-draw-order
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A tilted top-down brawler that counts its wrong pairs per frame

Source tree: the `gtai` game (private) at `7d9d63690`, read 2026-11-30; the anchored files are
unchanged at the later `d8628cc7f`. Paths are relative to the tree's root. The stack witness is
`project/project.godot:12 "config/features=PackedStringArray("`, which goes on to name 4.7. The game is
drawn straight down in flat cut-out art. A view lab behind a launch flag tilts the camera to a raised
angle (see the one-projection technique in this subject). Nothing was changed in the tree for this
document. It records how the tree measures draw order under the tilt, what the measurement found,
and where the tree departs from the technique.

The tilt is an experiment, not the shipped view:
`docs/view-lab/PLAN.md:3 "An experiment behind"`. Every finding below holds for the experiment's
rows only.

## Measured, not eyeballed

The plan states the rule in so many words, citing this registry's technique:
`docs/view-lab/PLAN.md:49 "Measured, not eyeballed (registry"`, and names the measure:
`docs/view-lab/PLAN.md:50 "count pairs of overlapping actor bounding boxes drawn in the wrong order"`.

The instrument is a dev-only probe that reads the scene and writes nothing
(`project/dev/view/draw_order_probe.gd:11 "reads the scene, writes nothing."`). It samples every sixth
tick (`project/dev/view/draw_order_probe.gd:13 "const SAMPLE_EVERY: int = 6"`) over a seeded sixty-second
boss fight. For each overlapping pair it checks that the nearer body draws later. It reads the rank
the renderer will actually use, not the rank a solver intended:
`project/dev/view/draw_order_probe.gd:8 "The draw rank of a node is its effective z (z_index summed up the relative chain), then tree"`.
That is the technique's rule about checking the keys the artifact carries, met by construction.

## A failure class the technique did not name: interleaved composites

The probe counts a third outcome beside right and wrong:
`project/dev/view/draw_order_probe.gd:10 "a failure of its own kind."`. Each body is a
composite of parts at their own offsets over one base rank. Two bodies at the same base rank
therefore interleave part by part:
`docs/view-lab/PLAN.md:62 "same z with its parts at their own offsets (0 to about 12), so two overlapping people interleave"`.
Neither body is in front. A far head draws over a near torso.

The first measurement under a 55-degree tilt:
`docs/view-lab/PLAN.md:59 "304 | 48 (16 %) | 215 (71 %)"`, meaning 304 overlapping pairs, 48 reversed
and 215 mixed.

**Upward lesson.** When the layers being ordered are themselves stacks of parts, the order is solved
per composite, and each composite gets a band of ranks at least as wide as its parts' span. A pair
of composites can be wrong in a third way that a two-layer check never shows.

## The fix, and the bug the count exposed

The sorter gives each body a depth level per frame, far to near:
`docs/view-lab/PLAN.md:70 "per frame, far to near, each rig gets a depth"`, with the rule
`project/features/characters/rig_depth_sort.gd:8 "depth level: 0 when it overlaps no farther rig on screen, else one more than the highest level"`.
Levels are capped (`project/features/characters/rig_depth_sort.gd:18 "const MAX_LEVEL: int = 2"`).
Straight down the sorter is never created:
`project/features/characters/rig_depth_sort.gd:12 "Straight down (flat views) this node is never made: bit-identical."`.

The count did more than score the fix. It turned the sixteen percent into one cause:
`docs/view-lab/PLAN.md:74 "to be one bug: King's rigs north of the car's centre line ANYWHERE took the behind-car z"`.
A rule meant for the vehicle's screen box had been applied across the whole map. After the fix:
`docs/view-lab/PLAN.md:79 "304 | 6 (2 %) | 13 (4 %)"`.

## Overlays ride their own body's band

The plan named the fix's largest risk before it was built:
`docs/view-lab/PLAN.md:65 "it collides with the fixed z offsets laid over the"` bodies. A held weapon,
a crown accent and a status card each sat at a fixed rank over all bodies, and a fixed rank is wrong
for every body but one. The sorter moves the held weapon and magazine with their owner:
`project/features/characters/rig_depth_sort.gd:11 "held weapon and reload magazine ride his level."`.
The rest is recorded as owed:
`docs/view-lab/PLAN.md:81 "Still owed if a tilt ships: KingAccents (chains, crown accents) at one fixed z over all King rigs;"`.

**Upward lesson.** Any overlay at a fixed rank "over the bodies" becomes a defect the moment bodies
are sorted. Every overlay names the body it belongs to and rides that body's band.

## Deviations kept as deviations

- **Nearness is the ground point, not a depth probe over the overlap.**
  `project/dev/view/draw_order_probe.gd:7 "the one nearer the camera (larger ground y; the camera sits south) draws over the other."`.
  The technique warns against comparing centres. For upright bodies of one height standing on a flat
  ground under an orthographic tilt, the ground point is the true depth, so the shortcut holds for
  people. It does not hold for a long body, and the tree treats the vehicle separately with a
  footprint box. The standard stays: the ground point is a valid key only for upright bodies of
  similar extent.
- **The probe and the sorter share the nearness rule.** Both say *larger ground y is nearer*. A probe
  built on the sorter's own model cannot find a case where that model is wrong. A second instrument
  with a different nearness source, such as a rendered depth comparison on a sampled frame, would
  close this gap. None exists in the tree.
- **Poses are sampled on a clock.** Every sixth tick of one seeded fight. The technique on reachable
  poses asks for samples at the motion's boundaries. A one-tenth-second inversion during a lunge can
  fall between samples.
- **Bodies more than two deep share the top level.** The cap of two levels is a documented limit,
  not a measured one.

## Anchors

Root-relative, at the pinned commit.

- project/project.godot:12 "config/features=PackedStringArray("
- docs/view-lab/PLAN.md:3 "An experiment behind"
- docs/view-lab/PLAN.md:49 "Measured, not eyeballed (registry"
- docs/view-lab/PLAN.md:50 "count pairs of overlapping actor bounding boxes drawn in the wrong order"
- docs/view-lab/PLAN.md:59 "304 | 48 (16 %) | 215 (71 %)"
- docs/view-lab/PLAN.md:62 "same z with its parts at their own offsets (0 to about 12), so two overlapping people interleave"
- docs/view-lab/PLAN.md:65 "it collides with the fixed z offsets laid over the"
- docs/view-lab/PLAN.md:70 "per frame, far to near, each rig gets a depth"
- docs/view-lab/PLAN.md:74 "to be one bug: King's rigs north of the car's centre line ANYWHERE took the behind-car z"
- docs/view-lab/PLAN.md:79 "304 | 6 (2 %) | 13 (4 %)"
- docs/view-lab/PLAN.md:81 "Still owed if a tilt ships: KingAccents (chains, crown accents) at one fixed z over all King rigs;"
- project/features/characters/rig_depth_sort.gd:8 "depth level: 0 when it overlaps no farther rig on screen, else one more than the highest level"
- project/features/characters/rig_depth_sort.gd:11 "held weapon and reload magazine ride his level."
- project/features/characters/rig_depth_sort.gd:12 "Straight down (flat views) this node is never made: bit-identical."
- project/features/characters/rig_depth_sort.gd:18 "const MAX_LEVEL: int = 2"
- project/dev/view/draw_order_probe.gd:7 "the one nearer the camera (larger ground y; the camera sits south) draws over the other."
- project/dev/view/draw_order_probe.gd:8 "The draw rank of a node is its effective z (z_index summed up the relative chain), then tree"
- project/dev/view/draw_order_probe.gd:10 "a failure of its own kind."
- project/dev/view/draw_order_probe.gd:11 "reads the scene, writes nothing."
- project/dev/view/draw_order_probe.gd:13 "const SAMPLE_EVERY: int = 6"
