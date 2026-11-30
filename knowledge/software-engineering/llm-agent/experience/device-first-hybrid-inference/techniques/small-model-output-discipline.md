---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: small-model-output-discipline
status: forged
laws: [one-validation-door, failure-not-empty-success, count-carries-predicate]
shared_with: []
use_when: [a small on-device model returns malformed or invented structure, deciding what to show when the model returns nothing usable, figures read from a photo will be acted on]
---

# Small-model output discipline

A device-sized model writes fluent text and unreliable structure. It invents an
enum member that sounds right, drops a required field, wraps a JSON object in a
friendly sentence, and reads digits off a photograph with the same confidence
whether it got them right or not. The same model is also the only one allowed
near the person's values. So the product cannot route around its weaknesses; it
has to fence them. The fence is the same for device and cloud output - a cloud
fallback answers to the same door - but it is the small model that makes the
fence load-bearing.

## Constrain the decoder with the schema

Pass the output schema to the runtime as a **response constraint** whenever the
runtime accepts one. A constrained decoder can only emit tokens that keep the
output inside the schema's grammar, which removes the prose wrapper, the missing
brace and, for enum fields, the invented member. Keep the schema small: deep
nesting, long optional lists and free-form maps cost the small model accuracy and
the runtime time, and a constraint the runtime rejects is a failure path on some
devices and not others.

Some calls cannot carry a constraint: a cloud call with a search tool attached
does not combine with a response schema on every model. Ask for the shape in
words, parse leniently (strip a code fence, take the first object) and let the
door do all the work - the unconstrained path is exactly where the door earns
its keep.

A constraint buys shape and enumerable domains, not truth. It cannot know that a
field identity the model emitted exists on this page, or that a date is the one
printed on the letter. The validation door stays.

## One door, drop and count

Every model output - wizard steps, generated layouts, extracted fields - passes
**one validation function per artifact type**
([one-validation-door](../../../../_laws.md#one-validation-door)), and every path
reaches it: device, cloud, retry, cache. The door:

- **Accepts only the closed vocabulary.** Kinds, verbs and component names come
  from one list; anything else is dropped.
- **Checks references against the real world.** A step that points at a field
  the page does not have is dropped, however well-formed.
- **Rejects markup.** Model output is text to render, never HTML to inject.
- **Counts what it dropped, by reason**, and the count reaches the screen: "2
  suggestions were not shown because they referred to fields this form does not
  have". The count carries its predicate
  ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)); a bare
  "2 dropped" is not information.
- **Repairs only what is safe to repair.** Trimming whitespace, coercing a
  number-shaped string - yes. Inventing a missing required field - no; drop the
  item.

## Nothing valid falls back to a deterministic view

When the door passes nothing, the product does not show a blank, a spinner that
never ends or the raw model text. It shows a **deterministic view built without
the model**: the focus view of the page, the form's own fields in their own
order, the letter's text as read. And it says why ("couldn't build a guide for
this form; here are its fields") - an empty AI result is a failure, spelled
differently from "there was nothing to show"
([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

The deterministic view is designed first, not added as an apology. A product
whose model-free path is good is a product whose model failures are survivable.

## Figures from images are claims to check

Reading text from a photograph is where a small vision model's errors become
dangerous: a date with a dropped digit is still a date, an amount with a misread
separator is still an amount, and both look exactly as authoritative as the
correct reading. A deadline printed as the thirty-first of a month, read back as
the third, passes every schema and every plausibility check - and moves the
deadline four weeks earlier or, read the other way, four weeks too late. No door
can catch it, because the error is in the world the door cannot see. Rules:

- **Dates, amounts, reference numbers and deadlines extracted from an image are
  shown with the instruction to check them** against the original, beside the
  figure, not in a footnote.
- **Show the original next to the reading** where the screen allows, so the
  check costs a glance.
- **Prefer the model's verbatim transcription over its interpretation** for
  figures: ask for the printed string, parse it deterministically, and keep both.
- **Never act on an extracted figure without the person** - no calendar entry,
  no payment, no reminder until they have confirmed it.

## Decision rules

- **When the runtime accepts a schema constraint, pass it.** Keep the door anyway.
- **When the door drops anything, show the count with its reason.**
- **When nothing valid survives, show the deterministic view and say why.**
- **When a figure was read from an image, ask the person to check it** before
  anything acts on it.

## When not to use this

- **Free prose answers** - a summary, a translation - have no schema to
  constrain. They still pass a door that strips markup and caps length, and
  carry a place mark.
- **Large cloud models on cloud-only tasks** deserve the same door, but rarely
  need the schema simplified for them.
