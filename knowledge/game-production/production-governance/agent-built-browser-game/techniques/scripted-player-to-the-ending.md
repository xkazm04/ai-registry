---
layer: technique
type: technique
subject: agent-built-browser-game
technique: scripted-player-to-the-ending
status: forged
laws: [an-instrument-proves-it-had-input, structural-proof-is-never-sufficient, compiling-is-not-wiring]
shared_with: []
use_when: [proving an agent-built game can be finished from title to ending, a game works step by step but nobody has run it whole, deciding which awkward cases to test with real key presses, a player gets stuck and no test fails]
---

# A scripted player goes to the ending

The concern: every part of the game works alone, and nobody knows whether the whole can be finished. A script that
plays from the title to the ending answers that on every build. It is a flow test. It says nothing about
difficulty, which needs players of graded skill (`human-hand-skill-brackets`, proxy-player-tuning-loop).

## Four runs, not one

**1. The full run.** The script starts at the title of the shipped file, clicks the real button and plays to the
last screen. It produces the same input record a person's keys produce: steer, run, jump, act. It never moves
the hero, completes a step or opens a door by itself. Log each step with its time, take a picture at each
change, collect page errors, and fail if the order is wrong or the ending does not come.

**2. Real keys and awkward cases.** The script above skips the keyboard, so test that separately with real key
events. Cover the moments a script never meets: pause, falling, missing the target, arriving too late, losing and
still reaching an ending, restart, one key hammered through a conversation. One game listed twenty of these.

**3. Runs that must fail.** Full throttle all the way must lose. Skipping the skill a level teaches must
lose. If every way of playing wins, the full run proves only that time passes.

**4. The careless player.** Full speed, late steering, and only the recovery key when stuck. The question is not
whether it wins but whether **play always goes on**. Count how often it is stuck twice in a row in the same place.

## Make it cheap to run

- **Start from any step.** Give the test a table of step, place and equipment, so a broken fifth step does not cost
  the first four. A run from the middle is for finding faults; only a run from the title counts as proof.
- **Speed up the clock, not the step.** Run more simulation steps per picture. Changing the step size
  changes the physics.
- **Run the rules without a picture** where they allow it. Whole levels then take seconds, and a sweep of driving styles
  is one command.
- **Read which build was tested.** Rebuild, then run. Code changed after the last full run is untested code.

## Write down what the script knows

A script reads the game's state, and some of what it reads no person has. In one game it read the exact window
of each timed press, so its perfect timing says nothing about whether a person can do it. In the other it read
the list of rough stretches ahead. List such knowledge beside the result. Removing it is also a test: the driver
without the list still finished every level, with fewer logs and several recoveries.

## Test the recovery, not only the failure

Being stuck is worse than losing. Check three things for every way to fail:

- the hint for recovery is shown **before** any other hint that shares its place on the screen;
- recovery puts the player **past** the thing that stopped them, not back in front of it;
- a state that can no longer be won says so and ends.

One game failed all three with every test green. A fresh player that crashed early found it. Keep the physics hard
and make the way back free: that is a design choice, and it only works when the way back does.

## Decision rules

- **When the script and the game disagree, find out which is wrong first.** A gamepad check failed three times because an
  earlier step had already steered into a tree.
- **When the script passes and a person gets stuck,** add that person's behaviour as a run. Do not only fix the spot.
- **When the script needs a special case to pass a place,** look at the place. The script may be showing a real
  narrow gap.
- **When a test must set the scene by placing the hero,** say so. It proves the case and not the way to it.

## Evidence

Two games. One: eight steps in order, 4 minutes 7 seconds, no page errors, and 20 of 20 key and edge cases on the
plain file. Pressing the talk key fast had once skipped a quest. The other: three levels won; full throttle
and the level without its taught skill both lost; six careless runs, none stuck twice in a row in one place. No
person's play was compared with the script's.

## When not to use it

An open game with no ending needs goals of its own to reach. A game where the only content is a skill, such as pure
rhythm or aiming, gains little from a script that reads the answer.
