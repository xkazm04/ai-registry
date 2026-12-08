---
layer: technique
type: technique
subject: judge-contract-design
technique: reasoning-field-before-the-verdict
status: forged
laws: [the-judge-is-both-untrusted-and-under-test]
shared_with: []
use_when: [ordering the fields of a judge's response schema, a verdict contradicts the reasoning stored beside it, a response schema passes through a serializer or provider that reorders keys, renaming or making optional a field in a judge contract]
---

# Reasoning field before the verdict

The concern: a model writes its answer from left to right. If the score, the verdict or the list of
rejected ids comes first, it is chosen before the reasoning beside it is written, and that
reasoning can no longer change it. What reads as a justified verdict is a verdict followed by an
explanation.

The failure is visible in stored records. A checking model put an item on its removal list, then
wrote in the next field that the item was protected and should not be removed. The list was already
written, and the pipeline acted on the list.

## The order that counts is the order generated

Writing the fields in the right order in source code is the easy half. The order can be lost twice
on the way to the model, and nothing fails when it is, because object validation ignores order.

- **In the client.** Some languages' standard serializers sort map keys. Some stores and typed
  layers rebuild the object.
- **At the provider.** One documents that it follows the schema's key order. Another documents that,
  unless an explicit ordering field is sent, most clients get keys alphabetically, with required
  fields first and optional ones after.

The second case has a trap of its own: an **optional reasoning field beside a required verdict** is
written last, whatever it is called.

So the order is checked where it takes effect, in the **raw response text**, before parsing. The
serialized request is worth reading too, but it shows only what was asked for.

## Decision rules

- Put evidence and per-item reasoning first, then the dimension scores, then the overall verdict.
  Each field may depend only on fields before it.
- Make the reasoning field required.
- Send the provider's explicit ordering field where one exists. Where the serializer sorts and no
  such field exists, use an ordered representation, or names that sort correctly with a comment
  saying that the names carry the order. A later rename is then a contract change.
- Give every example and field list in the prompt the same order as the schema.
- For a verdict over several items, ask for one reasoning entry per item before the list of chosen
  ids. One paragraph for the batch lets items through unexamined.
- Watch for the same inversion inside one string: a field that asks for "yes, because ..." has the
  verdict first.
- Compute in code whatever follows from earlier fields. A pass mark derived from a score needs no
  field.
- Treat a reorder as a new contract version. Scores from before and after it are not comparable
  until both are measured on the same cases.
- Count contradictions: records whose reasoning argues against their own verdict. The count needs no
  labels, and it shows whether order matters for this judge.

## What is not known

No effect size is given here. The source of the removal-list case reports fewer wrong removals after
its fix, but it changed the field order and the grounds for removal together, and tuned both on the
cases it then scored. The order makes revision possible. It does not make the reasoning correct, or
a faithful account of the decision.

## When not to use it

- **The judge reasons in a separate channel before the structured reply.** Much of the benefit may
  already be there. Measure before paying for a new contract version.
- **The verdict is read from token probabilities.** Text in front of it changes what is measured.
- **A reader needs the verdict first.** Reorder for display, after parsing.

[reference-guided-grading](./reference-guided-grading.md) goes further for answers the judge can
derive: it produces its own solution before it sees the candidate.
