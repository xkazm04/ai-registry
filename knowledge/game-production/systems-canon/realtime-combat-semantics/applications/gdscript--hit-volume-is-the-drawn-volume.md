---
layer: application
type: application
subject: realtime-combat-semantics
technique: hit-volume-is-the-drawn-volume
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# Swept melee from the drawn blade, and enemy strikes by a drawn capsule

The project is a top-down action game on a 60 Hz fixed-step deterministic simulation, drawn
at about 32 pixels per metre. Anchors were resolved against project commit `7d9d63690`; the
engine version is witnessed by `project/project.godot:12 "config/features=PackedStringArray("`
(the line goes on to name `4.7`). The change that this technique describes arrived as an
owner complaint and was built in two halves: the player's melee first, enemy melee a day
later.

## The symptom, in the owner's words

`project/features/player/melee_sweep.gd:3 "melee weapons are visible smashing through enemies and nothing"`
is the exact failure the technique opens with: a drawing that seemed to affect play while the
rule did something else. The rejected before is recorded in the decision log as
`docs/decisions.md:1662 "a late mover entering the drawn cut is never hit"` — a cone from the
body's centre, tested on one tick.

## The player's swing: one set of pure functions, two callers

- Tested on every cut tick, not the first active tick:
  `project/features/player/melee_sweep.gd:4 "a hit tests on every tick its blade is DRAWN cutting"`.
- Against the swept sector since the last tick:
  `project/features/player/melee_sweep.gd:68 "drawn(combo, h, combo.tick_in - 1), drawn(combo, h, combo.tick_in)"`.
- Shared with the drawing, deterministic:
  `project/features/player/melee_sweep.gd:10 "the sim derives the drawn angles from the same static functions the view uses"`.
- Widened by the target's angular half-width, overlap counts:
  `project/features/player/melee_sweep.gd:83 "var pad: float = asin(clampf(f.radius_m / d, 0.0, 1.0))"`
  and `project/features/player/melee_sweep.gd:81 "if d <= f.radius_m:"`.
- One hit per target per swing, the set cleared when a new hit starts:
  `project/features/player/melee_sweep.gd:103 "struck.clear()"` (the neighbouring identity rule).
- Clamped to the range measured from rendered frames:
  `docs/decisions.md:1665 "the sweep's geometry follows 01e's body-free pixels at facing 0"`.
- A grinding weapon stops sweeping at its first bite:
  `docs/decisions.md:1665 "the chainsaw's sweep ends at its first bite (it grinds what it caught)"`.
- The surplus kill rate paid back in timing:
  `docs/decisions.md:1663 "paid back with recovery 13 -> 18"`.

It shipped behind a flag and was turned on as the default once the guard rail held:
`docs/decisions.md:1669 "--melee-sweep on by default"`, read at
`project/features/player/melee_hit.gd:11 "static var sweep: bool = default_sweep()"`.

## The enemy's strike: a capsule sized to the drawn weapon

`docs/decisions.md:1701 "strikes land by the drawn weapon's volume, not an angle"` and the
code at `project/features/combat/ai/enemy_weapon.gd:63 "return to.distance_to(along) <= hit_half_width_m + body_r"`.
The measured before is the case for the whole technique:
`docs/decisions.md:1701 "sidestep started 0.25 s (15 ticks) into the 33-tick baton tell was still hit"`.
The sidestep lab of step 8 is the project's instrument; its acceptance includes the late
case: `docs/decisions.md:1701 "the last 6 tell ticks still hit"`.

Rows without the new field keep the old test, and the log says so:
`docs/decisions.md:1701 "Rows without the field keep the legacy +-60 deg test"`, branched at
`project/features/combat/ai/enemy_weapon.gd:60 "if hit_half_width_m <= 0.0:"`. That is the
technique's migration rule met.

## Upward lessons taken

- Test across the swept sector since the last tick, not the instant pose (step 3), and widen
  by the body's angular half-width rather than by a tuned margin (step 4).
- Pay a truer test's extra kills back in recovery, never by shortening the drawn reach.
- A grinding weapon ends its sweep at the first bite.
- Give enemy strikes a drawn volume too (step 6); before this the player's side was honest and
  the enemy's side was still a sector.

## Deviations

- **The enemy capsule is a measured number, not a shared function.** Its half-width was read
  once from the drawn sweep and typed into data; if the strike art changes, nothing moves the
  number. The standard stays: derive it from the same pure pose function the drawing uses, or
  re-measure on every art change.
- **The sim still names a view class for one constant.** The drawn-angle function reads its
  minimum arc from the renderer's class, while a later entry moved a sibling flag so that
  `project/features/player/melee_hit.gd:14 "Sim-side so the sim names no view class."` The
  shared pose functions belong in a module neither side owns.
- **Facing dependence is open.** `docs/decisions.md:1665 "Open: the drawn reach is facing-dependent"`;
  the clamp ranges were measured at one facing. Per the decision rule, the worst facing should
  be measured and recorded.
