---
layer: application
type: application
subject: shared-field-navigation
technique: one-field-per-goal-and-movement-kind
stack: java
status: forged
verified_on: 2026-11-30
verified_against: java@17
---

# A threaded field cache keyed by team, cost and goal, published by copy

Source tree: Mindustry, an open-source automation tower-defence strategy game, at
`19a0f40d44514f4802a8b79770456e7e32e34da0` (the root of every path below). `java@17` is
witnessed by `build.gradle:243 "options.compilerArgs.addAll(['--release', '17'])"`, with
`build.gradle:198 "sourceCompatibility = JavaVersion.VERSION_17"`. Every anchor was re-opened
on 2026-11-30. The game has two pathfinders: a field pathfinder for autonomous units, and a
commanded-unit pathfinder covered at the end.

## The key

The field cache is a three-dimensional array indexed exactly by the technique's tuple:
`core/src/mindustry/ai/Pathfinder.java:97 "maps team, cost, type to flow field"`, allocated as
`core/src/mindustry/ai/Pathfinder.java:217 "cache = new Flowfield[256][maxCosts][maxFields];"`.
A field is created on first request and handed to the builder thread, never built by the
caller: `core/src/mindustry/ai/Pathfinder.java:358 "if(cache[team.id][costType][fieldType] == null){"`
and `core/src/mindustry/ai/Pathfinder.java:366 "queue.post(() -> registerPath(field));"`.

Movement kind comes from unit traits by one fixed precedence, naval first:
`core/src/mindustry/type/UnitType.java:894 "naval ? Pathfinder.costNaval :"` through
`core/src/mindustry/type/UnitType.java:897 "hovering ? Pathfinder.costHover :"`. Every
autonomous unit asks the shared cache with its own tuple:
`core/src/mindustry/entities/units/AIController.java:154 "pathfinder.getField(unit.team, costType, pathTarget).getNextTile("`.

The goal kind is a set of cells. The core field seeds every enemy core, and for the defending
team every enemy spawn point
(`core/src/mindustry/ai/Pathfinder.java:579 "for(Building other : indexer.getEnemy(team, BlockFlag.core)){"`,
`core/src/mindustry/ai/Pathfinder.java:583 "spawn points are also enemies."`), each at zero
(`core/src/mindustry/ai/Pathfinder.java:459 "path.weights[pos] = 0;"`).

## Time-sliced off the hot path

A low-priority daemon thread fills every field
(`core/src/mindustry/ai/Pathfinder.java:289 "thread.setPriority(Thread.MIN_PRIORITY);"`) with a
per-field budget, not a total one:
`core/src/mindustry/ai/Pathfinder.java:26 "private static final long maxUpdate = Time.millisToNanos(8);"`
and `core/src/mindustry/ai/Pathfinder.java:332 "each update time (not total!) no longer than maxUpdate"`.
The clock is read every two hundred expansions, as the technique advises:
`core/src/mindustry/ai/Pathfinder.java:535 "if(nsToRun >= 0 && (counter++) >= 200){"`.

## Publishing: confirmed in intent, two deviations in mechanics

Readers prefer the last complete field:
`core/src/mindustry/ai/Pathfinder.java:406 "use complete weights if possible; these contain a complete flow field that is not being updated"`.

**Deviation 1: publish by copy.** When the frontier empties, the builder copies the new weights
into the array readers hold:
`core/src/mindustry/ai/Pathfinder.java:545 "System.arraycopy(path.weights, 0, path.completeWeights, 0, path.weights.length);"`.
A main-thread reader during that copy sees part of the old field and part of the new. The
technique's rule is to swap references. No incident in the tree is attributed to this; it is a
reading of the code, not an observed failure.

**Deviation 2: partial reads before the first completion.** The same line that prefers the
complete field falls back to the filling one:
`core/src/mindustry/ai/Pathfinder.java:407 "int[] values = path.hasComplete ? path.completeWeights : path.weights;"`.
The hold-position guard only covers fields not yet set up
(`core/src/mindustry/ai/Pathfinder.java:385 "uninitialized flowfields are not applicable"`).
The project mitigates the common case by running the wave team's ground and naval fields to
completion at load
(`core/src/mindustry/ai/Pathfinder.java:134 "preloadPath(getField(state.rules.waveTeam, costGround, fieldCore));"`,
completed by `core/src/mindustry/ai/Pathfinder.java:469 "updateFrontier(path, -1);"`, where a
negative budget means no time limit). Any other key read in its first fill reads a partial
field.

## Reading

Diagonals are allowed only past two open sides
(`core/src/mindustry/ai/Pathfinder.java:429 "//diagonal corner trap"`), and a per-unit
avoidance penalty is added at read time without touching the shared field:
`core/src/mindustry/ai/Pathfinder.java:425 "int avoidance = avoid == null ? 0 : avoid[packed] > Integer.MAX_VALUE - avoidanceId ? 1 : 0;"`.

## The determinism rider, in context

The refresh throttle counts wall-clock milliseconds
(`core/src/mindustry/ai/Pathfinder.java:111 "private static final long refreshIntervalMs = 100;"`),
and units read whichever field the thread last finished. That is acceptable here because the
simulation is server-authoritative and not replayed from inputs; clients do not run the
pathfinder at all (`core/src/mindustry/ai/Pathfinder.java:326 "if(net.client()) return;"`).
The same design inside a hashed, replayed simulation would violate the rider.

## Upward lesson: the hybrid for commanded units

The dispatch expected commanded units to be the per-agent-search exception. The tree is more
interesting. Requests are per unit
(`core/src/mindustry/ai/ControlPathfinder.java:153 "//path requests are per-unit"`) and run a
coarse search over clusters
(`core/src/mindustry/ai/ControlPathfinder.java:1043 "var nodePath = clusterAstar(request, costId, node, dest);"`),
but the fine level is again a shared field, keyed by goal, cost and team
(`core/src/mindustry/ai/ControlPathfinder.java:1053 "FieldCache cache = fields.get(FieldIndex.get(goalPos, costId, team));"`),
grown only over the clusters on the coarse path
(`core/src/mindustry/ai/ControlPathfinder.java:1071 "addFlowCluster(cache, cx, cy, addingFrontier);"`)
and evicted after thirty updates unread
(`core/src/mindustry/ai/ControlPathfinder.java:254 "if(field.lastUpdateId <= state.updateId - 30){"`).
During a recompute, units keep following the previous field:
`core/src/mindustry/ai/ControlPathfinder.java:1608 "so units don't stutter during recalculations"`.
The file credits both published sources it builds on
(`core/src/mindustry/ai/ControlPathfinder.java:22-23 "Flow_Field_Tiles"`). The technique's
decision rules now name this hybrid.

The same file records the hazard the technique's publishing rule prevents: the goal-field map
is written on the worker and read on the main thread
(`core/src/mindustry/ai/ControlPathfinder.java:126 "//TODO: very dangerous usage;"`), with a
swallowed exception at the read
(`core/src/mindustry/ai/ControlPathfinder.java:1209 "rare crash due to remove() elsewhere"`).

## What this realization cannot show

- The cost of a copy-torn read in play. Nothing in the tree measures it.
- Build times. The budget is declared; no measured fill time per map size is recorded.
- Replay safety. The game never claims it, so it was not tested.
