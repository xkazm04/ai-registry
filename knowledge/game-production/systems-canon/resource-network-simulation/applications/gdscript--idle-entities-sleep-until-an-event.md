---
layer: application
type: application
subject: resource-network-simulation
technique: idle-entities-sleep-until-an-event
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A world scheduler where a game leaves the tick set only by a logged event, and a quiet one keeps ticking

Source tree: `third-life` on `main` at `e80533f40a324cbdcc98ffbc4f71be69ed7a6f57` (the root of
every path below). The kernel is engine script; `gdscript@4.7` is witnessed by
`engine/project.godot:11 "config/features=PackedStringArray("`. The project hosts many small
physics games, called packs, inside one explorable world, and a scheduler decides how many ticks
each pack gets. It is not a resource network. This application tests how far the sleep technique
carries outside one, and records where it stops. All anchors were re-opened on 2026-11-30.

## Confirmed: whole-pack sleep, entered and left by events

The scheduler is pure bookkeeping on world ticks
(`engine/kernel/world/tiers.gd:2 "no node, no physics, no wall clock."`), and every decision about
who ticks is an event in an ordered log
(`engine/kernel/world/tiers.gd:12 "Everything that decides who ticks is an EVENT"`), with the set
of due packs a function of that log
(`engine/kernel/world/tiers.gd:13 "is a pure function of the events applied so far"`).

A pack whose round is over, or which the player paused on leaving, is not active
(`engine/kernel/world/tiers.gd:274 "func _active(p: Dictionary) -> bool:"`) and drops out of the
due set until a `restart` or `return` event puts it back. That is the technique's shape at pack
granularity, with the deterministic requirement met: the wake is itself an ordered event.

A rebuilt pack rests for one tick through a stored due tick, not a countdown
(`engine/kernel/world/tiers.gd:478 "rest_until"`), which is the due-time stamp technique in the
same file.

Below the pack, physics bodies already sleep and the contact layer skips them
(`engine/kernel/api/tl_contact.gd:178 "a sleeping body touches nothing new and moves nowhere"`;
`engine/kernel/API.md:209 "A sleeping body costs two reads."`).

## The seam: a quiet pack mid-round keeps its ticks

A far pack gets its share of ticks in rotation whether or not anything in it is moving
(`engine/kernel/world/tiers.gd:9 "world ticks, round-robin"`;
`engine/kernel/world/tiers.gd:499 "_bcredit += back.size() * speed_pm"`). A pack whose bodies all
sleep and whose rules are waiting still costs a tick slot.

## Verdict: it does not fit as sleep; it is a lead at most

Sleep is only an optimization when the skipped update would provably change nothing. A pack
cannot give the scheduler that proof.

- **A pack counts its own ticks.** The header says so plainly
  (`engine/kernel/world/tiers.gd:10 "a tick it does not get is N2's switch-off."`). A pack's rules
  clock, its hash and its outcome all depend on how many ticks it received, so withholding ticks
  from a quiet pack changes what it computes. That is throttling, and the scheduler already owns
  throttling through tiers, slices and speed.
- **The project chose slow motion over stopping.**
  (`engine/kernel/world/TIERS.md:3 "Every game in a world stays alive. A far game runs in slow motion"`.)
  A quiet pack still being due is the doctrine, not an oversight.
- **The kernel cannot inspect a pack's idleness.** Packs are guest code. A pack's claim to be idle
  is its own word; the kernel can see sleeping bodies but not a pending rules timer.

The lead, if the cost of quiet far packs is ever measured to matter: a pack contract in which a
pack declares its next due tick (a stamp, not a countdown) and promises that ticks before it are
no-ops. The scheduler could then log a sleep event, skip the pack until that tick or until an
inbound event, and log the wake. It would only be sound for packs whose state, including their
tick count, is defined to stand still while asleep, and it would move every recorded hash for
those packs. Until a measurement asks for it, the existing tier budget is the right instrument.

Upward lesson taken into the technique: "asleep is not throttled". An entity that counts its own
ticks, or hosts behaviour the scheduler cannot inspect, is not a sleep candidate however quiet it
looks.
