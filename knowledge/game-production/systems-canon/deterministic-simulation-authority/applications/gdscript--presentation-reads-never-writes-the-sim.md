---
layer: application
type: application
subject: deterministic-simulation-authority
technique: presentation-reads-never-writes-the-sim
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# Sound dice off the master seed, hit-stop through the clock, text timing from the source

Source tree: `gtai` on `main` at `7d9d63690c81a97c273f2fc140b51cee970b3b3e` (the root of every
path below). The presentation code is engine script; `gdscript@4.7` is witnessed by
`project/project.godot:12 "config/features=PackedStringArray("`. The game is a top-down city game
with a fixed 60 Hz simulation that records and replays. All anchors were re-opened on
2026-11-30.

## The rule as the project states it

The audio feature declares its ring in its first lines:
`project/features/audio/README.md:4 "and never writes the sim, so replay and parity stay put."`
Drawing streamed chunks follows the same rule:
`docs/determinism.md:50 "is time-sliced and wall-clock"` and
`docs/determinism.md:51 "dependent, but it never touches sim state."`

## Cosmetic randomness: a counter, not a stream

The decision names the failure the technique describes:
`docs/decisions.md:166 "A stream created mid-run enters"` the replay state, so a windowed
recording with audio on would not replay headless with audio off. The dice are a counter seeded
from the master seed and a fixed name:
`project/features/audio/audio_dice.gd:18 "var full: int = RngRegistry.seed_for(master_seed,"`,
advanced by its own linear step
(`project/features/audio/audio_dice.gd:24 "_state = (_state * MUL + ADD) & MASK"`). The class
comment states why:
`project/features/audio/audio_dice.gd:5 "It is NOT a registry stream on purpose"`.

## Hit-stop: time withheld from the clock

`docs/decisions.md:118 "a hit-stop freezes the whole game by withholding frame time from the clock"`.
The clock eats the held time before accumulating:
`project/core/clock/sim_clock.gd:28 "var eaten: float = minf(_hold, _frame_delta)"` and
`project/core/clock/sim_clock.gd:30 "_accumulator += _frame_delta - eaten"`. Both alternatives
the technique rejects were rejected here, with reasons:
`docs/decisions.md:118 "Rejected: freezing only the view (FX, rigs and the sim would drift apart)"`
and `docs/decisions.md:118 "a sim-side freeze flag (it would enter the replay state for a feel effect)"`.

## Text timing: the source text, in ticks

`docs/decisions.md:65 "is computed from the package's source text in ticks, not from the translated string"`,
so `docs/decisions.md:65 "the sim and its replay hash do not depend on the player's locale"`.
Lines eligible on the same tick queue in package order, which the decision records as a
correction of an earlier reversed queue.

## Deviation: proven by construction, not by comparison

Each property above holds by construction, and unit tests cover the pieces:
`project/tests/unit/test_audio.gd:19 "func test_dice_are_a_pure_function_of_the_seed() -> void:"`
and `project/tests/unit/test_hit_stop.gd:25 "func test_a_hold_freezes_ticks_then_the_clock_runs_on() -> void:"`.
No test found in the tree records a run with presentation on and replays it headless with
presentation off, or replays one recording under two locales, and compares the digests. The
technique's "Proving it" section asks for exactly that comparison, with a planted cosmetic draw
routed through a simulation stream as the control. The standard stays. Here it is met by
argument, not by measurement.

## What this realization cannot show

- Any presentation system outside audio, hit-stop, chunk drawing and quest line timing. Camera
  and effects code was not walked for simulation writes.
- The decision text asserts the windowed-versus-headless divergence that a registry stream
  would cause. It was not reproduced for this application.
