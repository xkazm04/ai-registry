---
layer: technique
type: technique
subject: eval-harness
technique: both-sides-of-the-fix
status: forged
laws: [count-carries-predicate, gate-sees-target, unknown-is-not-a-value]
shared_with: []
use_when: [labelled cases are needed for a check that reads a codebase, an agent decides whether a ticket or finding is already done, ground truth would otherwise be one labeller's opinion, a false alarm turned out to be a wrong label, deciding what a benchmark mined from version history can prove]
---

# Both sides of the fix

A check that reads code and says "this work is done" or "this problem is still here" needs cases with
a known answer. Writing them by hand gives small invented repositories. Labelling real ones gives an
opinion. Version history holds a better source: a closed issue with one clear fix is **two** labelled
cases. At the commit of the fix the work is done. At the commit before it, the work is still to do.
Nobody had to decide which is which.

> **Take the same issue on both sides of its fix. The text does not change between the two cases, so
> only reading the code can tell them apart.**

That last property is what the pair buys. A model that leans to one answer gets half the cases right
and no pair right. So count the pairs where both sides are correct beside the plain accuracy.

## The procedure

1. **Mine candidates**: public issues closed by exactly one merged change, from repositories you do not
   own, with a cap per repository so that one project's habits do not decide the number.
2. **Read each one and drop what is open to argument.** The fix solved something else, the issue asked for
   behaviour and got documentation, one part was left undone. List the dropped ones with the reason.
   The list is what lets a reader judge the choice.
3. **Find the true "before".** It is the parent of the *first* commit of the fix, which is not always the
   parent of the commit that closed the issue. Check by program that the "before" commit is not part of
   the fixing change. Do this before the measurement, over every case.
4. **Split by issue**, never by case. Both sides of one issue stay on one side of the split.
5. **Fix the bar and the harmful error before the first run.** Name the mistake that costs the most, here
   "done" said about open work, and give it its own limit and its own minimum count.
6. **Run the held-out part once, whole, and log the run whatever it says.**

## Report the harmful error on its own side

The share of finished work in such a set is one half, because the method makes it so. In a real backlog it
is something else, so overall accuracy does not transfer. The rate of the harmful error does not depend on
that share: it is counted only over the cases where the work is open. Print it as *k of n* with an
interval, and let the bar read that number.

A small set stays a small set. With zero errors in 42 open cases the true rate can still be about 8%, so a
clean run is not a proof of safety.

## When a miss turns out to be a wrong label

It happens, and it is found in one direction only: people look into the misses and not into the hits.
Removing the bad labels then can only help the score. In the case that taught this, a bar of 5% was missed
with 3 of 42, and two of the three were cases whose "before" commit was the first of the fix's own two
commits. The work was there and the check had been right.

- **Turn the discovery into a rule and put it to every case**, hits included. There it named exactly those
  two of 52 issues.
- **Publish the number as it ran**, and the second number beside it with the reason. The bar reads the first.
- **Repair the set with new cases for the next pass.** Do not repair it by dropping rows.

A rule that could have run before the measurement and did not is the real finding. It belongs in step 3 from
then on.

## A found quote is not a right answer

Where the check must quote its evidence, a program can look every quote up, and the rate of invented quotes
is easy to report. Report it apart. In the same case all 177 quotes were in the files and 9 of 84 answers were
still wrong. Looking quotes up removes invention. Whether the quote supports the verdict is what the paired
cases measure.

## What the number does not say

- **Recency.** The two sides differ by one recent change. Work that was built years ago under another name is
  not measured.
- **Vague requests.** Issues with one clear fix are better written than most backlogs.
- **Memory.** Public fixes may be in the model's training data, and some fixes name their issue number in the
  code. Mark those cases, because they are easier.
- **Other verdicts.** The method gives two truths. A third answer, such as "the ticket is wrong about the
  code", appears only as a mistake.
- **Repeatability**, unless cases run more than once ([selection-over-noise](./selection-over-noise.md)).

## Boundary

- [scenario-design](./scenario-design.md) writes the situations an eval should cover. This technique finds cases
  whose answer already happened.
- [held-out-shares-the-generator](./held-out-shares-the-generator.md) asks what unit a split crosses. Splitting by
  issue leaves the repository shared, so say so, or hold out whole repositories.
- [discriminating-task-selection](./discriminating-task-selection.md) chooses tasks that separate candidates.
  Here the pair does the separating, within one issue.

## When not to use it

When the work is not visible in the repository at one commit: a setting changed in a live system, a fix spread over
months, a request answered by a decision. And when the check is meant for vague requests in large applications, this
set is a first floor and not the measurement.
