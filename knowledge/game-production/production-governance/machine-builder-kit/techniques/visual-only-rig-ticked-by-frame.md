---
layer: technique
type: technique
subject: machine-builder-kit
technique: visual-only-rig-ticked-by-frame
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [giving machine builders characters or vehicles to animate, a rig and a controller disagree about where a character is, replays of the same input show different poses]
---

# Visual-only rig, ticked by frame

A rig draws and never owns. The simulation's controller owns the body and parents the rig
under it. The rig exposes what a controller and a builder need — metrics, clips, parameters,
sockets — and advances one step per simulation tick, by tick count, never by reading a
clock. Swapping one rig for another never moves the simulation's state hash.

## The surface

Every rig family answers the same members, so a builder learns one shape:

| Member | Meaning |
| --- | --- |
| family | which family this is (a biped, a vehicle, a small machine) |
| metrics | the sizes a controller builds its body from: height, radius, eye height; or wheelbase, track, wheel radius, ride height, mass hint |
| clips | the clip names this rig can play |
| play | start a clip with a blend time; looping belongs to the clip |
| locomotion | called every tick with local velocity and grounded state; the rig chooses and blends its gait |
| parameters | look direction, lean, expression, held prop, colours as palette keys |
| socket | a named attachment point, or nothing when absent |
| tick | advance exactly one simulation step |

Builders pick a family, set parameters and attach things to sockets. They do not author
skeletons. A new family is a slow, gated decision for the vocabulary's owners, not a builder
task.

## Why the rig never owns the body

If a rig moved its own root, there would be two answers to where the character is: the
simulation's body and the animation's root. The disagreement surfaces as feet that slide,
hits that land on air, and a replay that matches in state and not on screen. Parenting the rig
under a simulation-owned body leaves one answer, which is what
[`one authority per quantity`](../../../_laws.md#one-authority-per-quantity) requires. The
rig's metrics flow the other way, at build time only: the controller sizes its body from them,
then owns it.

## Why the tick and not the clock

Elsewhere, presentation lives on the frame clock on purpose: smoothing and cosmetic timers
are meant to vary with the frame rate, and forcing fixed-step discipline on them makes motion
worse. Poses are the exception under machine authorship, for three reasons.

- **The witness is a replay.** No human watches each builder's run. Review compares a
  recorded run against another, or against a reference pose table. A pose that depends on
  frame timing makes two runs of the same input disagree, and the comparison reads that noise
  as a defect or hides a real one inside it.
- **Sockets carry game objects.** A held stick, a carried crate or a chase camera attaches to
  a socket. A socket that moves with frame timing moves the thing attached to it, and what
  was cosmetic becomes placement.
- **A self-test is only possible when poses repeat.** The rig's own test plays the same calls
  twice and compares; that test cannot exist for a clock-driven pose.

So a clip is a pure function of time measured in ticks, the pose a tick shows is computed
fresh from the clip and the blend, and **a bone the current pose does not name returns to
rest** rather than keeping whatever an earlier clip left on it. Residue from a previous clip
is the usual reason two runs that made the same calls in a different history show different
poses.

## Decision rules

- **Effects without game meaning may stay on the clock.** Particles, shimmer and sway may run
  on engine time, provided they are skipped in headless runs and never enter the state hash.
  Any effect that carries meaning goes through the simulation.
- **When a clip needs physics (a fall, a hit reaction), the simulation decides and the rig
  plays.** The rig may hold a final pose until told otherwise; it never decides that the
  character fell.
- **Upper-body actions layer over locomotion above a speed threshold.** The legs keep the
  gait while the arms act, so an action never freezes a moving character's feet.
- **A rig must build, pose and tick before it is attached.** Builders construct things in any
  order; a rig that only works once parented produces first-frame defects nobody can
  reproduce.

## When not to use this

- **Cinematic sequences outside the simulation.** A cutscene with no state hash may play on
  the clock and use authored root motion.
- **Animation-driven movement as a design pillar.** Where the game's feel is root motion
  authored by an animator, the animation is the authority and the controller follows; the
  split here would fight the design.
- **Purely ambient creatures with no contact.** A bird in the sky needs no body; give it a
  clock and keep it out of the state hash.
