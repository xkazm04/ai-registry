---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: rules-outside-feed-the-core-as-derived-inputs
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [a game-side rule must change how the locked core behaves, someone proposes recording a computed value on the input tape, a mode-specific rule is about to become a flag in the core]
---

# Rules outside feed the core as derived inputs

The named concern: letting a rule that lives outside the locked simulation core change what the
core does, without breaking replay and without adding to the core. The typical case is an
escalation ladder, such as a wanted level, that decides how aggressive the core's agents are.
It is a game rule, tuned often and read by the interface, so it does not belong in the core,
yet the core's agents must act on it.

## The rule

The outside rule runs on the fixed tick, after the systems whose results it reads. Each tick it
**derives** its level from replayed facts: events the core emitted, positions the core reports,
answers to queries the core owns. It then hands the core **one input**, set before the next
step and held until changed. The derived value goes into the digest with the outside system's
state. Nothing about it goes on the tape.

1. **Derive, do not record.** The tape holds what the player did. The escalation level follows
   from what the player did and what the world did in response. Recording it as well creates
   two authorities for one quantity. On the day the tape and the derivation disagree, nobody
   can say which is right, and the replay follows whichever one the code read last.
2. **One input, coarse.** A level and a point of interest, clamped to a declared range, set
   before the step. The core reads it as it reads any other input. It is not a callback and not
   a stream of per-agent orders.
3. **Default to the old behaviour.** The input's default value means the behaviour before the
   rule existed. Every mode that never sets it (other levels, the parity run, older replays)
   is unchanged. This also makes the rule's default-off parity provable.
4. **Ask the core for perception.** When the outside rule needs to know whether an agent can see
   the player, it asks the core through a query the core answers from its own state, rather than
   copying a snapshot of the core and reasoning over the copy.

## Mode-specific rules stay outside

The pressure to break this rule comes from a mode that needs a special case. One level has
hiding places, and the core's line-of-sight has no notion of them, so the agents fire at a
hidden player. The tempting fix is a hide flag inside the core. That is a new core input in
both runtimes, with its own parity work, for a rule only one level uses.

The derived-input answer is cheaper and exact. The outside system already knows whether the
player is hidden, so while they are, it hands the core a level of zero. The interface's meter
keeps its own value and drain, and the core's agents walk on and hold fire. The special case
lives in the one place that knows about it.

## Decision rules

- **When a value can be computed from the tape and the world, never put it on the tape.**
- **When an outside rule needs the core to behave differently, add one coarse input with a
  default that preserves the old behaviour.** Prove the default path byte-identical before
  turning it on.
- **When one mode needs a special case, express it as a different derived value in that mode**,
  not as a new core input.
- **When the outside rule needs the core's perception, ask the core.** A copied snapshot is a
  second model of the world.
- **Order the outside rule after the systems it reads, and record that order.** A derived
  input read one tick late is still deterministic, but the delay is design, so declare it.

## When not to use it

- **A rule that the core's agents must evaluate per agent with core-only data**, such as a
  per-agent reaction to a local event. Deriving it outside would mean copying the core. If it is
  stable and measured, it may belong in the core.
- **A value the player chooses directly.** A setting the player picks is an input and goes on
  the tape.
