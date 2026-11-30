---
layer: technique
type: technique
subject: shared-field-navigation
technique: one-field-per-goal-and-movement-kind
status: forged
laws: [unmeasured-is-not-a-pass]
shared_with: []
use_when: [many agents walk toward the same goals and per-agent search cost grows with their number, deciding how distance fields are keyed, built off the hot path and handed to agents, a field build must stay inside a replayed or hashed simulation]
---

# One field per goal and movement kind

The named concern: building distance fields once and sharing them across every agent that
would have computed the same answer, without any agent ever reading a field that is half
built, and without the build making a replayed simulation depend on timing.

## The key

A field is keyed by the tuple of everything that changes its costs:

1. **Side.** Ownership changes cost: a side's own walls are closed to it, an enemy's walls may
   be breakable, a neutral wall is closed to everyone.
2. **Movement kind.** Walker, legged, hovering, amphibious, flying. Each is a cost function
   over the same cells.
3. **Goal kind.** Not a goal cell but a rule that yields a set of goal cells: "every enemy
   stronghold", "the pursuit target", "the rally point". Every cell in the set is seeded at
   zero, so each agent walks to its nearest goal without choosing one.

Every agent whose tuple matches reads the same field. A cache indexed by the tuple creates the
field on first request and registers it with the builder; agents never construct fields.

Derive the movement kind from the agent's traits by one fixed precedence (for instance
amphibious before legged before flying before hovering before walking), so an agent with two
traits maps to one kind everywhere.

## Building off the hot path

A full build visits every reachable cell. On a large map that is too slow for one frame, so
the build is time-sliced: the builder expands the frontier for a declared budget per pass,
checks the clock every few hundred expansions rather than every one, and resumes next pass.
Run it on a worker or spread it across frames; either way the agents never wait for it.

## Publishing only complete fields

Keep two buffers per field. The builder writes the filling buffer; agents read the published
buffer. When the frontier empties, the builder publishes by swapping references, so a reader
holds either the old complete field or the new complete one.

- **Swap, do not copy.** Copying the new field over the published buffer while agents read it
  lets a reader see half of each. Both halves are valid distances to different worlds, and the
  seam between them can hold a false minimum where an agent stops, or a pair of cells it
  bounces between.
- **Decide the empty case.** Before the first build completes there is nothing to publish.
  Either run the first build to completion at load for the fields every level is known to need,
  or have the reader answer "no field yet" and hold position. Falling back to the filling buffer
  sends agents toward the frontier.
- **Unknown is a value.** A cell the fill never reached and a cell outside a windowed field
  read as "unknown", distinct from any distance, and a reader ranks unknown cells after every
  known one by a stated rule.

## Reading

At read time an agent compares its cell with its neighbours and steps to the strictly lower
one, in a fixed neighbour order so ties resolve the same way every time. A diagonal step is
allowed only when both orthogonal cells beside it are open, or agents clip wall corners. A
per-agent penalty, such as a cell recently claimed by another agent, can be added at read
time to spread a crowd; it never enters the shared field.

## Determinism rider

When the simulation is hashed or replayed, a worker that publishes "whenever it finishes"
makes the field an agent reads depend on machine load, and two runs of one recording
diverge. Pick one:

- **Build on the tick.** The build runs inside the step, under a cadence such as every Nth
  tick, and only when its inputs changed. Simplest; it needs the window or the map small
  enough to fit the step budget.
- **Bind the swap to a tick.** Start a build at tick T from a snapshot of tick T's cells, and
  publish it at tick T plus a declared lag whether or not the worker finished early, blocking
  if it has not. The lag is design and is declared.

Either way the cadence counts ticks, never wall-clock milliseconds.

## Decision rules

- **When the number of agents per key is large and goals are few, share a field.**
- **When an agent's goal is its own, search for that agent**, over a hierarchy of clusters if
  the map is large. If several agents are then sent to the same goal, grow one fine field over
  the clusters the coarse search chose, key it by the goal, share it, and evict it after a
  declared period with no reader.
- **When the map dwarfs the goal's neighbourhood, window the field** around the goal and give
  agents outside it an explicit fallback.
- **When a field is replaced, readers keep the old one until the new one is complete.**
- **When the simulation replays, no field reaches an agent by timing.**

## When not to use it

- **A handful of agents with distinct destinations.** The field's per-build cost is paid for
  answers nobody asks.
- **Goals that move every tick with agents that are few and close.** Direct steering under
  line of sight, with a short informed search when sight breaks, is cheaper than rebuilding a
  field each cadence.
- **Continuous worlds navigated over a polygon mesh.** The sharing argument holds, but the
  mechanics of cell words and grid frontiers do not transfer unchanged.
