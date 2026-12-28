---
layer: application
type: application
subject: concept-scene-parity
technique: recover-the-camera-then-place-by-rays
stack: process
status: forged
verified_on: 2026-12-28
---

# One maker's record of matching a camera and placing grey boxes by projection

sensei-environment-workflow (public, MIT, github.com/UnrealSensei/sensei-environment-workflow) is an agent
workflow that turns one picture into a Blender scene and an Unreal level. Read at commit `612009b5` on
2026-12-28. This is a source-tree application. The rule is applied by an agent following written lessons. The
repository's comparison script creates the camera and lays the picture behind it; no script in it solves the
camera or casts the placement rays. No Blender version is claimed.

## What the tree records

sensei/pipeline/lessons.md:617 "**Concept images often read as a level camera with lens shift.**"
sensei/pipeline/lessons.md:618 "**Generated concepts aren't metrically consistent.**"
sensei/pipeline/lessons.md:669 "**Place proxies by projection, not by eye.**"
sensei/pipeline/PIPELINE.md:122 "Estimate the lens and camera height from the reference (vanishing points, horizon line, the known size of familiar objects)"

- **Camera.** In one concept the desk's depth lines met about 480 pixels above the frame while the window
  uprights stayed vertical. A level camera with lens shift fitted both. The maker used **two** desk sizes: its
  height (0.75 m) for scale and its depth (0.80 m) for distance. That is the second fact a square-on view needs.
  The first grey render landed within about 10 pixels.
- **Placement.** Contact pixels cast onto their supports put 11 of 13 boxes in the right place first time.
- **Disagreement inside the picture.** With the desk at a standard height, props read 15 to 30 percent larger
  than usual. The maker kept one anchor and built to the picture's proportions.
- **Projecting before moving.** A wall assumed parallel to a flight of steps landed 32 pixels off (0.31 m at
  11.7 m), and the side-by-side had not shown it. In another round a critic read a kerb as 30 to 40 pixels off;
  projecting it showed it was already on the line.
- **Hand-over to assets.** The box carries the target size, and the script that swaps in the finished asset
  reports it when it differs by more than 10 percent:

sensei/scripts/blender/proxies.py:127 "size_tolerance=0.10"

## Independent source for the geometry

Antonio Criminisi's thesis (Oxford, 1999) proves the measuring half without solving for the lens at all.
Section 5.2.1 shows that heights above a plane follow from its vanishing line, a vertical vanishing point and
one known length. Section 5.6.4 applies it to a Renaissance painting, with one figure as the reference height,
and places each figure on the floor after assuming the floor pattern is square. Section 7.3.1 shows the depth
ambiguity on a fresco: two valid reconstructions that differ by a stretch in one direction. Section 5.7 states
the limit: with no visible base point, the method does not apply. In section 5.4.4 a second and third reference
height narrowed the error on a man's height from 3.94 to 3.47 to 3.27 cm.
https://www.robots.ox.ac.uk/~vgg/publications/1999/Criminisi99b/

The fSpy documentation covers only the camera half: focal length, orientation and position from vanishing
points. It says pictures with altered perspective control do not work well, so a level camera with a shifted
lens is a case to check by hand.
https://fspy.io/basics/

## What it cannot show

Every pixel figure is the maker's own and was not repeated here. Nothing compares this route with a layout
placed by eye. The level it leads to is matched from one camera, and its importer turns collision off, so a
matched picture is not evidence that the place can be walked through.
