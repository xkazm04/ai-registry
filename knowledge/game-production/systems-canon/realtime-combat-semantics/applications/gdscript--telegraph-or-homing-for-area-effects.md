---
layer: application
type: application
subject: realtime-combat-semantics
technique: telegraph-or-homing-for-area-effects
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# Boss tells that track, lock and then hold, on a top-down shooter drawn at 32 px/m

The project's act bosses run one shared state machine whose wind-up is the tell (see the
phase-threshold application in this subject for the machine itself). Anchors were resolved
against project commit `7d9d63690`; the engine version is witnessed by
`project/project.godot:12 "config/features=PackedStringArray("` (the line goes on to name
`4.7`). Every boss area attack is position-resolved and telegraphed; homing was considered and
rejected by name.

## Telegraph chosen, homing rejected, in the log

`docs/decisions.md:645 "the spot Rivet stood on when the tell's aim locked"` is where a drone
wave lands, and the alternative is refused on the technique's own ground:
`docs/decisions.md:645 "Rejected: drones re-aiming in flight (homing drops are unreadable at 32 px/m)"`.
The region has a declared shape sized for a real step:
`docs/decisions.md:646 "so the danger is about 4 m round the mark and a dodge is a real step"`.
Each later variant keeps the same contract per attack:
`docs/decisions.md:652 "so each dive is a cue and a step after its lock dodges"`.

## The cue is drawn from the numbers that land the hit

The design rules for every boss: a wind-up of at least a second
(`docs/bosses/king.md:23 "Every attack has a **windup** (the tell) of at least 1.0 s"`), and
`docs/bosses/king.md:26 "The tell draws the real zone"` from the same zone object that resolves
the hit, so the cue's shape and the damage's shape cannot drift (procedure step 2). The aim
lock in code:
`project/features/bosses/boss_fight.gd:200 "locked = t >= attack.windup - attack.lock and not plant_no_lock"`.
A second channel exists: the wind-up emits the arena's telegraph event, which plays an audio
cue (`project/features/audio/audio_hooks.gd:116 "_cue(&"`; non-special attacks share one generic
cue).

## Verified by behaviour with a planted fault

`docs/bosses/king.md:28 "Moving out after the lock always dodges; the planted fault (lock off) is caught by"`.
The unit test moves the target after the lock and expects zero damage, then plants a tell
that never locks and expects the hit:
`project/tests/unit/test_boss_fight.gd:71 "# moves after the lock"` and
`project/tests/unit/test_boss_fight.gd:73 "assert_eq(dealt, 10.0 if planted else 0.0,"`. That is
step 6 at the rung the subject asks for — a resolved effect against a moving target — with a
seeded failure proving the test can fail.

## Upward lesson: a two-stage tell, and the contract starts at the lock

The project's tell is not one still region. It is a thin outline that follows the player,
then fills and thickens when the aim locks
(`docs/bosses/king.md:27 "hit): a thin vermilion outline that firms up while the aim tracks; at the lock it fills and"`).
The technique's step 5 — hold the region still once shown — holds from the lock, and the lead
time that matters is lock-to-resolution, not first-outline-to-resolution. A tracking outline is
honest because it visibly changes state when it stops tracking; the change of state is the cue
the player acts on. The same pattern lets an area attack reach a player who holds range without
enlarging it: the ring tracks out to a maximum, locks, and the boss hops onto it
(`docs/decisions.md:659 "the ring tracks Rivet up to leap_m out, locks with the aim"`), with the
bigger region rejected as `docs/decisions.md:659 "Rejected: a bigger radius (an undodgeable wall at close range)"`.

## Deviations

- **The lead time is measured on a proxy, not against a person's perception plus traversal.**
  The lock interval is 0.3-0.45 s for bosses
  (`docs/bosses/king.md:24 "before the active window (0.3-0.45 s"`), and the one recorded
  measurement is a bot that reads the simulation directly:
  `docs/decisions.md:652 "0.4 s measured 7/7 on the dodging bot"`. The log itself defers the
  check (`docs/decisions.md:645 "Re-check: when the bot's dodging hit rate is measured on the real fight"`).
  After roughly a quarter second of human perception, a 0.3 s lock leaves well under a tenth of
  a second to start crossing a region several metres wide, unless flight time after the lock
  adds lead the documents do not state. Until that arithmetic is written against walking and
  rolling speed and a person has played it, the window is unmeasured for people, not fair.
- **The audio channel is generic.** One cue serves every boss attack, so sound says that
  something is coming but not which region; the visual tell carries the whole spatial load.
