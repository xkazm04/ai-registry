---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: save-as-seed-tape-and-hash
status: forged
laws: [a-verdict-is-bound-to-its-content]
shared_with: []
use_when: [designing saves or checkpoints for a game whose simulation already replays, a save format would have to serialise many systems that are still changing, deciding whether a save can travel between devices or survive an update]
---

# Save as seed, tape and hash

The named concern: saving a game whose simulation is deterministic. The defect this prevents
is a second source of truth: a per-system serialisation that every system must keep in step
with its own state, that drifts from it silently, and that half-loads when it is stale.

## The format

A save is three things:

1. **The master seed** the run started from.
2. **The input tape** up to the save point: every input change and the tick it took effect,
   nothing else.
3. **The state digest** at the save point, computed the same way the replay digest is.

Loading builds a fresh world from the seed, replays the tape headless to the save tick, and
compares the digest. A match means the state is exact by construction. A mismatch means the
save is refused, and the player is told it could not be restored. There is no partial load and
no "close enough".

Record a schema name and version, and the save point's identity (which chapter, which beat)
for the menu. Write it to a temporary file and rename it, so a crash never leaves half a save.

## Why it is the right default

- **Exactness for free.** Every system that replays is saved, including the ones added next
  month, with no save code of their own.
- **One authority.** The simulation is the only definition of the state. There is no
  serialised copy that can disagree with it.
- **Tamper and staleness evidence.** A tape edited by hand, or a save from a build whose rules
  have since changed, fails the digest and is refused rather than loaded wrong.

## The costs to state up front

- **Load time grows with play time.** Measure the headless re-simulation rate and state the
  budget: how many minutes of play re-simulate in how many seconds of load. Save points belong
  where that budget holds, typically at checkpoints rather than at arbitrary moments in a long
  session. When the budget no longer holds, add periodic full snapshots as an acceleration and
  keep the tape and digest as the proof of what each snapshot must reproduce.
- **A rules change invalidates old saves.** A deliberate change that moves the digest makes
  every save taken before it fail on load. Record the build identity in the save so the refusal
  can say "made by another version" instead of looking like corruption. Decide before release
  whether an update may break saves, and if it may not, keep the old rules loadable or migrate
  through a snapshot.
- **Portability is the cross-machine claim.** A save that moves between devices is only as
  portable as the simulation's arithmetic. If any value fed to the simulation comes from a
  platform maths function, a save from one device can be refused on another. Prove the trip on
  the device pairs that will make it.

## Two hashes, two jobs

A save slot usually also has a container checksum. It guards against damage: a flipped byte, a
truncated write. The state digest guards against a different thing: a tape that is well formed
but does not lead to the claimed state. A slot can pass its checksum and still be hostile or
buggy, for example a tape that asks for a billion ticks of replay with a recomputed checksum.
So the reader also bounds what a load may cost: a tick cap well above any real session, ticks
strictly increasing, no input at or past the save tick. A refused load costs nothing. A
billion-tick replay costs the player their evening.

## Decision rules

- **When the simulation replays and the save format does not exist yet**, start here rather
  than serialising systems.
- **When the measured re-simulation would exceed the load budget**, add snapshots and keep the
  digest check. Do not drop the check to make loads faster.
- **When a save is refused**, log the reason (cap exceeded, tape out of order, digest miss,
  build mismatch) and keep the file for diagnosis. A refusal the player cannot report is lost
  evidence.
- **When saves must cross devices**, run a write-on-one, load-on-the-other test with a tape
  that exercises input, plus a corrupted control that must be refused.

## When not to use it

- **A simulation that does not replay**, or replays only within one session.
- **Very long sessions with free-form saving** whose re-simulation can never meet the load
  budget. Use snapshots as the save and the digest as their check.
- **Saves that must survive arbitrary rule updates.** A tape is a program for one version of
  the rules.
