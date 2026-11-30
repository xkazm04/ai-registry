---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: presentation-reads-never-writes-the-sim
status: forged
laws: [every-effect-on-the-rules-is-visible]
shared_with: []
use_when: [adding sound, camera, effects or text timing to a game that replays, a recording made with presentation on diverges when replayed headless, a replay differs between players with different language settings]
---

# Presentation reads, never writes, the simulation

The named concern: keeping everything the player sees and hears from becoming an input to the
simulation. The defect this prevents is a replay that holds headless and diverges in a window,
or holds in one language and diverges in another, because a cosmetic system reached into state
the digest covers.

## The rule

Presentation reads simulation state, events and cues. It writes nothing the simulation reads
and nothing the digest covers. A replay is identical with presentation on or off, at any frame
rate, and in any locale. That sentence is also the test.

## Where it leaks, and the fix for each

**Cosmetic randomness.** Sound variation, pitch jitter, particle scatter and camera shake want
random numbers. Drawn from a simulation stream, they advance that stream's position or, if
the stream is created when first used, add a stream to the registry the digest hashes. A run
recorded with sound on then diverges from its headless replay with sound off. The fix is a
separate counter-based generator seeded once from the master seed and a fixed name, never
registered with the simulation's streams. Presentation stays a pure function of the seed and
the order of its cues, so it is reproducible for capture, and it is invisible to the digest.

**Game-feel time effects.** A hit-stop, a slow-motion beat or a pause on impact wants to
freeze the game. Freezing only the view lets effects, animation and simulation drift apart. A
freeze flag inside the simulation puts a feel effect into replayed state. The fix is to
withhold frame time from the clock: the step accumulator receives less time for the held
duration, so fewer ticks run, and each tick's content is unchanged. A replay that steps ticks
directly never sees the hold. Reduced-motion settings can set the hold to zero without touching
the simulation.

**Text-derived timing.** A typewriter reveal, a subtitle hold or a line's duration computed from
the displayed string makes simulation timing depend on the translation. The fix is to compute
any timing the simulation uses from the source text, in ticks, and let the translated string
only be drawn. Lines that become eligible on the same tick queue in a fixed authored order.

**Draw-side streaming and caching.** Time-sliced drawing, pooled visuals and caches keyed by
frame are fine as long as no write reaches simulation state. The draw layer asks the
simulation what exists. It never decides it.

**The camera as a source of truth.** A camera eases, leads and shakes on frame time. Any rule
that reads the camera position instead of the simulation's focus has imported the frame rate.

## Proving it

Proof by construction is necessary and not sufficient. Run the comparison:

1. Record a run with presentation fully on, in a window, at an uneven frame rate.
2. Replay it headless with presentation off and compare the digest at every checkpoint.
3. Replay it with the locale switched and compare again.
4. Plant a fault: route one cosmetic draw through a simulation stream and confirm the
   comparison fails at the first checkpoint after the draw.

Repeat when a new presentation system lands. Unit tests that a cosmetic generator is a pure
function of its seed show the generator is reproducible. They do not show the simulation is
blind to it.

## Decision rules

- **When a cosmetic system needs randomness, give it its own seeded counter.** Never a
  simulation stream, never the global generator.
- **When a feel effect must stop the game, withhold time from the clock.** Never a simulation
  flag.
- **When a duration comes from text, compute it from the source text in ticks.**
- **When presentation must affect play**, for example a sound cue the player reacts to, the
  effect reaches play through the player's input, which is on the tape. The cue itself stays
  cosmetic.

## When not to use it

- **Effects that are rules.** A smoke cloud that blocks the agents' sight is simulation, even
  if it is drawn. Put it in the simulation, on a simulation stream, and show it to the player.
- **Games that never replay and never compare runs.** The rule costs little, but its proof is
  only worth running where replay is a promise.
