---
layer: technique
type: technique
subject: terrain-synthesis-acceptance
technique: drawn-surface-against-solid-surface
status: forged
laws: [one-authority-per-quantity, a-number-carries-its-unit-and-basis, an-instrument-proves-it-had-input]
shared_with: []
use_when: [wheels or feet sink into the ground or float above it, one height array feeds both the drawing and the physics, a vehicle drives through a rock that looks solid, proving that what is seen is what is hit]
---

# Compare the drawn surface with the solid one

The concern: the picture of the ground and the ground that stops a wheel are **two artifacts**, even when one array made
both. Each library reads that array by its own rules. When the rules differ, the land looks right and plays wrong, and
neither side reports an error. Cast the same rays at both and measure the gap.

## Three ways they drift apart

- **Axis order.** One library walks the grid along rows, the other along columns. The solid ground is then the mirror image
  of the drawn one. On a small test patch this gave a gap of 3.5 m.
- **The triangle split.** Each grid cell is cut along one of two diagonals. The two choices agree at the corners and
  differ in the middle.
- **A second shape.** A physics engine often replaces a cloud of points by its convex hull. The rock you drew has dents, the
  rock you hit has none. Here the gap was up to 9 cm.

## Procedure

1. **Choose sample points where play happens:** along the road, its shoulders, the edge of every rock, the banks. Add some
   from the rest of the map.
2. **Drop a vertical ray on the drawn mesh and on the solid,** at the same place. Use the mesh at its **nearest** detail
   level, since that is the one under the player.
3. **Report the largest gap, the mean, the count over tolerance and the count of rays that hit nothing.** A ray that
   misses is a finding.
4. **Take the tolerance from play,** for instance a small part of the smallest wheel or foot. One centimetre was easily
   reached for a truck.
5. **Plant the fault once.** Swap the axes and see the check fail. Use a patch that is not symmetric when its two horizontal axes
   are swapped, otherwise the swap changes nothing and the check passes blind.

## Prefer making the gap impossible

Measure, but first remove causes. **Draw the rock from the solid's own points:** hand the point cloud to the physics engine, ask
it for the hull it made, and build the visible mesh from that. In one game this took the worst gap on rocks from about 9 cm
to under 9 mm. For the ground, let one function answer height for the scatter, the camera and the feet, and make it interpolate on
the same triangles as the drawn mesh.

Small detail then belongs in colour and shading. Do not add bumps to the mesh that the solid does not have.

## Then drive into everything

Matching surfaces do not prove that a fast body stops. Ram every large obstacle at full speed and record how deep any part goes
in. Report the vehicle's body, its wheels and its cargo separately: a wheel modelled as rays can enter further than
the body. In one game the body went in at most 4 cm in 151,000 steps, and a wheel 23 cm in ten of them.

## Decision rules

- **When the gap is constant,** look for an offset or a skin width. When it grows with distance from the centre, look at scale. When it is
  large and shapeless, suspect the axis order.
- **When distant detail levels differ from the solid,** that is expected. Check only that bodies never rest on them in view.
- **When the drawn side is displaced in a shader,** a ray cast on the mesh does not see it. Repeat the displacement in the
  check, or forbid it on ground that is touched.

## Evidence

Reached twice. A scratch patch with one drawing library and one physics engine: 3.5 m in the wrong order,
0.00001 m in the right one. Then a finished driving game: 1,500 points in each of three levels, worst 0.04 mm on the ground.
In both cases the libraries were the same pair, so other engines are unmeasured.

## When not to use it

An engine whose terrain object owns both the picture and the solid has already made this promise. Test it once. A backdrop nobody
can reach needs no solid at all.
