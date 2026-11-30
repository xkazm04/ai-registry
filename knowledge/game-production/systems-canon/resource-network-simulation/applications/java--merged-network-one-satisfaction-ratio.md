---
layer: application
type: application
subject: resource-network-simulation
technique: merged-network-one-satisfaction-ratio
stack: java
status: forged
verified_on: 2026-11-30
verified_against: java@17
---

# An energy network as one object with one coverage ratio, in an open-source automation game

Source tree: an open-source automation and tower-defence game, cloned at
`19a0f40d44514f4802a8b79770456e7e32e34da0` (the root of every path below). The language level
is witnessed by `build.gradle:243 "options.compilerArgs.addAll(['--release', '17'])"`; the
comment three lines above it still says java 8, which the flag contradicts. This is an intake from
an external repository: the tree confirms and bounds the technique, it does not authorize it.
All anchors were re-opened on 2026-11-30.

## One network object, updated once

Every connected set of energy buildings is a graph object with its own updater entity
(`core/src/mindustry/world/blocks/power/PowerGraph.java:31 "entity = PowerGraphUpdater.create();"`),
so the graphs are updated as a group, one call each per tick. The game loop runs that group
before the buildings:
`core/src/mindustry/core/Logic.java:487 "Groups.powerGraph.update();"` and then
`core/src/mindustry/core/Logic.java:491 "Groups.build.update();"`.

## One ratio, storage in proportion

Demand counts only consumers that asked this tick
(`core/src/mindustry/world/blocks/power/PowerGraph.java:111 "if(consumer.shouldConsumePower){"`).
After storage has covered a deficit or absorbed a surplus, one coverage value is computed
(`core/src/mindustry/world/blocks/power/PowerGraph.java:189 "Math.min(1, produced / needed)"`)
and every direct consumer that is drawing gets exactly it
(`core/src/mindustry/world/blocks/power/PowerGraph.java:204 "consumer.power.status = coverage;"`).
Buffered consumers fill their own store by the same coverage
(`core/src/mindustry/world/blocks/power/PowerGraph.java:198 "cons.requestedPower(consumer) * coverage * consumer.delta()"`).

Stores move together. A deficit takes the same fraction from every battery
(`core/src/mindustry/world/blocks/power/PowerGraph.java:164 "battery.power.status *= (1f-consumedPowerPercentage);"`),
and a surplus fills the same fraction of every battery's free room
(`core/src/mindustry/world/blocks/power/PowerGraph.java:181 "battery.power.status += (1f - battery.power.status) * chargedPercent;"`).

**Upward lesson taken: the forecast for a consumer that is not drawing.** A consumer that is not
requesting this tick does not get zero; it gets the ratio it would see if it joined
(`core/src/mindustry/world/blocks/power/PowerGraph.java:205 "invalid consumers get an estimate, if they were to activate"`).
The technique's rule 5 comes from this line.

**Confirmed: a starved machine withdraws its request.** A machine missing any non-energy input
switches its energy request off
(`core/src/mindustry/entities/comp/BuildingComp.java:1979 "if(cons != block.consPower && result <= 0.0000001f){"`,
then `core/src/mindustry/entities/comp/BuildingComp.java:1980 "shouldConsumePower = false;"`),
so idle factories do not lower everyone else's ratio.

The interface reads the network's own figures, including a trend over a window of 60 samples
(`core/src/mindustry/world/blocks/power/PowerGraph.java:21 "new WindowedMean(60)"`). No consumer
keeps a second model of its share.

## Merge small into large, split by search

A building placed next to a network merges graphs through its neighbours
(`core/src/mindustry/entities/comp/BuildingComp.java:1166 "other.power.graph.addGraph(power.graph);"`),
and the merge turns round when the other side is larger
(`core/src/mindustry/world/blocks/power/PowerGraph.java:263 "if(graph.all.size > all.size){"`),
retiring the absorbed graph's updater
(`core/src/mindustry/world/blocks/power/PowerGraph.java:269 "if(graph.entity != null) graph.entity.remove();"`).

Removal calls the graph's split
(`core/src/mindustry/entities/comp/BuildingComp.java:1174 "power.graph.remove(self());"`), which
does not remove anything; it builds new graphs
(`core/src/mindustry/world/blocks/power/PowerGraph.java:341 "it creates *new* graphs that contain the correct buildings"`).
A neighbour already claimed by an earlier branch's search is skipped
(`core/src/mindustry/world/blocks/power/PowerGraph.java:347 "if(other.power.graph != this) continue;"`),
and each new branch is solved at once
(`core/src/mindustry/world/blocks/power/PowerGraph.java:371 "update the graph once so direct consumers without any connected producer lose their power"`).

## The one-tick lag, unstated

The request flag the network reads is written during the building update
(`core/src/mindustry/entities/comp/BuildingComp.java:2277 "updateConsumption();"`), which runs
after the graphs. A machine whose output filled this tick is still counted in demand on the
next. The tree does not state this lag anywhere a designer would read it. Deviation against the
technique's rule that the lag is written down and tested; the lag itself is the right trade.

## Where the tree falls short of the standard

- **Member order is not stable.** The member lists are declared with the ordered flag off
  (`core/src/mindustry/world/blocks/power/PowerGraph.java:15 "new Seq<>(false, 16, Building.class)"`),
  which in this collection library lets a removal move the last member into the gap. Floating
  point sums over the list then depend on build history. The game does not replay from a
  record, so this costs it nothing today; a deterministic port would need ordered lists.
- **Rates are scaled by a variable frame delta.** Supply and demand are multiplied by each
  building's delta, and the balance trend divides by it
  (`core/src/mindustry/world/blocks/power/PowerGraph.java:238 "/ Time.delta);"`). The ratio is
  dimensionless and survives that; any figure shown per second carries the frame time as part of
  its basis.
- **No priority classes.** Every consumer on a network gets the same ratio. The only directional
  element is a one-way link between two networks, which the graph has to special-case in its
  accounting (`core/src/mindustry/world/blocks/power/PowerGraph.java:24 "diodes workaround for correct energy production info"`).
  That is consistent with the technique, which allows priority only as fixed classes or
  separate networks, never as update order.
