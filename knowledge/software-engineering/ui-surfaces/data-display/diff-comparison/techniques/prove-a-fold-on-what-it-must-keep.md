---
layer: technique
type: technique
subject: diff-comparison
technique: prove-a-fold-on-what-it-must-keep
status: forged
laws: [gate-sees-target, failure-not-empty-success, count-carries-predicate]
shared_with: []
use_when: [a whitespace-only diff lets a script delete or skip something, a change labelled cosmetic is hidden from review, comparing syntax trees or their hashes to ignore formatting, adding a rule that two versions count as the same]
---

# Prove a fold on what it must keep

A fold is a rule that treats two different inputs as the same: ignore whitespace, ignore
comments, compare the syntax tree and not the text.
[semantic-level-selection](./semantic-level-selection.md) asks for every fold to be declared.
This technique asks for evidence that the fold discards only what it declares.

The usual test covers one half. It reformats a file and checks that the answer is "same". A fold
that answers "same" to everything passes that test. The other half is a set of pairs that differ
**only in what the fold discards** and still differ in meaning. Each of them must come out
"different".

## Which answer triggers the action

- **"Different" triggers it**: a cache miss, a change event, a re-import. A fold that is too weak
  causes extra work, and the extra work is visible.
- **"Same" triggers it**: the change is hidden from a reviewer, a check is skipped, a working copy
  is deleted as clean. A fold that is too strong loses something, and nothing reports the loss
  ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

A fold written for the first case is easily reused in the second, because the code is the same.
The reuse is the moment to ask for the proof.

## Three places a fold hides

- **In an option that sounds like tidying.** "Ignore whitespace" also ignores a statement that
  moved out of its condition in a language that nests by indentation, and a space inside a string.
  If the noise was line endings, ignoring line endings is the whole rule.
- **In a tool's default.** A fingerprint of a patch, a similarity score or a checksum helper may
  strip whitespace without being asked. Read what it normalises before its "equal" is trusted.
- **In the way a syntax tree is written out.** Parsing first feels safe, because the parser knows
  what formatting is. But a sequence of node kinds with no end markers is the same for several
  trees. Closing braces hide the fault, because they are tokens themselves; where indentation
  carries the nesting, nothing does. Trimming every leaf also trims the inside of strings. And a
  comment can be an instruction to a checker, so dropping comments drops settings.

## The step

1. List what the fold discards, one class per line: indentation, inner spaces, trailing spaces,
   line ends, comments, order, case.
2. For each class, write one pair where only that class changes and the meaning changes too. If no
   such pair exists for any input the fold will see, write down why.
3. Run the pairs through the decision that ships, up to the action it would take, not through a
   helper beside it ([gate-sees-target](../../../../_laws.md#gate-sees-target)). Every pair must
   come out "different". Keep the pairs of real noise as the other half: they must stay "same".
4. When a pair comes out "same", narrow the fold or exclude that kind of file. If neither is
   possible, stop letting "same" trigger the action.
5. Replay the narrower fold over real inputs and count the answers that change
   ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)). That count is the
   price of the safer rule, and it is often close to zero.

## Decision rules

- **If "same" deletes or skips, use the narrowest fold that removes the noise you have seen.**
  The cost of keeping too much is a row somebody reads. The cost of the other error is the work.
- **Narrowing a fold exposes what the wide one covered.** Once whitespace counts, a helper that
  trims its output makes an input differ from its own copy. Include a pair that is truly equal and
  ends in blank space.
- **A generated test proves only the edits its generator can make**
  ([generator-bounds-the-space](../../../../engineering-process/build-and-release/test-input-generation/techniques/generator-bounds-the-space.md)).
  One that edits comments and numbers says nothing about nesting or strings.
- **A file that could not be parsed has no "cosmetic" answer.** Report it as changed.

## Boundary

[invisible-differences](./invisible-differences.md) covers showing such changes to a reader, and
folding platform noise before an identity is derived. Skip the proof when both answers lead to the
same action, or when a wrong "same" costs only a repeated computation.
