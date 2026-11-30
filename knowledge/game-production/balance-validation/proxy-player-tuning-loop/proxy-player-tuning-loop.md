---
layer: golden-path
type: golden-path
subject: proxy-player-tuning-loop
status: forged
use_when: [tuning a playable game's numbers with bots that stand in for players, building a skill ladder of test players, deciding whether a tuning edit beat the noise of the bots that measured it, letting an unattended process change balance numbers overnight]
techniques:
  - human-hand-skill-brackets
  - agent-salt-null-floor
  - bounded-knob-authority
  - copy-the-proven-core-kill-the-greybox
---

# Proxy-player tuning loop

A proxy-player tuning loop changes a playable game's numbers on the evidence of bots that
play it in place of people. A batch of bot runs measures the game; a tuner reads the misses
against declared targets and proposes a few bounded edits; a second batch measures the edited
game on the same seeds; each edit is kept only if its gain is larger than the noise of the
bots themselves, and everything kept waits on a branch for a person to merge. Run unattended,
the loop turns a night of machine time into a morning of ledgers, and that is its appeal and
its hazard together: it can move a hundred numbers while nobody is watching, on the word of
players who do not exist.

The subject has three load-bearing questions, and the loop is only as good as its weakest
answer. **Is the proxy's skill a controlled variable**, so a result can be read as "for a
player of this skill" rather than "for this bot"? **Is an edit judged against the proxy's
own noise**, so a kept change is a change and not a reroll? **What authority does the
unattended tuner hold**, so the worst a bad night can do is a set of reverts? A fourth question
comes earlier in a game's life and decides whether there is anything worth tuning: does a new
core loop, played through the proxy on flat shapes, pass counted floors before anyone spends
art on it?

## What this subject is not

Its neighbours share machinery and must not be confused with it. Simulating a fixed cast of
combatants thousands of times to ask whether a fight is fair belongs to encounter balance
simulation, which fixes player power and says nothing about player skill; this subject exists
because skill is the term that simulation leaves open. How hard the enemy side is allowed to
get, which terms of difficulty a game declares and what may adapt during play belongs to
difficulty design. Writing down what a proxy is and what its pass does not prove, beside every
figure it produced, belongs to the pacing work that owns the proxy declaration; this subject
assumes that declaration exists and builds the proxy it describes. The noise floor of a timing
gate on a machine, where the noise is the hardware's, belongs to performance regression gating;
the noise here is the proxy's own decisions.

## Skill is a filter on execution, not a second brain

The naive skill ladder writes three bots: a bad one, a medium one and a good one. Each is a
separate decision policy, so a difference between them confounds what they know with how well
they execute it, and nobody can say which knob a person's skill corresponds to. The durable
design splits the proxy in two. A **decision policy** says what it wants this frame: move left,
block, shoot that target. A **hand** turns the wish into input the way a person's hand would:
some frames late, taps never shorter than a person can make them, releases that trail, a
button now and then still held after the situation changed, steering on the eight directions a
keyboard offers and overshooting a turn, short stretches of doing nothing at all. Skill
brackets are named profiles of the hand: perfect, sharp, regular, newcomer. The same menu and
the same judgement play every bracket; only the limits differ (human-hand-skill-brackets).

Two properties make the hand an instrument rather than a flavour. It draws its randomness from
its **own stream**, seeded from the run's seed, the profile and a stream index, and never from
the game's generator; so the game's seeded choices (spawns, serves, draws) are identical under
every hand, and two hands are compared on the same game. And its **identity profile** draws
nothing and passes every wish straight through, so a bot moved onto the hand reproduces its old
result and its old state hash exactly. That reproduction is the regression test that the
filter adds skill and nothing else.

A bracket set also wants two bounds that are not people at all. A **ceiling** proxy, executing
perfectly, says whether the encounter can be won; a **floor** proxy that stands still says
whether the encounter bites. A floor proxy that survives is a finding about the game (the
attacks do not land) and a ceiling proxy that loses is a finding about the bot until shown
otherwise. When a figure looks wrong, the bot is the first suspect: repair it, re-fit it and
re-read the table through the repaired hand, labelling every earlier figure with the epoch it
was taken in. Tuning the game to hide a bot defect pays for the defect twice.

## The proxy's noise is the floor

An edit's measured effect is a difference between two batches, and the batches differ for
reasons other than the edit. In a deterministic simulation a rerun on the same seed with the
same bot is byte-identical, so the naive floor is zero and every edit looks significant. The
naive fix, comparing across world seeds, is worse in the other direction: it folds the spread
of whole worlds into a floor the paired design has already cancelled, and real effects drown in
it. The floor that belongs to this question is made by **re-running the before batch with only
the bot's salt changed**: same world seeds, same tables, same controls, same cap; the bot
redraws its aim, its reactions and its random picks from the same distributions
(agent-salt-null-floor). The paired difference between the two is what the result moves when
nothing in the game changed, and the edge of its interval is the floor.

An edit is kept when its paired gain on the same world seeds, oriented toward the target,
exceeds that floor and the low end of its interval is above zero. A loss beyond the floor is
reverted. Anything in between is noise and is reverted too, because the tuner keeps nothing it
cannot defend. Too few pairs is its own verdict, not a weak pass.

Runs that reach the cap alive are **censored**: they contribute a lower bound, not a value. When
every run of a profile is censored before and after, the paired differences are all zero, the
floor is zero, and the instrument has stopped seeing that profile entirely. The honest output
is that the profile cannot be judged at this cap, never a floor of zero reported as a
measurement ([unmeasured-is-not-a-pass](../../_laws.md#unmeasured-is-not-a-pass)). The cure is a
harder game or a deeper cap, and it is a decision for a person, because it changes what the
target means.

## Separation is a property of the instrument

A loop that tunes for three brackets assumes the brackets differ. That assumption is itself a
measurement: a ladder with level times hand times seeds, win rates with intervals, and a
declared minimum gap between neighbouring hands. If the top two brackets reach the same place on
most shared seeds, a tuning target written for the top bracket is not a target, because the
instrument cannot tell the top bracket from the one below it. Check separation before tuning
for a bracket, and treat its absence as a defect in the proxy or the cap, not as news about
players. State the gap once, in one place: two documents that each declare the ladder's
required gap in different units make the check unfalsifiable, because any result satisfies one
of them.

## An unattended tuner holds bounded authority

What lets a team sleep while the loop runs is not the tuner's judgement; it is the size of the
box it works in (bounded-knob-authority). The tuner may step only numbers listed in a catalogue,
each entry naming its table, its address, its kind, its bounds and the stable identity of the
row it addresses. It takes one step per knob per run, within a ratio of the current value, and
never drifts past a cap measured against a **write-once baseline** recorded the first time the
knob was seen. A step that rounds back to the current integer is refused and reported, not
forced. Tables that feed other modes or recorded replays are excluded by default, and one shared
member excludes its whole group. Each kept knob is one commit on a tuning branch, with the plan,
the knob and the run named in its trailer, and every rejected or inconclusive edit gets its own
revert. The loop never merges
([no-gate-self-certifies](../../_laws.md#no-gate-self-certifies)). Code, mechanics, new moves and
any step past a baseline bound are proposals for a person to pick, each citing the measured
problem it answers.

## Before there is anything to tune

The loop assumes a game whose core is sound and whose numbers are the remaining question. A new
game, and especially a generated one, has usually not earned that assumption. The cheapest
defence is to **copy one proven genre template's core** — its state machine and its frame table,
taken from a reference implementation — and spend novelty only on the hook, then build that core
on flat shapes with one rival and one measuring proxy, and kill or hold it unless counted floors
pass: feedback within a few frames, a skill spread across variants of the core verb, no idle
opponent, tells at least as long as a person's reaction, pressure in waves, leads that change
(copy-the-proven-core-kill-the-greybox). Every figure is counted from frames played and quoted
with the hand it was played through; an absent metric fails. The figures are set beside the
reference's own, and the bar is the reference game's numbers rather than a house implementation
of it, because a faithful copy of the rules can still miss the bodies, the timing and the camera.

## What a kept change means

A kept change is a hypothesis about human play, measured on a machine that reads the simulation
directly, never tires and has fixed habits. Every figure carries its hand, its seeds and its cap
([a-number-carries-its-unit-and-basis](../../_laws.md#a-number-carries-its-unit-and-basis)); the
proxy declaration owned by the neighbouring pacing work travels with it; and the plan names the
playtest that would retire the hypothesis. A ladder calibrated once against one number a person
endorsed, with nothing else fitted, is the strongest a proxy gets before a person plays.

## The failure modes of the naive reading

- **Three bots for three skills.** Separate policies confound knowledge with execution; filter
  one policy through graded hands instead.
- **The hand shares the game's generator.** Every hand then plays a different game, and a
  difference between brackets is partly a difference between worlds.
- **A lost game counted as an error, or an error counted as a loss.** A loss is a sample; a
  crash, a watchdog or a run that could not start is rejected and named, and a cell that did not
  complete every seed fails the ladder.
- **A floor of zero.** Either the bot has no randomness to perturb or the profile is censored;
  both mean the instrument is blind, not that every change is significant.
- **A cross-world floor.** Real effects are reverted as noise; one night of honest work lost to
  a floor several times the size of the effect.
- **Tuning around a bot defect.** A boss slowed down because the dodging bot rolled too late is
  a boss mistuned for every person.
- **An unbounded tuner.** Drift compounds across nights; a shared table moves a quest nobody
  measured; a merge happens without a reader.
- **A generated core invented from scratch.** It has none of the tuning thousands of shipped
  games gave the template, and no amount of number tuning recovers it.

## The path, in order

1. Fix the core: copy one proven template, build it on flat shapes, pass the counted floors
   through a declared hand beside the reference's figures, and let a person play the empty room.
2. Split the proxy into a decision policy and a hand; give the hand its own stream and an
   identity profile that reproduces the old hash; add a ceiling and a floor proxy.
3. Calibrate the hand once against one human-endorsed figure; run the ladder; confirm the
   declared separation before tuning for any bracket.
4. Measure the before batch and its salt-only null; publish the floor per profile, with censoring
   counts, and mark censored profiles unjudgeable.
5. Propose bounded edits from the catalogue only; commit one knob at a time on a tuning branch.
6. Measure the after batch on the same seeds; keep, revert or call noise against the floor.
7. Hand the branch, the ledger and the proposals to a person; name the playtest each kept change
   is waiting for.
