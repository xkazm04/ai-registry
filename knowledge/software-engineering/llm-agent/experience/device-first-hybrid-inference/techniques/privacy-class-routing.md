---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: privacy-class-routing
status: forged
laws: [one-authority-per-vocabulary, absent-guard-is-loud, gate-sees-target]
shared_with: []
use_when: [a hybrid runtime's configured mode would send a person's values to the cloud, deciding which tasks may run in the cloud at all, proving that no typed value reaches a cloud prompt]
---

# Privacy-class routing

A hybrid inference runtime offers a mode per call - prefer the device, prefer
the cloud, device only, cloud only - and a product's first instinct is to set
that mode once, in configuration, and apply it everywhere. That makes placement
a performance knob, and a performance knob is exactly the thing an operator turns
during an incident. The morning someone flips remote configuration to "prefer
the cloud" to work around a slow device model, every task that carried a
person's typed values starts shipping them to a server. This technique makes
that flip impossible to express.

## Classes, not switches

Every model task declares, in code, the class of data its prompt carries. Two
classes are enough for most products, and a third appears rarely:

- **Content** - what the person is looking at and did not author: a public page,
  a document's printed text, a form's labels and structure, an article to
  summarize. Cloud-eligible.
- **Values** - what the person wrote or keeps: text they typed into a field, a
  saved profile, the validation messages a page shows about their entries (they
  repeat what was typed), and any free text they type *to the product* - a
  question about the page is their words, not the page's. Device only, no
  fallback, no escalation.
- **Public query** (where needed) - a claim or a search the person explicitly
  asked to check against the world. Cloud only, because the device cannot do it,
  and gated by consent (see the escalation technique).

The person's own records - a photograph of a letter, a scanned contract - sit
between content and values: too personal for a standing permission, but often
worth a cloud reading the person explicitly chooses. Give them their own class
(device first, cloud only through a per-item yes) rather than leaving the call
site to remember it. A router that files a photo task as content and relies on
each screen passing "device" by hand is one new screen away from a photo sent on
"prefer the device" fallback.

The class is one closed vocabulary with one authoritative definition
([one-authority-per-vocabulary](../../../../_laws.md#one-authority-per-vocabulary)),
and the routing function is the only reader of it. Its contract:

- **content** -> whatever mode configuration chooses, default "prefer the device";
- **values** -> "device only", **whatever configuration says**, and the reason
  recorded as "values class" so a log shows the override happened;
- **public query** -> "cloud only", after consent.

The function returns the mode and the reason together, and the reason is a
sentence the person can read ("this uses your own details, so it runs only on
this device"). A placement without its reason cannot be audited; a placement
whose reason is "configured" on a values task is a bug the log itself reveals.

## "Device only" is a request until you enforce it

Passing "device only" to a hybrid runtime is not the same as the prompt staying
on the device. A runtime that finds no on-device engine at all may build no
device path and route every mode, the strict one included, to its cloud path -
the mode string was honoured by a code path that does not exist. So the values
path enforces the law itself, before a model object is created:

- **Check the device runtime is present** and refuse with the device-only words
  when it is not, rather than trusting the mode to refuse.
- **Give a values call no cloud configuration at all** - no cloud model name, no
  cloud parameters - so that even a fallback has nowhere to go.
- **Refuse a cloud placement for a values task loudly** if any caller asks for
  one; it is a programming error, not a choice.

Check these against the runtime's source or its behaviour on a device without
the on-device engine; the documentation of a strict mode describes the case
where the engine exists.

## No fallback, and say so

A values task on a device with no usable local model does not run. The feature
renders a sentence - "this needs an on-device model, and this browser does not
have one" - and, where the model is merely not downloaded, the offer to download
it. It never escalates, never asks "send to the cloud instead?" in the flow of a
form fill, and never shows a degraded result made somewhere else. Degrading is
the breach; a disabled feature that explains itself is the product keeping its
word.

A consent-gated escape ("use the cloud instead?") is refused for this class: a
person filling a form at speed presses yes, and the promise becomes a dialog
clicked through. A genuine cloud path for values is a different feature with its
own disclosure, not a fallback.

## Make the wrong prompt unconstructible

Routing guards the call; the type system guards the prompt before the call
exists. Model the material twice:

- a **structure** type - field identities, labels, kinds, options, help text -
  with **no field that can hold a value**;
- a **values** type - a map from field identity to what the person entered,
  which lives only in device storage.

Cloud-eligible prompt builders accept only the structure type; a builder that
wants a value must take the values type in its signature, which marks it at
review. The split removes the prompt that serializes "the form" and happens to
include current values. Persistence follows the same line: a synced store or an
analytics event never receives the values type - identities and counts, never
the strings.

## The payload test is the guard

Types are evaded by a cast or a spread; the test that sees the actual payload is
the guard that holds ([gate-sees-target](../../../../_laws.md#gate-sees-target)).
Build fixtures where every value is a unique sentinel string, run every
cloud-eligible prompt builder over them, and assert that no sentinel appears in
any produced prompt. Add every new builder to the test's list in the same change,
and assert the list is non-empty, so a refactor that renames the builders does not
leave the test green over nothing.

The test's second half covers routing: for every values-class task, under every
configured mode including "only in cloud", the router returns "device only".
That is the assertion that survives the operator's incident-night flip.

A failing payload test is never fixed by loosening it. A sentinel in a cloud
prompt means a value would have left the device; the fix is the builder.

## The guard engages on its own

The values override does not depend on configuration being present, a flag being
on or a strict mode being requested
([absent-guard-is-loud](../../../../_laws.md#absent-guard-is-loud)). A missing
configuration row yields "device only" for values and the default for content,
never "cloud" for anything. Remote configuration may tune content placement in
real time; it has no key that reaches the values class.

## Decision rules

- **When a prompt contains anything the person typed, saved or photographed of
  their own, it is the values class.** Labels, structure and public text are not.
- **When a values task cannot run on the device, the feature says why and
  stops.** No fallback, no in-flow escalation.
- **When a new prompt builder lands, it joins the payload test in the same
  change.**
- **When configuration and class disagree, class wins, and the reason says so.**

## When not to use this

- **Products whose prompts never carry personal material.** A reading assistant
  over public pages has one class; the machinery is ceremony.
- **Products with a contractual cloud path for personal data.** When the person
  has agreed that their data goes to a named processor and the product's promise
  says so, the values class is cloud-eligible by contract. Write the promise down;
  the routing still records the reason.
