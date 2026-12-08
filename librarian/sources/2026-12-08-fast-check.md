---
source: "github:dubzzz/fast-check @ 9303559e"
kind: repository
url: https://github.com/dubzzz/fast-check
title: "fast-check"
author: "Nicolas Dubien (dubzzz)"
fetches: 2
extracted: 12
accepted: 1
declined: 0
leads: 5
already_covered: 4
untriaged: 2
currency: 0
dispatched: 0
applied: 1
shipped: 0
run_id: shift-tests-that-catch-bugs
siblings: 2
commit: 9303559e0157d9d00767ddfa302d0c5a166ced03
rescan_when: "version 5 is released, or the scheduler or dependent values gain full shrinking; or 8 weeks elapse (2027-02-02)"
---

# fast-check, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `tests-that-catch-bugs`, with [[2026-12-08-cargo-mutants]]. A property-based testing
library, MIT. The generators, shrinkers, replay, scheduler and model runner were read; nothing from the clone was run and
no code was copied. `words` is left out because no exact count of the text read was kept.

**Boundary finding.** The corpus already held most of what the library teaches. What it lacked is a relation between two
draws: independent values almost never meet. The same gap hid two silent wrong merges in this registry's own ledger
merge driver.

## Triage

Bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | Code that branches on equality needs draws that collide, and a count that they did | 3/0/2 | landed: `draws-that-must-collide` |
| 2 | When the system decides what the generator is asked, its version is a fifth term of the seed | 2/0/1 | lead |
| 3 | The completion order of async calls is an input | 2/0/2 | lead |
| 4 | Discards happen in three places with three accountings | 1/0/1 | lead |
| 5 | Shrink a dependent value by regenerating it | 2/0/2 | lead |
| 6 | Declare the contract's maximum apart from the size a test draws | 1/1/1 | untriaged |
| 7 | Built-in property names belong in the string pool | 1/0/1 | untriaged |
| 8 | A model must not copy the system | - | covered: `model-based-oracle` |
| 9 | Construct inputs whose answer is known | - | covered: `model-based-oracle`, `negative-space-generation` |
| 10 | Persist the failing value, not the seed | - | covered: `seed-is-not-a-reproduction` |
| 11 | Remove the cause and see the test fail | - | covered: `negative-control-tests` |
| 12 | From version 5 an assertion that is not awaited reports nothing | - | lead, dated |

**Row 1's points.** New technique outside the scan's top 15: 2. Convergence 1: the library promises "some arrays with
duplicate values" and has had a generator of equal values since 1.11.0 (first named `dedup`). Hughes, "How to Specify
It!" (LNCS 12053, 2020), section 4.6, opened by the lander, measures the same need on another tool: 79.2% absent, then
44.6%. The library descends from that tool's tradition, which is the weakness of this point. Neither text cites the
other in what was read.

## Applied

This registry, `scripts/merge-ledger.mjs`, mode code, verdict better. The lander reran every seed against the old and the
new driver.

| Fault in the driver | Old | New |
| --- | --- | --- |
| Both sides add one id with different rows | ours overwritten, exit 0 | conflict |
| We removed a row, they changed it | the row came back, exit 0 | conflict |
| SCORECARD entry of several lines | 159 of 159 real ones altered | 0 of 159 |
| Edited "Source classes" row | moved under `## Mined` | stays in place |

**Changed from the miner's patch.** It made the fourth case a conflict. The landed rule keeps it clean: if one side only
added entries, they go onto the other side, whatever that side edited. Two different edits now conflict; both used to
survive. The miner's range table was described as covering both id faults, but its sides never remove a row, so it shows
the first one only.

**Past damage.** Every merge and every copied commit since 2026-11-07 whose original still exists was replayed: 24 merge
commits and 91 copies, 54 of them three-way on a ledger file. No row was lost, revived or altered. One blank line was dropped
from the 2026-12-05 context-as-input entry of the intake scorecard, in the published copy. Rebases made on another
machine whose originals are not here cannot be checked.

## Leads

- **Row 2.** Return: a second source, or a fleet test that stores a seed for a schedule or a command sequence.
- **Row 3.** Return: a second source with a controlled scheduler, or a fleet race that a hand-built order missed.
- **Row 4.** Return: a fleet generator with a filter, or a rewrite of the discard paragraph in `model-based-oracle`.
- **Row 5.** Return: the first shrinker in the fleet.
- **Row 12.** Return: a fleet project that adopts the library.

## Design record

- decision: numbers are drawn near zero, the minimum and the maximum part of the time, less often as a run goes on
  forces: uniform draws over 2^32 almost never give 0, a limit, or one value twice
  buys: edges and equal values inside a run of 100 cases
  rejects: always biased, which would never spread out
  where: `BiasNumericRange.ts`, `ToFrequency.ts`
  corpus: equality between two draws was NONE, now row 1
- decision: a dependent value is regenerated, not edited, when the value it depends on shrinks
  forces: an edited one can fall outside the range the first value now allows
  buys: every shrunk candidate is valid
  where: `Arbitrary.ts`
  corpus: NONE, row 5

## Untriaged

Nobody verified these. None is declined.

| Item | Where |
| --- | --- |
| Declare the contract's maximum apart from the drawn size | `website/docs/configuration/larger-entries-by-default.md` |
| Built-in property names in the string pool | `SlicesForStringBuilder.ts` |
