---
layer: application
type: application
subject: spatial-audio-scene-authoring
technique: event-priority-concurrency-cooldown
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A cue table with a budget per row, and a start cap per frame

Source tree: the `gtai` game (private) at `7d9d63690`, read 2026-11-30; the anchored files are
unchanged at the later `d8628cc7f`. Paths are relative to the tree's root. The stack witness is
`project/project.godot:12 "config/features=PackedStringArray("`, which goes on to name 4.7. The game is
a top-down brawler on a fixed-tick deterministic simulation. Its audio is render-side only:
`project/features/audio/README.md:4 "never writes the sim, so replay and parity stay put."`. Nothing
was changed in the tree for this document.

## The row carries its budget

Every cue is a row in one data table. The runtime reads three budget fields per row:
`project/features/audio/audio_cue.gd:13 "var cooldown_ticks: int = 0"`,
`project/features/audio/audio_cue.gd:14 "var max_voices: int = 1"` and
`project/features/audio/audio_cue.gd:15 "var priority: int = 0"`. The service summarises them as
`project/features/audio/README.md:8 "per-frame voice cap, per-cue cooldown / max voices / priority steal, distance cull"`.
This is the technique's catalog row: concurrency, cooldown and priority kept as three fields, never
merged into one importance number.

The cull runs in a fixed order, and each refusal has its own reason:

- cooldown, `project/features/audio/audio_service.gd:92 "if tick < _next_ok.get(c.id, -1):"`, set on
  each start by `project/features/audio/audio_service.gd:81 "_next_ok[id] = tick + c.cooldown_ticks"`;
- the per-frame start cap, `project/features/audio/audio_service.gd:96 "if _frame_starts >= _cap:"`;
- per-cue concurrency, `project/features/audio/audio_service.gd:98 "if _active(c.id) >= c.max_voices:"`.

## Proving it under the worst case

The technique asks for the most crowded scene to be played and the suppressed classes recorded.
The service counts every drop by cue and reason:
`project/features/audio/audio_service.gd:20 "## Cues played / dropped since boot, by id and by reason (evidence and tests)."`.
A dev scene builds the worst case the game has, a riot of three hundred people
(`project/dev/audio/audio_riot.gd:3 "a 300-person riot"`), and writes those counts into its report
(`project/dev/audio/audio_riot.gd:159 "_audio.dropped,"`). A unit test holds the start cap at its
table value (`project/tests/unit/test_audio.gd:68 "assert_eq(started, cap)"`). A class that never
appears in the riot report has not been exercised, and it stays unmeasured.

## Upward lesson: cap the onsets, not only the voices

The tree has a fourth limiter the catalog row does not name. It caps the number of **new** voices
started in one rendered frame, whatever the pool holds:
`project/data/tables/audio_mix.json:30 "voice_cap_per_frame: most new positional voices started in one rendered frame (a riot frame can ask for dozens)"`.
Concurrency bounds how many instances of one class sound at once. Cooldown bounds how often one
class restarts. Neither bounds a single frame in which forty different classes all fire. Those onsets
pile into one transient, and that transient is the mush. A start cap per frame bounds it directly.
It is a candidate amendment to the technique: a burst of onsets across classes is a fourth failure,
with its own limit.

## The dialogue channel and the cost of a short queue

Voice lines do not draw from the pool. They play on their own channel, one at a time
(`project/features/audio/README.md:13 "one line at a time (FIFO)"`), and the voice bus ducks music
and effects (`project/features/audio/README.md:11 "voice ducks music and sfx"`). The backlog is two
deep (`project/features/audio/voice_channel.gd:7 "const MAX_PENDING: int = 2"`), and a full backlog
drops its oldest line (`project/features/audio/voice_channel.gd:33 "var lost: Array = _pending.pop_front()"`).
The drops are recorded:
`project/features/audio/voice_channel.gd:12 "## Ids of the lines dropped from the backlog (evidence: which lines the player never heard)."`.

That record found a real defect. Subtitles moved on before their voices finished, and the queue
dropped lines: `docs/decisions.md:174 "6-7 voices dropped by the 2-deep FIFO"`. The fix sat in the
dialogue layer, not the audio layer: each voiced line holds the screen until its voice ends (see the
barks technique in the line-table subject).

## Deviations kept as deviations

- **Priority is a seven-step integer, not four named bands.** A count over the cue table on
  2026-11-30 found priorities 0 to 6 in use (25 rows at 3, 15 at 2, 9 at 4, 7 at 5, 4 at 1, one each
  at 0 and 6). The technique's warning applies: a wide integer range invites per-row fiddling that
  nobody can reason about later, and no band names say what a 4 means against a 5.
- **One steal rule for every category.** A free player is used first, else the lowest-priority voice
  below the new cue's priority is stolen (`project/features/audio/audio_service.gd:140 "(stolen), else -1."`).
  The technique asks for a steal policy per category (never, quietest, oldest) and a small voice
  reservation per category. The tree has one global rule and no reservation. The pool of
  twenty-four and the start cap keep it workable at today's scale. That is a measurement of today's
  scene, not a policy.
- **Dialogue is both reserved and ducked-for.** It has a channel of its own, which works like a
  reservation, and it also ducks the other buses. The technique asks for one protection per class,
  recorded with its reason. Here both apply. The separate channel is defensible because it is a
  different playback path, not a slice of a shared budget, but the choice is not written down as a
  choice.
- **Cooldowns are in simulation ticks, not milliseconds.** The unit is in the field's name, which
  satisfies the unit rule. Under a profile that renders slower than the tick rate, a cooldown still
  counts ticks of the simulation, so its length in rendered frames changes with the profile.

## Anchors

Root-relative, at the pinned commit.

- project/project.godot:12 "config/features=PackedStringArray("
- project/features/audio/README.md:4 "never writes the sim, so replay and parity stay put."
- project/features/audio/README.md:8 "per-frame voice cap, per-cue cooldown / max voices / priority steal, distance cull"
- project/features/audio/README.md:11 "voice ducks music and sfx"
- project/features/audio/README.md:13 "one line at a time (FIFO)"
- project/features/audio/audio_cue.gd:13 "var cooldown_ticks: int = 0"
- project/features/audio/audio_cue.gd:14 "var max_voices: int = 1"
- project/features/audio/audio_cue.gd:15 "var priority: int = 0"
- project/features/audio/audio_service.gd:20 "## Cues played / dropped since boot, by id and by reason (evidence and tests)."
- project/features/audio/audio_service.gd:81 "_next_ok[id] = tick + c.cooldown_ticks"
- project/features/audio/audio_service.gd:92 "if tick < _next_ok.get(c.id, -1):"
- project/features/audio/audio_service.gd:96 "if _frame_starts >= _cap:"
- project/features/audio/audio_service.gd:98 "if _active(c.id) >= c.max_voices:"
- project/features/audio/audio_service.gd:140 "(stolen), else -1."
- project/data/tables/audio_mix.json:30 "voice_cap_per_frame: most new positional voices started in one rendered frame (a riot frame can ask for dozens)"
- project/dev/audio/audio_riot.gd:3 "a 300-person riot"
- project/dev/audio/audio_riot.gd:159 "_audio.dropped,"
- project/tests/unit/test_audio.gd:68 "assert_eq(started, cap)"
- project/features/audio/voice_channel.gd:7 "const MAX_PENDING: int = 2"
- project/features/audio/voice_channel.gd:12 "## Ids of the lines dropped from the backlog (evidence: which lines the player never heard)."
- project/features/audio/voice_channel.gd:33 "var lost: Array = _pending.pop_front()"
- docs/decisions.md:174 "6-7 voices dropped by the 2-deep FIFO"
