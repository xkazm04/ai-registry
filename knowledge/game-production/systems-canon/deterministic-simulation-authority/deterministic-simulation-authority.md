---
layer: golden-path
type: golden-path
subject: deterministic-simulation-authority
status: forged
use_when: [a game's simulation must replay identically from a seed and an input record, deciding whether a new rule belongs inside the locked simulation core or outside it, a replay or a parity run has diverged and nobody can say where, a save, a replay or a regression golden must survive a deliberate change to the rules]
techniques:
  - admit-to-the-core-only-what-stopped-moving
  - residency-as-a-pure-function-of-focus
  - save-as-seed-tape-and-hash
  - rules-outside-feed-the-core-as-derived-inputs
  - presentation-reads-never-writes-the-sim
  - state-digest-scope-and-first-divergence
  - composed-simulations-hash-as-alone
  - behaviour-ships-flagged-off-then-one-re-pin
  - snapshot-saves-that-survive-a-changing-game
---

# Deterministic simulation authority

Some games are built on a promise: the same build, the same seed and the same inputs give the
same game, tick for tick. Once that promise holds, a great deal becomes cheap. A bug report
is a recording. A regression test is a recorded run and the digest it ended on. A save is a
seed and the inputs that led to it. A balance experiment is two recordings that differ in one
knob. The promise is also fragile. Anything the simulation reads that is not the seed or the
input record breaks it: a frame time, a disk that finished loading early, the player's
language, a random draw a sound effect made, the order two objects happen to sit in memory.

This subject is the doctrine of who holds authority in such a game. It answers four
questions. What is authoritative inside the fixed-step core? What stays outside it, and how do
outside rules reach it without breaking the promise? How is determinism proven, and where is
it located when it breaks? How is the game changed on purpose without every recording and
golden turning into noise?

It does not own the fixed timestep itself or the order systems run in within one step. Those
belong to the gameplay runtime patterns subject, which owns update order and frame coherence,
and to the runtime observation subject, which owns the deterministic headless timestep used
for measurement. It does not own two runtimes agreeing about one set of rules: that is the
cross-runtime rules conformance subject, and this one assumes its machinery where a core has a
twin. It does not own seed streams for content generation, which the procedural level planning
subject's seed determinism contract covers. Here the step is given, and the question is
which state the step is allowed to depend on.

## Three rings, not one

A principal practitioner draws the game as three rings and knows which ring every system is
in.

1. **The locked core.** The hot loops whose every rule is held to a standard beyond replay: a
   twin runtime it must match exactly, a restricted arithmetic, golden digests a release
   pins. Changing a rule here costs a rebuild, a parity run and a re-pin. It is the most
   expensive code in the game to touch, which is the reason to keep it small.
2. **The replayed rules.** Game-side systems that run on the same fixed tick, draw from seeded
   streams, write their state into the same digest and replay with the core, but sit outside
   the locked core. They are deterministic and cheap to change: a change moves the replay
   goldens and nothing else.
3. **Presentation.** Sound, camera, effects, drawing, text layout, translation. It reads the
   simulation and never writes it, and none of its state enters the digest. It may depend on
   wall time and frame rate, because nothing replays it.

Most determinism failures are a system in the wrong ring. A cosmetic random draw that sits in
the replayed ring diverges the replay when presentation is switched off. A tuning-volatile rule
in the locked core turns every tuning pass into parity work. A rule outside the core that
reaches in through a back channel puts the core's outcome at the mercy of something the record
never captured.

## What a principal practitioner holds true

**The promise has a stated scope.** Same build, same seed, same inputs, same digest is the
minimum. Bit-identity across machines, operating systems and processors is a stronger claim
that needs a restricted arithmetic and a proof on each platform. Name which claim the game
makes, and what each feature that relies on determinism actually needs. A local replay needs
the minimum. A save that travels between devices, or a replay attached to a bug report from
another machine, needs the stronger one.

**The seed and the input record are the only doors.** Every other value the simulation reads
is a leak until shown otherwise. The usual leaks are the frame delta, the time a background load
finished, a locale-dependent string length, an unseeded or shared generator, an iteration over a
container whose order is set by memory addresses, and a platform maths function that rounds
differently from one library to the next.

**The core earns its members by measurement.** A rule enters the locked core when a measured
budget forces it there and its numbers have stopped moving. Rules still being tuned stay
outside, behind a narrow port, where changing them costs a replay re-pin rather than a parity
campaign ([admit-to-the-core-only-what-stopped-moving](./techniques/admit-to-the-core-only-what-stopped-moving.md)).

**What the simulation holds is a function of the simulation.** Which parts of the world are
resident in the simulation is decided from the focus, once per tick, with a fixed tie-break.
Background loading only makes that cheaper and never makes it earlier
([residency-as-a-pure-function-of-focus](./techniques/residency-as-a-pure-function-of-focus.md)).

**Outside rules enter as one derived input.** A rule outside the core that must change the
core's behaviour derives its value each tick from replayed facts and hands the core one input.
It does not record a second copy of that value, and it does not add a flag to the core for a
rule only one mode needs
([rules-outside-feed-the-core-as-derived-inputs](./techniques/rules-outside-feed-the-core-as-derived-inputs.md)).

**Presentation reads and never writes.** Cosmetic randomness comes from a counter seeded off the
master seed, not from a simulation stream. A freeze for game feel withholds time from the clock
rather than flagging the simulation. Timing derived from text reads the source text, not the
translation ([presentation-reads-never-writes-the-sim](./techniques/presentation-reads-never-writes-the-sim.md)).

**The digest defines "the same".** A digest covers what can differ: the bodies at a declared
quantum, the game state, the generator's seed and its position, and the input state. It is
written in a byte order fixed by names and structure, never by memory. When two runs differ,
the answer is a frame and a part, not a checkpoint window
([state-digest-scope-and-first-divergence](./techniques/state-digest-scope-and-first-divergence.md)).

**Composed simulations hash as they do alone.** Modules that share a world each get their own
physics space at their own origin and must produce exactly the digest they produce alone. An
offset copy in a shared space is not hash-stable
([composed-simulations-hash-as-alone](./techniques/composed-simulations-hash-as-alone.md)).

**A save is a seed, a tape and a hash.** On a deterministic simulation, the cheapest exact save
is the master seed, the input record up to that point and the digest there. A load re-simulates
and refuses on a mismatch. Its cost grows with play time, so the budget is stated
([save-as-seed-tape-and-hash](./techniques/save-as-seed-tape-and-hash.md)).

**A save that must outlive the rules is a snapshot built to be crossed.** The same save decision
forks here: when saves must load after content is added, renamed or retired, the state is
written as length-prefixed records with their own revisions, content is named through a
per-save table remapped on load, and every save carries the build that made it. A checkpoint
may carry both forms, the snapshot to load across builds and the tape to prove the state on
the same one ([snapshot-saves-that-survive-a-changing-game](./techniques/snapshot-saves-that-survive-a-changing-game.md)).

**Goldens move on purpose and once.** New behaviour lands behind a default-off flag with
byte-identical parity of the default path proved. Turning it on re-pins the goldens in one
dated decision that names the old and new digest
([behaviour-ships-flagged-off-then-one-re-pin](./techniques/behaviour-ships-flagged-off-then-one-re-pin.md)).

## The load-bearing distinctions

- **Locked core versus replayed rules.** Both are deterministic. Only the core carries twin
  parity or restricted arithmetic, so only the core makes every change expensive.
- **Recorded versus derived inputs.** A recorded input is on the tape. A derived input is
  recomputed from replayed facts each tick. Recording a derived value creates two authorities
  that can disagree.
- **Same-build replay versus cross-machine identity.** The first is a property of the code. The
  second is also a property of every maths library the code calls.
- **Digest equality versus state equality.** Two runs with equal digests are equal only in what
  the digest covers, at the quantum it reads.
- **Detection versus location.** A sampled digest says that two runs differ. A per-part digest
  re-run says the first frame and the part.
- **A deliberate re-pin versus a drifted golden.** A re-pin is a dated decision with both
  digests named. A golden that was overwritten to make a run pass is an untraceable change.

## What the naive build gets wrong

- **It ports every hot-looking rule into the fast core at once**, then spends each tuning pass
  rebuilding and re-proving parity for numbers that were never settled.
- **It stamps world chunks into the simulation when the background load completes**, so the
  game replays only on the machine it was recorded on, at the disk speed it had that day.
- **It draws sound variation from a simulation stream**, so a recording made with audio on
  never replays headless.
- **It records a derived value on the tape** "to be safe", then finds a replay where the tape
  and the derivation disagree and has no way to say which one is right.
- **It hashes positions and game state but not the generator**, so two runs report equal until
  the next random draw, and the divergence is blamed on whatever ran that frame.
- **It runs copies of a module side by side in one physics space at an offset** and calls that
  composition, then finds the hashes differ by distance.
- **It updates the goldens in the same change that moved them**, so nobody can tell a
  deliberate behaviour change from an accident that the update absorbed.
- **It serialises every system's state as the save** before the save format exists, and pays
  for a second source of truth that drifts from the first.

## Procedure, end to end

1. Write down the determinism claim and its scope: what must hold within one build, what
   should hold across machines, and what is never deterministic and may not be asserted on.
2. Place every system in a ring. Admit to the locked core only measured hot loops whose numbers
   have stopped moving, and give everything else a port.
3. Close the doors. Make residency a function of the focus, make outside rules feed the core as
   derived inputs, and move every cosmetic draw and every wall-time effect into presentation.
4. Define the digest: its parts, its quantum, its byte order. Sample it while recording, and
   when two runs differ re-run to name the first frame and part.
5. If modules share a world, give each its own space and origin, and prove each hashes as it
   does alone, with a tripped module excluded and the rest re-proved.
6. Build the save from the seed, the tape and the digest, state the re-simulation budget, and
   refuse on a mismatch.
7. Ship new behaviour flagged off with default-path parity proved, then turn it on with one
   dated re-pin.
8. Report what is not proven: platforms never compared, maths functions outside the
   restricted set, and digest parts never seen to fail.

## Seams with neighbouring craft

The step loop, its clamp and the order systems run in belong to the gameplay runtime patterns
subject. Pinning a rate for unattended measurement belongs to runtime observation. A twin
runtime's conformance suite, its tolerances and its divergence log belong to cross-runtime
rules conformance; this subject decides what is admitted into that twin and how its goldens
move. Seed streams for generated content belong to procedural level planning. Replicating one
scene many times for throughput, where identity of digests is not required, belongs to rigid
body simulation stability, and its offset-in-one-space pattern is exactly what this subject
forbids when digests must match.

## Status

Forged on 2026-11-30 from two projects: a top-down city game with a native bubble simulation
mirrored by a reference runtime, and a kernel that hosts many small physics games in one world.
Both prove same-build replay; one has a measured cross-operating-system save on one machine.
Neither has proven cross-processor identity, and one project hands its core a heading from a
platform maths function outside its own restricted operation set.
