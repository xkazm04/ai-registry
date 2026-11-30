---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: consented-cloud-escalation
status: forged
laws: [record-precedes-effect, absent-guard-is-loud]
shared_with: []
use_when: [a task can only run in the cloud, sending a photo or document the person owns to a cloud model, deciding what a cloud consent prompt says]
---

# Consented cloud escalation

Some tasks have no device placement: a check of a claim against the live web, a
grounded search, a model too large for any device. And some inputs are too
personal to send on a standing permission: the photograph of a letter, a scan of
a contract. This technique governs how anything crosses from the device to the
cloud when the person's yes is what makes it acceptable.

## Ask once, before anything leaves

A cloud-only feature asks the first time it would run, before the first byte is
sent - not after a result has been obtained "to show what it can do". The ask:

- **Says exactly what is sent.** Not "data will be processed in the cloud" but
  "the sentence you selected and the page's address. Nothing you typed into the
  page." The person should be able to predict the payload from the words.
- **Says what comes back and where it is kept.** "A verdict with the sources it
  found; kept in this tab only."
- **Offers a real no.** Declining leaves the rest of the product working; the
  feature shows that it is off and how to turn it on.
- **Is remembered and revocable** from the same settings place where the local
  model state lives.

The consent is recorded before the first request is sent, and when it cannot be
recorded the request does not go
([record-precedes-effect](../../../../_laws.md#record-precedes-effect)). A
feature that sends and then stores the yes has a window where it sent without one.

## Per item for sensitive inputs

A standing yes covers a class of low-sensitivity content - selected sentences of
public pages. It does not cover the person's own records. When the input is a
photograph, a scanned document, a file from their disk, the consent is **per
item**: "Send this letter to the cloud to read it?", shown with the item itself,
every time. Last week's yes for a utility bill is not today's yes for a medical
letter, and the person cannot know at the first ask what they will photograph
later.

Device first still applies: the item is read on the device when the device can,
and the per-item cloud offer appears only when the person wants a second reading
or the device cannot read it. The offer names the alternative honestly - "the
on-device reading may miss things; the cloud reading sends this photo" - and
names what the item contains in the person's terms: "it will contain what the
letter shows: names, addresses, amounts". When the device could read it after a
download, the ask offers both in one place (download, or send now) and says the
same thing about the device that the download offer said a moment before.

The item lives in memory for the reading and nowhere else: not in a synced
store, not in the address bar, not in a cache keyed so it outlives the screen.

## Never a silent fallback

Escalation is an action, not a failure path. A device task that fails does not
become a cloud task through the runtime's "prefer the device" fallback when its
input is sensitive; the product sets "device only" for that call and offers
escalation as a separate, visible control with its own consent. The guard
engages without configuration ([absent-guard-is-loud](../../../../_laws.md#absent-guard-is-loud)):
a sensitive input with no recorded consent never reaches a cloud call, whatever
mode is configured.

## Cloud-only tasks still minimize

Consent is not a license to send everything. A claim check sends the claim and
the address, not the page; a translation of a selection sends the selection. The
prompt builder for a consented cloud task takes only the fields the consent
names, so the words of the ask and the shape of the payload are the same list,
and the payload test asserts that list.

Inspect even the fields that look harmless. A page address carries its query
string, and a form submitted by a GET request puts what the person typed into
that query; the address sent is stripped of query and fragment. Every field the
consent names is checked for the values it can smuggle.

## Under quota, degrade honestly

Cloud-only features meet rate limits and quotas that device features never do,
and a grounded web check is usually the most quota-bound call a product makes.
A feature that checks several items automatically after consent can spend the
whole allowance in one page view and then answer "busy" for every item. When it
does, the feature says so once, keeps what it already checked, stops its
automatic checks for the session, and does not pretend the unchecked items
passed. "Could not check 4 of 6 claims - the service is busy" is honest; six
grey ticks are not, and neither are six identical failure lines each with its own
"try again".

## Decision rules

- **When a task cannot run on the device, ask before its first request**, naming
  the payload.
- **When the input is the person's own record, ask per item.**
- **When a sensitive input's device task fails, offer escalation; never fall
  back.**
- **When consent cannot be recorded, do not send.**

## When not to use this

- **Content-class tasks under "prefer the device".** A public page summarized in
  the cloud because the device model is absent needs a place mark, not a consent
  dialog - the person is reading that page already, and asking every time trains
  them to click yes.
- **Products whose entire premise is a cloud service the person signed up for.**
  Their consent lives at signup; per-feature asks are noise. Per-item asks for
  sensitive uploads still apply.
