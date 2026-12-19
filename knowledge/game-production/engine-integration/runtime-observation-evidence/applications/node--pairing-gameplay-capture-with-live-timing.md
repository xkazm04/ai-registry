---
layer: application
type: application
subject: runtime-observation-evidence
technique: pairing-gameplay-capture-with-live-timing
stack: node
status: forged
verified_on: 2026-12-19
verified_against: node@24.22.1
---

# Checking a gameplay cut against a separate timing run

The RTAI [mission runner](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/tools/dev/field.mjs) can play the same
scripted mission in four modes. For the desert siege, run each command
from the game checkout with the pinned Godot installation available.

```sh
node tools/dev/field.mjs check 08
node tools/dev/field.mjs review 08
node tools/dev/field.mjs film 08
node tools/dev/field.mjs bench 08
```

The check reaches the ending headlessly. Review saves selected ticks.
Film drives Movie Maker at a fixed cadence. Bench caps the live renderer,
disables vertical sync and measures intervals at the end of drawing.
The [recorder](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/project/dev/field/proof.gd) uses elapsed microseconds.
This is a capped render interval on the test machine. It leaves display
scanout and input latency unmeasured.

## Compare the records before editing

In [the comparison helpers](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/tools/dev/round_evidence.mjs),
`sameRoute` checks for a successful run, the same count of simulation
ticks and deep equality of the mission counters across all four passes.
It recalculates pacing from the raw live intervals before accepting the
saved summary. `timeline` assigns each interval to the elapsed second in
which it began. The recording clock never enters that calculation.

A field movie has a known result hold. `verifyLength` checks that tail
separately. The boss recorder has its own length contract. The cut helper
`excerpt` keeps ticks strictly after the cut's start and up to and
including its end, then subtracts the starting offset. This preserves the
one-based labels used by the stills.

Run `node --test tools/dev/round_evidence.test.mjs` without any recordings.
The [fixtures](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/tools/dev/round_evidence.test.mjs) change a pump count
on an otherwise identical victory, spoil the stored peak and move the
cut across a still. Each exercises a different cause of a misleading edit.

## Limit of the comparison

Two squads could take the same number of pumps in opposite orders and
finish on the same tick. The counter check alone would accept both.
For a claim about a specific firefight, extend the recorder with ordered
capture and volley ticks and compare them before selecting the shot.
The [review generator](https://github.com/xkazm04/rtai/blob/f6184181218bef50272727e819136d8d7a634ede/tools/dev/round.mjs) separately checks live
render settings and matching ticks when offering a play-versus-film still.
