---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: inference-provenance-display
status: forged
laws: [unknown-is-not-a-value, verdict-survives-boundary]
shared_with: []
use_when: [labelling where an AI result was made, a status line says on this device but the call fell back to the cloud, deciding where the place shown to the person comes from]
---

# Inference provenance display

In a hybrid product, "where was this made?" has a different answer per result,
and the answer is the privacy property the person was promised. So every result
carries a mark naming its place - on this device, or in the cloud - and the mark
has one source of truth: the inference response.

## The response is the authority

The configured mode is a request, not a fact. "Prefer the device" means "the
device, unless it could not"; the runtime decides per call, and the only record
of what it decided is on the response it returns. A product that labels results
from configuration - "we are in device-first mode, so this was made on the
device" - is right until the first fallback and then confidently wrong at the
moment it matters most.

So:

- **Read the place from the response's own field** and carry it with the result
  as a typed value, beside the text, through every layer to the surface that
  renders it ([verdict-survives-boundary](../../../../_laws.md#verdict-survives-boundary)).
  A result object without a place is incomplete, and the type should say so.
- **Unknown never renders as the hoped-for place.** If the response does not say
  - an older runtime, a streaming path that never reported, a cached result from
  before the field existed - claim only what the call's construction proves (a
  call that had no cloud configuration at all can only have run on the device),
  and otherwise either say "place not reported" or claim the cautious place, the
  cloud. Over-disclosing a device result as cloud costs a little trust;
  presenting a cloud result as local breaks the promise
  ([unknown-is-not-a-value](../../../../_laws.md#unknown-is-not-a-value)).
- **On streams, read the place from the final response**, not from the first
  chunk; the runtime commits to its answer about where only when the stream
  ends.
- **Cached and replayed results keep the place they were made in.** A summary
  computed in the cloud yesterday and shown from cache today is still "made in
  the cloud".

## The status line describes the attempt

While a call is in flight, narration helps: "reading the page on this device".
It also primes the person to believe the result was made there. Two rules keep
narration honest:

- The line **names a place only once it is settled**: at once when routing
  pinned the call to one side, otherwise when the local model's state decides it
  ("available" means the device will be tried; anything else means the cloud).
  Before that it describes the task, not the place ("reading the page"), and a
  late-arriving state never rewrites the line after the answer is in.
- When the response arrives and reports a different place, the response wins,
  the mark shows the response's place, and nothing the status line said lingers.

The status line speaks in the present tense about an attempt; the mark speaks in
the past tense about a fact. Only the mark is evidence.

## The mark itself

- **Beside the result it describes**, not in a footer. One mark per result;
  a page of five summaries made in two places shows two kinds of mark.
- **Words, not an icon alone.** "On this device" and "In the cloud" in text,
  with an icon if wanted. A chip that is a cloud glyph without words is read as
  decoration.
- **Plain and calm.** The cloud mark is not a warning; it is a fact. Reserve
  warning styling for the cases where something sensitive went somewhere the
  person did not expect - which, under this subject's routing, should be never.
- **Readable by assistive technology** as the same words.

Disclosure rules for machine-made content increasingly expect it at the point of
interaction and specific to the output. A per-result place mark is that
disclosure done well; a generic "this product uses AI" banner is not, and
machine-readable metadata alone does not reach the person.

## The mark explains its cause

The mark's detail - on hover, focus or a tap - says why the result ran there
*this time*, not the routing policy in general. For a call the router could
place either way, that is the cause read after the run: "ran in the cloud: the
model on this device is not downloaded yet" turns a surprise into an expected
outcome; "ran on this device; nothing was sent" closes the question. For a
pinned call, the router's own reason already is the cause. The local model's
state that explains a cloud run is read on the device after the run and is
never part of any prompt.

The detail must also be true about **what was sent**. A standard cloud line
("the page text was sent, not your own details") is false on a cloud reading the
person chose for their own photograph; a consented cloud run carries its own
sentence ("read in the cloud because you chose to send it; only what you chose
was sent").

## One mark for a surface made in several places

A compact surface that shows one mark for several results - a strip, a toolbar
badge - takes the place that discloses the most: if any of its results was made
in the cloud, the surface's mark says cloud, and the detail counts what went
where. A surface mark that keeps saying "no AI used" or "on this device" after
one sentence went to the cloud is the provenance lie in its smallest form.

## Decision rules

- **When a result has no place on its response, show "not reported".**
- **When the status line and the response disagree, the response wins.**
- **When a result is replayed from cache, it carries its original place.**
- **When a place mark would be an icon alone, add the words.**

## When not to use this

- **Single-placement products.** A product that only ever runs in one place
  states it once, in its disclosure; a mark on every result is noise.
- **Results the model did not make.** A deterministic fallback view built without
  a model carries no place mark - or an explicit "made without AI" when the
  person would otherwise assume a model.
