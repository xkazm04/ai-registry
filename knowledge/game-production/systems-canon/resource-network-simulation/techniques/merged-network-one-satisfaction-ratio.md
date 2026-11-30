---
layer: technique
type: technique
subject: resource-network-simulation
technique: merged-network-one-satisfaction-ratio
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [many machines draw a fungible resource such as energy through player-built connections, consumers on one network are fed unequally depending on where they sit or when they update, network upkeep cost grows with the number of wires or nodes]
---

# Merged network, one satisfaction ratio

The named concern: sharing a fungible resource across everything a player has connected, at a
cost of one solve per network per tick, with an answer that does not depend on where a consumer
sits or when it updates. The defect it replaces is the per-consumer search, where each machine
finds its own route to a generator, the cost grows with consumers times wires, and the machine
nearest the generator is always fed first.

## The rule

All nodes joined by connections form one network object. The network, not the node, is the
unit of simulation for the fungible resource.

1. **Sum, once.** Each tick the network sums what its producers supply and what its consumers
   request, each already scaled to the tick.
2. **One ratio.** Satisfaction is supplied over needed, clamped to the range zero to one. Every
   consumer that draws directly receives the same ratio. A network with no demand reports full
   satisfaction; a network with nothing at all reports zero.
3. **Storage takes the difference in proportion.** On a surplus, every store charges by the
   same fraction of its free room. On a deficit, every store gives the same fraction of its
   charge. No store is drained first, so their levels move together and a player reads one
   level for the whole network.
4. **Buffered consumers fill, they do not draw.** A machine with its own small store, such as
   one that fires in bursts, receives the ratio times its request into that store, and runs from
   the store.
5. **Non-requesting consumers see a forecast.** A machine not drawing this tick receives the
   ratio it would get if it joined, computed with its own draw added to demand. Its decision to
   start is then made on a true figure, not on zero. Without the forecast, a machine that just
   got its other inputs runs one dead tick at zero, and a crowd of them starts and stops in
   step.

## Topology changes, not per-tick searches

Connectivity is derived when the player changes it, never per tick.

- **Merge small into large.** When a connector joins two networks, move the members of the
  smaller one into the larger, and retire the smaller object. The cost of a merge is the size of
  the smaller side, so a large base absorbs a new wire in constant work.
- **Split by search, once.** When a node is removed, start a breadth-first search from each of
  its neighbours that has not already been claimed by an earlier search in this removal, and
  give each search its own new network. Two neighbours still joined through another path end in
  one network because the second search finds its start already claimed.
- **Solve the new pieces immediately.** After a split, update each new network once, so a branch
  that lost its only generator loses its supply on the same tick, not on the next.
- **Keep member order stable.** Members are kept in insertion order and the split search visits
  neighbours in a fixed order. Floating-point sums depend on order; a replayed simulation that
  rebuilds a network must rebuild it in the same order.

## The one-tick lag

If networks solve before machines run, demand is what consumers requested at the end of the
previous tick. A machine that filled its output this tick still draws for one more. This is
normally the right trade: removing it needs a second solve after machines run, which doubles
the cost for an effect no player sees. What is not acceptable is leaving the lag unstated. Write
it into the design notes and into the jam test, which then asserts that demand falls within one
tick, not within zero.

## The authority

The ratio is the one authority for "how much did this consumer get". A consumer never computes
its own share from its distance to a generator, its neighbours' levels or a second model kept
for a display. The interface reads the same figures the network used: last supply, last demand,
stored, capacity, and a windowed mean of the balance for the trend.

## Decision rules

- **When consumers on one network disagree about how powered they are**, look for a second
  model. One network, one ratio.
- **When placing a single wire costs a visible hitch on a large base**, the merge is running the
  wrong way round. Merge the smaller into the larger.
- **When a branch cut off from its generators keeps running for a tick**, the split is not
  solving its new pieces at the moment of removal.
- **When designers want priorities** (defences fed before factories), add them as a small fixed
  number of priority classes inside one network, each with its own ratio taken from what the
  class above left. Never make priority a function of update order.
- **When replays diverge after a rebuild**, check member order after merges and splits before
  suspecting the consumers.

## When not to use it

- **Resources with identity or position.** Items on belts are passed, not solved.
- **Fluids where pressure, direction or travel time are part of play.** One ratio per network
  erases what the player is meant to see.
- **Networks where loss with distance is a mechanic.** A single ratio cannot express that the
  far end gets less; model the loss explicitly, as segments with their own ratios.
