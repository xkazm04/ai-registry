---
layer: technique
type: technique
subject: concept-scene-parity
technique: recover-the-camera-then-place-by-rays
status: forged
laws: [a-number-carries-its-unit-and-basis, one-authority-per-quantity, unmeasured-is-not-a-pass]
shared_with: []
use_when: [a scene has to be built from one picture and nobody knows the camera it was seen from, object sizes and positions in a blockout are being judged by eye, a blockout matches the concept from the front and looks stretched or squashed from the side, someone wants to move an object because a side-by-side looks off]
---

# Recover the camera, then place by rays

The named concern: every score in this subject is read from the concept's own camera, and a
picture does not come with one. Somebody has to work it out before the first capture. Once it
is known, the same camera answers a second question that is usually answered by eye: where each
object stands, and how big it is.

A picture has no ruler, and that stays true. What it has is geometry relative to a ruler. Give it
the right few facts from outside, and the rest is measured instead of guessed.

## Recover the camera

1. **Find the horizon and the directions.** Extend edges that are parallel in the world: floor
   boards, table sides, wall tops. Each family meets at one vanishing point. The points of the
   level families lie on the horizon, and the horizon is the height of the camera's eye.
2. **Read tilt from the verticals.** If upright edges stay parallel in the picture, the camera is
   level, even when the horizon sits far from the middle of the frame. Keep it level and shift the
   lens to match. Tilting it instead makes the uprights converge, which the picture does not show.
3. **Get the focal length, or find out that you cannot.** Two families at right angles that both
   visibly converge give it, provided the optical centre is known. Solvers usually assume the centre
   of the frame, which is wrong for a shifted or cropped picture.
4. **Set the scale from one known height** on the ground plane, and write down which object it was
   and what it was taken to be.

## The view that hides its own depth

When the room is square to the camera, only one family converges, and the picture does not contain
the focal length. One known height still fixes the camera's height, every other height, every
sideways position and every width that faces the camera. It does not fix depth. Every distance away
from the camera is free up to one common stretch.

This error cannot be seen from the front. A wrong focal length and the depths it produces cancel
exactly, so the overlay on the concept is perfect and the room is too long or too short. In a
computed check with a known scene, a focal length guessed 30 percent short made every depth 30
percent short, and one guessed 41 percent long made every depth 41 percent long. Heights and
sideways positions stayed correct in both.

So this view needs a second fact, along the depth: the known depth of a piece of furniture, or
something known to be square in plan, such as a floor tile. In the same check that one fact brought
the depths back to within half a percent, with two pixels of noise on every reading. Name the second
fact beside the first. If there is none, the depth is an assumption, and it is recorded as one.

## Place by rays

1. **Position.** Take the pixel where the object touches its support. Cast it through the camera onto
   that support. That point is where the object stands. The support may be the floor, a table top or a
   wall plane.
2. **Size.** Read heights at that distance. Read widths, doors and windows by casting their edges onto
   the plane they lie in.
3. **Stand-in.** Put a plain box of that size at every instance. The box's size becomes the target
   size of the asset that replaces it. This is one honest source for the target that
   [generated asset world scale](../../../asset-production/geometry/generated-asset-world-scale/generated-asset-world-scale.md)
   says must come from outside the asset.

## Check by projecting, not by looking

Project named points of what was built back into the picture and compare pixels. Two pictures side by
side both look right long after a wall has drifted. When a reviewer says something is in the wrong
place, project it before moving it. If the points land, the finding is about something else: a missing
part, a wrong section, a different object.

Then look once from the side. Projection from the matched camera cannot see a depth stretch, so
the side view, or a second known depth, is the check for it.

## Decision rules

- **When the contact point is hidden, the ray has nothing to land on.** Use the edge of whatever it stands
  on, or its shadow if the light is known. Otherwise mark the position as a guess. Never cast from the
  middle of the object: that ray lands well behind it.
- **When the picture is a photograph, use several known sizes.** They agree, and each one lowers the error.
- **When the picture is drawn or generated, choose one anchor.** Its sizes need not agree with each other.
  Averaging anchors builds a room that matches none of them. Use the others to record how far the picture
  disagrees with itself, and expect some objects to come out at unusual sizes.
- **When a surface is seen at a shallow angle, distrust depth read on it.** A pixel there is worth much more
  distance. Keep the value named, so it can be changed in one place.
- **When the object is a thin shell, such as a chair back, place it by its visible edge.** A box around it
  reads taller than the object does.

## What the picture cannot give

The hidden side of anything, the volume of an organic shape, and whatever lies outside the frame. Those are
design decisions, and a matched front view is no evidence about them.

## When not to use this

- For a mood board, or a picture with no straight edges to read.
- For pictures that are stitched, strongly distorted or drawn without perspective. The camera model does not fit.
- For several real photographs of one place. Solve those cameras together; that gives real depth.
- When the look matters and the layout does not. Then a rough camera is enough to score from.
