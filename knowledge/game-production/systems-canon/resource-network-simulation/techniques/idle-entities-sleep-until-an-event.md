---
layer: technique
type: technique
subject: resource-network-simulation
technique: idle-entities-sleep-until-an-event
status: forged
laws: []
shared_with: []
use_when: [per-tick cost grows with everything the player has built rather than with what is active, most placed pieces of a large base are idle at any moment, deciding which events must wake a sleeping entity]
---

# Idle entities sleep until an event

The named concern: keeping the per-tick cost proportional to the active part of a built world.
An entity whose update would change nothing leaves the update set, and the events that could
change it put it back. The defect it replaces is the update list that contains every placed
piece, where an idle wall, an empty belt and a full chest each pay an update every tick and
the frame time tracks the size of the base.

## The rule

1. **Never join if there is nothing to update.** A piece with no per-tick behaviour, such as a
   wall or a floor tile, is created outside the update set and never enters it.
2. **Sleep only on a provable no-op.** The sleep condition is a predicate under which the
   update, run now, would change no state: an empty belt at normal speed, a machine with zero
   potential efficiency and no timed effect running, a store with nothing to push. Count ticks
   for which the predicate held, and leave the update set when the count reaches a short
   threshold (about a second of ticks), so a belt with gaps between items does not thrash.
3. **Wake on every event that could falsify the predicate.** An item handed in or taken out, a
   stack inserted, a neighbour built or removed, a configuration change, a player or script
   touching the entity. Waking puts the entity back in the update set and resets the idle
   count.
4. **Receivers stay answerable while asleep.** Asking a sleeping entity whether it accepts an
   item is a read, and it must give the right answer without the entity being awake. The
   handoff that follows is the event that wakes it.
5. **Timed state keeps the entity awake or is stamped.** An entity with an effect that expires
   with time does not sleep, unless the expiry is stored as a due tick that is checked on wake.
   A countdown that is only decremented in the update freezes while asleep.

## Choosing the wake events

The wake list is the dangerous part. A missed wake event leaves an entity asleep while it has
work, and the bug looks like "this belt sometimes stops until I rebuild something next to it",
because rebuilding a neighbour is a wake event. Derive the list from the predicate, not from
memory: for each state the predicate reads, find every write to that state from outside the
entity, and make each one wake it. Then test: put each entity type to sleep, apply each external
write, and assert it is awake.

Effects that reach an entity from a distance, such as an area boost or an area slow, are the
usual miss. They write a field on the entity without handing it anything.

## In a deterministic simulation

The wake is itself an ordered event. An entity woken in the middle of a pass must either update
at a fixed position in that pass in every run, or join at the start of the next tick. The second
is simpler and is what most designs should choose. The update set's order must not depend on
when entities slept and woke: if waking appends to the end of a list, iteration order changes
with history, and anything order-sensitive in the update (a shared counter, a first-come
handoff) diverges. Keep the set ordered by a stable key, or make the update order-insensitive.

## Asleep is not throttled

Updating a far or unimportant entity every few ticks is a different decision. It changes what
the entity computes, so it belongs to fidelity tiers, which decide which state may change
outcome. Sleep is an optimization only because a sleeping entity's skipped updates would have
done nothing. When an entity cannot prove that, because it hosts behaviour the scheduler cannot
inspect or because it counts its own ticks, it is not a candidate for sleep, whatever its
activity looks like from outside.

## Decision rules

- **When frame time grows with base size on an idle save**, count awake entities. If it is most
  of them, the predicate is too strict or a wake event fires every tick.
- **When an entity stalls until a neighbour is rebuilt**, a wake event is missing. Find the
  external write the wake list lacks.
- **When an effect outlives its source after the entity wakes**, it was a countdown on a sleeping
  owner. Stamp it, or keep the owner awake while it runs.
- **When a replay diverges only after long idle periods**, check whether waking reorders the
  update set.

## When not to use it

- **Small worlds.** Sleep adds a predicate, a counter and a wake list to every entity type. Below
  a few thousand updating pieces, measure before adding it.
- **Entities that change every tick by design.** A generator burning fuel is never idle; give it
  no predicate rather than one that never holds.
