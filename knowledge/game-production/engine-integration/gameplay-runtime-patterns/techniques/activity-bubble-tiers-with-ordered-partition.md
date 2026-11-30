---
layer: technique
type: technique
subject: gameplay-runtime-patterns
technique: activity-bubble-tiers-with-ordered-partition
status: forged
laws: [one-authority-per-quantity, a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [a world holds more simulated agents than can run at full fidelity, deciding which agents get contact resolution and which only move, a crowd or traffic simulation must replay identically, a neighbour query feeds a decision where the first answer wins]
---

# Activity bubble tiers with an ordered partition

The named concern: a world populated beyond what one step can simulate at full fidelity keeps
a *bubble* around the focus of play, and the agents inside it are simulated at a fidelity that
falls with distance. Two decisions make or break it. The first is how an agent's tier is
decided and how it crosses between tiers. The second is easy to miss: the spatial partition
that serves the full tier must return its query results in a fixed order. Unordered results
make a simulation that is correct on every step and different on every run.

## Three tiers, each defined by what it is allowed to do

- **Full.** Inside an inner radius. Pairwise contacts, steering against neighbours,
  perception, everything that needs to know who else is near. Only this tier is inserted into
  the partition, so the partition's cost scales with the agents the player can see interact,
  not with the population.
- **Reduced.** Between the inner and an outer radius. The agent keeps its identity and its
  own motion along a lane or a path, and does nothing that needs a neighbour. It is cheap
  because it is excluded from contacts, not because it updates less often.
- **Gone.** Beyond the outer radius the agent is despawned and its state discarded. The
  population is refilled by a spawner working in a ring the player cannot see.

Define a tier by the operations it may perform, never by an update rate alone. A reduced
agent that still runs contacts every fourth step is a full agent with a timing bug, and its
outcomes depend on which step the player arrived on.

## Tier is a pure function of the focus, decided once per step

An agent's tier is computed from the focus position and the agent's own state, at one fixed
phase at the start of the step, before the partition is built and before any behaviour reads
the tier. It is not derived from what is drawn, from what a streaming worker finished
loading, or from a timer, because all three depend on wall-clock time and would make the
simulation's population depend on the frame rate. One owner decides tier; everything else
reads the decision.

Compare squared distance against squared radius. It avoids a square root, it is exact in
any arithmetic that rounds identically, and it is the form that survives a cross-runtime
port. A radius is stated in world units beside the population density it was tuned for.
Where a factor is applied to a squared radius, the squared factor is written beside the
linear one it stands for. A bare factor of two and a half in a squared comparison will be
read by the next author as a linear one.

## Promotion: what the player engaged survives further

An agent the player has engaged — a pursuer, a combatant, a participant in an objective —
is *promoted*. It is full-tier regardless of distance, and it survives to a wider despawn
radius than the ordinary population. A pursuer that disappears at the ordinary boundary is
visible cheating, because the player was looking for it. A promoted agent is still despawned
eventually, at a stated multiple of the outer radius, or the bubble never shrinks after a
chase.

## A boundary that destroys state needs a gap

Crossing between full and reduced can be free if demotion keeps everything promotion needs:
identity, mode, heading. Crossing the outer boundary is not free, because the agent and its
state are gone. A boundary that destroys state needs hysteresis: spawn closer than you
despawn, and spawn outside the view, or an agent can be despawned and replaced on alternate
steps at the edge of the bubble. The rule is that the cost of crossing a boundary decides
whether it needs a gap.

The same reasoning applies to discarded state. A corpse in the reduced tier nobody can see
is removed at once; a corpse in the full tier lingers for a stated time. What survives a
tier change is chosen by whether the player could notice it went missing.

## The partition returns ids in a fixed order

Gameplay consumes neighbour queries sequentially. The first agent to claim a target wins,
the first overlapping body is pushed first, and contact impulses are summed in visit order,
and floating-point addition is not associative. When the result order comes from a hash
table's bucket order, from object addresses, from which cell happened to be filled first
last step, or from the order worker threads finished, the outcome differs between runs while
every step looks correct. This is the hardest kind of nondeterminism to find, because a
replay diverges hundreds of steps after the cause.

The cheap construction is a counting sort. Visit agents in ascending id order, count per
cell, give each occupied cell a start offset, then write ids into one flat array. Each
cell's ids are then contiguous and ascending, a query walks its cells in a fixed row-major
order, and no query ever sorts. Clear only the cells the last build touched, so the rebuild
is linear in the full-tier population and not in the grid's area.

A fixed order is not a meaningful order. Ascending id means the lowest id wins every tie,
and that can be visible: the same agent always reaches the doorway first. If it matters,
break the tie with a draw from a seeded stream, never by leaving the order to the container.
Slot ids are reused after a despawn, so the order is deterministic only if slot allocation
is too: take the lowest free slot, never a free list whose order depends on despawn history
that differs between runs.

## Procedure

1. Name the operations each tier may perform, and the radii in world units with the density
   they assume.
2. Put the tier pass first in the step, as a pure function of focus and agent state.
3. Build the partition over the full tier only, after the tier pass.
4. Use a construction whose query output is ordered by id within each cell, with cells
   walked in a fixed order.
5. Set promoted agents' despawn radius as a stated multiple, written in the same form the
   comparison uses.
6. Prove it: run the same input twice and compare state, then run once with agents
   allocated in a different slot order. If the second run's outcomes change, an order
   dependence remains.

## Decision rules

- **When a tier is derived from rendering, streaming or a timer, move it to the step's
  first phase**, because those inputs depend on the wall clock and the population then
  depends on the frame rate.
- **When a neighbour query feeds a first-come decision or an accumulation, its result order
  is part of the contract.** Write it down and test it.
- **When a boundary destroys state, give it hysteresis.** When it only changes fidelity,
  keep what the other tier needs and let it be crossed freely.
- **When ties are visible to the player, break them from a seeded stream.** Do not leave
  them to container order and do not leave them to the lowest id.

## When not to use this

- **When the whole population fits the full tier inside the frame budget.** Tiers add
  boundaries, and every boundary is a place for state to be lost. Measure first, as
  [spatial-partitioning-threshold](spatial-partitioning-threshold.md) requires.
- **When nothing needs to replay.** The fixed order costs almost nothing, but its tests do;
  a cosmetic crowd that never feeds gameplay can skip them.
- **For agents the design treats as persistent individuals.** A named character with a
  schedule is not part of a bubble. It is simulated abstractly off-screen, never despawned.
