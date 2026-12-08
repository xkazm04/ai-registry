---
layer: application
type: application
subject: test-input-generation
technique: draws-that-must-collide
stack: node
status: forged
verified_on: 2026-12-08
verified_against: node@24
applied: code
ab_verdict: better
proof: ab-paired
---

# This registry's ledger merge driver, tested on ids that meet

`scripts/merge-ledger.mjs` is a git merge driver. It merges the shared ledgers when two
machines have both added to them, and one of those ledgers is keyed by id. The Node version is
the runtime the tests ran on.

## What the hand-written tests could not reach

Seven tests passed. Their ids either differed between the sides or existed in all three
versions, so no case had an id that both sides added, or one that our side had removed. In
both cases the driver took the incoming row and exited 0, although its header promised a
conflict. The check asked whether the base held the id, and that condition exempted both.

## The test now

`scripts/tests/merge-ledger.test.mjs` draws three versions over a pool of three ids from a
fixed seed, 2,000 cases in about 30 ms, with no dependency. The expected outcome comes from
the definition of a three-way merge. Three parts matter more than the generator:

- **Each relation is counted.** Six are named, and the test fails if one occurs under 50 times.
- **The old rule is kept in the test as a negative control**, and the property must fail on it.
- **One id is also enumerated**: four states in three versions, 64 cases.

| Measure | Old driver | New driver |
| --- | --- | --- |
| One id enumerated, wrong outcomes | 12 of 64 | 0 of 64 |
| Three-way rule, ids from a pool of 3 | 1,877 of 20,000 | 0 |
| Swapping the sides changes the result | 2,652 of 20,000 | 0 |
| The same two properties, ids never repeated | 0 | 0 |

The floor was that two independent appends still merge without a conflict. Replayed over the
54 three-way merges of a ledger file in this repository's history since 2026-11-07, 53 stay
clean. The other one now conflicts, because both sides hold one row with different text
around it.

## What it cannot do

- It covers the keyed ledger. The other ledgers have no key. Their faults were found by reading
  the code and are pinned by examples.
- No replayed merge had lost a row to the two id faults, so the gain is a fault removed before
  it did harm, not damage undone.
