---
layer: technique
type: technique
subject: rigid-body-simulation-stability
technique: loose-load-on-a-sprung-vehicle
status: forged
laws: [a-number-carries-its-unit-and-basis, one-authority-per-quantity]
shared_with: []
use_when: [cargo must ride loose in a vehicle and fall off only when driven badly, logs or crates fly off a truck bed or never move at all, a loaded truck sits on its belly, wheels cast as rays slide or grip the same on every surface]
---

# A loose load on a sprung vehicle

The concern: cargo that is a real body, held only by the bed, its sides and friction. It should shift when the driver is
careless and stay when the driver is careful. Too free, and it is gone at the first bump. Glued, and the game has no stake. The
order of adjustment matters more than any single value.

## Adjust in this order

**1. Height of the sides.** It decides most. In a finished game with nine logs in a bed, one scripted driver, three
levels and three loads per setting (81 logs), logs on arrival:

| Side posts | Logs kept | Runs lost |
| --- | --- | --- |
| 0.05 m | 4 or fewer each run | 9 of 9 |
| 0.31 m | 4 to 8 | 3 of 9 |
| **0.62 m (shipped)** | 7 to 9 | 0 of 9 |
| 1.2 m | 9 in every run | 0 of 9 |

A log is about 0.5 m thick. Posts lower than one log lose the load; posts over two logs high remove the risk. The playable
range is between.

**2. Friction, but only its floor.** With the shipped posts, log friction of 0.3, 0.58 and 0.9 kept about the same number of logs (77, 73
and 74 of 81). At 0.15 seven of nine runs were lost. So friction has a cliff, not a slope. Stay clear of the cliff and
stop tuning it. An earlier scratch truck with rougher ground lost its whole load at 0.3, so the cliff's place depends on
the ground.

**3. The step.** Finer steps help only after the first two are right. This game ran at 120 a second.

## The load must be weighed by the springs

A vehicle controller often multiplies spring force by the mass of **its own body**. Cargo that is a separate body is then invisible to
the springs, though it still presses on the bed. In a scratch test an equal load on top doubled the sag, and with the
default force limit per wheel the loaded truck rested on its belly.

- Derive stiffness, damping and the force limit from the **loaded** mass; see
  [spring-by-frequency-and-damping-ratio](./spring-by-frequency-and-damping-ratio.md).
- Add a much stiffer stop near the end of travel, so a landing does not reach the ground.
- Scale tyre force by the vehicle and what is aboard **now**. A truck that lost half its load is lighter.

## A wheel made of rays reads nothing from the ground

The solver applies contact friction between touching bodies. A ray does not touch. Wheel grip in such a controller comes from its own
limit, and changing the ground's friction changes nothing. Look the ground kind up at the contact point, from the same
data that paints the ground, and set grip and drag there each step.

Use several rays across the wheel and take the strongest support, or the wheel drops into every gap between stones. Exclude the vehicle's
own body and include logs, or the truck drives through what it dropped. Push back on what the wheel stands on.

Whether grip per ground kind is **felt** is open. In the same nine runs one grip everywhere changed nothing: 73 logs either way,
within two or three seconds. It was not tested with people.

## Making it a fair game

- **Let the load settle before the player sees it.** Two hundred steps here.
- **Count a piece as lost after a short delay** outside the bed (0.35 s), so a bounce is not a loss.
- **Recovery keeps the load as it lies.** Restacking makes crashing a free repair.
- **End the run** when too few pieces are left and none can be fetched.
- **Continuous collision for the cargo.** Thin posts are exactly what a fast log passes through.
- **Do not let wheels collide with cargo in the bed,** or the suspension throws it.

## Decision rules

- **When cargo leaves at the first bump,** measure side height against the piece's thickness before touching friction.
- **When cargo never leaves,** drive badly on purpose. If careless driving also arrives full, lower the sides.
- **When cargo trembles at rest,** it is a stiffness problem; go to
  [instability-triage-by-stiffness-source](./instability-triage-by-stiffness-source.md).

## Evidence

One finished game, changed one value at a time in its own physics, with a scripted driver and its loading crane off; and one
scratch truck with the same ranking of posts over step size. One physics engine. Full-throttle driving with the
shipped values lost every run. Three loads per setting is few: read differences of a few logs as noise.

## When not to use it

When the load is decoration, fix it to the bed. When it must always arrive, fix it and show strain by sound and lean. For many small
grains use one body with a moving centre of mass.
