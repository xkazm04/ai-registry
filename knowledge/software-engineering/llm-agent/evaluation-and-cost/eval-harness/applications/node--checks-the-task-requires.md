---
layer: application
type: application
subject: eval-harness
technique: checks-the-task-requires
stack: node
verified_on: 2026-12-08
verified_against: node@24
applied: code
ab_verdict: unmeasurable
proof: before-after
---

# This registry's own with-and-without run, split by basis

`scripts/experiments/library-vs-cold.mjs` is how this registry asked whether reading one of
its technique documents changes what a model designs. Three design tasks are answered with
and without one document, and a grader marks seven rules per task. The rules are the
document's own, so the single total it printed mixed benefit with compliance. The Node
version above is the runtime the tests and the replay ran on.

## The recorded result, read again

The run of 2026-08-23 kept no raw answers in the repository, but its note names the seven
rules the bare arm missed. That is enough to split the result without a model call.

| Reading | Rules the task requires | Rules only the document asks for |
| --- | --- | --- |
| Before: one total | 14/21 to 21/21, undivided | |
| Strict labels, the ones in the script | 12/13 to 13/13 | 2/8 to 8/8 |
| Loose labels: the task raises the question at all | 14/19 to 19/19 | 0/2 to 2/2 |

The strict rule makes a check `task` only if an answer without it fails something the task
states. "How the failed state is recorded" is in the migration task, so a durable record of
the failure is a `task` check, and it is the one such check the bare arm missed. No sender
in the webhook task lacks a delivery id, so the fallback for that case is `treatment`.

So the run supports "the document transfers" at 7 of 7. It supports "the design is better at
what was asked" at between 1 and 5 of 7, on three tasks.

**Why the verdict is `unmeasurable`.** The labels were written from the task text and fixed
before the run note was opened, but the labeller had read a summary of the missed rules in
the script's header. That breaks the technique's second step. The instrument that would
settle it is a reader who has the three task texts and nothing else.

## Two arms, one model, no invented scores

The same change closed three faults that could move either total. Both versions were run on
one fake fleet: the first model fails one arm of task one, no model answers the bare arm of
task two, and the grader returns no verdict for one answer of task three.

| On the same failures | Before | After |
| --- | --- | --- |
| Task one | arms answered by two models, model not stored | pair re-run on one model, model stored |
| Task two | the empty answer was graded | unusable, counted |
| Task three | the missing grade was added as -1 | unusable, counted |
| Printed total | 21/21 against 13/21, a loss made of failures | one usable task, level in both totals, 2 of 3 unusable |

The recorded 14 and 21 are sums of plausible per-task scores, so the -1 fault did not touch
them. Whether the two arms of a recorded pair ran on one model cannot be known.

## What it cannot do

The grader is still a model reading a rubric, three tasks resolve little, and a bare answer
gets no credit for anything the rubric does not ask. `task` labels narrow the claim. They do
not turn the document's rules into an independent test of the design.
