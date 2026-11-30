---
layer: technique
type: technique
subject: realtime-combat-semantics
technique: hit-volume-is-the-drawn-volume
status: forged
laws: [every-effect-on-the-rules-is-visible, one-authority-per-quantity]
shared_with: []
use_when: [a melee weapon is seen passing through an enemy and nothing happens, a player is hit by a strike that visibly missed them, choosing between an angle sector and a drawn-shape test for melee contact]
---

# The hit volume is the drawn volume

## The concern

A melee attack has two shapes. One is the **drawn** shape: the blade, club or claw the
player watches sweep across the screen. The other is the **hit** shape: whatever the
simulation tests for contact. The cheap hit shape is an angle sector — a cone from the
attacker's centre, tested once, on the first active tick. It is easy to write, easy to tune,
and it agrees with the drawn weapon only by accident.

When the two disagree, the player sees both failures and has no words for either. A blade
drawn sweeping through an enemy who takes no hit reads as *the weapon does nothing*. A strike
whose drawn weapon visibly passed beside the player but whose sector still covered them reads
as *the enemy cheats*. Both are a presentation that seems to affect play while the rules do
something else. The player learns the rules from the drawing, so the drawing must be the
rule.

The second defect is time. A test run on one tick asks where the target was at that instant;
the drawn blade crosses its arc over several ticks. A target that steps into the arc after
the first tick is drawn being cut and is never hit. A fast blade that moves further in one
tick than the target is wide passes over it between two tests.

This technique complements one activation, one identity, one hit per target: that rule
decides how many times a swing may land; this one decides where and when it can.

## Procedure

1. **Put the drawn pose in pure functions of the swing's clock.** The weapon's angle, reach
   and arc at a given tick of a given swing are computed from authored timings by a function
   with no side effects and no randomness. The renderer calls it to draw; the simulation calls
   the same function to test. The simulation never reads the renderer's state — it shares the
   function, not the instance, so the simulation stays deterministic and runs without a
   screen.
2. **Define the cut window from the drawing.** The ticks on which the weapon is drawn cutting
   — often starting a little before the wind-up ends and running into the first part of the
   recovery — are the ticks on which contact is tested. Not the first active tick alone, and
   not the whole action.
3. **Test the swept sector, not the instant pose.** On each cut tick, test the region the
   weapon crossed since the previous tick: from last tick's angle to this tick's, out to the
   drawn reach. That closes the gap a fast blade would otherwise jump.
4. **Widen by the target's body, not by a fudge.** A target is a body with a radius. Test the
   sector out to reach plus that radius and widen the angular test by the body's own angular
   half-width at its distance. A target overlapping the attacker counts as crossed.
5. **Clamp the test to the drawn range.** Where the drawing's arc is narrower than the
   mathematical swing, clamp each tick's angles to the range actually drawn; measure that range
   from the rendered frames, not from the animation's intent.
6. **Give enemy strikes a drawn volume too.** An enemy's strike lands when the player's body
   overlaps a capsule along the locked aim, from the striker out to the weapon's drawn reach,
   with a half-width sized to the drawn weapon — a narrow club is narrow; a wide claw is as wide
   as its drawn sweep. A sector around the aim makes a sidestep that the drawing shows clearing
   the weapon still get hit.
7. **Keep one hit per target per swing.** The swept test reports contact on several ticks;
   the swing's own set of already-struck targets keeps it to one landing.
8. **Verify with a sidestep lab.** Script a target stepping sideways at several speeds,
   starting at several points in the tell, and record the first tick on which it is hit. The
   shape is right when an early sidestep at walking speed clears it, standing and straight-on
   approaches are hit every time, and a late sidestep inside the last part of the tell is
   still hit.

## Decision rules

- **When the drawn weapon and the hit test disagree, move the test to the drawing,** never
  the reverse in the same change. The drawing is what the player read; a test tuned to feel
  right while the drawing says otherwise is an invisible rule.
- **When the swept shape changes a weapon's kill rate, pay it back in timing, not in reach.**
  A truer test usually lands more hits; give back the surplus with recovery or wind-up and keep
  the drawn reach honest.
- **When a weapon grinds rather than sweeps, end its sweep at the first bite** and let the
  grind's own contact rule take over. A saw that keeps sweeping after it bites hits everything
  it drags across.
- **When a data row lacks the drawn dimensions, keep the old test for that row and say so.**
  A migration that falls back silently mixes two hit rules in one roster.
- **When the drawn reach depends on facing or camera angle, measure the worst facing** and
  record the open dependence rather than averaging it away.

## When not to use this

- **Do not use this for projectiles or hitscan shots.** Their contact is a ray or a moving
  body, already the drawn thing.
- **Do not chase the drawing frame by frame for a deliberately generous assist,** such as a
  lock-on finisher that is meant to connect. Declare the assist where the player can see it,
  and exempt it by name.
- **Do not derive the hit from the renderer's live scene.** Reading drawn positions back from
  the presentation layer makes the simulation depend on frame rate and on whether anything is
  drawing at all. Share the pure functions instead.
