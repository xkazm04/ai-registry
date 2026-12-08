---
layer: technique
type: technique
subject: eval-harness
technique: held-out-shares-the-generator
status: forged
laws: [gate-sees-target, count-carries-predicate]
shared_with: []
use_when: [an optimised prompt or skill gained on a held-out split, train and test items came from one question generator or one set of documents, an accepted edit mentions the form of the answer options, deciding what unit to split an evaluation set by]
---

# The held-out split shares its generator

A held-out split shows that a gain is not memory of the training items. It does not show
that the gain is skill. Items written by one process share that process's habits, and a
random split puts the same habits on both sides. An optimiser that learns a habit gains on
the held-out items for the same reason it gained on the training ones.

> **A held-out score generalises to whatever the split held out, and no further.** Split by
> item and it covers new items from the same source. Say beside the number which unit was
> held out.

## Two measured cases

**Human writers.** Crowd workers wrote the second sentence of each pair in two large
language-inference sets. A simple classifier that never saw the first sentence labelled 67%
of one test set and about 53% of the other correctly, where the commonest label gives about
35%. The authors then split the test set by whether that blind classifier was right. The
best full model scored 86.5% overall, 93.4% on the items the blind one got right, and 72.7%
on the rest. A second group published the same finding in parallel.

**Generated options.** A text optimiser trained a skill for a multiple-choice mathematics
benchmark with disjoint training, validation and test items. The reported test score rose
from 37.6% to 66.9%. The published skill tells the model to treat as a serious candidate,
and in some cases to choose, an option saying that one of the others is correct but a
stronger result can be proven. The starting text did not mention that option. In the three
of four source files checked, the sentence appears in 71 of 148 items and is the correct
answer in all 71: 17 in training, 8 in validation, 46 in test. A rule that picks it when
present and otherwise guesses among the five options expects 55.7% on the 103 test items
checked, where guessing alone expects 20%.

That 55.7% is an expectation computed from the answer key, not a model's measured score.
Per-item results were not published and the skill holds other rules, so **how much of the
gain the sentence caused is unknown.** The split could not have told the two apart, and
that is the point. The loader did shuffle the options, which removes a habit of position
and leaves a habit of wording.

## The control: run the edit without the model

1. **Read every accepted edit for a surface cue**: an option's wording, a length, a
   position, a file name, a phrase in the task.
2. **Write the cue as a rule** that uses no model and does not read the substance of the
   task. Outside the cue, the rule guesses.
3. **Check the cue against the key.** Count how often it is present, and how often it is
   right when present. A cue that is right every time is a property of the key.
4. **Score the rule on the held-out split**, and print it as a row beside the unaided and
   the optimised scores.
5. **If the rule clearly beats chance, report the gain twice**, on items with the cue and on
   items without it. A claim about skill rests on the second.

Add the fixed policies that need no edit to suggest them: the commonest label, the longest
option, the answer the tuning side used most. They catch a habit before an optimiser does.

## Choose the unit before the split

Hold out the largest unit the claim has to cross: the source document, the session, the
repository, the author, the generator. Assign the unit to a side, and let its items follow.

Splitting by item lets the unit cross while no item repeats. In the same study's published
manifests, 64 of 172 test questions in one document benchmark (37%) used a source file that
training or validation also used. In another, 92 of 374 (25%) shared a document, though only
42 shared a page: the manifest's "document id" identified a page, so check what an
identifier identifies before splitting on it. These counts show exposure, not a raised
score.

Where every item comes from one generator, no split of them is enough. Use a second set
built another way, even a small one, and report it separately.

A published held-out set is not repaired by moving rows. Its past scores then describe a set
that no longer exists. Report the crossing rows apart, and split by unit in the next version.

## Boundary

- [candidate-write-access](./candidate-write-access.md) asks who built the holdout and who
  can read it. Here nobody touched it, and it still shares the habit.
- [selection-over-noise](./selection-over-noise.md) covers a gain that disappears on a
  re-run. This one survives every re-run on the same source.
- [unaided-baseline-screening](./unaided-baseline-screening.md) removes items the model
  solves without the material. An item with a cue can pass that screen, because the model
  has not learned the cue yet.
- [tuning-corpus-disjointness](../../../../engineering-assessment/measurement-method/measurement-honesty/techniques/tuning-corpus-disjointness.md)
  proves that no item crossed and discloses the shared shape. This control tests one kind
  of shared shape.

## When not to use it

When production is the same generator, its habits are part of the job and learning them is
a real gain. A form that always arrives from one system is such a case. Say so, and expect
the gain to end when that system changes. A clean result clears only the cues that were
tried.
