---
layer: application
type: application
subject: eval-harness
technique: held-out-shares-the-generator
stack: python
status: forged
verified_on: 2026-12-08
source: microsoft/SkillOpt
counterpart: external
applied: experiment
ab_verdict: better
proof: ab-paired
---

# One sentence on both sides of SkillOpt's split

SkillOpt (MIT, read at `1729976294d07511131d391063da5fce22353d60`, 2026-12-02) optimises a
text skill against a validation split and reports on a test split. It publishes its split
manifests and its trained skills, which is what makes this check possible. Nothing from the
tree was run. The counts are this registry's, from the manifests joined to three of the four
monthly question files of LiveMathematicianBench at the revision the manifest pins.

## Two readings of one split

A asks what a split check normally asks: does any item appear on two sides? B scores the
accepted edit as a rule with no model.

| | Training | Validation | Test |
|---|---|---|---|
| Items listed / checked | 35 / 30 | 17 / 15 | 125 / 103 |
| A: items shared with another side | 0 | 0 | 0 |
| B: items containing the sentence | 17 | 8 | 46 |
| B: of those, the sentence is the correct answer | 17 | 8 | 46 |
| B: the rule's expected score | 65.3% | 62.7% | 55.7% |

Every item has five options, so guessing expects 20%. The sentence is the same in all 71
items: "One of the remaining options is correct, but a stronger result can be proven." The
published skill names it, and the starting skill does not:

- `ckpt/livemath/gpt5.5_skill.md:6 "as serious candidates"`
- `ckpt/livemath/gpt5.5_skill.md:7 "choose the meta-option rather than the weaker concrete statement"`
- `skillopt/envs/livemathematicianbench/skills/initial.md:4 "The correct choice is often the strongest statement justified by the question"`

A passes the split. B finds that the skill points at a property of the answer key. The floor
was that B must stay quiet on a set with no such habit. On this registry's routing benchmark,
always answering with five subjects from the tuning side finds 0 of the 38 original rows and
4 of the 31 later held-out ones. All 4 are rows whose subject also sits on the tuning side,
which is the second half of the technique and not an alarm about wording.

## What this does not show

- **The share of the gain is unknown.** The paper reports 37.6% without a skill and 66.9%
  with it, on all 125 test items. No per-item results are published, and the skill has other
  rules. 55.7% is what the rule expects from the key, not what any model scored.
- **The edit is not shown to be wrong.** The skill tells the model to choose the sentence
  when it can derive something stronger than every listed option. That is sound reasoning,
  and it also happens to be a cue that is never wrong here.
- **One month was not checked**, 29 of 177 items.

## Documents that cross

| Benchmark | Unit | Test items sharing it with training or validation |
|---|---|---|
| OfficeQA | source file | 64 of 172 |
| DocVQA | page (`docId`) | 42 of 374 |
| DocVQA | document (`ucsf_document_id`) | 92 of 374 |

In the DocVQA manifest each `docId` maps to exactly one page of one document, so counting by
the field called a document id finds under half of the shared documents. Whether any of this
raised a score cannot be read from the published files.
