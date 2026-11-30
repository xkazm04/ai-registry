---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: failure-words-and-retry
status: forged
laws: [verdict-survives-boundary, one-authority-per-vocabulary, failure-not-empty-success]
shared_with: []
use_when: [turning hybrid inference errors into words a person reads, deciding which AI failures offer try again, a cloud service returns busy for every request]
---

# Failure words and retry

A hybrid inference stack fails in more ways than either half alone, and every
way reaches the same person through the same small space beside a result. When
each feature turns errors into words on its own, the product ends up with four
phrasings of "busy", a "something went wrong" for a device-only refusal, and a
"try again" button on failures that retrying cannot fix. This technique puts the
translation in one place.

## One function, a closed set of kinds

All inference errors pass through **one function** that maps whatever was thrown
- runtime exceptions, HTTP statuses, SDK error codes, abort signals - to a small
closed set of kinds ([one-authority-per-vocabulary](../../../../_laws.md#one-authority-per-vocabulary)).
A working set:

| Kind | Typical cause | Words | Try again? |
| --- | --- | --- | --- |
| **busy** | rate limit, quota, transient server error, device session held | "The service is busy right now." | yes, after a pause |
| **offline** | no network on a cloud call | "You're offline; this needs the internet." | yes, when back online |
| **device-only** | values task, no usable local model | "This needs an on-device model, and this device doesn't have one." | no; offer the download if downloadable |
| **not-genuine** | app or build attestation rejected | "This copy of the app couldn't be verified." | no |
| **not-configured** | missing project configuration or key | "AI isn't set up in this build." | no |
| **refused** | the model or runtime declined the input (safety, language, size) | "The model couldn't work with this text." | no; suggest a smaller selection where size is the cause |
| **cancelled** | the person stopped it | nothing, or "Stopped." | not needed |
| **unknown** | everything else | "That didn't work." plus a detail line | yes, once |

The function returns the kind as a **typed value**, together with whether a
retry can help, and the surface branches on the kind, never on message text
([verdict-survives-boundary](../../../../_laws.md#verdict-survives-boundary)).
Words are looked up from the kind in one table, so translations and tone change in
one place.

A surface may need its own phrasing - a terse "not translated: the service is
busy" in a row, a full sentence in a panel, words that do not speak of forms on
a reading surface. That is allowed on one condition: its table is keyed by the
same closed kind, falls back to the master sentence for any kind it does not
phrase, and never re-derives the kind or the retry flag. Two phrasings of one
verdict are a style choice; two classifications of one error are the bug this
technique exists to prevent.

Two placement facts belong in the function, not in features. An authentication
or attestation rejection (the service could not verify this copy of the app) is
**not-genuine**, which no retry fixes; it is distinct from a project that is
merely not set up for the service, which is a configuration fault. And the
attestation must be initialized before the inference client, so that every call
carries its token; initialized after, the first calls fail as not-genuine for a
reason the person can do nothing about.

## A timeout is a failure the person can see

A cloud client's default timeout is often minutes long, and a person reads a
minute of "reading the form..." as a frozen screen. Measure how long the task
really takes, set the timeout at a small multiple of that, and let the timeout
arrive as **busy** with words. Transient failures - overload, rate limit, a
timeout - earn one automatic retry after a short pause, invisibly; anything else
surfaces at once, and a second transient failure surfaces too.

## Retry is offered only where it can help

Offering "try again" on a failure that cannot change teaches the person that the
button does nothing, and they stop pressing it on the failures where it would
have worked. The table decides; the feature does not. Busy and offline retry,
with a short delay or on reconnection. Device-only, not-genuine and
not-configured do not; they point at the action that would help (download,
update, contact) or at nothing. Unknown retries once and then becomes a report.

## Errors differ by placement

The same symptom means different things on the two sides, and the function must
know which side failed:

- **A device-side "busy"** is usually the shared session held by another task,
  and the remedy is waiting or closing the other surface, not the network.
- **A cloud-side "busy"** is quota or server load. When it repeats for every
  request of a feature, say it once for the feature ("the claim checks are busy -
  4 of 6 could not be checked"), not once per item.
- **A device-first call that fell back to the cloud and then failed** failed in
  the cloud; report the cloud kind, because that is what the person can act on.
- **A device-only call never produces a cloud error.** If one appears, the
  routing is broken - treat it as a bug, not a message.

Hybrid runtimes that throw before choosing a side (bad options, an unsupported
constraint) are configuration faults and map to not-configured or unknown, never
to busy.

## Keep what worked

A failure in one item of a batch does not blank the batch. Results already made
stay on screen with their place marks; failed items show their kind inline. A
feature that failed entirely shows a failure state, not its empty state - "no
results" and "could not get results" are different claims
([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).

## Decision rules

- **When a new error shape appears, extend the one function**, never a feature's
  catch block.
- **When retrying cannot change the outcome, do not offer it.**
- **When the same cloud failure repeats across items, aggregate the message.**
- **When a device-only task reports a cloud error, file a bug.**

## When not to use this

- **Developer surfaces.** Logs and diagnostics keep the raw error beside the
  kind; this technique governs what the person reads, not what is recorded.
- **Single-path products** need the same single function, but not the placement
  distinctions.
