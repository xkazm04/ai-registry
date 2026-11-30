---
layer: technique
type: technique
subject: resource-network-simulation
technique: accept-before-handoff
status: forged
laws: []
shared_with: []
use_when: [items move between player-built holders such as belts sorters and machines, items duplicate or vanish when a receiver fills, a jam should propagate backward through a chain without a global solver]
---

# Accept before handoff

The named concern: moving discrete items between holders so that no item is ever created or
destroyed by the move, and so that a blocked chain stops and backs up by itself. The defects it
replaces are the move-then-check handoff, which duplicates or loses an item on the tick a
receiver fills, and the global flow solver, which costs a solve per tick for what a local rule
gives for free.

## The rule

1. **Ask, then hand.** The sender asks the receiver whether it will take this item from this
   side. Only on a yes does the sender call the handoff, and the handoff is the step in which the
   item leaves the sender and enters the receiver.
2. **Keep it on a no.** If the receiver refuses, the sender keeps the item where it is and asks
   again next tick. There is no failure path that drops the item, returns it to a pool, or parks
   it outside both holders.
3. **The question and the handoff are adjacent.** Nothing runs between the yes and the handoff.
   An acceptance check that does not reserve room is only valid if no other sender can fill the
   room in between, which in a single-threaded tick means calling the handoff on the next line.
4. **Buffers are small and items keep spacing.** A belt holds a few items with a minimum gap
   between them; a junction holds a few per lane. A receiver refuses when its entry is
   occupied. Small buffers make jams visible and quick to propagate; large ones hide a jam for
   minutes and then release it as a flood.
5. **One lane, one head.** An item that cannot leave blocks the items behind it in its own lane,
   and only its own lane. A crossing with four lanes keeps four queues, so a jam north does not
   stop traffic east.

## Why this conserves by construction

Every item is in exactly one holder at every point between steps, because the only operation
that changes its holder removes it from one and inserts it into the other in one step. A
conservation ledger then needs no special handling of in-transit items: counting every holder
counts every item. Every other design makes the ledger check in-flight lists, pending
reservations and "lost in the gap" counters, and each of those is a place for a bug to hide.

## How a jam propagates

No solver is needed. A machine whose output is full refuses. The belt feeding it cannot pass its
head item, so its items close up to minimum spacing and it refuses at its entry. The belt before
it does the same. The jam walks backward one holder per few ticks, at the speed items close up,
and clears forward the same way. The player sees the cause and the wave.

## Decision rules

- **When a ledger drifts by a few items over a long run**, look for a handoff that removes and
  inserts in separate steps, or for a refusal path that drops the item.
- **When a junction or splitter stalls every direction because one is blocked**, it has one
  queue for several lanes.
- **When a jam takes minutes to show and then floods**, the buffers are too large.
- **When two senders can offer to one receiver in the same tick**, the order of their offers is
  fixed (by position, or by a rotating cursor that is part of the saved state), never by update
  order.
- **When work is split across threads**, an unreserved acceptance check is no longer adjacent to
  its handoff. Either reserve the room at the check, or move all handoffs into one ordered pass.

## When not to use it

- **Fungible flows.** Energy and pressure-free fluids are solved per network; asking each unit
  for permission is pure cost.
- **Bulk transfers between stores with no visible carrier.** A transfer of a stack from one store
  to another can be a single checked operation on counts, as long as it removes and adds in one
  step.
