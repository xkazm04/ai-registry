---
layer: application
type: application
subject: gameplay-runtime-patterns
technique: update-order-and-frame-coherence
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# One clock, one raw-delta reader enforced by lint, and a hit-stop that replays cannot see

Source tree: `gtai` at `7d9d63690` on `main`, read 2026-11-30. All paths are relative to its
root. The stack witness is `project/project.godot:12 "config/features=PackedStringArray("` —
the line names 4.7. The game is a top-down city sim whose crowd and traffic run in a native
core with a script reference beside it. Nothing in the tree was changed for this application.
It records where the tree realizes the technique and the one place it still falls short.

## The fixed step, capped

`docs/determinism.md:10 "a fixed 60 Hz accumulator, at most 4 catch-up"` states the clock, and
the next line states the cap: a longer frame is clamped to four ticks of time, so a stall
slows the game instead of spiralling. The code matches the doc:

- `project/core/clock/sim_clock.gd:26 "_frame_delta = clampf(raw_delta, 0.0, MAX_FRAME_DELTA)"`
  clamps the interval once.
- `project/core/clock/sim_clock.gd:31 "var steps: int = mini(floori((_accumulator + EPSILON) / TICK_DT), MAX_STEPS_PER_FRAME)"`
  consumes whole steps up to the cap.

The time thrown away by the clamp is counted for telemetry, not silently lost.

Within one step the phases are declared in the native core's own header comment:
`native/sim_core/src/step.cpp:1 "tiers, hash, actors,"`. Tier membership is settled first,
the spatial hash is built from it next, and only then do the actors run. That is the phase
discipline the technique asks for.

## Upward lesson: one raw-delta reader, enforced as structure

The technique says to keep two clocks apart. This tree also makes sure only one place can
read the raw one.

- `docs/determinism.md:14 "One raw-delta choke point."` names the rule.
- `docs/decisions.md:37 "the one choke point; lint bans any other used"` records the decision.
- `project/boot/world.gd:107 "func _process(delta: float) -> void:"` is the one allowed
  reader. It hands the interval, through an optional smoother, to the clock.
- The style check names that file as the only exception,
  `tools/style/check_gd.mjs:15 "const DELTA_CHOKE ="`, and fails every other per-frame callback
  that uses its delta parameter:
  `tools/style/check_gd.mjs:27 "reads the raw frame delta: use ctx.clock (TICK_DT, frame_delta()) (SIM-01)"`.

The bug this closes was a presentation bug, not a simulation bug. Music fades and loop
lifetimes ran on the raw interval, so one long stall jumped every fade at once
(`docs/determinism.md:18 "The spike bug this closes"`). The technique's draft let presentation
live on the frame clock. This tree shows that presentation should read the clamped interval,
and that only the choke point reads the raw one. That lesson went into the technique as its
section on one reader of the raw interval.

## Upward lesson: a hit-stop withholds frame time

`docs/decisions.md:118 "a hit-stop freezes the whole game by withholding frame time from the clock"`.
The clock implements this as a hold that is subtracted from the frame interval before it is
accumulated:

- `project/core/clock/sim_clock.gd:28 "var eaten: float = minf(_hold, _frame_delta)"`
- `project/core/clock/sim_clock.gd:30 "_accumulator += _frame_delta - eaten"`

The effect fires from a presentation table, `project/core/render/fx_triggers.gd:105 "_clock.hold(ticks * SimClock.TICK_DT)"`.
Every tick that does run is unchanged, and replay steps ticks directly, so replay and the
parity gate cannot see the freeze. The decision records both rejected alternatives with
their reasons. A view-only freeze would let the effects, the character rigs and the
simulation drift apart. A simulation flag is rejected in
`docs/decisions.md:118 "a sim-side freeze flag (it would enter the replay state for a feel effect)"`.
The decision also names its own precondition, which the technique now states:
`docs/decisions.md:118 "Re-check: any system that reads wall time."`.

## Reproducibility, proven by running twice

The proof runs, so this is not an inspection.
`docs/determinism.md:31 "at random 20-250 fps frame pacing"` records 60 seconds of simulation
at random frame pacing, replays it bit-identically, and shows that a different pacing gives
the identical run. It also catches a planted input mutation and a planted seed change.
Randomness comes from named streams with a derived seed
(`docs/determinism.md:20 "Seed = 32-bit master"`), and the same check bans the global
generator.

## Deviation: a golden frame that depends on the wall clock

The determinism contract holds for simulation state. It does not hold for one class of
presentation test. When a generator change added draw commands, the junction look goldens
had to be re-blessed, because the selftest crowd sat on a different tick. The chunk prewarm
draws on a wall-clock budget while the world keeps stepping, so more commands meant more
prewarm frames and a later capture tick. The decision log calls this
`docs/decisions.md:124 "a pre-existing fragility, not a sim change"`.

The simulation is not wrong. But a golden image captured at a tick that the wall clock
chooses is a comparison against an anecdote. The fix the technique implies is to capture at
a stated tick, after prewarm finishes, with the simulation held during prewarm. The world
already does this on its loading screen:
`project/boot/world.gd:112 "if _loop != null and not _prewarming:"` skips the loop while
`project/boot/world.gd:192 "the sim waits while the view compiles its pipelines"`. The
decision says the chunk prewarm that moved the golden ran while the world kept stepping.
Whether that path still runs unheld at this commit was not traced for this application.

## What this realization cannot show

- Determinism is proven within one build; a build mismatch is reported as a divergence by
  design. Cross-machine identity is a SHOULD in the contract, measured here only on the
  machines in the evidence.
- The read-copy and write-copy shape and the deferred structural drain are not exercised as
  such. The native core holds actors in fixed slots and despawns by clearing a slot, so a
  despawn during iteration cannot invalidate the iterator. That is a different route to the
  same safety, and it is not evidence for the drain rule.
