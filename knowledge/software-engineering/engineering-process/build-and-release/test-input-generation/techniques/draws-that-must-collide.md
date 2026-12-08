---
layer: technique
type: technique
subject: test-input-generation
technique: draws-that-must-collide
status: forged
laws: [gate-sees-target, count-carries-predicate]
shared_with: []
applied: code
ab_verdict: better
use_when: [testing a merge a lookup a cache or a dedupe with generated inputs, a property takes two or more identifiers drawn independently, a randomized test of keyed code has never failed, choosing the range that ids or keys are drawn from]
---

# Draws that must collide

Much code branches on whether two inputs are **equal**. A merge asks if both sides touched
one row, a lookup if the key is present, a cache if the request was seen, a dedupe if the
item is a repeat. A generator that draws each value independently from a wide range almost
never makes two of them equal. Every case then takes the "different" branch, and the suite
is green over half of the code
([gate-sees-target](../../../../_laws.md#gate-sees-target)).

No single value is wrong here, so reading the generated values one at a time shows nothing.
What is missing is a relation between them.

## What the range decides

A three-way merge of keyed rows silently kept one side when both had added the same key with
different content. One property, the same 20 seeds, 1,000 cases a seed, and only the way keys
are drawn changed:

| Keys drawn from | Cases where the sides disagree on a key, of 20,000 | Seeds that found the defect |
| --- | --- | --- |
| 3 | 4,020 | 20 of 20 |
| 30 | 923 | 20 of 20 |
| 300 | 94 | 20 of 20 |
| 3,000 | 6 | 6 of 20 |
| 2^31 | 0 | 0 of 20 |
| 2^31, reusing an already drawn key 30% of the time | not counted | 20 of 20 |

The last two rows have the same range, so reuse made the difference and not size. A published
measurement on search trees points the same way: with a library's default integers the key
under test was absent from the tree in 79% of cases, and drawing non-negative keys of half
the usual size moved that to 45%.

## Procedure

1. **List the equality questions the code asks.** Every comparison, map lookup, set
   membership and join on an input is one. Write down the pair of inputs it relates.
2. **Choose how the pair meets.** Draw from a pool of a few values; or keep the full range and
   sometimes reuse a value already drawn in this case; or derive the second input from the
   first by a few edits. Derive when the inputs are versions of one thing, because two
   independent versions share nothing.
3. **Cover every relation, not only "equal".** For versions of a row: changed by one side,
   changed alike, changed differently, added by both, removed by one and changed by the other,
   in both directions.
4. **Count the relations in the run and fail when one is rare.** Without the count
   ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)), a later change to
   the key range switches the test off and nothing turns red.
5. **Keep some cases from the wide range.** A pool of three never builds a large population
   and never shows what happens when nothing meets.

## Decision rules

- If a precondition says two inputs must be equal, do not draw and discard. Construct the pair
  together, or nearly every case is thrown away.
- If a precondition says they must be **different**, look at what it removes. Excluding the
  awkward equal case is how the defect in it escapes. State what should happen there instead.
- If one key with a few possible values answers the question, enumerate it
  ([exhaustive-when-bounded](./exhaustive-when-bounded.md)). For the merge above, one key with
  four states in each of three versions is 64 cases, and 12 of them were wrong.
- If swapping two inputs should not change the outcome, assert that too. It needs no model, and
  it exposes a rule that was written for one side only.

## When not to use it

- The code never relates the inputs to each other. Equal values then cost cases and buy
  nothing.
- The identifiers are unique by a guarantee the system enforces. Test the enforcement, and do
  not generate past it. "Two machines will not pick the same id" is a hope unless something
  refuses the second one.

## Neighbours

[negative-space-generation](./negative-space-generation.md) places one input near the edge of
validity; here every input is valid and the relation is the edge.
[swarm-feature-sampling](./swarm-feature-sampling.md) changes how often operations occur, not
whether they act on the same thing.
[generator-bounds-the-space](./generator-bounds-the-space.md) asks the general question; a
missing equality is the entry its list most easily lacks.
