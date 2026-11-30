---
layer: application
type: application
subject: proxy-player-tuning-loop
technique: human-hand-skill-brackets
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A kernel-level hand between every bot and the input, and a ladder that reads through it

Source tree: `third-life` at `e80533f4` on `main`, read 2026-11-30; paths are relative to its
root, and the files cited carry no uncommitted edits. The stack witness is `engine/project.godot`
(`config/features` names 4.7). The tree is a small game kernel on which machine builders compose
game packs; the hand lives in the kernel's API, so every pack's bots can use it, and the ladder
command is the repo's Node tooling that runs those bots headless.

## Why the hand exists (confirmed)

The incident is written where a bot author meets it:
`engine/seeds/README.md:156 "a difficulty ladder set through those bots was a class off for a person."`
The hand's header states the same rule in code terms:
`engine/kernel/api/tl_hand.gd:12 "a bot that sends perfect verbs measures the game for nobody"`.

## Decision policy and hand, separated (confirmed)

The bot keeps deciding as before and hands intents to the hand; the hand presses late, taps at
human length, releases late, sometimes sticks, steers on eight keys and lapses. Its profiles are
frame ranges at the fixed tick:
`engine/kernel/api/tl_hand.gd:20 "Frame ranges are [min, max], inclusive, at 60 frames a second"`.
A wish has hysteresis, `engine/kernel/api/tl_hand.gd:35 "const ON: float = 0.35"`, released only
below a lower `OFF` on the next line. An unknown profile or key is an error, not a silent default
(lines 64 to 79).

## Own stream, identity profile (confirmed)

The hand never touches the game's generator:
`engine/kernel/api/tl_hand.gd:17 "It never draws from"` (the game's `ctx.rng`), and seeds its own
from the run seed, profile and stream index at
`engine/kernel/api/tl_hand.gd:82 "h._rng.seed = hash("`. The identity profile draws nothing:
`engine/kernel/api/tl_hand.gd:13 "every call goes straight to ctx.input on the frame it is made"`,
`engine/kernel/api/tl_hand.gd:14 "so a bot ported onto the helper keeps its result and its state hash."`
The seed documentation repeats the contract for authors:
`engine/seeds/README.md:160 "(today's bot, the same hash)"`.

The claim is a test, not only a comment: a kernel example runs the same bot through the identity
hand and expects the same hash,
`engine/kernel/examples/ex_pointer/tests/bot_square_hand.gd:32 "the same bot through the perfect hand: the same hash"`.

## The ladder (confirmed, one deviation)

`devx/lib/commands/ladder.mjs` runs level by hand by N seeds, one run per seed. The sample rule is
the technique's:
`devx/lib/commands/ladder.mjs:3 "bot.ok false is a lost game, a sample; a script error or a watchdog is not"`,
and a cell that did not complete every seed fails the command:
`devx/lib/commands/ladder.mjs:5 "the command fails when a cell did not complete every seed"`.
An empty ladder is a failure with its count, at
`devx/lib/commands/ladder.mjs:114 "no bot_ladder_* test in"`.

**Deviation: the interval.** Win rates use the normal approximation,
`devx/lib/commands/ladder.mjs:56 "Wins of n with a 95 % interval (normal approximation), in whole percent."`
At zero or all wins its width is zero, which is where a ladder's easiest and hardest cells sit;
the technique asks for a score interval. The same tree already has one: the recipe cards' hand
checks judge through
`devx/lib/cards/hands.mjs:9 "Wilson 95 % interval of k wins of n, whole percent."`,
so two commands report win rates under two interval rules. Every figure is still quoted with its hand:
`docs/GAME-QUALITY.md:443 "every figure is quoted with it"`.

## Ceiling, floor and separation

The checklist asks the ladder to rise with skill and keep a ceiling:
`docs/GAME-QUALITY.md:285 "Win rate rises with skill: newcomer < regular < sharp < perfect, gaps >= 15 points"`
and `docs/GAME-QUALITY.md:287 "The perfect hand keeps a ceiling"`. The floor proxy exists as an
`idle` hand that presses nothing,
`contracts/CARDS.md:60 "test presses nothing and has no frame cap of its own"`, and a recipe card may bound it to zero wins, judged by the Wilson rule
cited above; a run that does not finish is never a pass,
`devx/lib/cards/hands.mjs:24 "A run that does not finish is never a pass"`.

**Deviation: the gap is declared twice.** The arcade sport's balance targets state a different gap
for its own ladder:
`docs/design/HOCKEY-BALANCE.md:162 "at least 10 pp between novice, regular, good at each level"`.
Fifteen points in one document and ten in another means a ladder at twelve passes one and fails
the other; the technique asks one document to own the gap.

## Calibration and repair (upward lessons taken)

The sport's lane built a second, planning hand whose brackets differ only in limits,
`docs/design/HOCKEY-BALANCE.md:181 "The three settings differ only in those limits: the same menu, the same judgment."`,
calibrated on one figure the owner endorsed with nothing else fitted,
`docs/design/HOCKEY-BALANCE.md:184 "Nothing else was fitted, and nothing is refitted on"`.
When it played too well, the defect was the hand's:
`docs/design/HOCKEY-BALANCE.md:186 "my defect: it chose the body check 13 times a minute and pressed it 0.3 times"`;
it was repaired, re-fitted on the same figure, and every earlier figure labelled as
`docs/design/HOCKEY-BALANCE.md:191 "was read through the hand before the repair"`.
Two hands play every table for the reason the technique gives:
`docs/design/HOCKEY-BALANCE.md:168 "Two kinds of hand play every table, because a dead key may be the hand's fault."`
These three (calibrate on one endorsed number, epoch-label after a repair, a second proxy as a
check on the first) went into the technique.

## Converging evidence elsewhere

A second, unrelated project reached the same shape independently for boss fights: a dodging
ceiling bot, a human-like bot reading tells on its own random stream with a delay and aim sway,
and a standing floor bot that must lose, with hit rates judged against the human bot. It is
recorded in that project's own application of the null floor in this subject.
