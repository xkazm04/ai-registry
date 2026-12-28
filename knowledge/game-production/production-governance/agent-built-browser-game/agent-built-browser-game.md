---
layer: golden-path
type: golden-path
subject: agent-built-browser-game
status: forged
use_when: [one agent is asked to build a whole small browser game with a start and an ending, an agent-built game passes its tests and still looks or plays wrong, planning which checks a finished game needs before a person plays it, a small 3D game must open from a plain file]
techniques:
  - scripted-player-to-the-ending
  - motion-jerk-trace
  - look-passes-behind-keys
  - opens-from-disk-with-no-server
---

# Agent-built browser game

One agent can write a small, complete 3D game for the browser: a title, a goal, sound, a way to lose, an
ending. Writing it is no longer the hard part. The hard part is that **the builder cannot play it**. It cannot
feel the steering, hear the mix or notice that a view is ugly. Whatever it does not turn into a number or a
picture stays unknown, and an agent that forgets this reports a game nobody has seen working.

So the craft is a chain of substitutes for playing, each honest about what it replaces. This subject covers that
chain and the build choices that make it possible. It is drawn from two games of four to nine minutes, built whole
on one machine and approved by one person. It is a working method, not a measured best one.

## Build the world as numbers first

Put the ground, the roads, the water and the placement of every object in one module that draws nothing. The
picture, the collision, the wheels, the feet, the scatter and the camera all ask that module. Three things follow:

- **It runs without a picture.** A whole level can be driven, scanned or drawn as a map in seconds from a
  command line. Most tuning happens there.
- **One question has one answer.** What is drawn and what is solid come from the same data, so they can be compared.
  terrain-synthesis-acceptance holds that comparison (`drawn-surface-against-solid-surface`).
- **Sight lines become data.** A list of "from here the player must see that" can refuse a tree that blocks the
  view. In both games the goal stayed visible from the start because of such a list.

Do the same with the rules: movement, scoring, winning and losing in a module with no screen. Keys, gamepad and
the scripted player all produce the same small input record, and the rules read nothing else.

## Finish the chain before polishing any link

Get from title to ending with grey shapes first. Then polish in rounds: look at pictures of the whole game, name the
**five worst things**, fix those, repeat. Three rounds, then a reader who has not seen the build. Both games
followed this order. Its value is that every later check has a complete game to run on, and a half-hour lost to
one beautiful tree cannot cost the ending.

Decide early what will not be attempted. Both games avoided what this route does badly: one has no people at
all, the other gives its people simple, toy-like bodies and a woolly mount that hides the leg joints a horse would
show.

## The five substitutes for playing

| Question | Substitute | What it cannot say |
| --- | --- | --- |
| Can it be finished? | A scripted player goes from title to ending | Whether a person finds the way |
| Do the controls work? | Real key presses and awkward cases | Whether they feel good |
| Does it move smoothly? | A frame-by-frame trace of camera and hero | Whether the motion is pleasant |
| Is it fast enough? | Frame times in a visible window, capped and uncapped | Other machines |
| Does it look right? | Fixed views with each look pass switched | Taste |

The first two are [scripted-player-to-the-ending](./techniques/scripted-player-to-the-ending.md), the third is
[motion-jerk-trace](./techniques/motion-jerk-trace.md), the last is
[look-passes-behind-keys](./techniques/look-passes-behind-keys.md). Each has the same discipline: it can fail, it
is run on the final build, and its blind spot is written beside its result
([an instrument proves it had input](../../_laws.md#an-instrument-proves-it-had-input)).

### Speed

Measure in a visible window at the size the game will be played. A hidden or background page is throttled.
Take two readings, because they answer different questions. With the display limit on, count late frames during
play: that is what the player gets. With the limit off, read the frame rate at the heaviest views: that is the
headroom. One of the games held 60 a second with 3 of 7,797 frames over 20 ms, and ran at 132 to 195 with the
limit off. A capped reading alone cannot tell a comfortable game from one about to miss.

Recording costs frames. In both recordings one frame in a hundred took 50 to 67 ms, against about 18 ms without
the recorder. Do not judge smoothness from the video.

## A fresh critic finds what the tests cannot ask

After the checks were green, a second agent was given only the game and its pictures. In one game it found ten
faults, among them tree trunks cut in two, a bell roof hanging in the air and boot fur stretched between the legs.
In the other it got **stuck**: after a crash the hint for a different action hid the recovery hint, and recovery put
the vehicle back in front of the same rock. No test had failed, because no test had asked.

Three limits. The critic comes from the same model family as the builder, so it is a second look and not
independent evidence
([L16](../../_laws.md#a-judge-of-the-generators-family-is-not-independent)). It did not look again after the
fixes in either game, so the fixes were judged by the builder alone. And in one game it never reached the ending.

## Turn each found fault into a check

A fault fixed by hand returns with the next change. The stuck driver became a run of a careless player who holds
full throttle, steers late and only ever presses the recovery key: six runs, and none stuck twice in a row in
one place. A key pressed quickly had skipped a quest; that became forty presses in a row and one assertion.

## Report what nobody checked

The builder's report is part of the product. Beside each check it lists what was **not** run. For these games:
no person had timed or played them, nobody had listened to the sound, no real gamepad was connected and no other
browser was tried. The person who opens the game then knows where to look first. "All checks passed" without that list
is a claim about the checks, read as a claim about the game.

## What did not help, or was not known to

- **A lookup of ground kind under each wheel changed nothing the scripted driver could show.** Same logs, same time.
  It may matter to a person; nobody tested that.
- **Effects placed on the moment of a hit** were built in both games, and neither could tell whether it felt better.
- **The builder's own eye was wrong at least once.** It judged a light on the figures to make no difference. Measured on
  the figure, the light raised brightness by a fifth. See the look technique.

## Where this ends

Tuning difficulty with graded test players belongs to proxy-player-tuning-loop: there a bot's skill is the variable,
here the bot only has to arrive. A control arm for a night of unattended changes is
`before-flag-on-the-same-build` in unattended-build-loop. Builders that share one vocabulary of parts belong to
machine-builder-kit. Matching one approved picture belongs to concept-scene-parity.

It does not cover a game with levels made by several people, a server, or a life after release.
