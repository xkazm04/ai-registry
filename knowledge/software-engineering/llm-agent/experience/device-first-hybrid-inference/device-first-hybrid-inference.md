---
layer: golden-path
type: golden-path
subject: device-first-hybrid-inference
status: forged
use_when: [running language-model tasks on a small model on the person's device with a cloud model behind it, deciding which tasks may ever leave the device, a person's own typed values or photos reach a model prompt, showing a person where an AI result was made]
techniques:
  - privacy-class-routing
  - local-model-lifecycle
  - inference-provenance-display
  - consented-cloud-escalation
  - small-model-output-discipline
  - failure-words-and-retry
---

# Device-first hybrid inference

A product can now run a capable small language model on the person's own
machine - inside the browser, the operating system or the app - and keep a larger
cloud model one call away. The two are offered behind one interface: the same
prompt, the same schema, a mode that says "prefer the device", "prefer the
cloud", "device only" or "cloud only", and a response that reports where it was
actually made. That interface makes hybrid inference look like a performance
setting. It is not. **Where a prompt runs is a decision about who sees what the
prompt carries**, and the person on the other side of the screen is owed both the
decision and the truth about it.

The subject in one sentence: **each task is placed by the class of data its
prompt carries, the local model is product state the person can see and act on,
nothing sensitive leaves without a yes, the small model is fenced by a schema and
one validation door, every failure becomes words, and every result says where it
was made - read from the response, never from the settings.**

Reach for it when a product runs model tasks over material that belongs to the
person - their letters, their forms, the values they type, the page they are
reading - and wants the privacy property that "it never left your device" buys.
Do not reach for it when every task is cloud-safe by construction (public
content, no personal input) and nobody will ever ask where it ran; a single cloud
path with ordinary disclosure is simpler and honest. And do not reach for it to
save money alone: a device-first product pays in model downloads, hardware
variance and a smaller model's mistakes, and those costs are only worth paying
for what the property protects.

## Place the task by what the prompt carries

The naive design has one switch: a configured mode, read from settings or remote
config, applied to every call. It fails the first time a task that carries a
person's typed values runs under "prefer the device" on a machine with no local
model, and the SDK quietly sends those values to the cloud. Nothing errored; the
privacy promise was broken by a fallback nobody chose.

The standard inverts it. **Every task declares the class of data its prompt
carries**, and the class - not the configuration - decides which placements are
even allowed. Content the person is reading (a public page, a form's printed
labels, its structure) is cloud-eligible: configuration may choose the device,
the cloud or either. A person's own values - what they typed into a form, their
saved profile, a question they typed to the product - are a different class with
exactly one allowed placement: on the device, with no fallback. When no local
model exists, the feature says so and stops. It does not degrade into the cloud,
because degrading is the breach. Between the two sit the person's own records, a
photograph of a letter addressed to them: read on the device first, and in the
cloud only through a yes given for that one item.

One hard lesson belongs here rather than in the details: asking a hybrid runtime
for "device only" is a request, not an enforcement. A runtime that finds no
on-device engine at all can route every mode to the cloud, the strict one
included. The values path checks for the engine itself and carries no cloud
configuration, so a fallback has nowhere to go.

The type system carries the split before any prompt is built. The structure of a
form and the values typed into it are two types, and the structure type has no
field that could hold a value, so a cloud-eligible prompt cannot be built from
one by accident. A payload test then builds every cloud-eligible prompt from
fixtures full of sentinel values and asserts no sentinel appears. That test is
the guard; it is weakened for nothing. The routing table, the reasons it records
and the test are [privacy-class-routing](./techniques/privacy-class-routing.md).

## The local model is product state

A cloud model is always there or is down. A local model has a lifecycle the
person lives through: the device cannot run one at all, it could but the model is
not downloaded, it is downloading, it is ready. Each of those is a designed state
with its own words, because each asks something different of the person -
nothing, a decision to download, patience, nothing again. The download is an
explicit action the product offers, with its size in plain units and progress
from the runtime, never something that starts behind the person's back on a
metered connection. Capability is probed per modality: a device that can run
text prompts may not accept images, and a feature that reads photographs probes
for image input, not for "a model". And the local model is usually one session
the whole runtime shares - several features, tabs or windows reaching for it at
once queue behind each other, and a task that waits forever looks exactly like a
task that is thinking. One session, owned, released, and visibly queued. That is
[local-model-lifecycle](./techniques/local-model-lifecycle.md).

## Say where it ran, from the response

Every AI result carries a mark that says where it was made - on this device or
in the cloud - and the mark is read from the inference response itself. The
configured mode is not the answer: "prefer the device" means "the device unless
it could not", and the only party that knows which happened is the call that
returned. While a device-first call is in flight, a status line may say it is
trying on the device; it names the place as fact only once the runtime has
committed to it, and when the response reports the cloud, the response wins over
everything the status line said. A result without a mark is a defect, and an
unknown place never renders as the hoped-for one: claim what the call's
construction proves, otherwise the cautious place. The mark's detail says why it
ran there this time, and a compact mark standing for several results says cloud
if any of them went there. That is
[inference-provenance-display](./techniques/inference-provenance-display.md).

The mark is a claim with legal weight in some jurisdictions now: disclosure of
machine-made content is expected at the point of interaction, specific rather
than a site-wide banner. "Made in the cloud" next to the paragraph it describes
is that disclosure done properly; a footer saying the product "uses AI" is not.

## Nothing sensitive leaves without a yes

Some tasks have no device placement at all - a check against the live web, a
model too large for any phone. They are cloud-only, and the product asks before
the first one runs: once, saying what will be sent ("the sentence you selected
and the page's address, nothing you typed"), with the answer remembered and
revocable. Sensitive inputs get a sharper rule: a photograph of a letter, a
scanned document, anything that is the person's own record is consented per item,
because "yes, check facts in the cloud" last week is not "yes, send this bank
letter today". And a sensitive class never reaches the cloud through a fallback;
escalation is a separate, visible action with its own consent, never the
device path quietly failing over. That is
[consented-cloud-escalation](./techniques/consented-cloud-escalation.md).

## The small model is fenced, not trusted

A device-sized model is fluent and wrong in more ways than a frontier one: it
invents enum members, drops required fields, wraps its answer in prose and reads
digits off a photograph with a confidence it has not earned. The answer is not to
ask less of it but to fence it harder. The output schema is passed to the
runtime as a response constraint, so the decoder can only emit the shape; the
vocabulary of kinds is closed; and every model output - device or cloud - passes
**one validation door** that drops what it does not recognize and counts what it
dropped, on screen. When nothing valid comes back, the product falls back to a
deterministic view built without the model, never to a blank and never to the
raw text. Figures read from images are the sharpest case: a date or an amount
that will be acted on is shown beside the instruction to check it against the
original, because a small vision model misreading one digit produces a deadline
that is plausible and wrong. That is
[small-model-output-discipline](./techniques/small-model-output-discipline.md).

## Every failure becomes words, in one place

A hybrid stack fails in more ways than either half: the device model is absent,
busy, or refuses the input; the cloud is over quota, unreachable, or rejects the
app's attestation; the configuration is missing; a device-only task found no
device. Each of those must reach the person as a sentence that says what
happened and what, if anything, they can do - and only some of them offer "try
again", because retrying a device-only task on a machine without a model or an
attestation failure from an unverified build only teaches the person that the
button does nothing. **One function turns every inference error into words**, and
every feature calls it, so a new feature cannot invent a fourth phrasing of
"busy". When the cloud is over quota for every request, the product says so once
and keeps working on what the device can do. That is
[failure-words-and-retry](./techniques/failure-words-and-retry.md).

## Three tensions this standard holds

**Privacy against quality.** The cloud model is better at almost everything; the
device model is the only one that never sees the values. The standard does not
trade them per task by a quality score. Value-carrying tasks stay on the device
and accept the smaller model's quality, with the output discipline paying the
difference; everything else may go where it is best done.

**Helpfulness against honesty when the device cannot.** A feature that silently
uses the cloud when the device fails is more helpful in the moment and dishonest
about the one property the product promised. The standard prefers "this needs an
on-device model, and this device does not have one" over a result made in the
wrong place, every time, for the values class.

**Narrating the attempt against claiming the place.** Telling the person "trying
on this device" keeps a slow call honest; it also primes them to believe the
answer was made there. The status line describes the attempt in the present
tense, and the provenance mark, read from the response, is the only thing that
states the place in the past tense.

## Where this ends

Choosing tiers and effort for cloud calls, failover between providers and the
decision record are
[model-routing](../../orchestration/model-routing/model-routing.md); this subject
adds a placement axis that model-routing does not have - device or cloud, decided
by data class. The same placement question for a microphone, with its sidecar
engines and licenses, is voice's
[on-device-vs-cloud](../../runtime-and-io/voice-io/techniques/on-device-vs-cloud.md),
and downloading and storing model files the product supervises itself is
[sidecar-provisioning](../../runtime-and-io/sidecar-provisioning/sidecar-provisioning.md).
Extracting, validating and repairing structured output in general is
[structured-output](../../prompt-and-context/structured-output/structured-output.md);
treating model output as hostile input for actions is
[prompt-safety](../../prompt-and-context/prompt-safety/prompt-safety.md). A
failure state's anatomy on any surface is
[async-ui-states](../../../ui-surfaces/feedback-and-style/async-ui-states/async-ui-states.md),
and the vocabulary of status marks is
[status-vocabulary](../../../ui-surfaces/feedback-and-style/status-vocabulary/status-vocabulary.md).
Approval of a write an agent proposes is
[hitl-approval](../../orchestration/hitl-approval/hitl-approval.md).

## The techniques

- [privacy-class-routing](./techniques/privacy-class-routing.md) - the data class decides the placement; values never fall back.
- [local-model-lifecycle](./techniques/local-model-lifecycle.md) - four states, an offered download, per-modality probes, one session.
- [inference-provenance-display](./techniques/inference-provenance-display.md) - the place, read from the response.
- [consented-cloud-escalation](./techniques/consented-cloud-escalation.md) - ask once, per item for sensitive input, say what is sent.
- [small-model-output-discipline](./techniques/small-model-output-discipline.md) - constraint, closed vocabulary, one door, a deterministic fallback.
- [failure-words-and-retry](./techniques/failure-words-and-retry.md) - one function from error to sentence, and which sentences retry.
