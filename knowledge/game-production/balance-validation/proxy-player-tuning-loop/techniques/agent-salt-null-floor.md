---
layer: technique
type: technique
subject: proxy-player-tuning-loop
technique: agent-salt-null-floor
status: forged
laws: [unmeasured-is-not-a-pass, a-number-carries-its-unit-and-basis, an-instrument-proves-it-had-input]
shared_with: []
use_when: [deciding whether a balance edit measured by bots is real, choosing the noise floor of a bot-driven tuning loop, bot runs survive to the cap and the comparison reads zero]
---

# Agent-salt null floor

The named concern: judge a tuning edit against the noise of the proxy players that measured it.
Re-run the before batch on the same world seeds with only the bot's salt changed; the paired
difference is what the result moves when nothing in the game changed; keep an edit only when its
paired gain beats that floor and its interval stays above zero.

## Why neither obvious floor works

**Zero.** A fixed-step deterministic simulation replays a seed byte for byte. Re-running the
before batch unchanged gives identical results, a floor of zero, and every edit, however small
or accidental, looks significant. The bot's own randomness is real noise the edit must beat; a
zero floor pretends it is not there.

**Across world seeds.** Pairing adjacent seeds folds the difference between whole worlds (which
enemies spawned, which cards were offered) into the floor. The paired before-and-after design
already cancels that difference, so a cross-seed floor charges the edit for noise the experiment
does not contain. In practice cross-seed floors have run from two to seven times the salt-only floor on
the same batch, widest where waves are short, and edits with genuine effects are reverted as noise. The incident shape: two health cuts
on the enemies that dominated wave time, both reverted against cross-seed floors of about thirteen and
forty-one seconds. Measured later on one batch, an early wave's salt-only floor was under four
seconds against a cross-seed floor over twenty; the loop was changed to hold the world seed and move only the bot.

**Same seeds, bot salt changed** is the floor that belongs to the question. The bot redraws its
aim, its defence, its reactions and its random picks from the same distributions; deterministic
choices such as a greedy pick keep their ranking. Everything the edit cannot have caused is held.

## Procedure

1. **Measure the before batch**: profiles by seeds, recording seed, controls, pick policy, salt,
   cap and the hash of every tuned table.
2. **Measure the null batch**: the same, with the bot salt changed and nothing else. Verify the
   table hashes match.
3. **Compute the floor per profile and stratum** (profile, control scheme, pick policy): pair
   each before run with its other-salt run, take the 95% interval of the mean paired difference,
   and use the larger absolute endpoint. Require a minimum number of null pairs (six is a
   defensible floor); below it the floor is undefined, not small.
4. **Measure the after batch** on the same seeds and salt as the before.
5. **Judge each edit**: the mean paired change, oriented toward the target, must exceed the floor
   and the interval's low end must exceed zero to keep. The mirrored rule reverts. Anything else
   is **noise** and is reverted. Too few comparison pairs is **too few pairs**, also reverted, and
   reported as undetermined rather than as a failure of the edit.
6. **Aggregate metrics** (a share of deaths, a spread between brackets) are bootstrapped over
   whole pairs and recomputed, never averaged per run.
7. **Veto across profiles**: an edit aimed at one bracket is vetoed when it moves any other
   measured bracket away from its target by more than that bracket's floor, including a move past
   the target.

## Censoring

A run alive at the wave limit or the tick cap contributes its last reached value as a **lower
bound**. Medians may include lower bounds if they say so. Paired differences may not pretend to
be exact: when every before and null run of a profile is censored, every paired difference is
zero, the floor computes as zero, and any edit whose after runs are also censored is invisible.
That profile gets **no verdict**: it is unjudgeable at this cap. Report censoring counts before
and after beside every floor, and make "censored at the cap" a state the verdict code knows, not
a footnote a reader must reconstruct. The remedy (a harder game, a deeper cap) is a decision for
a person.

## Decision rules

- When the floor is zero, ask why before reading any verdict: no salt to perturb, or total
  censoring. Neither is precision.
- When the cross-seed and salt-only floors disagree by a large factor, the salt-only floor is the
  one the paired design is entitled to, and the cross-seed floor is the size of the world
  variance the design cancelled.
- When a tuning target is written for a bracket the instrument cannot separate from its
  neighbour, the target is not judgeable either; fix separation first.
- When a single seed dominates the gain, the interval should already be wide; if it is not, the
  pairing is wrong.

## When not to use this

- Timing measured on a machine whose noise is the hardware's: that floor is taken by running the
  unchanged build against itself across replicates, and belongs to performance gating.
- A proxy with no randomness of its own. Give it a salted stream first; until then the only
  available floor is across seeds, with the cost described above.
- Exploratory sweeps whose output is a picture for a person, not a keep-or-revert verdict.
