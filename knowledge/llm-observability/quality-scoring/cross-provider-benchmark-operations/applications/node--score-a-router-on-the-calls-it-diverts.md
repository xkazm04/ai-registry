---
layer: application
type: application
subject: cross-provider-benchmark-operations
technique: score-a-router-on-the-calls-it-diverts
stack: node
status: forged
verified_on: 2026-12-08
source: SethGammon/Citadel
counterpart: external
applied: experiment
ab_verdict: better
proof: ab-paired
---

# Six published router studies in Citadel, split by what the router did

Citadel (MIT, read at `3c317a0bf13f147efaa695db7c24117349119d07`, 2026-11-04) is an agent
harness that publishes every cell of its routing benchmarks: the policy, each attempt's
requested model, duration, cost and verification. That makes a second reading possible.
Nothing from the tree was run. The split below is this registry's analysis, computed from
the cells by a script of our own; the author publishes the headlines.

## The two readings

A reads the published cost headline. B pairs each router cell with its baseline cell by
scenario and repetition and splits the same total by the models the attempts requested.
Figures are points of baseline cost, positive is a saving, pair counts in brackets. In all
six studies the parts sum to the published figure.

| Study | Same route | Held | Escalated | Headline | Without its largest pair |
|---|---|---|---|---|---|
| sentient-readiness | +13.3 (12) | +3.6 (21) | -6.5 (3) | 10.3% | -5.4% |
| sentient-readiness-v2 | -1.1 (12) | +10.4 (12) | -25.7 (12) | -16.4% | -14.0% |
| prospective-economic-pilot | -1.7 (2) | +21.0 (7) | -73.2 (3) | -53.9% | +10.8% |
| representative-operation-pilot-v2 | +0.4 (4) | +14.7 (6) | -10.4 (2) | 4.7% | 11.4% |
| hybrid-economic-pilot | -0.1 (4) | +30.4 (4) | -1.9 (4) | 28.4% | 20.5% |
| hybrid-economic-pilot-v2 | -1.5 (4) | +39.0 (7) | +1.2 (1) | 38.7% | 33.8% |

**The split finds the false saving.** The 10.3% sits entirely in pairs where both arms
called the same model. One baseline call timed out at 60 seconds and is worth 14.8 points.
The author reached the same cause by removing that pair from both arms:

- `benchmarks/sentient-readiness/SENSITIVITY.md:6-8 "timeout is therefore not evidence of a routing-policy advantage"`
- `benchmarks/sentient-readiness/published-run/REPORT.md:22 "Modeled GPU electricity plus amortization reduction: 10.3%."`

**The split misses the false loss.** In the prospective pilot the same-route group is
quiet. One escalated pair took 50 and 66 seconds, against 6 to 13 for every other attempt
in the study, with ordinary token counts. It is worth 63.6 points. The published report
does not single it out. This is why the technique asks for the headline without its
largest pair as well as the split.

- `benchmarks/prospective-economic-pilot/published-run/REPORT.md:18 "Modeled GPU-cost reduction: -53.9%."`

## Break-even against what was measured

`r`, `h` and `q` are the technique's cost ratios over diverted pairs.

| Study | r | h | q | `h - r` | Measured on diverted |
|---|---|---|---|---|---|
| sentient-readiness | 0.91 | 0.86 | 1.05 | -4.5% | -5.2% |
| sentient-readiness-v2 | 0.72 | 0.51 | 1.03 | -21.3% | -22.9% |
| prospective-economic-pilot | 0.92 | 0.71 | 2.44 | -21.0% | -63.2% |
| representative-operation-pilot-v2 | 0.60 | 0.69 | 1.04 | +8.3% | +7.1% |
| hybrid-economic-pilot | 0.01 | 0.51 | 1.05 | +50.2% | +47.6% |
| hybrid-economic-pilot-v2 | 0.01 | 0.88 | 0.77 | +86.9% | +89.7% |

The short form is within three points wherever `q` is near 1, and wrong by 42 points where
it is not. Counting calls instead of cost for `h` gives +14.7% rather than +8.3% in the
fourth study, twice the measured saving.

## A baseline that could not do the work

In the public holdout pilot the strong arm passed 2 of 16 tasks and the router 3 of 16. The
author calls it no credible result, and a later method sets a floor for the strong arm.

- `benchmarks/public-holdout-pilot/REPORT.md:19-20 "strata, so it was not a useful strong baseline"`
- `docs/OPTIMIZER_BENCHMARK.md:11 "least 80% overall and 70% in every preregistered task stratum"`

## What this cannot show

- One author, one workstation, small synthetic tasks, 12 to 36 pairs a study. Repetitions
  are close to identical, so 36 pairs are 12 distinct tasks. No study here is a verdict on
  routing.
- Local dollars are modelled from measured GPU energy and a depreciation rate.
- The benchmark's own verifier triggers escalation, so held calls are right by
  construction. These hold rates say nothing about a production parser's.
- Both arms shared one GPU, so the same-route group is not proven free of model reloads.
- The comparison of readings was made after the cells were published, not preregistered.

## Literature

Online experiments call this triggered analysis. Deng and Hu (WSDM 2015,
<https://exp-platform.com/dilution/>) state that analysing everyone when a feature touches
few users is often underpowered, and that converting a triggered effect to an overall one
is not trivial for ratio metrics. A percentage saving is a ratio metric, hence the cost
share in the technique. Deng, Yuan, Kanai and Salama-Manteau (WSDM 2023,
<https://arxiv.org/abs/2112.13299>) use a null effect to reduce variance under one-sided
triggering, and treat the zero expectation as an assumption to test. Only the abstract
pages were read.
