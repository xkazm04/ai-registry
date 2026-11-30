---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: admit-to-the-core-only-what-stopped-moving
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [a rule is proposed for the fast or parity-locked simulation core, a tuning pass keeps forcing core rebuilds and parity re-runs, a new feature needs the core to react to something it does not own]
---

# Admit to the core only what stopped moving

The named concern: deciding which rules live inside a simulation core that is locked by a twin
runtime, a restricted arithmetic or pinned replay goldens. The defect this prevents is a core
that grows by convenience until every tuning pass is a rebuild, a parity campaign and a
re-pin, and the team stops tuning because tuning has become expensive.

## Why membership has a price

Every rule inside a locked core is paid for on every change, not once. A change to a core rule
costs, at minimum:

- a rebuild of the fast runtime, often a slower build than the game code around it;
- the same change in the reference runtime, operation for operation, where a twin exists;
- a parity run, and a planted fault to show the run can still fail;
- a re-pin of every golden digest the change moves, with the decision recorded.

A rule outside the core, on the same fixed tick and in the same digest, costs one replay
re-pin. The difference is not a matter of taste. It is a multiplier on every future edit of
that rule, and the rules that change most are the ones that pay it most often.

## The admission test

A rule is admitted to the core when all three hold:

1. **A measured budget forces it.** Running the rule outside the core misses a stated frame
   budget on the target hardware, by a measured margin. "It looks hot" is not a measurement.
   Admit the loop the profile names, not the feature it belongs to.
2. **Its numbers have stopped moving.** The constants and branches have survived the tuning
   passes the feature is going to get. A rule whose speeds, radii or timers changed in the last
   few passes is still being designed.
3. **It has no reason to know game-side state.** Collision, steering, spatial queries and
   projectile steps are physics-shaped and stable. Mission rules, objectives, escalation
   ladders and economy rules change with the design and are read by many other systems.

When the first holds and the second does not, the honest answer is to keep the rule outside,
spend the budget elsewhere for now, and set a re-check for when the numbers settle. When a rule
fails the third test it stays outside regardless of cost.

## The port, not the flag

A feature outside the core that needs the core to behave differently reaches it through a
narrow port: one input set before the step, one query answered by the core, or a hand-over
in which an entity leaves the core and becomes the outside system's to drive. The tempting
alternative is a flag on the core's entities that turns on a special case. A flag puts a
game-side rule into both runtimes, and every later tweak of that rule pays the core's
price.

The hand-over is the strongest form. An entity the player takes control of leaves the core and
becomes a body the outside system simulates. The core's parity stays exact by construction,
and the outside system's handling tunes in data with no core rebuild. The cost is real and
should be written down beside the decision: the core no longer sees that entity, so anything in
the core that ought to react to it does not, until a port for that reaction is built.

## Shared numbers in a core with a twin

When a rule does enter a twin-runtime core, its constants come from one generated source that
both runtimes read. Tuning literals copied operation for operation into both runtimes are a
second authority for each number. The parity run catches drift between them, but only after
someone has edited one side and paid a failing run to learn it. If literals are copied, record
that as a deviation with the trigger that ends it, such as the first ticket that tunes them.

## Decision rules

- **When a rule is proposed for the core, ask for the profile and the tuning history** before
  the design. No measurement, no admission.
- **When a rule inside the core changed in each of the last several tuning passes**, move it
  out behind a port if the budget allows, and record why.
- **When a feature needs a special case inside the core for one mode**, build a derived input
  or a hand-over instead of a flag.
- **When a core holds a rule the admission policy excludes**, list it as a deviation with its
  reason. A policy the code does not meet, left unrecorded, stops being the policy.

## When not to use it

- **A simulation with no twin, no restricted arithmetic and no pinned goldens.** There is no
  locked core, and every rule costs the same to change.
- **A rule whose cost outside the core is the reason the feature exists.** Keep it out only if
  the feature can wait. Otherwise admit it, and budget for the re-verification it will cost.
