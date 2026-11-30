---
layer: application
type: application
subject: shared-field-navigation
technique: cost-layers-over-one-cell-word
stack: cpp
status: forged
verified_on: 2026-11-30
verified_against: cpp@17
---

# One pursuit field, one binary layer, and the cars that borrow it

Source tree: `gtai` on `main` at `d8628cc7fe75fcafacf05d41073026bfed8cf5e2` (the root of every
path below), a top-down city game whose bubble simulation is a native core mirrored by a
reference runtime in engine script. `cpp@17` is witnessed by
`native/SConstruct:56 "/std:c++17"`. Every anchor was re-opened on 2026-11-30.

## What conforms

**One shared field, built on the tick.** The police field is one integer breadth-first fill
toward the pursuit target,
`native/sim_core/src/flow.cpp:2 "shared by every cop and police car"`, over a window centred on
the target (`native/sim_core/src/sim_constants.h:110 "FF_W = 160;"`). It is built inside the
step (`native/sim_core/src/step.cpp:30 "if (heat_level_ != 0) flow_update(gx, gy);"`) on a tick
cadence (`native/sim_core/src/flow.cpp:35 "bool due = (ff_ticks_ % FF_EVERY) == 0;"`), and only
when the target cell or the map changed
(`native/sim_core/src/flow.cpp:38 "map_version_ == ff_map_version_) return;"`). That satisfies
the sibling technique's determinism rider by its first option; the wall-clock timing next to
it only feeds statistics (`native/sim_core/src/flow.cpp:43 "ff_stats_[FS_LAST_US] = (int32_t)us.count();"`).

**One compact cell description.** The core holds one byte code per metre cell:
`native/sim_core/src/sim_constants.h:56 "driving asphalt"`,
`native/sim_core/src/sim_constants.h:57 "kerb-side asphalt"`,
`native/sim_core/src/sim_constants.h:58 "sidewalk or plaza"`,
`native/sim_core/src/sim_constants.h:60 "prop or parked car (solid)"`.

**Unknown is a value.** The reader returns minus one for anything it cannot vouch for,
`native/sim_core/src/flow.cpp:76 "or -1 (outside, unreached, stale)"`, and the car's exit choice
ranks uncovered exits after covered ones by a stated rule,
`native/sim_core/src/car_route.cpp:108 "does not cover rank after every covered one, by straight-line distance"`.

**Straight line first.** A cop with sight walks straight and uses the field only without it
(`native/sim_core/src/people.cpp:164 "if (!see) flow_dir(x, y, mx, my);"`).

## Deviations

**One binary layer for two movement kinds.** The only cost function is a walkable test over
lane, kerb and sidewalk codes:
`native/sim_core/src/flow.cpp:18 "inline bool walkable(int c) { return c >= C_LANE && c <= C_WALK; }"`.
Foot cops are served correctly. Police cars are not a second kind in the field: a car picks its
junction exit by the foot field's distance,
`native/sim_core/src/car_route.cpp:107 "the open exit with the shortest flow-field distance at its far end"`,
read at `native/sim_core/src/car_route.cpp:116 "int f = flow_dist(ex, ey);"`. An exit whose
far end is close to the target only across a sidewalk or plaza ranks first, though the car's
road route from it may be long. This is the
technique's rule against borrowing another kind's field.

**The field does not see cars, which is right, and the fix was in behaviour.** The core says so
in a comment, `native/sim_core/src/police.cpp:183 "the flow field does not see cars"`, and the
police journal records the finding behind it,
`docs/day/2026-11-17/police/JOURNAL.md:167 "pressed into its own parked car forever (the flow field"`.
Simulated cars, moving or just parked by a crew, are bodies that change every tick, not
stamped cells; the technique keeps such facts out of the cell word and handles them at read
time. The project's fix, the crew getting out on the
side facing the point, is consistent with that. Not a deviation; recorded because the dispatch
expected one.

**A global map version.** Every chunk streamed in or out bumps one counter,
`native/sim_core/src/city_core.h:160 "map_version_ bumps on every stamp / clear (world.cpp)"`,
at `native/sim_core/src/world.cpp:67 "map_version_ += 1;"`, so a chunk loading outside the
160-metre window still rebuilds the field at the next due tick. The cadence bounds the cost.
The technique asks that only covering fields be dirtied.

**Whole-window refill.** Each build clears the window,
`native/sim_core/src/flow.cpp:54 "for (int k = 0; k < FF_W * FF_W; k++) ff_dist_[k] = (uint16_t)FF_UNREACHED;"`.
At 25,600 sixteen-bit cells the clear is small next to the fill, and the search-number rule is
for large or many fields. A deviation in form only; not worth a change on its own.

## What a lane-only car layer would cost under the twin rule

The rule: a reference runtime is kept permanently, with a parity gate,
`STANDARDS.md:184 "Keep a GDScript reference sim permanently, with a parity gate in CI"`, and
sim maths is restricted, `STANDARDS.md:191 "Sim maths uses only operations that round identically in both runtimes"`.
The reference copy of this field states its identity with the native one,
`project/features/city/sim/sim_flow.gd:3 "identical to native/sim_core/src/flow.cpp"`.

**Option A, a second cell layer.** A second predicate over lane (and, if cars may use it, kerb)
codes, a second 160 by 160 sixteen-bit array, and a second breadth-first fill at the same
cadence. Costs stay uniform, so the fill stays an exact breadth-first pass in integers, which
the restricted-maths rule already allows. The measured foot build is
`docs/decisions.md:72 "Native build 100-150 us, worst 329 us (budget 2 ms)."`, and a lane fill
reaches a subset of those cells, so native cost at most roughly doubles; that is an estimate,
not a measurement. The reference runtime is the expensive side:
`docs/decisions.md:73 "the GDScript reference builds the flow field in 21-31 ms"`, so the
fallback hitch roughly doubles too. The budget is already contended in gate runs:
`docs/day/2026-11-03/vehicles/JOURNAL.md:272 "flow field max 6150 us > 2 ms budget (last field 135 us): a contention spike."`.

**Option B, a road-tile layer.** Cars already route on the eight-metre tile grid
(`native/sim_core/src/sim_constants.h:13 "tile map width (8 m tiles)"`). A breadth-first fill
over road tiles in the same window is 20 by 20 tiles, 400 nodes against 25,600 cells, and it
is the cars' own representation, which is what the technique asks for. This is the cheaper
layer in both runtimes and the one to try first.

Either option is a change to both runtimes, a new parity case with its planted mutation, and a
change to police car trajectories, so the replay goldens move. Under the project's own
doctrine it ships flagged off with default-path parity proved, then turns on with one dated
re-pin.

## What this realization cannot show

- That a car has actually chased down a plaza-short exit in play. The deviation is read from
  the code; no clip or test in the tree shows it.
- The cost of either option. Neither was built.
- Whether the field's state enters the digest. That was not checked for this application.
