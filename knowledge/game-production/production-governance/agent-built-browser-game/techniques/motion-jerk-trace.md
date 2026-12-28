---
layer: technique
type: technique
subject: agent-built-browser-game
technique: motion-jerk-trace
status: forged
laws: [an-instrument-proves-it-had-input, a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [a game runs at full frame rate and still jerks, a camera snaps when the player changes from walking to riding or flying, finding motion faults without a person watching the whole run, screenshots look fine and the recording jumps]
---

# Trace motion jerks over a whole run

The concern: the camera snaps, the hero is shoved a metre in one frame, and every still picture looks right.
Frame rate does not show it either, because each frame arrives on time. Record where the camera and the hero are on
**every frame of a full scripted run** and let a program list the jumps.

## Procedure

1. **Record per frame:** the game clock, the camera's position and direction, the hero's position, the current step
   and the way of moving.
2. **Compute velocities, then their change.** Divide by the game's own elapsed time, not by a fixed frame time.
   A fast camera is not a fault. A camera whose velocity changes sharply between two frames is.
3. **Flag three changes separately:** camera velocity, hero velocity, and the camera's turning speed. Thresholds that
   gave a readable list in one game were 7 m/s, 7 m/s and 1.6 radians per second between consecutive frames. They fit
   a walking and riding hero; set your own from a stretch that looks smooth.
4. **Leave out what is meant to be sudden:** cuts, conversations, fades. Keep that list short and print it, since
   everything on it is unchecked.
5. **Print time, step, way of moving and place** for each jump. Group neighbours. The place usually names the cause.
6. **Fix, then trace again on the final build.** Write the second list down as well.

## Trace the drawn thing

Positions in the rules and positions on the screen can differ on purpose. In one game mounting the animal is a jump in
the rules and an eased leap in the picture. The trace read the rules, so it went on reporting a fault that had been
fixed. Read the position of the **drawn** body. Read the rules as well only when you want to find shoves.

## The player may be the fault

The trace showed the camera flickering 19 times at one spot near the end. The game was not doing it. The
scripted player had finished its task there and paced back and forth across its target. Once it stood still, the same
trace fell from 39 events to 20, and none were left at that spot. Before smoothing a camera, look at what the player
is doing.

## Usual causes and repairs

| Cause | Repair |
| --- | --- |
| The way of moving changes in one frame | Ease the drawn body from the old place to the new over about 0.4 s |
| The camera's side or distance is set per state | Blend that offset, not only the final position |
| The camera is pushed in by an obstacle and released | Come in fast, go out slowly, never in one step |
| A solid pushes the hero out by its full depth | Widen the push over distance, or move the solid |

Do not hide a jump by smoothing everything. Heavier smoothing makes the camera late in every other moment.

## What it cannot say

A clean trace means no sudden changes above the threshold. It does not mean the motion is pleasant, that the
camera shows the right thing, or that feet stay on the ground. A still from a flagged moment often shows whether the
jump could be seen at all.

## Evidence

One game, one run of about four minutes: 12,188 frames, 39 events, then 20 on a repeat with the final player. Of
those 20, eight belong to two mountings, which the picture eases, and most of the rest fall where the hero jumps.
A shove at the dam and a camera snap on opening the glider had been found this way and smoothed earlier; no list
from before those repairs was kept, so their size rests on the builder's report.

## When not to use it

A fixed camera needs only the hero's trace. A game built on sudden motion, such as a fighting game, needs the
same list per move and not per run; judging a single animation belongs to motion-quality-gating.
