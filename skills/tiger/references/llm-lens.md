# LLM engine lens - where the moves hide in an LLM-powered area

The dossier points seats here when the hunted area calls a model. Use it to find proposals; it is
not an audit to complete, and it changes nothing about the output: your proposals keep the exact
JSON shape your round prompt gives. "2.x engine notes" are the `tiger/engine/*` files some
repositories hold: read them as dated evidence.

Quote the real prompt template at `path:line`, and one real sampled output when the repository has
one (logs, fixtures, captures). With no sample anywhere, call the claim a hypothesis. Make no
model calls yourself, even when a provider is available.

## What reaches the model - usually the largest move

- **Grounding.** List the context a user's real answer depends on, then trace each source to the
  prompt itself, not to a log or a warning. How many of them arrive?
- **Computed but not wired.** Context the product already computed or paid for that never reaches
  the model: used only after the call, present on the same record but not passed, re-sorted or cut
  before the prompt window, or a finished feature with a producer and no caller.
- **Memory.** On a re-run, does the prompt carry what changed since last time and what the user
  chose, or does it judge cold?
- **Provenance out.** Do the engine, the model, "degraded or not" and the fields the model changed
  survive into the artifact the user files, exports or shares?
- **Senior quality.** Would a senior person in the user's role accept this output? Generic advice,
  an ungrounded number, or an audit that misses a planted error fails even when the JSON is valid.

## The code around the call

- One defended place for every call: timeout per call and in total, retry, fallback, cancellation,
  a typed schema with repair, input and output bounds, limits per caller.
- **A guard is only as strong as its weakest field.** A wrapper that decides "was this really the
  model's answer?" by comparing with a fallback template passes silently when one field has no
  fallback. Enumerate the fields. The one left out tends to be the adverse one.
- A reply that parses but is empty is not a success and is never shown as one.
- Every route to the fallback (failure, no key, demo mode, quota) is disclosed equally loudly, to
  the user and in the artifact.
- Prompt and raw response captured (secrets and personal data removed). This is the most common
  gap, and it blocks debugging, evaluation and model choice at once. Tokens, latency, cost and
  outcome are recorded per attempt, and usage is billed only for a usable one.

## Paying twice

- Results cached by a stable key; the provider's prompt cache on a byte-identical prefix; identical
  concurrent calls merged; a digest sent where whole records are sent now.
- **A cache keyed on an input the prompt does not contain** buys a paid, identical re-run each time
  that input is edited. It is a cost fault and a grounding fault in one.

## Model choice

- Which sub-tasks are bounded (extraction, or a score the engine clamps) and which are open
  (roadmaps, audits, long prose)? The bounded ones are insensitive to the model; the open ones set
  the floor.
- After any clamp or blend, how far can the model really move the result? That realized swing, not
  the configured one, is what a better model could improve.
- **Check that the axis exists.** Search the adapters for the effort or thinking parameter instead
  of inferring it from what the vendor offers. A hard output cap also collapses the effort axis,
  and an unset temperature means a comparison measures each vendor's default sampling.
- More effort is not better on long prose. When every model disappoints, suspect the prompt's
  framing before the model.
- "This is not a cost problem" and "fix the prompt before any benchmark" are complete answers.
- Never state a benchmark number nobody measured. A predicted trade-off is labelled as predicted.
