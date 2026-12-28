---
layer: technique
type: technique
subject: agent-built-browser-game
technique: look-passes-behind-keys
status: forged
laws: [a-number-carries-its-unit-and-basis, no-gate-self-certifies, declaring-an-input-is-not-consuming-it]
shared_with: []
use_when: [improving the look of an outdoor scene in several passes, shade under trees is nearly black and lifting it makes the scene flat, deciding which look change is worth keeping, an agent claims a visual change helped]
---

# Look passes behind keys

The concern: after ten look changes the scene is better, and nobody can say which change did it. Some did nothing and still cost
frame time. Build each pass so it can be switched **alone, in the running game, from a frozen camera**.

## Procedure

1. **Save the first version of each pass** as a state, not as an old build. Every shader and scatter rule reads a
   switch: 0 is the first version, 1 is the final one.
2. **Fix a few views** that stress different things: deep shade, the long view, the road, the water's edge, a high point.
   Freeze the camera and the figures.
3. **Give each pass a key,** plus one for all-before and one for all-after. The player may have them too: a person
   judges a switch far faster than two screenshots.
4. **For every pass take the pair with all other passes final.** The question is what this pass adds to the finished look.
5. **Look at the pair, then measure where the pass should act.** A number over the whole frame hides a change on a
   small figure; an eye on the whole frame misses it too.
6. **Remove or keep.** A pass that changes nothing at any view goes.

## Six outdoor passes, in the order that worked

**1. Light.** The largest change by far, so it comes first; every later pass is judged under it.
Dark shade has two wrong answers. Leaving it gives near-black ground under each tree. Raising a flat fill until the shade is
bright, while weakening the shadows, gives a scene with no sun in it. What worked:

- make the sun stronger and warmer, and keep shadows at **full** strength;
- raise the light from the sky and make it blue, so shade is a colour and not an absence;
- add a weaker, warm light from the ground;
- soften shadow edges, and darken only creases and contact points.

In one shaded view mean brightness went from 32 of 255 (first) to 96 (over-lifted) to 56 (final). The over-lifted
frame had lost its shadow shapes. Judge the shadow's shape, not the brightness.

**2. Haze.** Start it some way out (70 m in this valley), let it grow with distance, thin it with height, and tint it toward
the sun's colour in the sun's direction. The first version was too thick toward the sun and hid the goal.

**3. Road.** A ragged edge, two worn ruts, a grass strip between them and a soft shoulder. A strip with a clean edge looks laid
on top of the land. If the game has wheels, shape these in the ground data and not only in the colour.

**4. Scatter by role.** Give each kind of object a reason for its place: small stones at the road's edge and few large ones,
bushes where the wood ends, tall grass on the verge, short grass in the open. Even random spread is what makes a
generated field look generated.

**5. Water by its bank.** Wet, darker ground, reeds only in shallow water and foam at the edge did more than waves.

**6. The figures' own light.** A little extra light on characters in shade. See below.

## A pass whose value was misread

Under the final light the builder compared the figure pass, saw no difference and reported that it did almost nothing. A
later measurement in the same build, at the shade view, disagreed. On the figure, brightness was 83 with the pass
and 69 without; under the first, dark light 63 and 45. The face is plainly darker without it. At the road and water views the
pass changed nothing measurable.

So the honest statement is: it matters **in shade**, more the darker the shade, and nowhere else. Two rules follow. Judge a
pass at the view where it is supposed to act. And settle the world's shade first, because a dark world makes a figure
light look more necessary than it is.

## Decision rules

- **When a pass helps only while another pass is wrong,** fix the other one first, then test again.
- **When two passes only work together,** switch them together and say so.
- **When the pair looks the same,** check that the switch reached the picture before calling the pass useless. A
  setting that nothing reads looks exactly like a pass with no effect.
- **When the builder likes its own result,** show the pair without labels to someone else. In this build the builder judged
  every pass, and the person approved the whole.

## Evidence

One valley, five views, six passes, one builder's judgement, and one person's approval of the finished game. The order above is
the order of building. No other order was tried, so it is a recommendation with a reason and not a finding.

## When not to use it

When one picture has been approved as the target, score against it (concept-scene-parity). When the art is flat
and carries no light, most of these passes have nothing to act on. When many builders add objects, the palette and light
belong to one authority first (`one-look-authority`, machine-builder-kit).
