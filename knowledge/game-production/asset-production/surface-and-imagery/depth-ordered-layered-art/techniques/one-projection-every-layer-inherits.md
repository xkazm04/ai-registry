---
layer: technique
type: technique
subject: depth-ordered-layered-art
technique: one-projection-every-layer-inherits
status: forged
laws: [one-authority-per-quantity, a-budget-shapes-the-output]
shared_with: []
use_when: [tilting a straight-down flat-art camera toward a raised angle without a three-dimensional runtime, aiming or throwing lands short or off-angle after a camera change, costing what a new viewing angle will need from the art]
---

# One projection every layer inherits

## The concern

A game drawn straight down in flat art wants a raised camera: faces, chests and the fronts of
vehicles that a top-down view never shows. The naive route teaches each system the tilt on its own.
The floor learns it, then the decals, the effects, the lights, the markers. Each version is close,
and they disagree by a few pixels. Input is the one nobody remembers, so the cursor points at one
spot on the ground and the character aims at another.

The technique is to treat the tilt as one transform with exactly two terms, give the term every
layer shares to the camera once, and write code only for the term that needs it
([one-authority-per-quantity](../../../../_laws.md#one-authority-per-quantity)).

## The transform

For a pitch `p` above the ground (ninety degrees is straight down), a point at ground position
`(x, y)` and height `z` draws at:

    screen = (x, y * sin p - z * cos p)

- **The ground term** (`y * sin p`) squashes the ground plane. It applies to everything that lies
  on the ground: the floor, decals, shadows, effects, lights, markers. Give it to the camera as a
  non-uniform zoom, `(k, k * sin p)`, and every ground layer inherits it with no per-system work.
- **The height term** (`- z * cos p`) lifts a point up the screen by its height. Only things with
  height need it: rig joints, stacked slices of a vehicle, the faces of walls. This is the only
  place new code goes.

Straight down, `sin p` is one and `cos p` is zero. The transform must be the identity there exactly,
and a test should hold the straight-down view bit-identical, so the tilt can ship as an option
without touching the game that already exists.

## Input inverts the same transform

Anything that maps a screen offset back to the ground (an aim direction, a throw reach, a cursor
dragged across the floor) divides the screen `y` by the same `sin p`. A cursor position the engine
already unprojects through the canvas transform is safe. An offset computed in screen space, from
the character to the cursor, is not. In one project the aim read the screen offset under a 55-degree
tilt: a cursor whose ground point lay 50.7 degrees down-right aimed at 45, and reach north to south
fell 18 percent short. The fix was one function that divides by `sin p`, read by every caller.

Rule: **every inverse goes through the one function that holds the transform.** A second copy of
`sin p` in an input handler is the same split authority as a second copy of the floor's squash.

## Depth is bought with heights, not angle

The ground term is much weaker than it looks. At 65 degrees `sin p` is 0.91: a nine percent squash
that a player barely notices. Still frames at three pitches showed that the ground alone changes
almost nothing. The impression of depth comes from vertical things: lifted joints, stacked slices,
extruded wall faces, actors seen against them. So the work goes into heights, and the angle is
chosen afterwards.

The cheapest probe of that is a straight-down view with height cues alone. It tells the owner what
heights buy before any art is redrawn.

## Cost the view change per class, then per card

A viewing angle is not paid once. Each class of art keeps rotation free in its own way, at its own
cost, and the costing is done class by class before the angle is chosen
([a-budget-shapes-the-output](../../../../_laws.md#a-budget-shapes-the-output)):

| Class | How it survives a tilt | New art |
|---|---|---|
| Cut-out characters whose legs already solve as a three-dimensional chain | every joint lifted by its height | none |
| Faces and chests | upright cards in a few drawn facings, the rest mirrored | cards x drawn facings |
| Vehicles | horizontal slices, each lifted by its height | one slice sheet per model |
| Buildings and props | the facing walls extruded, roofs lifted | one wall texture per material |
| Ground decals and effects | inherit the ground term | none |

The row that decides the project is the faces. A full redraw per facing costs facings x clips x
characters and is prohibitive for any cast. Upright cards cost cards x drawn facings: two cards
(head and chest), five drawn facings and three mirrored, about one image round per card. Count it
per head card, never per facing x clip.

## What the tilt breaks downstream

Under a tilt, a body nearer the camera has to draw over one behind it, so the draw order becomes a
measurement (see measured-draw-order in this subject). The common break is the overlay: a held
weapon, a crown accent, a status card that sits at a fixed offset "over all the bodies" now sits over
the wrong body. Each overlay must ride the depth band of the body it belongs to.

## Decision rules

- **When a system needs to know the tilt, it reads the one transform.** No local copy of the pitch.
- **When an input feels off after a camera change, check the inverse first.** It is usually a
  screen offset read as a ground offset.
- **When the tilt looks flat, add height, not pitch.**
- **When an angle is proposed, cost every class before choosing it.**

## When not to use it

- **When the camera also turns about the vertical.** Yaw changes which side of every body is
  visible, and that needs drawn facings or real geometry, not a lift.
- **When a three-dimensional runtime and depth buffer already exist.** Use them.
- **For strong perspective.** The transform is orthographic. A perspective eye lifts radially from
  the eye point, and the per-layer inheritance has to be rebuilt for it.
