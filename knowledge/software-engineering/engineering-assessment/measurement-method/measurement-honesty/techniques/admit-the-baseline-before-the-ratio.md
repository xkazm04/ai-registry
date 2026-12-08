---
layer: technique
type: technique
subject: measurement-honesty
technique: admit-the-baseline-before-the-ratio
status: forged
laws: [count-carries-predicate, gate-sees-target]
shared_with: []
use_when: [a tool reports many times fewer tokens or calls than plain search, writing the baseline arm of your own benchmark, a simple baseline costs more than reading everything, a saving is computed as one minus delivered over raw size, a very high reduction figure sits beside an unchanged bill]
---

# Admit the baseline before the ratio

A ratio has two arms, and the author of a tool works on only one of them. The
tool is tuned for months. The other arm is written in an afternoon, or never
written at all and only implied by a denominator. Nobody debugs it, because a
bad result from it looks like success. So its weakness is published as the
tool's advantage.

**Before a ratio is computed, the baseline passes checks of its own: it has to
be what a competent consumer would do without the tool.** An arm that fails is a
bug to fix, not a low score to report.

[the-baseline-is-the-untouched-path](./the-baseline-is-the-untouched-path.md)
covers an intervention measured against its own input. This technique covers the
two baselines that are nobody's real path: the one written for the benchmark,
and the one assumed by dividing by everything.

## The written arm

A session-memory tool published this table. Each arm had to recover eight
planted facts from fourteen past sessions.

| Arm | Median tokens | Facts recovered |
| --- | --- | --- |
| the tool | 1,096 | all |
| replay every session | 80,547 | all |
| plain text search | 273,238 | all |

The claim was "250 times fewer tokens" than search. The table already refutes
it: a search that selects from the sessions cost 3.4 times as much as printing
all of them.

The code showed two defects. The search key was also part of every record's
session id, and the arm searched raw records, so every record matched. Each match
then printed its neighbours without merging overlaps, so most records were
printed three times. The benchmark was rebuilt from its source with other random
seeds, and only the search arm was repaired:

| Search arm | Records matched | Median tokens | Facts recovered |
| --- | --- | --- | --- |
| as published | 100% | about 268,000 | all |
| overlaps merged | 100% | about 90,000 | all |
| matching the message text, with neighbours | 7% | about 8,200 | all |
| matching the message text, matching records only | 7% | 1,094 | all |

The advantage was gone. That does not show the tool is useless. It shows that
this benchmark cannot tell it from a text search, because the query was a unique
string planted in every answer.

## The implied arm

"One minus what was delivered, over the raw size" looks as if it needs no
baseline. It has one: a consumer that reads everything. An adaptive consumer does
not. A person searches a huge log, and an agent with a shell pipes it through a
filter.

The test is to score the arm without the tool by the same formula. One vendor ran
the same prompts with and without its output-reducing tool, four pairs each:

| Prompt | Raw size | No tool | Older version | Newer version |
| --- | --- | --- | --- | --- |
| Large JSON document | 7.5 MB | 99.98% | 99.95% | 99.97% |
| Repository research | 986 KB | 97.56% | 96.68% | 98.45% |

The agent without the tool "saved" as much, because it filtered with its own
commands. **If the untreated arm earns about the same saving, the figure describes
the source and not the tool.** Over all 20 pairs the newer version cost 15.5% more
than no tool and passed 18 tasks to the untreated arm's 20.

## The checks

1. **Bounds.** An arm that selects costs no more than the arm that returns
   everything, apart from a wrapper whose size is stated. An arm that does
   nothing costs nothing and recovers nothing.
2. **What matched.** Print the share of records the baseline matched. Near 100%
   means the key hit the wrapper (an id, a path, a timestamp) and not the content.
3. **Competent use.** Run the baseline the way somebody who knows it would: fields
   extracted, overlaps merged, an output limit set, and any setting the tool's arm
   was given that the baseline also has. Let an adaptive consumer choose its own
   requests; replaying the treated arm's requests measures a consumer that does
   not exist.
4. **The headline formula on the untreated arm**, wherever the headline divides by
   a raw size.
5. **Room to lose.** Include queries that share no rare word with their answer.
   Where a unique key sits in every answer, any exact match wins and the benchmark
   measures output formatting.

Then compare at equal recovery, with each arm's success beside its cost, over the
completed task
([end-to-end-unit-of-optimization](../../../../llm-agent/prompt-and-context/tool-result-economy/techniques/end-to-end-unit-of-optimization.md)).

## Reading somebody else's ratio

Look at the baseline row first. Check 1 needs only the published table. If the
code is available, read the baseline before the tool: it is short, and it decides
what the ratio means. If there is no baseline row, the score says how the tool did
and not what it added.

The pattern is older than agents. A 2019 meta-analysis of ranking research on one
standard collection found no upward trend in effectiveness over the years, and
warned that some reported gains may be illusory. Its title names weak baselines.

## Decision rules

- Assert the bounds inside the benchmark, so a broken baseline fails the run.
- Report the baseline's match share beside its cost
  ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).
- Publish no raw-size saving without the same figure for an untreated arm.
- Give the baseline a short tuning pass, and say how many settings were tried.
- Treat an unusually large ratio as a reason to debug the baseline first.

## When not to use it

Where the baseline is the live path that users already run, measured as they run
it, there is no written or implied arm to admit. A raw-size ratio is also sound as
a regression figure for the reducer itself, while nobody calls it a saving.
