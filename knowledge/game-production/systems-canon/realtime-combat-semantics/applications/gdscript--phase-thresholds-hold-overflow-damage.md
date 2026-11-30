---
layer: application
type: application
subject: realtime-combat-semantics
technique: phase-thresholds-hold-overflow-damage
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# One boss state machine with a held phase ladder, on a 60 Hz fixed-step top-down shooter

The project is a top-down action game whose act bosses are rows in a data table run by one
shared state machine. Anchors were resolved against project commit `7d9d63690`; the engine
version is witnessed by `project/project.godot:12 "config/features=PackedStringArray("` (the line goes on to name
`4.7`). Every rule of the technique is present in code and pinned by
a unit test; the anchors below are root-relative to the project checkout.

## The machine and its contract

The header of the machine states the whole technique in four lines:

- `project/features/bosses/boss_fight.gd:4 "IDLE (walk, gap) -> WINDUP (the tell: aim tracks, then locks"`
- `project/features/bosses/boss_fight.gd:6 "Phases are entered by hp fraction, one at a time: damage past the next"`
- `project/features/bosses/boss_fight.gd:7 "threshold is held there until that phase begins (no skipped phase). A phase change cuts a"`
- `project/features/bosses/boss_fight.gd:8 "tell, never an active attack or its recovery, then plays TRANSITION (invulnerable). Hits never"`

The decision log records why it is one machine and one damage path:
`docs/decisions.md:648 "act bosses are data"` and, in the same entry,
`docs/decisions.md:648 "the hook routes the hp it lost back through"` with the rejected
alternative `docs/decisions.md:648 "Rejected: a separate boss damage path"`. Every weapon,
companion and hazard hits the boss body as an ordinary arena hostile; the boss's own `hurt()`
is the single authority that applies the ladder. That is the one-authority law confirmed.

## Held overflow, exactly as the procedure states

- Floor at the next (or pending) rung:
  `project/features/bosses/boss_fight.gd:168 "var next: int = _pending if _pending >= 0 else phase + 1"`
- Clamp, overflow discarded rather than banked:
  `project/features/bosses/boss_fight.gd:123 "body.hp = maxf(body.hp - amount, floor_hp)"`
- One rung pending at a time:
  `project/features/bosses/boss_fight.gd:128 "elif body.hp <= floor_hp and _pending < 0 and phase + 1 < spec.phases.size():"`
- Transition starts at once only from idle or wind-up (a tell is cut):
  `project/features/bosses/boss_fight.gd:130 "if state == State.IDLE or state == State.WINDUP:"`
- Otherwise the attack and recovery finish, then the transition:
  `project/features/bosses/boss_fight.gd:235 "_enter(State.TRANSITION if _pending >= 0 else State.IDLE)"`
- Invulnerable transition:
  `project/features/bosses/boss_fight.gd:117 "if state == State.TRANSITION or state == State.DEFEATED or amount <= 0.0:"`
- The hit reports damage taken, not offered: `project/features/bosses/boss_fight.gd:132 "return before - body.hp"`

The tests carry exact numbers, as step 8 asks:
`project/tests/unit/test_boss_fight.gd:93 "assert_eq(f.hurt(95.0), 40.0,"` (a 95 hit takes only
the 40 gap), `project/tests/unit/test_boss_fight.gd:95 "assert_eq(f.hurt(10.0), 0.0,"`
(nothing lands in the transition) and
`project/tests/unit/test_boss_fight.gd:81 "f.hurt(45.0)  # past phase two's threshold mid-attack"`,
after which the test asserts the attack is still active and the phase unchanged.

The design document states the same rule for its author:
`docs/bosses/king.md:31 "A phase change cuts a tell but never an active attack or its"` and
`docs/bosses/king.md:32 "the transition (2.5 s) is invulnerable and plays the phase change."`

## Disable effects, punish window, direct phase start

- A stun cancels only a tell and is capped:
  `project/features/bosses/boss_fight.gd:20 "(0.6 s: a read, never a lock-down)"` and
  `project/features/bosses/boss_fight.gd:107 "if state != State.IDLE and state != State.WINDUP:"`.
- The punish window is the first part of recovery:
  `project/features/bosses/boss_fight.gd:119 "if state == State.RECOVER and t <= attack.punish:"`.
- Every phase is startable at its threshold health:
  `project/features/bosses/boss_fight.gd:63 "Starts the fight in phase"`. This is where the
  technique's step 7 came from: an upward lesson from this tree.

## The rung is visible

The health bar draws a tick at every threshold and flashes while the boss cannot be hurt:
`project/features/bosses/boss_bar.gd:4 "tick at each phase threshold (from bosses.json)"` and
`project/features/bosses/boss_bar.gd:5 "the bar flashing cream while the boss cannot be hurt (a transition)."`
That is the visibility law met for both the held rung and the invulnerable window.

## Upward lesson: cap a phase's pressure in total

`docs/decisions.md:653 "a phase is a pressure, the climax must come"` records that a phase's
adds, spawned on a rate alone, built a wall of gang in one phase and no bot reached the last
one; the fix was a total cap per phase. The technique's last decision rule comes from it.

## Deviations and open edges

- **A latent second authority.** `project/features/bosses/boss_spec.gd:167 "func phase_for(frac: float) -> int:"`
  is the naive lookup (phase from health fraction) and has no caller at this commit. It
  cannot disagree with the machine today; if a view or a tool ever calls it, it will answer
  a phase the machine has not entered. Delete it or route it through the machine's state.
- **Held damage during a pending transition is silent beyond the bar.** Once health sits on
  the rung, hits in the rest of an active attack or its punish window are clamped to zero.
  The bar's tick shows where it stopped; no hit feedback distinguishes a held hit from a
  landed one. Whether players read it is unmeasured (no playtest at this commit).
