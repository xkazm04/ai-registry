---
layer: technique
type: technique
subject: proxy-player-tuning-loop
technique: copy-the-proven-core-kill-the-greybox
status: forged
laws: [unmeasured-is-not-a-pass, grade-against-what-ships-not-on-a-curve, no-gate-self-certifies]
shared_with: []
use_when: [starting a new or machine-generated game, deciding whether a core loop is worth art, a generated game passes its build checks and plays like the genre average]
---

# Copy the proven core, kill the greybox

The named concern: a new game, and above all a generated one, copies one proven genre
template's core (its state machine and its frame table) from a reference implementation,
spends its novelty only on the hook, and must pass counted fun floors on flat shapes, set
beside the reference's figures, before any art is spent. An absent metric fails.

## Why the core is copied

A core loop invented from scratch has none of the tuning that thousands of shipped games gave
the proven ones: the reaction floor, the cost of a whiff, the length of a punish window. A
generative designer's first idea is the genre average, and when it is asked to be bold it puts
the boldness where it is cheapest to describe, in the core. The recurring failure: a pipeline
swaps a proven duel for an invented system and gets a generic brawler. The template is where a
game is right; the hook and the twist are where it is new.

So the concept names **one template per core loop** (its identity, its reference, what it
copies), and the design copies its rules and frame tables word for word. A verb borrowed from the
template names the move it came from and carries its frames. Tolerances are stated: a wind-up may
be slower up to the template's bar, never faster than the reference.

## The reference is a working base, not the bar

A reference implementation built in-house shows how the engine is driven, and a faithful copy
of its rules is necessary. It is not the quality bar. A house implementation can copy the rules
exactly and still get the bodies, the timing, the scale, the camera and the ball wrong. The bar
is the reference game's own numbers, with a teardown's worst defects listed as lines not to copy.
Where the reference's numbers and the house implementation's differ, the reference wins unless
the design says why; the house numbers still win on how the runtime is driven.

## The greybox stage

The first phase builds only the core exchange on flat shapes: the template's verbs and contact
results with their whole feel sheet, one rival that answers, the camera views that frame the
action, the rule that decides a round, and one measuring proxy. Flat shapes drop dressing, never
what reads the exchange: weapons and the rival's distinct build stay.

The proxy plays through a declared human hand and returns metrics **counted from the frames it
played, never written as constants**:

| Floor | Passes when |
|---|---|
| Feedback latency of the core verb | the most frames from press to a visible change is at most 3 |
| Skill spread | over at least 3 variants of the core verb (timing, spacing, charge, angle; a different move is not a variant), each tried at least 5 times, (best - worst) / best between 0.25 and 0.95 |
| Idle opponent | no opponent spends more than about 2 s with no action |
| Tell length | every dangerous opponent action telegraphs at least 20 frames, a person's reliable reaction, with at least 3 counted |
| Pressure | at least 2 waves of attack starts after a quiet window |
| Lead changes | the lead changes in at least 30% of rounds, and at least one round ends close |
| Verbs used | every verb of the design pressed at least 3 times |

A spread of 1.0 means a variant that never works: it is another verb, not skill. Template
metrics join these (contact variety for a duel, possession length for a sport). Each figure is
quoted with the hand it was played through.

## The verdict

- **An absent metric fails.** Not measured is not zero and not a pass.
- **Set beside the reference.** Each figure is printed beside the reference implementation's, and
  marked short when the reference passes and the build does not, or the build is worse by more
  than a stated share (a quarter is a workable default).
- **Floors join the look.** A failed floor makes the milestone not ok regardless of how a visual
  critic scored it. The build gets a bounded number of revise rounds; the better version is
  kept; still failing, the job is held for a person. Nothing of the next phase starts while the
  greybox is held.
- **A person plays the empty room.** The floors are the floor, not the bar: after them, a person
  plays the core with no dressing and says pass or hold against the design's own fantasy and kill
  lines.

## When not to use this

- A genre with no proven template, where the core is the research. Then the greybox floors still
  apply, and the spend on art waits longer.
- Tuning an established game, where the core has already passed its people; the tuning loop
  starts there.
