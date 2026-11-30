---
layer: application
type: application
subject: realtime-combat-semantics
technique: armor-as-reduction-not-pool
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# Directional plates as one multiplier in the one damage function, on a top-down shooter

The technique was written for a combat race; this application carries it to an on-foot
top-down action game whose armoured enemies (a shield robot, a war machine and plated rows)
take less from the front and more from behind. Anchors were resolved against project commit
`7d9d63690`; the engine version is witnessed by
`project/project.godot:12 "config/features=PackedStringArray("` (the line goes on to name
`4.7`). It conforms, and it adds two lessons the racing draft did not have.

## One call, inside the one entry point

The decision log states the rule as a single sentence:
`docs/decisions.md:1441 "front plates, rear weakness and shield-robot moving cover are one FoeArmor.impact call in CombatArena.damage"`.
The arena's damage function applies it once, before health changes:
`project/features/combat/combat_arena.gd:184 "amount *= MeleeLethal.damage_scale(self, victim, kind, killer_id, weapon)"`,
which multiplies the plate factor by the victim's own damage factor:
`project/features/player/melee_lethal.gd:100 "return FoeArmor.impact(arena, victim, kind, killer_id, weapon) * victim.damage_k"`.
The game mode's damage function adds its own bookkeeping and then hands off to the same one:
`project/features/gauntlet/gauntlet_combat.gd:121 "super.damage(victim, amount, killer_id, weapon, kind)"`.
No plate has points, an empty state or a refill; health has one writer. Procedure steps 1 and
3 (one application, a factor below one at the front) are met:
`project/data/tables/enemies.json:387 "shield_front_mult"` is 0.5 for the war machine.

## Upward lesson 1: the bearing comes from the hit, never from the attacker

`project/features/combat/squad/foe_armor.gd:57 "var bearing: float = h.facing.dot(-hit_dir.normalized())"`
compares the victim's facing with the direction the damage actually travelled into it, and
that direction is set by whatever carried the damage, for example the projectile's own
velocity at the moment it struck:
`project/features/combat/arena_projectiles.gd:29 "arena.hit_dir = s.vel.normalized()"`.
The rejected alternative is the instructive part:
`docs/decisions.md:1441 "Rejected: per-brain damage_k from Rivet's bearing (wrong for side shots)."`
The attacker's position is a proxy for the hit's direction that fails exactly when the two
differ — a shot fired from the side that enters the front, a ricochet, a carried body. A
directional reduction is only honest when its input is the hit ray.

## Upward lesson 2: a directional factor may cross one, and a directionless hit has no plate

The same bearing curve that gives the front a factor below one gives the rear a factor above
it: `project/features/combat/squad/foe_armor.gd:67 "return arch.rear_mult if bearing <= REAR_COS else 1.0"`,
with `project/data/tables/enemies.json:385 "rear_mult"` at 1.5. It is still one multiplier in
one function; the flank is the reward the plate creates.

And a hit with no direction does not meet a directional plate:
`project/features/combat/squad/foe_armor.gd:46 "Blasts and directionless damage bypass plates."`,
enforced at `project/features/combat/squad/foe_armor.gd:50 "hit_dir.is_zero_approx():"`.
Read against the technique's rule "give it a different axis, not a bypass", this is the axis
rule rather than its violation: the plate is defined on direction, a blast is defined on
position, and the counter-matrix gains an explicit row (explosives answer plates) instead of a
hidden armour-piercing stat. The condition that keeps it honest is that the bypass follows from
the plate's own definition and is written down, not granted per weapon.

## Tests with exact factors

Step 5 is met per bearing and per kind: front, rear, side, blast and directionless hits each
assert their factor, for example
`project/tests/unit/test_foe_sig_plate.gd:28 "assert_eq(FoeArmor.k(riot, Vector2.LEFT, &"` (a
blast from the front takes 1.0), and a health check pins the applied result:
`project/tests/unit/test_foe_sig_plate.gd:56 "assert_almost_eq(riot.hp, hp - hp * arch.shield_front_mult, 0.0001)"`.

## Deviation

**The front reduction is not capped short of immunity.** The schema bounds the rear factor
from below (`project/data/schemas/enemies.schema.json:172 "minimum"` is 1) but lets the front
factor reach zero (`project/data/schemas/enemies.schema.json:183 "minimum"` is 0), so a row
can make a front immune. The standard (step 3, a hard maximum on the reduction) stays: raise
the front minimum to the smallest factor the design will defend, and let a genuinely immune
front be a named counter, not a number.
