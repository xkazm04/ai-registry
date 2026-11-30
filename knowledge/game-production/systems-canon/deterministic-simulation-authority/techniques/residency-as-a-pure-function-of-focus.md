---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: residency-as-a-pure-function-of-focus
status: forged
laws: []
shared_with: []
use_when: [a streamed world feeds a deterministic simulation, a replay diverges only on slower disks or busier machines, background loading is being added to a simulation that already replays]
---

# Residency as a pure function of focus

The named concern: deciding which parts of a streamed world the simulation holds at each tick.
The defect this prevents is a simulation whose contents depend on how fast a background load
finished. It replays on the machine it was recorded on and diverges on any other, or on the
same machine on a busy day.

## The rule

The set of world pieces resident in the simulation is a pure function of the simulation's own
state, normally the focus point, evaluated once per tick in a fixed order. Loading speed
decides only how expensive it is to satisfy that set, never what the set is.

1. **Enter and leave by distance from the focus.** A piece enters when it comes within an
   entry radius and leaves beyond a larger drop radius. The gap between the two is hysteresis:
   it stops a focus on a boundary from loading and dropping the same piece on alternate ticks.
2. **Order the admissions.** When several pieces enter on one tick, admit them nearest first,
   with ties broken by a stable key such as the grid coordinate. Never break ties by the order a
   container happens to return.
3. **Fall back to a blocking load.** If a piece the function requires has not been read yet, read
   it now, on the tick, and pay the hitch. A missing piece that is skipped "until it arrives"
   makes the simulation's contents depend on timing.
4. **Prefetch ahead, outside the decision.** A prefetch radius larger than the entry radius lets
   background workers read pieces before the function asks for them. Prefetching changes only
   the cost of the blocking fallback, which in a well-tuned game almost never fires.
5. **Draw separately.** Drawing a resident piece can be time-sliced, pooled and dependent on
   the wall clock, because it never writes simulation state. The draw layer asks the residency
   which pieces exist. It never decides that.

## The failure it replaces

The usual first implementation stamps a piece into the simulation at the moment a time-sliced
activation finishes. Each piece arrives a few frames later on a slow machine than on a fast one,
so agents spawn on different ticks and the whole replay forks from the first difference. The
symptom looks like nondeterminism in the agents. The cause is that the world they stand in
was different.

## Evaluating it once per tick, from simulation state

- The focus is read from simulation state on the tick, not from the camera. A camera eases and
  leads on frame time, so a function of the camera is a function of the frame rate.
- The function runs before the systems that read the world on that tick, every tick, including
  the first. Run it once before tick zero so the opening frame and a resumed run start from the
  same resident set.
- Everything the admission writes into the simulation (tile maps, collision cells, spawn
  densities) is part of the replayed state and of the digest, or derived from something that is.

## Decision rules

- **When a replay diverges only on certain machines or under load**, suspect residency before
  agent logic. Record the resident set per tick in both runs and compare.
- **When the blocking fallback fires in normal play**, raise the prefetch radius or the worker
  budget. Do not remove the fallback.
- **When the drop radius equals the entry radius**, add hysteresis before shipping.
- **When a resident list is asked for every frame by draw code**, cache the sorted keys and
  re-sort only on change. The sort costs time and the order must not change between asks.

## When not to use it

- **A world small enough to be resident whole.** Load it all before tick zero and make the
  question disappear.
- **Streaming that feeds only drawing.** If no piece's arrival writes simulation state, the
  draw layer can stream however it likes.
