---
layer: technique
type: technique
subject: proxy-player-tuning-loop
technique: human-hand-skill-brackets
status: forged
laws: [a-number-carries-its-unit-and-basis, an-instrument-proves-it-had-input]
shared_with: []
use_when: [building test players of graded skill, a difficulty ladder was set through bots and feels wrong to a person, deciding whether a bad balance figure is the game's fault or the bot's]
---

# Human-hand skill brackets

The named concern: make a test player's skill a controlled variable. A bot decides what it
wants; a **hand** presses the game's actions the way a person of a named skill would; the
bracket is the hand's profile, and nothing else changes between brackets. A figure read through
the hand is then a figure "for a regular player", not "for this script".

## Why a perfect bot measures the game for nobody

A bot that sends input itself presses on the frame it decides, holds an analogue value on any
axis, taps for one frame and never looks away. Results read through it are biased in an unknown
direction and in a size nobody can estimate. The incident shape recurs: bots report that a loose
ball is collected almost every time, all night; in the morning a person cannot pick up a ball
lying at their feet, and a difficulty ladder set through those bots is a whole class off for
people. The bot was not wrong about the game; it was a different player.

## The hand

Separate the **decision policy** (what the bot wants this frame, as intents) from the **hand**
(how the intents reach the input). The hand models execution limits, each as a range or a rate
at the simulation's fixed tick:

- **Reaction**: frames between the decision and the first press.
- **Tap length**: a press is never shorter than a person's shortest tap.
- **Late release**: frames a release trails the wish to let go.
- **Sticking**: a chance per event that a button stays held after the situation changed.
- **Steering**: the directions a person's controls offer, and an overshoot on turns.
- **Lapses**: per minute of play, a stretch of frames doing nothing.
- **Aim**: lag, a miss chance and a finite cursor speed where the game has a pointer.
- **Hysteresis**: a wish crosses an on threshold to press and falls below a lower off threshold to
  release, so analogue noise does not chatter.

Brackets are named profiles over those numbers, typically perfect, sharp, regular and newcomer.
The numbers and the reason for each live in one document; the hand reads them from there.

## Rules that make it an instrument

1. **The hand has its own random stream**, seeded from the run seed, the profile name and a
   stream index, and never draws from the game's generator. The game's seeded choices are then
   identical under every hand, and a second hand in the same run gets its own stream.
2. **The identity profile draws nothing.** Every intent goes straight to the input on the frame
   it is made, so a bot moved onto the hand keeps its result and its state hash. Check this as a
   test; it proves the hand adds skill and nothing else.
3. **One policy, graded limits.** Brackets share the decision menu and the judgement. A bracket
   that also changes what the bot decides is a different bot and must be named as one.
4. **Bound the brackets with non-people.** A ceiling proxy (perfect execution, full dodging)
   shows the encounter is winnable; a floor proxy (stands still) must lose, proving the attacks
   bite. Judge rates such as hit rate against the human bracket, not the ceiling.
5. **Run the ladder as cells.** Level by hand by N seeds, each seed one run. A run that finished
   and lost is a **sample**; a crash, a watchdog, a run that could not start is **rejected** and
   named by seed. Report cells found and completed; a cell that did not complete every seed fails
   the ladder, and zero cells found is a failure, not an empty pass.
6. **Report a win rate with its interval and its hand.** Use a score interval rather than the
   normal approximation, which collapses to zero width at zero or all wins, exactly where a
   ladder's ends live. Every figure names the profile it was played through.
7. **Declare the separation once.** The ladder must rise with skill, neighbours apart by a stated
   gap in a stated unit, the newcomer winning sometimes and the ceiling still climbing across
   levels. One document owns the gap.

## Calibration and repair

Calibrate once, on one number a person endorsed: set the human bracket's limits so it matches a
rate a person has played and called right, and fit nothing else. Never refit on the variant
under test, or the ladder measures its own fitting.

When a figure looks wrong, **suspect the bot first**. Typical defects: a hand that delays the
first press of a move far beyond its reaction range, a dodge rolled when the threat ends rather
than when it arrives. Repair the bot, re-fit on the same one number, and label every earlier
figure with the epoch it was read in. Reject a game change whose only purpose is to hide a bot
fault, such as slowing an attack because the dodging bot rolls late.

A second, independently built proxy is a cheap check on the first: play every table with both,
and read a disagreement as a possible defect in a hand before reading it as a result.

## Decision rules

- When a figure is about a person (feel, reach, a timing window, difficulty), read it through a
  human bracket; the identity profile is for regression and ceiling only.
- When two brackets do not separate on most shared seeds, stop tuning for the upper one; fix
  the proxy or the cap first.
- When a ladder cell has missing seeds, the cell fails; a rate over the seeds that happened to
  finish is a rate over a different sample.

## When not to use this

- Turn-based or menu-driven play, where execution is not a skill dimension. Grade decision
  quality instead (search depth, information hidden), and keep the same discipline of one
  policy and named brackets.
- When a human sample of adequate size exists for the question; the hand is a stand-in, and
  the person's figure replaces it.
- Purely structural checks, where no player decides anything.
