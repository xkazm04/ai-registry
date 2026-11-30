---
layer: technique
type: technique
subject: shared-field-navigation
technique: cost-layers-over-one-cell-word
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [several movement kinds must path over one grid map, the world is edited during play and fields must stay correct without stalling, a new movement kind or terrain fact is being added to a navigation grid]
---

# Cost layers over one cell word

The named concern: describing every cell once, compactly, so that any number of movement
kinds can derive their costs from it, and so that an edit to the world touches only the cells
it changed and only the fields that cover them.

## The cell word

Each cell packs the facts any mover could need into one machine word:

- **Physical facts**: solid, liquid, deep, damaging to stand on, solid for legged movers.
- **Ownership**: which side owns the obstacle in the cell, with neutral as its own value.
- **Strength**: a scaled measure of how hard the obstacle is to remove, clamped to the field's
  width.
- **Near-flags**: near solid, near liquid, near ground, near deep. These are a cheap stand-in
  for clearance: a mover pays extra beside walls and water, so routes keep off edges and large
  bodies do not scrape corners.

The word is the one authority for "what is in this cell" as navigation sees it. It is a copy
of the world's state, kept apart from it so a builder on another thread or a later tick reads
a stable array, and it is rebuilt from the world by one packing function.

## Movement kinds as pure functions

Each movement kind is a pure function of (mover's side, cell word) returning a cost or
impassable. A walker's function closes deep water and the mover's own walls and adds penalties
for edges and damage; an amphibious mover's function inverts the land and water terms; a flat
function returns one everywhere. Rules for writing them:

- **Pure and total.** No reads beyond the word and the side. A function that peeks at the
  world bypasses the copy and breaks threaded or tick-bound builds.
- **Impassable is a distinct return, never a large cost.** Where a cost means "only if nothing
  else exists", make it larger than any real route can sum to, and test it as a class at read
  time.
- **One function per kind, everywhere.** A kind's function is shared by every field and every
  line-of-sight test for that kind. Two definitions of "can a walker pass here" will disagree.

Adding a kind adds a function. Adding a fact adds bits to the word and a term to the functions
that care. Neither adds a grid.

## Keeping the word correct under edits

When a cell changes:

1. **Repack the cell**, and every cell of a multi-cell object.
2. **Repack the neighbours' near-flags.** Every flag derived from a neighbour must be
   maintained on both a change and its reversal. A wall that appears sets its neighbours'
   near-solid flag; a wall that disappears must clear it, after checking the neighbour's
   other neighbours. Maintaining one neighbour flag and not the others lets the rest go stale.
3. **Mark dirty only the fields that cover the cell.** A global change counter rebuilds every
   field for an edit anywhere; a windowed field should ignore edits outside its window.
4. **Refresh on a throttle.** Collect edits and rerun dirty fields at a bounded rate, so a
   burst of building produces one rebuild, not one per wall.
5. **Bump a search number instead of clearing.** Each cell stores the search number that last
   wrote it; a rerun increments the number and treats any cell with an older one as unvisited.
   The arrays are never cleared, and wraparound is handled by one rare full reset.

## The fill

With uniform costs, a first-in-first-out frontier gives exact distances in one pass. With
weighted integer costs, use an ordered frontier: a bucket queue indexed by distance visits
each cell once and is deterministic under a fixed neighbour order. A plain first-in-first-out
frontier that relaxes cells it has already set still converges, but re-expands cells each time
a cheaper route arrives, and its cost depends on the map's layout.

## The hierarchical layer

When a coarse layer of clusters with portals on their shared edges serves per-agent search,
an edit inside a cluster changes only the costs between that cluster's portals; an edit on a
cluster's edge can change the portals themselves, of that cluster and the neighbour across the
edge. Re-cut portals only for edge edits, and recompute internal portal-to-portal costs for
interior ones.

## Decision rules

- **When a new mover needs different costs, write a new function over the existing word.**
  Build a separate grid only when the fact it needs cannot be packed.
- **When a fact is derived from neighbours, maintain it on every edit that can change it**, or
  derive it at fill time from the neighbours' words.
- **When edits arrive in bursts, throttle by ticks, not wall time**, if the simulation replays.
- **When two kinds share a decision**, such as a vehicle choosing an exit, rank with that
  kind's own function. Borrowing another kind's field is a second model of the same question.

## When not to use it

- **A world with one kind of mover and two states per cell.** A walkable bit is the whole word;
  the machinery here is overhead until a second kind or a weighted cost arrives.
- **Facts that change every tick**, such as moving bodies. Packing them into the word forces a
  rebuild per tick. Handle them at read time as occupancy, or with local avoidance.
