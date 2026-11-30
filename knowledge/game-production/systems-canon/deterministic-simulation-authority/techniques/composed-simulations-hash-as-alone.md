---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: composed-simulations-hash-as-alone
status: forged
laws: [structural-proof-is-never-sufficient]
shared_with: []
use_when: [several self-contained simulations run inside one shared world, a module's digest changes when a neighbour is added or moved, a scheduler pauses or slices some modules while others run]
---

# Composed simulations hash as alone

The named concern: running several self-contained simulations (minigames, rooms, independent
encounters) inside one world without letting any of them change another. The defect this
prevents is a module that is deterministic alone and not deterministic in company: its digest
depends on who stands next to it, where it stands, and which order the world loaded its
neighbours in.

## The rule

A module composed into a world produces exactly the digest it produces alone, for the same
seed, inputs and frame count. Not approximately. Exactly. The world's own gate runs every
composed module and compares each digest with its solo digest.

## How to make it true

1. **One physics space per module.** Each module's bodies live in a space of their own, created
   with the same gravity and damping the default space would have. Bodies in different spaces
   never meet, so a neighbour's contacts cannot enter this module's solver.
2. **Each module at its own origin.** Place every module's bodies at the origin of its own
   space, so the modules sit on top of each other and never meet. Floating-point precision
   depends on magnitude: the same scene simulated at a few tens of metres from the origin
   rounds differently from the same scene at the origin, and the difference compounds within
   seconds. Offsetting a module inside its own space is not hash-stable at any distance worth
   having.
3. **Queries go to the module's own space.** Ray casts, overlap tests and ground probes from a
   module's code ask the module's space, never the world's default one. One query routed to
   the shared space reintroduces every neighbour.
4. **No world coordinates in module state.** Module code reports positions relative to its own
   origin. A module that writes its global position into its state changes its digest with
   its placement even when the physics is untouched.
5. **Pausing is total.** When the scheduler does not give a module a tick, its scripts and its
   space both stop on that tick, and its bodies stay in the space while it is off. A module
   paused or ticked every Nth world tick must end in the same digest and frame count as one
   that ran continuously.
6. **Hash relative to the origin.** The digest reads body positions relative to the module's
   origin, so composition is checkable even when an origin is not zero.

## Why offsets in one shared space fail

Placing copies at a distance from each other in one shared simulation looks like isolation,
because the copies never touch. It is not. They share a solver, a broad phase and an island
order, so a neighbour three hundred metres away can still change a module's digest. And
moving a copy away from the origin changes its rounding even with no neighbour at all. That
pattern is acceptable for throughput work, where many copies only need to behave plausibly. It
is never acceptable where digests must match.

## When a module fails

A module that exceeds its processor budget on a tick, or faults, is excluded rather than allowed
to take the world down. The world is run again without it: not loaded, never ticked, reported
as tripped with its record. The remaining modules re-prove that they hash as alone, which they
can only do because they share nothing. The run's result is a failure naming the tripped
module, never a pass with one module quietly missing.

## Decision rules

- **When a module's digest changes with its neighbours, look for a shared space, a shared
  query or a shared generator** before looking at the module's own logic.
- **When a module's digest changes with its placement, look for world coordinates** in its
  state and its code before blaming precision. Then check whether its bodies sit at its
  space's origin.
- **When the scheduler slices or pauses modules, prove the sliced run equals the continuous
  run** with a probe that counts calls on ticks the module did not get. The count must be
  zero.
- **When composing a set the gate has not seen**, run the comparison in more than one load
  order and more than once.

## When not to use it

- **Modules that are meant to interact.** If two modules exchange bodies or forces, they are one
  simulation, and its digest is the composition's.
- **Replicated copies run only for throughput**, where no digest is compared.
