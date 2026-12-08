---
layer: application
type: application
subject: measurement-honesty
technique: admit-the-baseline-before-the-ratio
stack: node
verified_on: 2026-12-08
verified_against: node@24
applied: experiment
ab_verdict: better
proof: ab-paired
---

# This registry's routing bench, with a plain search row

`scripts/routing-bench.mjs` scores how well a query finds the document that owns a decision.
Its five arms are all this registry's own tools, so it ranks them against each other and
cannot say what either tool adds over counting words. The Node version is the runtime the
bench ran on.

## The two readings

A plain arm was run outside the tree over the same 91 queries. It counts how many query
words occur in a document's `use_when` line and file name, and prints the top 8 paths. No
existing row was changed.

| Arm | Owner first | Owner in top 5 | Technique in top 5 | Median tokens |
| --- | --- | --- | --- | --- |
| `registry-query` | 46% | 77% | 56% | 1,110 |
| `research-map` | 20% | 45% | 43% | 1,146 |
| plain, words counted | 29% | 49% | 30% | 237 |
| plain, rare words weighted | 33% | 55% | 34% | 237 |

Without the plain rows, `research-map` reads as the weaker of two working tools. With them,
it finds the owning subject no better than a word count and is ahead only at naming the
technique. The claim for `registry-query` survives: 22 points clear of the best plain arm.

## The plain arm against the checks

- **Bounds:** 237 tokens, under both tools.
- **Competent use:** four settings were tried. The other two search the whole document and
  reach 43% and 46% in the top 5.
- **Room to lose:** it misses the owner on 45% of the queries, so the queries are not keys
  planted in their answers.

## Limits

- The best of four settings was picked on the rows it is scored on, so it is slightly
  flattered.
- Plain rows print paths and the tools print descriptions, so the token columns are not
  like for like.
- Many labels come from sessions that had used `research-map`, which favours it. A few
  points between it and a plain arm are not a result.
- The arm is not in the bench yet. Until it is, the published table still has no baseline.
