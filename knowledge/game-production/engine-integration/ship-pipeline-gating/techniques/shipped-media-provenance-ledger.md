---
layer: technique
type: technique
subject: ship-pipeline-gating
technique: shipped-media-provenance-ledger
status: forged
laws: [a-verdict-is-bound-to-its-content, one-authority-per-quantity, an-instrument-proves-it-had-input]
shared_with: []
use_when: [shipping image or audio content that a generative model made or assisted, answering a storefront's generative-content disclosure, deciding what proof a release needs about where its media came from]
---

# A provenance ledger for shipped media

The concern: a storefront, a publisher or counsel asks where each image and sound in the
build came from. The honest answer has to be available per file, true of the bytes that
actually ship, and produced without an archaeology project. When generative tools made
part of the content, the question has legal weight: what must be disclosed, what a human
authored on top, and who accepted it. A ledger written after the fact from memory answers
none of that. A ledger written as each file is accepted, and checked against the package
at release, answers all of it.

## One line per shipped file, appended

Each line records one accepted media file:

- **the file's location and a content hash of it as committed.** The hash binds the line
  to bytes. A file re-exported without a new line now has a line that describes something
  else, and the hash is how that is caught;
- **the producer**, meaning the pipeline or application that made it, and **the model and
  its version** when a model was involved. Write *not reported* when the tool does not say;
  do not leave it out;
- **a pointer to the prompt**, not the prompt text: where the generation request lives, in
  a manifest or a request record;
- **the references used as inputs.** Only the team's own masters are acceptable here, and
  that constraint is checked against this field;
- **the seed**, or an explicit null when the tool does not expose one;
- **the human edits**: what a person changed after generation, or *none*. This is the
  human-authored layer, and where generated output alone may not be protectable it is the
  part an ownership claim rests on;
- **who accepted it**, distinguishing a person from an automated reviewer;
- **the package that carries it**, so a disclosure can be answered per download.

A purely human-made file gets a line too, marked as human-made with its author. Every
shipped file then has exactly one kind of answer, and an absent line can only mean
unrecorded.

## Rules of the ledger

**Append only; a correction is a new line.** A file that changes, or whose record was
wrong, gets a new line with a later date. The latest line per file is current, and the
earlier ones are the history. Editing a line in place destroys the record of what was
believed when.

**Masters stay out of version control, behind a manifest.** High-resolution sources and
generation outputs that never ship are large and churn constantly. Keep them in a store
outside version control and keep a committed manifest that names each master and its hash.
The ledger points at the manifest, not at the store.

**The disclosure is derived from the ledger, never written beside it.** A storefront's
generative-content questions (which kinds of content were pre-generated, whether anything
is generated live) are answered by a function over the ledger. A disclosure written by
hand next to the ledger will disagree with it within a release, and the disagreement will
be found by a reviewer rather than by the team.

**Acceptance by a person and acceptance by an agent are different counts.** An automated
reviewer's acceptance is recorded, labelled as such, and counted as pending human review.
The release report gives three numbers: accepted by a person, pending review, human-made.
A ledger where most lines are pending is not a reviewed ledger, however complete it is.

## The coverage check

The check is what turns the ledger from a convention into a gate:

1. **Enumerate what ships, from the package**, not from the source tree. Source trees hold
   test fixtures, reference images and the icons of bundled development add-ons, none of
   which ship. Count them
   and the check is noisy; skip them by hand and the check has an unstated scope. Read the
   packager's own include list, or the built package.
2. **For each shipped media file, find its latest line and compare hashes.** No line means
   uncovered. A line whose hash differs means stale: the file was changed without being
   recorded.
3. **Fail the release on any uncovered or stale file**, and print the counts beside the
   size of the set examined. A check that enumerated no files reports that as a failure,
   not a pass.

Run the hash comparison before the expensive transform, against the committed sources,
because it costs seconds. Run the enumeration again after packaging, because only the
package says what actually ships.

## Decision rules

- **When the coverage check does not exist yet**, the ledger is a claim, not a verdict.
  Report its coverage as unmeasured, and do not answer a disclosure as complete from it.
- **When a generative tool hides its model or seed**, record that explicitly. An honest
  *not reported* is a fact. A missing field cannot be told apart from a forgotten one.
- **When a line's acceptance is pending at release**, ship if the policy allows it. The
  disclosure still counts that file as generated content, because review status changes
  who vouched for the file, not where it came from.
- **When a patch adds generated content**, re-derive the disclosure. A disclosure answered
  once at launch goes stale with the first content patch.

## When not to use

A prototype or internal build that will never be distributed does not need the ledger.
Start it before the first file that will ship is accepted, though, because back-filling
seeds, prompts and human edits from memory produces a ledger that only looks complete.
