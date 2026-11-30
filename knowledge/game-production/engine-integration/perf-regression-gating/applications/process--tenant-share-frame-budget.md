---
layer: application
type: application
subject: perf-regression-gating
technique: tenant-share-frame-budget
stack: process
status: forged
verified_on: 2026-11-30
---

# Budgets for a world of many, and the minimum they are judged on

Read against a fixed-step game kernel whose world runs many generated game packs side by
side under one scheduler (`third-life`), at `e80533f4` on the checkout's branch
`fix/test-temp-cleanup`. The realization spans the kernel's script (the budget checks), a
Node tool chain (the ledger, the quiet probe, the gate step) and the design page that
derives the numbers, so the stack is `process`; no runtime version is claimed. The
repository's `main` (`2689d4cb`) is 410 commits away on another line of history and moves
the budget-class source to a runner option; these anchors resolve on the checkout.

## Confirmed: the budget re-derived from the tier

The old number was a world-of-one budget, and the design page says why it had to go:

- `docs/PERF.md:71` "It lets a single game take half of a"
- `docs/PERF.md:72` "the scheduler's front budget (stage plus sidelines) is 6 ms"

The new budgets are written as derivations from that tier, for the focal game and for one
of many, and the kernel carries the same arithmetic in its comments and constants, with a
target below the one-of-many limit:

- `docs/PERF.md:79` "a quarter of a frame, so a stage game and four sidelines fit the 6 ms front budget"
- `docs/PERF.md:80` "six such games fill the 6 ms front budget; p50 does not move under load"
- `engine/kernel/host/invariants.gd:14` "one of many: p50 at most 1.0 ms (six such games fill the front budget)"
- `engine/kernel/host/invariants.gd:15` "BUDGET_FRAME_MS_P99: float = 4.0"
- `engine/kernel/host/invariants.gd:16` "BUDGET_MANY_MS_P50: float = 1.0"
- `engine/kernel/host/invariants.gd:17` "TARGET_MANY_MS_P50: float = 0.5"

The statistic follows the role, and the measured reason is on the page, including the
clause that made step 4 of the technique: `docs/PERF.md:16` "the median stays at 0.6 to 0.8 ms under load while the 99th percentile goes from 1.2 to 20 to 190 ms; it cannot see a spike the pack causes"

The kernel honours that clause: every pack outside the solo class is held to the stage
tail as well as to the median share:

- `engine/kernel/host/invariants.gd:137` "invariants.frame_budget"
- `engine/kernel/host/invariants.gd:146` "invariants.many_budget"

The class is read from placement, not declared by the pack; a dungeon with no village plot
is the solo class; no pack can move any of it; and the page publishes the heaviest tenant
and what the new budgets refuse:

- `engine/kernel/host/invariants.gd:95` "placed in the village (plot"
- `engine/kernel/host/invariants.gd:22` "BUDGET_SOLO_MS_P50: float = 8.0"
- `contracts/RUNNER.md:119` "A pack cannot raise any of them."
- `docs/PERF.md:73` "The heaviest real pack today costs 1.3 ms at the 99th percentile."
- `docs/PERF.md:83` "none of the 11 packs above"
- `docs/PERF.md:85` "now fails both"

## Confirmed: a busy run is never a baseline

Quietness is measured — whole-machine use and a spinning probe — and decided in one place;
a busy run is never a baseline, and the lookup enforces it:

- `docs/PERF.md:113` "samples the whole"
- `devx/lib/perf/quiet.mjs:36` "quiet: util <= maxUtil && probe >= minProbe"
- `docs/PERF.md:116` "is never a baseline"
- `devx/lib/perf/ledger.mjs:55` "if (r.quiet === true"

The thresholds were moved on evidence, with a date and an owner, after no run ever met them:

- `docs/PERF.md:118` "so no run was"
- `docs/PERF.md:120` "moved the use limit to 45 % and tightened the probe to 0.95 on 2026-11-11."

## Deviations

**The occupancy arithmetic closes at the target, not at the limit.** The stage budget
seats a focal game and four sidelines in 6 ms; at the one-of-many limit, 4 ms plus four
times 1.0 ms is 8 ms, and only at the 0.5 ms target does it make 6. The page's two
occupancy sentences also describe two different front tiers (stage plus four sidelines;
six one-of-many games), and the sums add a tail to medians. Step 5 of the technique asks
for one declared occupancy per tier and a composed run that measures the fit.

**The page names the wrong file for the constant.** The page says the number to move lives
in the host script; it lives in the invariants script:

- `docs/PERF.md:89` "number to move is"
- `engine/kernel/host/invariants.gd:16` "BUDGET_MANY_MS_P50"

**The page and the gate step disagree about a gate that judged nothing.** The design page
says both cases pass; the step says both are could-not-run and gives the reason. The code
is right and the page is stale:

- `docs/PERF.md:150` "No quiet baseline: passes and says so."
- `docs/PERF.md:151` "Machine busy (measured the same way): passes without judging"
- `devx/lib/gate/steps/perf.mjs:2` "COULD NOT RUN (exit 2), says so"
- `devx/lib/gate/steps/perf.mjs:3` "COULD NOT RUN (exit 2) without judging"
- `devx/lib/gate/steps/perf.mjs:4` "both used to pass: a check that judged nothing is not a pass"

## The minimum the budgets are judged on

The frame budgets read each frame's lowest time over several idle runs,
`docs/PERF.md:32` "same pack, same seed: frame i is the same work in every run". This is the
case the amendment to the noise-floor technique carves out, and the tree meets it in part.

**Inside the carve-out.** The kernel takes the minimum per frame and then the percentile;
the first two idle runs' state digests are compared in the same verdict; the run count is
in every detail:

- `engine/kernel/host/invariants.gd:68` "m = mini(m, int((series[k] as Array)[i]))"
- `engine/kernel/host/invariants.gd:109` "var same: bool = not ha.is_empty() and ha == hb"
- `engine/kernel/host/invariants.gd:137` "each frame's best of %d runs"

**Outside it, three ways.** Extra idle runs are added only while the budget is failing, and
those extra runs are not digest-checked against the first two. Without per-frame series the
kernel falls back to the lowest whole-run percentile, a minimum over summaries that picks a
run. And the gate step takes a best of two over summaries, metric by metric, which stitches
a composite run with no digest check, against a baseline that defaults to one run while the
ledger row does not record the count. The step's comment states the noise model correctly;
the summary minimum and the count mismatch are what take it outside the carve-out:

- `engine/kernel/host/host.gd:191` "while float("
- `engine/kernel/host/invariants.gd:58` "best = minf(best, float("
- `devx/lib/gate/steps/perf.mjs:30` "best of two: a busy moment only ever adds time"
- `devx/lib/perf/scenarios.mjs:122` "else if (out[k] === undefined || v < out[k]) out[k] = v;"
- `devx/lib/commands/perf.mjs:31` "repeat: 1"

**The retry is recorded.** The engine re-runs a clock-only failure once; the pass carries
the flaky label and the run history counts flaky retries. The second run is judged alone
rather than pooled with the first, so the retry is a fresh best-of-two rather than more
replicates; it is visible, which is the part the amendment requires:

- `devx/lib/gate/engine.mjs:71` "if (second.ok) return { ...mkStep(s.id, true, ms,"
- `devx/lib/gate/engine.mjs:93` "const flakyRetries = results.filter((r) => r.flaky).length;"
