---
layer: golden-path
type: golden-path
subject: resource-network-simulation
status: forged
use_when: [a game lets players build large numbers of connected producers consumers carriers and stores, the cost of a built world grows with what was placed rather than with what is moving, a production chain jams duplicates or loses items, choosing how energy or items are shared between many machines on one network]
techniques:
  - merged-network-one-satisfaction-ratio
  - efficiency-is-the-scarcest-input
  - accept-before-handoff
  - due-time-stamp-over-countdown
  - idle-entities-sleep-until-an-event
---

# Resource network simulation

Factory, logistics and colony games share one shape. The player places thousands of small
things: generators, wires, machines, belts, pipes, splitters, chests. Each is simple. The game
lives in how they connect, and in what happens when a long chain runs short of one input at
its far end. The player expects the world to keep running while they look elsewhere, to jam
and recover believably, never to create or lose an item by accident, and to stay smooth when
the base is ten times larger than the one the designers tested.

This subject is the doctrine for simulating such a world at a cost that scales with activity,
not with construction. A base of twenty thousand placed pieces where two hundred are doing
something should cost about two hundred pieces of work per tick. The naive simulation, where
every placed thing runs an update every tick and every unit of energy finds its own way to a
consumer, costs twenty thousand, and it also gives wrong answers: shares that depend on update
order, items that duplicate across a handoff, timers that drift.

It does not own the numbers. How much a machine produces, what a recipe costs, and whether the
economy has enough sinks for its faucets belong to the game economy tuning subject; this one
assumes the numbers and makes the simulation honour them. It does not own update ordering in
general or spatial partitioning; the gameplay runtime patterns subject owns those, including
distance-based fidelity tiers. It does not own what is replay-locked; where a resource
simulation must replay from a seed and an input record, the deterministic simulation authority
subject decides which state the step may depend on, and this one supplies the rules that make
the flows cheap enough to keep inside it.

## Two kinds of flow, two methods

A principal practitioner sorts every resource in the game into one of two kinds before writing
a line of simulation, because the two are simulated in opposite ways.

1. **Fungible flows.** Energy, and fluids where the game does not model pressure or position.
   A unit has no identity and no location inside the network. The right question is not "where
   does this unit go" but "how much of what was asked for can be supplied". These are **solved**:
   the connected network is one unit, it computes one answer per tick, and every member reads
   that answer.
2. **Discrete flows.** Items on belts, in pipes with slots, in carriers. A unit has a type, a
   position and an order. These are **passed**: an item moves from one holder to the next
   through a handoff that the receiver can refuse, and the network has no global solver at all.

Most performance and correctness disasters in this genre are one kind simulated with the
other's method. Energy pathed unit by unit through wires costs a graph search per consumer per
tick and gives order-dependent shares. Items "solved" as rates between machines lose the jam,
the stockpile and the visible belt that are the whole game.

## What a principal practitioner holds true

**Solve the network, not the nodes.** Connected nodes of a fungible flow form one network
object, updated once per tick. Production and demand are summed; one satisfaction ratio,
supplied over needed, is handed to every consumer; storage absorbs the surplus or covers the
deficit in proportion to what each store holds. Placing a connector merges two networks,
smaller into larger. Removing one rebuilds the remaining branches by graph search, once, at the
moment of removal, never per tick
([merged-network-one-satisfaction-ratio](./techniques/merged-network-one-satisfaction-ratio.md)).

**The scarcest input sets the rate.** A machine's efficiency is the minimum over its required
inputs, and energy is just one of those inputs. Progress advances by efficiency times the tick.
A machine whose output is full stops consuming, including its request for energy, so the
network's demand falls and backpressure reaches the generators without any special case
([efficiency-is-the-scarcest-input](./techniques/efficiency-is-the-scarcest-input.md)).

**Movement is a request the receiver can refuse.** An item changes holder only after the
receiver has said it will take it. If it will not, the sender keeps the item and tries again
next tick. Buffers are small and items keep a minimum spacing, so a blocked output fills its
belt and the jam walks backward one holder at a time. Conservation holds because there is no
step at which an item is in two holders or in none
([accept-before-handoff](./techniques/accept-before-handoff.md)).

**Time is a stamp, not a countdown.** A queued item records the tick it entered, or the tick it
is due. Checking whether it is ready is a comparison. Nothing is decremented per tick, so a
thousand waiting items cost nothing until one of them is looked at, and the stamp means the
same thing after a save and a load as long as it was taken on the simulation's own saved tick
([due-time-stamp-over-countdown](./techniques/due-time-stamp-over-countdown.md)).

**Idle costs nothing.** An entity whose update would change nothing for a while leaves the
update set, and any event that could change it puts it back: an item handed in or taken out, a
neighbour built or removed, a setting changed. Pieces with no behaviour at all never join. The
per-tick cost then follows the busy part of the base
([idle-entities-sleep-until-an-event](./techniques/idle-entities-sleep-until-an-event.md)).

## The tick, in order

Each technique governs a decision made at one point in the tick. Placing them in order shows
where their interactions are.

1. **Topology changes apply first.** Built and removed pieces merge or split networks and wake
   their neighbours. A tick never solves a network whose membership is half updated.
2. **Networks solve.** Each fungible network sums demand and supply and publishes its ratio.
   Demand is read from what consumers asked for at the end of the previous tick, so a machine
   that just ran out of output space still draws for one more tick. That one-tick lag is a
   design fact. State it in the design notes and in the tests, because the alternative, a
   second pass that re-solves after consumers update, doubles the cost for an effect players
   cannot see.
3. **Machines run.** Each awake machine takes the minimum over its inputs, advances progress,
   consumes its inputs in proportion, and offers its outputs onward.
4. **Carriers move.** Items whose stamp is due ask the next holder, and move only on a yes.
5. **Idle detection.** Anything that did nothing this tick counts toward sleep, and leaves the
   update set when the count is reached.

Changing this order changes the game. A network solved after machines run removes the lag but
makes a machine's efficiency this tick depend on machines updated before it. A carrier pass
before machines lets an item cross two holders in one tick in some directions and not in
others. Whichever order is chosen is fixed, documented and tested.

## The load-bearing distinctions

- **Satisfaction versus allocation.** A ratio applied equally to every consumer is fair,
  order-free and cheap. A per-consumer allocation in update order starves whoever is last, and
  "last" changes when the player rebuilds.
- **Potential versus actual efficiency.** What a machine could do with its inputs is a
  different value from what it does after its output is checked. A machine that is full has
  full potential and zero actual efficiency; a display that shows potential lies about a jam.
- **Accepted versus delivered.** An acceptance check that does not reserve room is valid only
  if the handoff follows immediately, in the same step, with nothing between.
- **A stamp's clock.** A stamp on the simulation's integer tick survives a save. A stamp on a
  session clock that restarts at load, or on a clock that advances by wall time, does not.
- **Asleep versus throttled.** Sleeping is skipping an update that would provably change
  nothing. Updating a far entity less often is throttling: it changes the outcome and belongs to
  fidelity tiers, not to sleep.

## Failure modes of the naive reading

- **Every placed piece in the update list.** Decorative walls, empty belts, full chests and
  idle machines each pay an update. The base doubles; the frame time doubles.
- **Energy pathed per consumer.** Cost grows with consumers times network size, and the
  consumers nearest the generator are always fed first.
- **Move, then check.** An item is placed in the receiver and removed from the sender in two
  steps with a capacity check between, and an item duplicates or vanishes on the tick a
  receiver fills.
- **A countdown in every queued item.** Ten thousand floats decremented per tick to do nothing.
  A countdown also freezes when its owner sleeps, so it resumes stale.
- **Displayed throughput from the nominal rate.** A stat that multiplies speed by capacity
  disagrees with the measured rate as soon as spacing, jams or frame time matter. Measure the
  shown figure, or state the basis it assumes.
- **Splitting networks on every tick.** Re-deriving connectivity per tick instead of on the
  topology change costs a graph search per network per tick for an answer that rarely changes.

## Determinism and the fixed step

These techniques are cheapest and most correct inside a fixed-step simulation that counts time
in integer ticks. A satisfaction ratio summed in floating point depends on summation order, so
the member lists keep a stable order (insertion order, rebuilt deterministically on a split).
Stamps compare integer ticks, not a clock derived from frame time. A wake is itself an event in
the tick's ordered stream: an entity that wakes in the middle of the carrier pass updates in the
same position in every run, or it waits for the next tick. A game that advances the world by
frame time can use every technique here, but it must say which clock each one reads, because
a world that slows down under load while a script-visible tick counter keeps wall time drifts
apart from itself.

## Measuring it

- **Cost per tick against active count.** Plot update time against the number of awake entities
  and against the number of placed ones. The first should be the line; the second should be
  flat once the base is mostly idle.
- **A conservation ledger.** Count every item created by a producer, destroyed by a consumer and
  held anywhere, per type, at the start and end of a long run. The difference is zero, exactly.
- **A jam test.** Block a chain's final output and assert that every upstream holder fills,
  every upstream machine reaches zero actual efficiency, and the network's demand falls by
  their draw within one tick.
- **A save mid-flight.** Save with items queued at every delay stage, load, and assert each
  leaves at the tick it would have left without the save.

## When this subject does not apply

- **A small, fixed world.** Fifty machines updated every tick cost nothing. Add sleep and
  merged networks when a measured frame says so.
- **Fluids with pressure, flow direction and propagation delay.** A simulation that models where
  fluid is inside a pipe network needs a flow solver, not one ratio per network.
- **An abstract economy with no placed carriers.** Rates between stocks are a spreadsheet; the
  game economy tuning subject owns them.
