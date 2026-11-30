---
layer: technique
type: technique
subject: realtime-combat-semantics
technique: phase-thresholds-hold-overflow-damage
status: forged
laws: [every-effect-on-the-rules-is-visible, one-authority-per-quantity]
shared_with: []
use_when: [building a multi-phase boss or elite encounter, burst damage skips a boss phase or its signature move, a phase change interrupts an attack mid-swing or lands a hit after the boss has visibly reset]
---

# Phase thresholds hold overflow damage

## The concern

A multi-phase boss is two machines running at once. One is the **attack cycle**: idle, a
wind-up that carries the tell, an active window in which the attack can land, a recovery in
which the boss is open. The other is the **phase ladder**: a sequence of authored acts, each
entered when the boss's remaining health crosses a fraction, each with its own move set,
adds and pressure. On paper the ladder is a lookup — health is 40 %, so this is phase three.
In real time the ladder is an event that arrives in the middle of whatever the attack cycle
is doing, from damage that arrives in bursts.

Two defects follow from treating the ladder as a lookup. First, a burst that crosses two
thresholds in one hit skips a phase outright: the authored act, its signature move and its
spectacle never play, and the encounter's arc loses a whole act to the player
who happened to have a big weapon. Second, a phase change that fires the instant the
threshold is crossed cancels whatever the attack cycle was in — an attack that was already
landing vanishes, a recovery the player was punishing is cut, and the boss resets to a new
pose mid-swing. Both read to the player as the fight cheating, once in their favour and once
against them.

The rule: **the ladder advances one rung at a time, damage past the next rung is held at the
rung until that phase has begun, and the change waits for the attack cycle to reach a point
where cutting it costs the player nothing they were owed.**

## The state machine

One data-driven state machine runs every boss; a boss differs by its table of attacks and
phases and by a move script, never by a branch in the machine. The states:

- **Idle**: walk, hold a band, wait out the gap between attacks.
- **Wind-up**: the tell. The aim tracks the target for most of it, then **locks** a short,
  authored interval before the active window. After the lock, moving out of the shown region
  always dodges.
- **Active**: the attack can land, at most once per attack.
- **Recover**: the boss is committed. The first part of it is a **punish window** in which
  hits take an authored multiplier above one.
- **Transition**: the phase change plays. The boss takes no damage and starts no attack.
- **Defeated**.

Every hit on the boss enters through one function that owns its health, whichever weapon,
companion or hazard produced it. A separate damage path for the boss means every damage
source needs a boss branch, and the branches drift.

## Procedure

1. **Author thresholds as health fractions per phase, in data,** beside that phase's attacks
   and adds. A threshold is a fraction of maximum health so it survives a health retune.
2. **Floor every hit at the next threshold.** On a hit, compute the floor as the threshold of
   the next phase (or of the pending phase, once one is pending) and clamp health to it. The
   overflow is discarded, not banked: a carried remainder lets the next hit skip the phase
   anyway, one frame later.
3. **Mark the next phase pending when health reaches the floor,** once. A second hit at the
   floor changes nothing; the ladder never queues two rungs.
4. **Start the transition only from idle or wind-up.** If the boss is winding up, the tell is
   cut — the attack never reached its lock or never resolved, so the player loses nothing. If
   the boss is active or recovering, the attack finishes, the recovery finishes with its
   punish window intact, and the transition begins when the cycle would have returned to
   idle.
5. **Make the transition invulnerable and make it play.** The boss visibly changes: a
   stagger, a dismount, a roar, a new silhouette. Damage during it returns zero. The length is
   authored in seconds.
6. **Enter the new phase from the transition, never from a hit.** Reset the phase's own
   clocks (adds timer, attack gap) at entry, so the new act starts from its authored opening.
7. **Make every phase startable directly** at its threshold health, so each act can be played
   and measured alone without fighting through the earlier ones.
8. **Test the ladder with exact numbers:** a hit larger than the gap to the next threshold
   takes only the gap; a hit during the transition takes nothing; a threshold crossed during
   an active attack leaves the attack active and the phase unchanged until the recovery ends.

## Decision rules

- **When a hit would cross a threshold, the hit takes the gap and no more.** Report the
  damage actually taken, not the damage offered, so statistics and the health bar agree.
- **When the threshold is crossed during an attack, the attack and its recovery belong to
  the player.** A phase change may cut a tell, because a tell that never locked promised
  nothing; it may never cut an active attack or a recovery, because the first was already
  dodged or taken and the second was earned.
- **When hits land on the boss mid-attack, they never cancel it.** Hit-stun on a boss turns
  every attack into a race to interrupt it, which removes the tell-and-dodge rhythm the
  machine exists to deliver.
- **When a disable effect hits the boss, it may cancel only a tell and is capped short**
  (well under a second) — a read, never a lock-down. Never let it cancel an active attack,
  a recovery or a transition.
- **When the held damage is visible as wasted, show the rung.** The health bar stops at a
  marked notch and the transition starts as promptly as step 4 allows; a bar that silently
  refuses damage reads as a bug.
- **When a phase's pressure (adds, area denial) could stall the fight inside it, cap the
  pressure in total, not only in rate.** A phase is a pressure; the climax still has to come.

## When not to use this

- **Do not hold overflow for an enemy without authored phases.** A plain enemy takes the
  whole hit; holding damage there is a hidden reduction.
- **Do not hold overflow where the design deliberately rewards burst with a phase skip** and
  says so to the player, as a speed-run or execution mechanic. Then the skip is the reward and
  must be disclosed, not emerge.
- **Do not make the transition invulnerable without making it visible.** An invisible
  immunity window is a rule the player cannot read, and the shots they fire into it are lost
  for a reason they cannot see.
