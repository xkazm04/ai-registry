---
layer: application
type: application
subject: swarm-development
technique: one-reading-by-a-stranger
stack: process
verified_on: 2026-12-30
---

# The endless check that forty hidden tests did not see

Source: the exercises of `athena-muse`, night to 29 December 2026, and its decision record 0190.

## The finding

One agent built a feature of about 1,500 lines, with its own tests, in 41 minutes for 11.4 M tokens. All 40 hidden tests passed. The work
held one serious fault: a check that never ends when records link in circles. The whole change, 139,000 characters, was given to a reader
with no tools, who saw the goal and the change. **In four of four readings it named that fault**, for about 56,000 tokens each. That is
about a two-hundredth of what the work had cost.

Sent back once, the work passed all six probes that had been written after reading the first version. The mending took 30 minutes and
9.5 M tokens, so the reading is nearly free and the mending is not.

## It does not run dry

- On the next feature a reader made 13 remarks, most of them right. After one round of mending (20 minutes, 5.0 M tokens) one objection
  was left, and it was **wrong**: the reader had missed a line of the goal's document that the agent had named in its answer. Since then
  the answer is shown to the second reading.
- In an early swarm a part passed its tests three times, was sent back three times for ever rarer cases, and was dropped at the
  limit. Since then a separate piece goes back twice at most, and an ordinary run once. What is still open stands on the card that is
  signed.
- Three readings of each of two versions of one feature named about ten points each, mostly different ones. One reading is a sample.

## Tests by others

In the swarm whose tests were written by other agents, 14 of the first 18 M tokens went into tests, everything waited for them, and
the reader sent each of them back. That swarm took 182 minutes and 43.0 M tokens; with each part's own tests it was 130 minutes and
28.4 M. Both passed the 40 hidden tests, and the one with tests by others still held the endless check. The one with its own tests
passed all six probes and did not deliver its pages.

Tests are not innocent either. In a later exercise both sides first failed one hidden test each, and both tests asked for more than
the goal said. The tests were corrected.

## Limits

One run each. The reader was a model of the same family as the builder. The probes were written after reading the first
result, so they favour what was already known.
