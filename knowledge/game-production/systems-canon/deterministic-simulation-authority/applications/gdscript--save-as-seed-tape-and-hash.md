---
layer: application
type: application
subject: deterministic-simulation-authority
technique: save-as-seed-tape-and-hash
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A quest checkpoint is a seed, a tape and a hash, and it crossed two operating systems

Source tree: `gtai` on `main` at `7d9d63690c81a97c273f2fc140b51cee970b3b3e` (the root of every
path below). The save code is engine script; `gdscript@4.7` is witnessed by
`project/project.godot:12 "config/features=PackedStringArray("` (feature tag 4.7). The game is a
top-down city game whose simulation runs on a fixed 60 Hz tick, with a native bubble
simulation mirrored by a script reference runtime. All anchors were re-opened on 2026-11-30.

## The decision

The format was chosen over per-system serialisation, with its cost written beside it:
`docs/decisions.md:162 "loading re-simulates and must hit the hash, else the save is refused"`,
`docs/decisions.md:162 "rejected: serialising every system's state"`, and
`docs/decisions.md:162 "Cost: a load re-simulates up to ~3 min of play headless (about 1 s)."`
That is the technique's stated re-simulation budget, in the form it asks for: minutes of play
against seconds of load.

## The three parts

The checkpoint record carries exactly the technique's three things plus the save point's
identity:
`project/features/save/checkpoint.gd:4 "the input tape before that tick and the sim's state hash"`,
with the fields `project/features/save/checkpoint.gd:16 "var master_seed: int = 0"` and
`project/features/save/checkpoint.gd:17 "var state_hash: String = "`. The schema is named
(`project/features/save/checkpoint.gd:9 "const SCHEMA: String = "`) and the file is written
through a temporary and renamed (`project/features/save/checkpoint.gd:7 "Written tmp -> rename so a crash never leaves half a file."`).

The digest is the replay digest, not a save-specific one:
`project/core/clock/sim_loop.gd:78 "SHA-256 over the tick, every RNG stream's state and every system's state."`
The same function samples the recording every 60 ticks
(`docs/determinism.md:25 "a SHA-256 state hash every 60 ticks"`), so a save is a checkpoint of
the replay machinery rather than a second mechanism.

## Load: re-simulate, compare, refuse

Resume builds a fresh session from the seed, preloads the tape and steps to the saved tick:
`project/boot/collect_call/quest1_session.gd:141 "while s.tick() < cp.tick:"`. Then it compares
and refuses: `project/boot/collect_call/quest1_session.gd:143 "if s.world.loop().state_hash() != cp.state_hash:"`,
freeing the world and returning nothing. The feature's own summary states the property:
`project/features/save/README.md:10 "so it is exact or refused (a stale or tampered save never half-loads)"`.

## Upward lesson: the slot checksum guards damage, the reader guards intent

The slot reader adds a check the first draft of the technique lacked. A save slot already has a
container checksum, but
`project/features/save/checkpoint_slot.gd:7 "The container's hash guards against damage, not against intent."`
A well-formed slot with a recomputed checksum could ask for an unbounded replay, so the reader
caps it (`project/features/save/checkpoint_slot.gd:10 "const MAX_TICK: int = 6 * 3600 * 60"`)
and rejects a tape that is out of order or reaches past the save tick
(`project/features/save/checkpoint_slot.gd:31 "input tape out of order or past the checkpoint tick"`).
The technique's "Two hashes, two jobs" section comes from here.

## Measured: a save crossed Windows and Linux

The cross-device trip was run, not assumed. The handheld ledger records a slot
`docs/handheld/LEDGER.md:162 "a slot written on one OS, resumed on the other, then +600 ticks"`,
on a scripted tape that is not idle, with a control:
`docs/handheld/LEDGER.md:162 "Control: one payload digit flipped"`. Both directions resumed on
the same digest and stayed equal for 600 more ticks. Its limits are stated in the same row:
`docs/handheld/LEDGER.md:162 "Limits: the editors"`. It was one machine, with Linux under a
compatibility layer on the same processor, and one tape.

## Deviations

**The save does not record the build.** The replay log records build identity
(`docs/determinism.md:36 "within one build, and a build mismatch is reported as a divergence"`),
but the checkpoint's fields stop at the seed, tick, digest and tape (lines 13 to 19 of the
checkpoint file cited above). After a deliberate rules change re-pins the digests, an older checkpoint fails
its hash and is refused, which is safe. The refusal cannot say "made by another version", so to
the player and in the log it reads the same as a tampered file. The technique's rule stands:
put the build identity in the save.

**A heading from the platform maths library reaches the simulation.** The core's own rule
restricts its arithmetic so it rounds identically everywhere:
`STANDARDS.md:191 "headings built from integer vectors"`, and the generator side honours it
(`docs/determinism.md:55 "Quarter-turn rotations are exact (no libm sin/cos)"`). The riot
spawner does not. It hands the simulation a heading from the trigonometric functions:
`project/features/city/city_spawner.gd:96 "var dx: float = cos(a * TAU / 16.0)"`. Both runtimes
receive the same spawned value, so parity and same-build replay are untouched. What it puts at
risk is the stronger claim the project only makes as a "should"
(`docs/determinism.md:4 "the native sim is bit-identical across machines"`): two maths libraries
that round one of these sixteen headings differently produce a different crowd, and a save that
travels between them is refused. The cross-system run above passed, but it does not show that the
tape spawned rioters, and it ran on one processor. Until the heading is built from an integer
vector table, a save crossing processors or maths libraries is unproven.

## What this realization cannot show

- Load time was stated in the decision (about 1 s for about 3 minutes) and not re-measured here.
- No save made before a re-pin was loaded after it. The refusal path is read from code.
- The cross-device evidence is one tape, one seed per direction, one machine.
