---
layer: technique
type: technique
subject: resource-network-simulation
technique: due-time-stamp-over-countdown
status: forged
laws: [a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [many queued items or entities wait a fixed delay before they may act, a timer must keep its meaning across sleep save and load, delayed items release early or late after loading a save]
---

# Due-time stamp over countdown

The named concern: representing "this item may act after a delay" so that waiting costs nothing
per tick and the delay means the same thing after the owner slept, the game saved, or the game
loaded. The defect it replaces is the countdown, a number decremented every tick, which costs a
write per waiting item per tick, freezes while its owner is not updated, and drifts whenever the
amount subtracted is not exactly one tick.

## The rule

1. **Store a stamp.** When an item enters a queue, record a tick number: either the tick it is
   due, or the tick it entered with a fixed delay to add. Never store the time remaining.
2. **Ready is a comparison.** The item may act when the current tick is at or past its due tick.
   Only the head of a queue needs checking; everything behind it waits on the head anyway.
3. **Stamp on the simulation's own tick.** The clock the stamp is taken on is the simulation's
   integer tick, the one the save records. A session clock that restarts at load, a wall clock,
   or a counter advanced by frame time each give the stamp a different basis from the world it
   lives in.
4. **Choose due or entered on purpose.** A due stamp freezes the delay at entry: a speed change
   later does not move it. An entered stamp plus the current delay applies a speed change to
   items already waiting. Both are valid; they are different rules, and which one the game uses
   is written down.
5. **Pack it small.** A stamp and an item type fit in one machine word; a queue is a flat array of
   words. Saving the queue writes the words.

## The hazard of a clock that is not the tick

A game that counts time by frame time, or restarts a session clock at load, meets three
problems the integer tick does not have.

- **Time can run backwards relative to the stamp.** A stamp saved under one session's clock is
  in that clock's future after a load restarts it at zero. A guard that treats "now is before the
  stamp" as "release at once" keeps items from waiting forever, but it also releases every queued
  item on the first tick after a load, so a loaded game's first second differs from the same
  moment unsaved.
- **The stamp's unit drifts.** If the world advances by a clamped frame delta and the clock the
  stamps read advances by the raw delta, a slow frame ages stamps faster than it moves the
  world.
- **Equality is fragile.** Floating-point stamps compared for "at or past" behave, but stamps
  compared for equality, or summed over long sessions, round.

In a fixed-step simulation, use the integer tick and none of this arises. In a variable-time
game, name the clock every stamp is on, make it the one the save records, and test a save at
every delay stage.

## Why countdowns go wrong beyond cost

A countdown decrements only while its owner updates. An owner that leaves the update set to
sleep stops decrementing, so its timers resume stale when it wakes: a boost meant to expire
while the owner slept is still running afterwards. A stamp has no such dependency, because
nothing has to happen to it for time to pass.

## Decision rules

- **When a profile shows time spent decrementing timers that are not yet due**, they are
  countdowns. Replace them with stamps and check only queue heads.
- **When delayed items release early or all at once after a load**, the stamps are on a clock the
  save does not restore.
- **When an entity that slept resumes with an effect that should have ended**, its effect is a
  countdown. Stamp the expiry tick.
- **When a delay must change for items already queued**, store the entry tick and apply the
  current delay at the check.

## When not to use it

- **Continuous quantities that change every tick anyway.** A temperature that cools each tick is
  integrated, not stamped; it is not waiting.
- **Delays shorter than the update interval.** If everything is due on the next tick, the stamp
  adds a word for nothing.
