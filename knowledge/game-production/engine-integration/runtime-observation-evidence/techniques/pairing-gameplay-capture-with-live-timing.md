---
layer: technique
type: technique
subject: runtime-observation-evidence
technique: pairing-gameplay-capture-with-live-timing
status: forged
laws: [a-number-carries-its-unit-and-basis, a-verdict-is-bound-to-its-content, unmeasured-is-not-a-pass]
shared_with: []
use_when: [publishing gameplay footage beside a live frame rate, comparing a promotional capture to playable graphics, a fixed rate movie looks smooth while play stutters, matching a benchmark route to a scripted recording]
---

# Pairing gameplay capture with live timing

A movie can contain exactly sixty pictures for every second of action
while the recorder spends several seconds producing them. A live run can
average sixty renders in a second and still have a long pause between two
of them. Both numbers can be correct even when the fight in the movie
ran on a different route.

## Decide what the comparison claims

| Claim | What to keep | What would disqualify it |
| --- | --- | --- |
| The recording shows the encounter that was measured | Starting state, build, input schedule, active tick count and ordered landmarks | A different branch, weapon, opponent or order of encounters |
| The pictured detail is available while playing | Same camera, tick, framing, resolution, sampling and effect settings | A hidden interface, wider view or higher quality setting presented as the live view |
| The game met a pacing target | Real elapsed intervals from the declared measurement point, device and configuration | Substituting recording cadence or simulation steps for live intervals |

The claims are separable. A higher quality render can illustrate the same
route. Label its settings and show an ordinary play frame at a matching
tick when the difference could affect the judgement.

## Run and join the passes

1. Decide which events would expose a shortcut. In a siege, both routes
   might destroy the radio at the same time. Record which pumps fell and
   the order of the mortar volleys. Equal duration and score alone leave
   the routes ambiguous.
2. Drive the same playable rules twice. Record the movie on its controlled
   clock. Collect live intervals with the intended cap and presentation
   policy, without the movie writer. Reserve a separate window for loading
   and result screens. Report where the clock was read. A render callback
   alone cannot prove when a display showed the picture.
3. Compare the route records before attaching measurements. Reject a
   mismatch. If only end counters survive, describe the agreement at that
   weaker level. Do not claim identical trajectories.
4. Validate the movie's active span separately from opening and closing
   holds. For a one-based still number and one picture per tick, picture
   one starts at time zero. After dropping the first 300 pictures, the
   first retained picture is 301. Check both ends of a cut.
5. Report the live interval distribution, worst interval and number over
   the declared limit. Locate stalls by accumulating elapsed live time.
   To relate a stall to an attack, also log the simulation tick with each
   live sample. Some frames span several ticks. The same ordinal in a
   separately encoded movie has no such relationship.

## Negative controls

Swap in a shorter victory, change one objective and keep the final score,
then replace the raw timing trace while leaving its summary unchanged.
The comparison should reject each substitution it has enough information
to detect. If the scenario deliberately branches on human input, compare
named phases across runs and disclose the different routes. A scripted
run can establish reachability and pacing. Control comfort needs players.
