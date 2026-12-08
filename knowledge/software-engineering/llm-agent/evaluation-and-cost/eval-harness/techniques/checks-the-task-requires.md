---
layer: technique
type: technique
subject: eval-harness
technique: checks-the-task-requires
status: forged
laws: [gate-sees-target, count-carries-predicate]
shared_with: []
use_when: [measuring whether a skill or instruction file helps by running with and without it, the rubric was written from the document under test, a with-and-without comparison ties at the top score, writing assertions after seeing the treated output]
---

# Checks the task requires

A with-and-without run asks whether an instruction layer makes the work better. Three
texts decide the answer: the task both arms receive, the treatment one arm receives, and
the checks that score both. If a requirement sits in the wrong text, the result is fixed
before anything runs.

| The requirement is stated in | What the comparison shows |
| --- | --- |
| task, treatment and check | nothing about the treatment: both arms were told |
| treatment and check only | **compliance**: one arm was told what would be scored |
| task and check, with the method in the treatment | **benefit**: both arms had the goal, one had help reaching it |

The second row is easy to miss because it looks like success.
[unaided-baseline-screening](./unaided-baseline-screening.md) removes scenarios the bare
arm already satisfies. A check on something only the treatment states survives that
screen, because the bare arm fails it every time. The screen admits a scenario by showing
that it can fail. This technique asks, check by check, what a failure means.

## The step

1. **Give every check a basis before any run.** `task`: the task text, or a fact both arms
   can read in the environment, requires it. `treatment`: only the instruction layer asks
   for it.
2. **Have the basis assigned by someone who has the task, and has seen neither the
   treatment nor the results.** The question is whether a good answer to the task could
   fail this check. If it could, the basis is `treatment`. Doubt goes the same way, because
   the benefit claim is the one being defended.
3. **Search the shared task for the treatment's content.** Move any method you find there
   into the treatment, and leave the goal where it is.
4. **Report two differences and never their sum.** `task` checks give the benefit,
   `treatment` checks give the compliance
   ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).

Compliance is worth measuring. A team that needs one section order wants to know whether
the instruction produces it. But it answers "is the rule followed", and a cost can be
weighed only against "is the work better".

## The labels are part of the result

The basis is a judgment, and the benefit figure can depend on it. In one comparison the
rubric was a technique document's own rules, and the document gained 7 points of 21. With
the basis read strictly, 1 of the 7 sat on checks the task requires. With every check
counted as `task` if the task raised its question at all, 5 of the 7 did. So write the
labelling rule down, keep the task phrase that justifies each `task` label, and give the
range when two honest readings differ. A benefit that exists under only one reading is not
established.

## Moving the leak is not fixing it

One comparison of two agent setups gave both arms a task that listed the required document
sections. Both scored 100. A review found the leak and moved the list into the candidate's
instructions, while the grader still required those exact section names. The design went
from a tie it could hardly avoid to a win it could hardly avoid, and its authors wrote that
they now expected the baseline to score lower. No later run was published, so this is a
reading of the design and not a measured effect.

There are two honest repairs. Put the required sections back in the task and let the
treatment teach how to fill them well. Or score what the sections are for: whether a reader
can install the package and run the example.

The extreme form is a treatment that holds the answers. A published benchmark of agent
skills screens for it, on the ground that otherwise "the measurement collapses into
instruction-following". Its own strongest case for self-written skills was one: the skill
had been written inside the graded sandbox and listed every identifier the verifier checks.

## Decision rules

- **No `task` checks means no benefit claim.** Report compliance and stop.
- **A gain only on `treatment` checks is not a reason to keep the layer**, unless the
  convention is itself the goal.
- **Assertions written after reading the treated output default to `treatment`.** They
  describe what that arm did. Reclassify one only by step 2.
- **A tie at the ceiling sends you to the task text first.** Look for the leak before
  concluding that the layer does nothing.

## Boundary and limits

[tuning-corpus-disjointness](../../../../engineering-assessment/measurement-method/measurement-honesty/techniques/tuning-corpus-disjointness.md)
covers a predicate derived from the artifact, which passes inputs the artifact ignored.
Here the predicate is derived from the treatment, and it fails answers the task accepts.

A `task` label does not make a check good, and a good answer can hold merit that no check
asks for. Skip the split when the only question is whether a rule is followed, as in a
formatting or policy check. Every check is then `treatment` by design, and the report says
compliance.
