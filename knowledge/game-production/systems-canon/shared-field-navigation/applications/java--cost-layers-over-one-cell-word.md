---
layer: application
type: application
subject: shared-field-navigation
technique: cost-layers-over-one-cell-word
stack: java
status: forged
verified_on: 2026-11-30
verified_against: java@17
---

# One packed int per tile, six cost lambdas, and two pathfinders reading it

Source tree: Mindustry at `19a0f40d44514f4802a8b79770456e7e32e34da0` (the root of every path
below). `java@17` is witnessed by `build.gradle:243 "options.compilerArgs.addAll(['--release', '17'])"`.
Every anchor was re-opened on 2026-11-30. This application also carries the tree's evidence
for the sibling technique, obstacle cost by controller, because both pathfinders price the
same packed word.

## The cell word

Navigation keeps its own copy of the world, one int per tile:
`core/src/mindustry/ai/Pathfinder.java:94 "tile data, see PathTileStruct - kept as a separate array for threading reasons"`.
The struct declares the facts: an eight-bit strength
(`core/src/mindustry/ai/Pathfinder.java:719 "@StructField(8) int health;"`), an eight-bit
owner, and flags for solid, liquid, leg-solid, deep, damaging, and the near-flags
(`core/src/mindustry/ai/Pathfinder.java:733 "boolean nearSolid;"`). One packing function builds
the word from the world (`core/src/mindustry/ai/Pathfinder.java:221 "public int packTile(Tile tile){"`).

## Movement kinds as pure functions

Each kind is a lambda of team and word only
(`core/src/mindustry/ai/Pathfinder.java:712 "int getCost(int team, int tile);"`), held in one
list (`core/src/mindustry/ai/Pathfinder.java:54 "public static final Seq<PathCost> costTypes = Seq.with("`).
Legs close only leg-solid cells
(`core/src/mindustry/ai/Pathfinder.java:66 "PathTile.legSolid(tile) ? impassable : 1 +"`); the
flat kind is one everywhere (`core/src/mindustry/ai/Pathfinder.java:85 "(team, tile) -> 1,"`).
Impassable is a distinct return value
(`core/src/mindustry/ai/Pathfinder.java:34 "static final int impassable = -1;"`). Confirmed.

**Deviation: an almost-impassable cost tested by a magic number.** The naval kind prices land at
7000 rather than impassable, and the reader has to special-case it:
`core/src/mindustry/ai/Pathfinder.java:703 "naval reports costs of 6000+ for non-liquids, even though they are not technically passable"`.
The technique asks for the class test to live with the cost function, not in a reader comment.

## Keeping the word correct under edits

**Repack the cell and its multi-tile object.**
`core/src/mindustry/ai/Pathfinder.java:309 "tile.getLinkedTiles(t -> {"` and
`core/src/mindustry/ai/Pathfinder.java:312 "tiles[pos] = packTile(t);"`. Confirmed.

**Neighbour flags: one of five maintained.** A new solid cell sets its neighbours' near-solid
bit (`core/src/mindustry/ai/Pathfinder.java:243 "tiles[other.array()] |= PathTile.bitMaskNearSolid;"`),
and a removed one clears it after checking the neighbour's own neighbours
(`core/src/mindustry/ai/Pathfinder.java:179 "tiles[arr] &= ~(PathTile.bitMaskNearSolid);"`).
Near-liquid, near-ground, near-deep and near-leg-solid are recomputed only for the edited cell.
That holds while the edits that change them, floor and terrain changes, do not happen in play;
the tree does not state that they never do. Deviation, by reading.

**Strength is packed at the last repack.** Strength is current health over forty, clamped:
`core/src/mindustry/ai/Pathfinder.java:262 "Math.min((int)(tile.build.health / 40), 80)"`. The
callers of the update found are construction, doors, team change and tile set
(`core/src/mindustry/entities/comp/BuildingComp.java:1838 "pathfinder.updateTile(tile);"` on a
team change); none on damage was found. A damaged wall is therefore priced at its health when
last repacked. A reading, not a measured failure.

**Throttle and dirty.** Edits set a flag (`core/src/mindustry/ai/Pathfinder.java:319 "needsRefresh = true;"`);
after the game update, at most every 100 ms, every field is marked dirty
(`core/src/mindustry/ai/Pathfinder.java:191 "if(now - lastRefreshTime < refreshIntervalMs) return;"`,
`core/src/mindustry/ai/Pathfinder.java:207 "mark every flow field as dirty, so it updates when it's done"`).
The fields cover the whole map, so "every field" equals "every covering field" here. A field
in the middle of a fill finishes before it restarts
(`core/src/mindustry/ai/Pathfinder.java:336 "if(data.dirty && data.frontier.size == 0){"`), so a
burst of edits never starves publication. The project's own note says the target refresh on
the same path is still too eager:
`core/src/mindustry/ai/Pathfinder.java:201 "TODO: this is super slow and forces a refresh for every tile changed!"`.

**Search number instead of clearing.**
`core/src/mindustry/ai/Pathfinder.java:443 "increment search, but do not clear the frontier"`,
the stale test `core/src/mindustry/ai/Pathfinder.java:526 "path.searches[newPos] < path.search"`,
and the rare reset on wraparound
`core/src/mindustry/ai/Pathfinder.java:447 "if(path.search >= Short.MAX_VALUE){"`. Confirmed.

**The fill.** The frontier is first-in-first-out
(`core/src/mindustry/ai/Pathfinder.java:506 "int tile = path.frontier.removeLast();"`,
`core/src/mindustry/ai/Pathfinder.java:527 "path.frontier.addFirst(newPos);"`) over weighted
costs, relaxing any cell a cheaper route reaches. It converges, and it re-expands cells; the
technique's ordered-frontier rule is the deviation. No fill time was measured against a bucket
queue.

## The hierarchical layer

Edits on a cluster edge re-cut portals, of the cluster and its neighbour:
`core/src/mindustry/ai/ControlPathfinder.java:364 "is at the edge of a cluster; this means the portals may have changed."`.
Interior edits recompute only the inner connections:
`core/src/mindustry/ai/ControlPathfinder.java:375 "there is no need to recompute portals for block updates that are not on the edge."`.
Confirmed.

## Obstacle cost by controller, over the same word

The autonomous ground kind prices an enemy wall at its packed strength:
`core/src/mindustry/ai/Pathfinder.java:58 "PathTile.health(tile) * 5 +"`. The commanded ground
kind prices the same cell at a sentinel
(`core/src/mindustry/ai/ControlPathfinder.java:25 "private static final int wallImpassableCap = 1_000_000;"`,
added at `core/src/mindustry/ai/ControlPathfinder.java:39 "PathTile.solid(tile) ? wallImpassableCap : 0) +"`),
keeps it in the graph for the fill, and the reader closes anything at or above a cap
(`core/src/mindustry/ai/ControlPathfinder.java:1481 "return amount != impassable && amount < solidCap;"`).
Before any search, a commanded unit tries the straight line
(`core/src/mindustry/ai/ControlPathfinder.java:1187 "if the destination can be trivially reached in a straight line, do that."`),
cached per tile crossed and per world edit
(`core/src/mindustry/ai/ControlPathfinder.java:1173 "cache raycast results to run every time the world updates, and every tile the unit crosses"`),
with a permissive test near the destination
(`core/src/mindustry/ai/ControlPathfinder.java:1175 "standard raycasting tends to break down"`). Confirmed.

Two deviations against that technique. The strength term is health, not time to break against
a stated attacker, so it carries no unit the walking cost shares. And the clamp sits below the
strongest walls: with `core/src/mindustry/content/Blocks.java:1706 "int wallHealthMultiplier = 4;"`,
a large wall at `core/src/mindustry/content/Blocks.java:1782 "health = 230 * 4 * wallHealthMultiplier;"`
has 3680 health against a clamp of 80 times 40, 3200, so the strongest large walls all price
the same.

## What this realization cannot show

- Whether floor or terrain edits happen in play, which decides whether the stale near-flags
  matter.
- Fill cost of the first-in-first-out frontier against an ordered one on real maps.
- How often a siege picks a wall section by stale strength.
