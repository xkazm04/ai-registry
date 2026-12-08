---
source: "github:mksglu/context-mode @ e59f2f8a"
kind: vendor
url: https://github.com/mksglu/context-mode
title: "context-mode"
author: "Mert Koseoglu"
words: 6602
waves: 1
fetches: 1
extracted: 21
accepted: 2
declined: 0
leads: 5
already_covered: 6
untriaged: 8
currency: 0
dispatched: 0
applied: 1
shipped: 0
run_id: shift-context-cost-claims
siblings: 2
commit: e59f2f8a3fb055c737930f71fb663dd5b737bfb8
rescan_when: "the replacement corpus or the later compaction rounds are published as raw data, or a paired run shows the free plugin cheaper than no plugin at equal success; or 8 weeks elapse (2027-02-02)"
---

# context-mode, mined under /shift, 2026-12-08

Plan `plan-awesome-20261208`, cluster `context-cost-claims`, with [[2026-12-08-headroom]] and [[2026-12-08-deja-vu]]. A free
local plugin that stores large tool output outside the context and returns a stub; it advertises a paid gateway.
Elastic License 2.0: design in our own words, nothing copied, nothing run. `words` counts the README. Read: the evidence
directory, the bench results, four decision records whole and two in part. Not read: the module documents, the
specification and almost all source.

**Boundary finding.** The 99% headline is right as arithmetic and is not a saving. It divides one reply by what the
producer could have printed, and an agent without the plugin scores 99.98% and 97.56% on the same formula. The
repository publishes this itself: its current plugin cost 15.5% more than no plugin over 20 pairs.

## Recomputed by the lander

| Claim | Result |
| --- | --- |
| Compaction test, 36 runs an arm | holds: 26 against 2 correct; 26 plugin runs never called the store and none was right; all 72 runs tried to recover somehow |
| Headline formula on every arm | holds: 99.98 / 99.95 / 99.97% and 97.56 / 96.68 / 98.45% |
| 20 pairs, $3.147 without the plugin | holds from the run files: +33.1% for the older version, +15.5% for the current one |
| Later compaction rounds, 36 of 36 | **cannot be checked**, the raw result is not in the tree |
| 5,101 replacements; 113 calls for one document | **cannot be checked**; two documents give that recovery different byte totals (65,677 and 63,429) |

The gateway's costs rest on a private per-call record. It passed 15 of 20 tasks to the plain agent's 20.

## Triage

Bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| A | Score the untreated arm with the headline formula | 3/0/2 | landed inside `admit-the-baseline-before-the-ratio`, see [[2026-12-08-deja-vu]] |
| B | The way back is a reader with its own test | 4/0/2 | landed: `the-way-back-is-a-reader` |
| C | A saving per reply is not a saving per task | - | covered: `end-to-end-unit-of-optimization` |
| D | Unelected tools still cost their schemas | - | covered: `treatment-election-rate` |
| E | Cost on pairs where both arms passed | - | covered: `outcome-conditioned-cost` |
| F | The producer decides what may be replaced, not the size | - | covered: `compressibility-follows-the-producer` |
| G | Store before cutting, and say how to get it | - | covered: `escape-hatch-usage-as-the-safety-metric` |
| H | Hook text must keep the cached prefix stable | - | covered: prompt-assembly |
| I | A hook reply of the wrong shape is dropped silently | - | lead |
| J | A denial names an alternative this caller has | - | lead |
| K | A compaction test needs facts the host's summary drops | - | lead |
| L | Remember a lost bet for the session | - | lead |
| M | A break-even needs the real price ratio | - | lead |

**Row B's points.** New technique 2. It refutes the golden path's sentence that the rate of taking the way back *is* the
rate of wanted loss: 28% against 94%. Convergence: [[2026-10-14-rtk]] row 7, re-read in that source, keeps the unseen part so
that its hint "can never promise more than recall returns", and headroom's changelog records markers sent without
their retrieval tool. Neither derives from this repository. The miner's break-even table for row B was left out: it
was modelled and rests on the unpublished corpus.

## Applied

| Row | Seam | Mode | Verdict | Read |
| --- | --- | --- | --- | --- |
| B | this registry, the marker that ends a cut document | code | unmeasurable | Markers omitting an unread section at the default cap: 370 before, 71 after, none over the cap. The miner's simulation said 352 and 45. **The miner missed that both callers also print every heading**, so no section was ever hidden. Follow-up after a cut read: at most 6 of 43 by the lander's wider match, 1 of 45 by the miner's. Instrument: that rate over the next 40 cut reads |

Round trip of the same reader: 39,998 of 40,000 sections come back by name. Two documents repeat a heading.

## Design record

- decision: run the command, then replace its large output, instead of denying it on a size guess
  forces: command matching fired on quoted text; denials named tools a subagent lacked
  buys: by its own replay, 6.8% of bytes instead of 1.1%
  rejects: hints, size-guess denials, cuts without a stored original
  where: decision records 0008, 0016, 0027
  stage: after the tool returns
  corpus: tool-result-economy

## Leads

- **I.** Return: a fleet hook that rewrites tool output, or a second host with the same silent drop.
- **J.** Return: a fleet hook that denies a call made by a subagent.
- **K.** Return: the next compaction evaluation in any wired project.
- **L.** Return: a live run, not a replay. One cautious line is in `the-way-back-is-a-reader`.
- **M.** Return: the next `/deepen` of `compaction-horizon-breakeven`.

## Untriaged

Nobody verified these. None is declined.

| Item | Where |
| --- | --- |
| Command matching fired on quoted text and heredocs | ADR-0008 |
| Tuning on bytes per output shrank the stub and raised calls | `docs/architecture/adr/0027-replace-policy.md` |
| 94% of replacements happen in subagents, whose short contexts save less | same |
| A routing score on tool choice failed runs that had already returned few bytes | `bench/routing-results.md` |
| 99.7-99.9% "on 10 agents" comes from documented behaviour, not sessions | `bench/evidence/hooks-saving/README.md` |
| Push a recall block after compaction, or leave a pointer | ADR-0009 |
| A working directory outside git silently disabled the hook | `bench/RESULTS.md` |
| Near-zero recall for file-type facts under fused ranking | ADR-0009 |
