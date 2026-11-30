---
layer: application
type: application
subject: proxy-player-tuning-loop
technique: agent-salt-null-floor
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# A combat gauntlet tuned overnight against a salt-only floor, and the bracket it cannot see

Source tree: `gtai` at `7d9d63690` on `main`, read 2026-11-30; paths are relative to its root.
The stack witness is `.github/workflows/ci.yml:20 "node-version:"` (24); the tuning tools are
zero-dependency Node modules under `tools/gauntlet/`, driving a headless fixed-step game in which a
bot fights escalating waves on a street, and the method is written up in `docs/gauntlet-loop.md`.
Stack is `node` rather than `process` because the floor, the verdict and the censoring are code,
not only prose. Three bot profiles (novice, average, expert) play every batch.

## The floor (confirmed)

The null batch repeats the before batch and changes only the bot:
`docs/gauntlet-loop.md:249 "Change the bot salt from 0 to 1."` The bot redraws its aim, defence,
form use and random picks; greedy picks keep their ranking. The floor is the edge of the paired
interval, `docs/gauntlet-loop.md:249 "takes the larger absolute endpoint of the paired difference"`,
in code `tools/gauntlet/tune_floor.mjs:33 "const estimate = Math.max(...ci.map(Math.abs));"`, and
is undefined below the minimum pair count,
`tools/gauntlet/tune_floor.mjs:35 "floor: pairs.length >= MIN_AA_PAIRS ? estimate : NaN"`, with
`tools/gauntlet/contract.mjs:6 "export const MIN_AA_PAIRS = 6;"`.

## The verdict (confirmed)

`tools/gauntlet/tune_confirm.mjs:57 "if (gain > floor && ci[0] > threshold) return 'kept';"`, the
mirrored loss on the next line, and everything else
`tools/gauntlet/tune_confirm.mjs:59 "return 'noise';"`. The cross-profile veto is
`tools/gauntlet/death_cycle.mjs:10 "const away = result.aggregate_improvement < -result.floor || result.improvement < -result.floor;"`,
documented as `docs/gauntlet-loop.md:29 "vetoes the edit, including a move past the target"`.

## Why the floor changed (upward lesson taken)

The first night used a cross-seed floor and lost its real edits to it:
`docs/gauntlet-loop.md:296 "Both HP cuts were reverted."` followed by
`docs/gauntlet-loop.md:296 "The loop now holds the world seed fixed and changes only the bot salt."`
On one batch the two floors differ by a factor of seven,
`docs/gauntlet-loop.md:257 "wave 5 time floor was **3.38 s** with bot salt and **24.35 s** across seeds"`.
The technique's account of why the cross-seed floor charges the edit for cancelled world variance
is taken from this incident.

## Deviation: the expert bracket is unjudgeable by its own loop (falsifier)

The targets ask for separation between all three brackets:
`docs/gauntlet-loop.md:5 "sets the novice, average and expert death waves to 6, 12 and 20"`, a
pair separated when the higher median is three waves deeper and
`docs/gauntlet-loop.md:5 "it dies later on at least 75% of shared seeds"`.

The measurements say the instrument cannot see the top bracket at all:

- Every expert run is censored, so its score is a lower bound,
  `docs/gauntlet-loop.md:11 "An expert alive at wave 40 therefore scores **at least 40**."`, and
  `docs/gauntlet-loop.md:11 "All ten expert pairs reached 40 alive on the merged street."`
- Its floor therefore computes as zero,
  `docs/gauntlet-loop.md:257 "**0 for expert** (10 pairs censored at 40)"`.
- Expert does not separate from average on shared seeds,
  `docs/gauntlet-loop.md:325 "Expert outlasted average on 1/15, 1/9 and 2/10 shared seeds respectively."`

Against a target of 75% of shared seeds, one in fifteen is not a near miss; and with every expert
run censored, no edit can be confirmed or refuted for that bracket. The document says so in prose
(line 11: judging that profile needs a harder game), but the code does not: the floor function
has no censoring branch (line 35 returns a number whenever six pairs exist, zero included), and
the verdict function reads only gain, interval and floor, so a fully censored bracket comes out
as `noise` with a floor of `0` rather than as unjudgeable. Censoring counts are recorded beside
the verdict, `tools/gauntlet/tune_confirm.mjs:95 "censored_before: samples.filter((r) => r.censoredA).length"`, but do not change it. The technique's rule
stands: a profile censored at the cap gets no verdict, and the separation target for it is not
judgeable until the cap or the game changes.

## The brackets upstream of the floor (converging with the hand technique)

For boss fights the same project bounds the bot set with a ceiling, a human-like bot on its own
random stream, and a floor:
`docs/decisions.md:664 "70 % of tells read on its own RNG stream"`, judged against the human,
`docs/decisions.md:664 "Hit rates are judged against the human."`, with the floor's job stated as
`docs/bosses/servo.md:125 "lose (proof the attacks bite)."` It also refuses to tune the game around
a bot defect: `docs/decisions.md:665 "it would hide a bot fault in the boss's numbers"`.

## What a kept change is

`docs/gauntlet-loop.md:329 "A change kept for this bot is a hypothesis about human play. Check it in a playtest."`
