---
layer: golden-path
type: golden-path
subject: shared-field-navigation
status: forged
use_when: [many agents must reach the same few goals across a grid world, choosing between per-agent path search and a shared distance field, agents of different movement kinds share one map whose cells change during play, pathfinding cost grows with the number of agents or stalls when the world is edited]
techniques:
  - one-field-per-goal-and-movement-kind
  - cost-layers-over-one-cell-word
  - obstacle-cost-by-controller
---

# Shared field navigation

A wave of two hundred attackers walking at one base asks the same question two hundred times:
what is the cheapest way from here to there? Per-agent search answers it two hundred times. A
shared distance field answers it once, for every cell of the map, and each agent then reads
one number per neighbour and steps downhill. The cost of the field depends on the size of the
map and not on the number of agents, which is the whole reason the technique exists.

This subject is the craft of navigating many agents through a grid world that changes during
play by sharing fields rather than searching per agent. It covers how fields are keyed, built,
published and refreshed; how movement kinds become cost functions over one compact
description of each cell; and how the same obstacle costs differently depending on who is
moving and why.

It does not own what an agent decides to do or what it perceives. Which goal an agent picks,
when it gives up the chase, and whether it can see its target belong to the agent behaviour
authoring subject; here the goal is given. It does not own the spatial partitioning that
finds an agent's neighbours for separation or collision, which belongs to gameplay runtime
patterns. It does not own replay locks and digests, which belong to deterministic simulation
authority; this subject states only what a field build must do to stay inside them.

## What a field is

A distance field, also called an integration field, holds for every cell the cost of the
cheapest route from that cell to the nearest goal. It is filled outward from the goals: every
goal cell starts at zero, and a frontier expands to neighbours, each neighbour receiving its
parent's value plus the cost of entering it. When the frontier empties, every reachable cell
holds its true distance and every unreachable cell holds a value that says so.

An agent reads it by looking at its neighbours and stepping to the lowest. Because the field
was filled from the goals over the whole reachable set, there are no local minima other than
the goals themselves. That property is what separates a distance field from a hand-tuned
potential field, where an agent can settle in a hollow and never arrive. A field has many
goals at once for free: seed every target cell at zero and each agent walks to its nearest
one, which is exactly the behaviour a horde should have toward the nearest of several
objectives.

## When a shared field wins, and when it does not

The decision is arithmetic before it is taste. A field costs about one visit per reachable
cell per build. Per-agent search costs, per agent, the cells its search explores, which an
informed search keeps near the corridor between agent and goal.

- **Many agents, few goals: share a field.** Attack waves, fleeing crowds, a pursuit by a
  squad toward one quarry. Agent count stops mattering, and adding the hundredth agent costs
  one neighbour read per step.
- **Few agents, or one goal per agent: search per agent.** A commanded unit sent to a point
  nobody else is going to does not justify filling the map. An informed search, ideally over a
  hierarchy of clusters so its cost scales with the route rather than the map, is cheaper.
- **The middle case is a hybrid.** A coarse search over clusters finds the corridor, and a
  fine field is grown only inside the clusters on that corridor, keyed by the goal, so the
  next agent sent to the same goal reuses it. Idle fields are evicted after a declared period
  of disuse. This is the pattern that serves commanded groups: a dozen units ordered to one
  point share a field, and a lone scout pays only for its corridor.
- **The map is huge and the goal is local: window the field.** A field over a fixed window
  centred on the goal bounds the build cost regardless of map size. Agents outside the window
  need a fallback, and the fallback is stated, not discovered.

A field also loses when goals move every tick and agents are few. A moving goal makes every
rebuild a full rebuild. Throttle the rebuild to a cadence, and let the last stretch be direct
steering under line of sight, which both makes the chase look alive and stops the field from
having to be exact at the goal.

## What a principal practitioner holds true

**A field is keyed by everything that changes its costs.** The same goal costs differently for
a walker and a boat, and differently for the side that owns a wall and the side attacking it.
A field is therefore keyed by side, movement kind and goal kind, and shared by every agent
with that key. A field keyed by less sends boats across land
([one-field-per-goal-and-movement-kind](./techniques/one-field-per-goal-and-movement-kind.md)).

**No agent ever reads a half-filled field.** Filling is time-sliced off the hot path, and the
result is published only when complete: agents read the last complete field while the next
one fills. Before the first field completes, agents either wait or the first build runs to
completion before play starts. A partial field has a frontier of cheap cells and a hinterland
of unreached ones, and an agent reading it walks toward the frontier, not the goal.

**A replayed simulation cannot read whichever field finished first.** If the simulation is
hashed or replayed, the field it reads must be a function of the tick, not of how fast a
worker ran. Build on the tick, or bind the published field to the tick it was started on and
swap it at a declared later tick. Otherwise outcomes depend on machine load.

**Movement kinds are cost functions, not separate maps.** Each cell packs its traversal facts
into one compact word: solid, liquid, deep, damaging, owner, a scaled obstacle strength, and
precomputed near-flags that stand in for clearance. Each movement kind is a pure function from
that word to a cost or to impassable. Adding a kind adds a function, not a grid
([cost-layers-over-one-cell-word](./techniques/cost-layers-over-one-cell-word.md)).

**An edit is local, and so is its repair.** A changed cell repacks itself and the near-flags
of its neighbours, marks the fields that cover it dirty, and the refresh runs on a throttle so
a building spree does not stall pathing. A rerun bumps a search number instead of clearing the
arrays. A hierarchical layer re-cuts its portals only when the edit touches a cluster edge.

**Who is moving decides what an obstacle costs.** An attacker that can break a wall should see
the wall as a cost equal to the time to break it, so a siege finds the weak point. A unit the
player commanded should treat the same wall as effectively impassable and try a straight line
first, because the player meant "go there", not "dig through"
([obstacle-cost-by-controller](./techniques/obstacle-cost-by-controller.md)).

**Unreached is a value, not a large number.** A cell the fill never reached, a cell outside
the window, and a cell of a stale field each answer "unknown" to the reader. A reader that
treats them as far away ranks them after every reached cell, by an explicit rule; a reader that
treats them as a number picks among them arbitrarily.

## The load-bearing distinctions

- **Distance field versus direction field.** Storing distances and deriving the step at read
  time keeps tie-breaks, corner rules and a per-agent avoidance penalty in the reader. Baking
  directions is faster to read and loses all three.
- **Uniform versus weighted cost.** With one cost per step, a first-in-first-out frontier gives
  exact distances in one pass. With weighted costs it still converges if it relaxes cells, but
  re-expands them; an ordered frontier, such as a bucket queue over integer costs, visits each
  cell once.
- **Impassable versus expensive.** Impassable removes a cell from the graph. Expensive keeps it
  in, at a price. A sentinel cost that means "nearly impassable" must be larger than any real
  route and tested as a class at read time, or long routes sum past it.
- **Published versus filling.** The published field is read by agents; the filling one is
  touched only by the builder. They are two buffers, and publishing swaps which is which.
- **Field-following versus steering.** The field gets an agent to the neighbourhood of the
  goal. The last stretch, under line of sight, is steering.
- **Per-goal sharing versus per-agent identity.** Sharing a field makes agents with one key
  identical in their route. Variety comes at read time from tie-breaks and occupancy, never
  from per-agent fields.

## What the naive build gets wrong

- **It searches per agent per tick for a horde**, and the frame cost rises with the wave.
- **It keys the field by goal only**, and the amphibious and the legged walk where the walker
  walks, or cannot walk where they should.
- **It lets agents read the field while it fills**, and the first second of every wave has the
  horde walking toward wherever the frontier happened to be.
- **It rebuilds every field on every edit, in the frame of the edit**, so placing a row of walls
  stalls the game.
- **It bumps one global map version for every change anywhere**, so a change far outside a
  windowed field still rebuilds it.
- **It treats a breakable wall as impassable for attackers**, and the wave mills along the wall
  instead of breaching it; or treats it as cheap for a commanded unit, and the player's units
  start chewing through a wall they were only meant to walk around.
- **It ranks one movement kind's choices with another kind's field**, so a vehicle picks the
  exit that is short on foot.
- **It runs the fill on a worker in a hashed simulation**, and two replays of one recording
  diverge on a busy machine.

## Procedure, end to end

1. Count the agents and the goals. Choose field, per-agent search, the hybrid, or a windowed
   field by the arithmetic above, and write the choice down with the numbers.
2. Define the cell word: every traversal fact any movement kind needs, plus the near-flags.
   Write each movement kind as a pure function of the word and the mover's side.
3. Key fields by side, movement kind and goal kind. Seed every goal cell; fill with the
   frontier the cost model needs.
4. Publish complete fields only, by swapping buffers. Decide what agents do before the first
   field exists. If the simulation is replayed, bind builds and swaps to ticks.
5. On a world edit, repack the cell and its neighbours' flags, mark only the covering fields
   dirty, and refresh on a throttle with a search-number bump.
6. Give each controller its obstacle policy: cost-to-break for attackers, effectively
   impassable with a straight-line first try for commanded units.
7. Measure the build: cells reached, time per build, worst build under load. Report the budget
   and what was not measured, such as the cost of a rebuild when the goal moves every cadence.

## Seams with neighbouring craft

Choosing the goal, perceiving the target and deciding when to stop chasing belong to agent
behaviour authoring. Separation between neighbouring agents and the spatial index that finds
them belong to gameplay runtime patterns; this subject supplies the direction they separate
around. Locking the build to the tick, and what enters the digest, belong to deterministic
simulation authority. Where a field must agree between two runtimes, the conformance suite
belongs to cross-runtime rules conformance, and every new cost layer is a change to both.

## Status

Forged on 2026-11-30 from an open-source automation tower-defence strategy game with a
threaded field pathfinder and a hierarchical commanded-unit pathfinder, and a top-down city
game whose pursuit field lives in a locked native core mirrored by a reference runtime. The
first proves sharing at scale but publishes by copy and reads partial fields before the first
completes; the second builds on the tick but has one binary cost layer that a second movement
kind borrows. The first fills weighted costs with an unordered frontier and has not measured it
against an ordered one; the second's uniform costs make its plain fill exact.
