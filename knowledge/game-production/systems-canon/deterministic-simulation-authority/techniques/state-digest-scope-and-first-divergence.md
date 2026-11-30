---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: state-digest-scope-and-first-divergence
status: forged
laws: [an-instrument-proves-it-had-input]
shared_with: []
use_when: [defining the state hash a replay or determinism check compares, two runs hash differently and the report names only a checkpoint window, a determinism check passes while runs visibly diverge later]
---

# State digest scope and first divergence

The named concern: what a determinism digest covers, how its bytes are ordered, and what
happens when two runs disagree. The defects this prevents are a digest that calls two runs
equal until the divergence is many frames old, and a failure report that says "somewhere
before frame 600" and leaves the hunt to a person.

## What the digest covers

A digest covers **what can differ**, because a part it omits can differ without being seen.

1. **Physical bodies.** Position, rotation and velocities of every simulated body, each
   quantised to a declared step before hashing, for example a millimetre and a thousandth of a
   radian. Express positions relative to the module's own origin so the same module hashes
   alike wherever it stands.
2. **Game state.** Every value the rules keep that is not a body: scores, timers, flags,
   counters, the state of each system. It goes through a canonical text form with sorted keys
   and a fixed float precision.
3. **The generator.** Both its seed and its current position. Two runs that agree on every body
   and every value but have drawn a different number of random values will diverge on the next
   draw. A digest without the generator's position reports them equal until it is too late to
   tell why.
4. **The input state.** The value of every input in this tick and in the previous one, keyed
   by action name. Edge-triggered rules read both, so two runs that differ in a held key are
   different runs.
5. **The tick.** So that two runs at different ticks never compare equal by coincidence.

Changing the scope changes every digest once. Do it in one dated change, record the old and
new value of each golden, and state in the format's documentation what the digest covers.

## Byte order is set by names, never by memory

Every part of the digest is written in an order that two runs on two machines agree on: bodies in
scene-tree or identifier order, keys sorted as text, input actions sorted by name. Never
iterate a container whose order follows memory addresses or insertion timing. Canonicalise
values with more than one representation: a rotation and its negated quaternion are the same
rotation, so pick one sign before hashing.

## Quantisation is a declared tolerance

Quantising bodies before hashing absorbs differences below the step, which is useful because
it ignores harmless floating noise. It also means a divergence is detected when it crosses the
step, not when it begins, and a value near a rounding boundary can flip with a tiny difference.
Write the step down, and when a first divergence is reported, read the frames before it as
suspect too.

## From detection to location

Sampling a digest every few hundred frames detects a divergence cheaply and locates it
poorly. When two runs disagree, locate it automatically:

1. **Only after a mismatch**, re-run the same scenario, seed and frame count a few more times.
2. **Run A** records a per-frame trace of per-part digests: one short digest per body, per
   top-level state key, for the generator and for the input.
3. **Run B** replays against A's trace and stops at the first frame where any part differs,
   keeping that frame's parts.
4. **Run C** reaches the same frame to confirm which parts differ consistently.
5. **Report** the frame and the parts: the first differing frame, the first differing body by
   its path in the scene, and how many other parts differ there.

The per-part digests must read the same bytes as the full digest, through the same body
writer, so a part that differs is a part the full digest covers. Keep the full digest's code
unchanged when adding the parts, so existing goldens hold.

## Decision rules

- **When a determinism check runs a scenario twice, include an input-driven run**, not only an
  idle one. Nondeterminism that depends on input never shows on an idle run.
- **When the digest omits the generator or the inputs, add them**, accept the one-time change of
  every golden, and record it.
- **When a failure report names a window instead of a frame and part**, build the locator before
  the next hunt.
- **When digests are compared across versions of the simulation kernel**, do not. A digest is
  comparable within one version only.

## When not to use it

- **Live multiplayer desync checks that must run every frame on a budget.** The locator's three
  re-runs belong to the test harness. A live check samples cheaply and ships the trace for
  offline location.
