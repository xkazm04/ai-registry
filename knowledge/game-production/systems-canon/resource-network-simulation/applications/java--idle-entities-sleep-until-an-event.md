---
layer: application
type: application
subject: resource-network-simulation
technique: idle-entities-sleep-until-an-event
stack: java
status: forged
verified_on: 2026-11-30
verified_against: java@17
---

# Buildings that leave the update group after a second idle, in an open-source automation game

Source tree: an open-source automation and tower-defence game, cloned at
`19a0f40d44514f4802a8b79770456e7e32e34da0` (the root of every path below). The language level
is witnessed by `build.gradle:243 "options.compilerArgs.addAll(['--release', '17'])"`. This is
an intake from an external repository: the tree confirms and bounds the technique, it does not
authorize it. All anchors were re-opened on 2026-11-30. Findings marked "by reading" were traced
through the code, not measured in a running game.

## Never join

A building enters the update group at creation only if its block declares per-tick behaviour
(`core/src/mindustry/world/Tile.java:668 "block.update && !state.isEditor()"`, consumed at
`core/src/mindustry/entities/comp/BuildingComp.java:128 "if(shouldAdd){"`). Walls and other
inert pieces are never iterated.

## Sleep after a second of no-op

The idle counter and the threshold are on the building
(`core/src/mindustry/entities/comp/BuildingComp.java:56 "timeToSleep = 60f * 1"`,
`core/src/mindustry/entities/comp/BuildingComp.java:654 "Call when nothing is happening to the entity."`),
and reaching it removes the building from the update group
(`core/src/mindustry/entities/comp/BuildingComp.java:658 "remove();"`). Waking adds it back
(`core/src/mindustry/entities/comp/BuildingComp.java:668 "add();"`).

The belt's predicate is the technique's provable no-op: no items and normal speed
(`core/src/mindustry/world/blocks/distribution/Conveyor.java:258 "skip updates if possible"`,
`core/src/mindustry/world/blocks/distribution/Conveyor.java:259 "if(len == 0 && Mathf.equal(timeScale, 1f)){"`).
A full, jammed belt never sleeps; it keeps paying an update to discover it cannot move.

## The wake list

Every external write the belt's predicate reads wakes it: an item handed in
(`core/src/mindustry/world/blocks/distribution/Conveyor.java:370 "noSleep();"`), a stack
inserted or removed through the base class
(`core/src/mindustry/entities/comp/BuildingComp.java:802 "noSleep();"`,
`core/src/mindustry/entities/comp/BuildingComp.java:795 "noSleep();"`), and any neighbour change
(`core/src/mindustry/entities/comp/BuildingComp.java:1159 "public void onProximityUpdate(){"`,
`core/src/mindustry/entities/comp/BuildingComp.java:1160 "noSleep();"`). Acceptance is a read that
works while asleep: the upstream belt asks
(`core/src/mindustry/world/blocks/distribution/Conveyor.java:301 "next.acceptItem(this, item)"`)
and the receiver answers from its own fields without waking
(`core/src/mindustry/world/blocks/distribution/Conveyor.java:354 "if(len >= capacity) return false;"`).

## Deviation: an area boost is not a wake event

An area effect writes the speed field from a distance
(`core/src/mindustry/world/blocks/defense/OverdriveProjector.java:110 "other.applyBoost(realBoost(), reload + 1f)"`),
and the boost setter does not wake its target
(`core/src/mindustry/entities/comp/BuildingComp.java:467 "public void applyBoost(float intensity, float duration){"`,
through `core/src/mindustry/entities/comp/BuildingComp.java:473 "timeScale = Math.max(timeScale, intensity);"`).
The boost's expiry is a countdown decremented only in the update
(`core/src/mindustry/entities/comp/BuildingComp.java:2273 "if((timeScaleDuration -= Time.delta) <= 0f){"`).
By reading, two consequences follow. A sleeping belt under a boost keeps a frozen remainder and
runs boosted for it after waking, even if the source is gone. And because the belt's predicate
requires normal speed, an empty belt that is awake inside a running boost's range is refreshed
before its countdown ends and does not sleep while the source runs; whether an empty belt in range costs an update per
tick depends on whether it was awake when the boost arrived. Both are the technique's "timed
state keeps the entity awake or is stamped" and "distance effects are the usual miss".

## Which clock: the source's own falsifier

Time matters to sleep, so the tree's clocks are recorded here. The world advances by a frame
delta clamped at a maximum, and the tree says so
(`core/src/mindustry/Vars.java:180 "the game will start to slow down"`;
`core/src/mindustry/ClientLauncher.java:86 "Mathf.clamp(result, 0.0001f, maxDeltaClient)"`).
The sleep counter reads that clamped delta
(`core/src/mindustry/entities/comp/BuildingComp.java:656 "sleepTime += Time.delta;"`), so a
second of idle is a second of world time. Consistent.

The saved tick does not. It advances by the raw frame delta
(`core/src/mindustry/core/Logic.java:528 "delta * 60f"`), it is what the save records
(`core/src/mindustry/io/SaveVersion.java:135 "state.tick,"`), and it is what in-game scripts read
as time (`core/src/mindustry/logic/GlobalVars.java:196 "varTick.numval = state.tick;"`). On a
machine that cannot hold the frame rate the world slows and the script-visible tick does not, so
script timing drifts from the world it drives. The tree moved script time off the system clock
for this reason (`core/src/mindustry/logic/GlobalVars.java:194 "having time be based off of user system time was a very bad idea."`)
and then based it on a counter that still follows wall time. Deviation: one simulation, two
clocks, no stated basis.

The queued-item stamps sit on a third clock
(`core/src/mindustry/world/DirectionalItemBuffer.java:26 "BufferItem.get(item.id, Time.time)"`).
The stamps are written into the save
(`core/src/mindustry/world/DirectionalItemBuffer.java:51 "write.l(l);"`) but the clock they were
taken on is not, and the readiness test releases an item both when the clock has passed it and
when the clock is below it
(`core/src/mindustry/world/DirectionalItemBuffer.java:34 "Time.time >= time + speed || Time.time < time"`).
By reading, after a load the stored stamps bear no relation to the current clock, so nearly every
queued item is released on the first tick whichever way the clock moved. The stamp itself is the
right representation; its clock is the defect the due-time technique warns about. The same file's
neighbour admits the displayed rate is frame-dependent
(`core/src/mindustry/world/blocks/distribution/Junction.java:33 "non linear, depends on fps"`).

## Deterministic port notes

The game does not replay from a record, so none of the above breaks it. A deterministic port would
take the integer tick for the sleep counter and every stamp, make an area boost a wake event (or
stamp its expiry), and decide whether a building woken mid-pass updates this tick or next.
