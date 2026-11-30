---
layer: application
type: application
subject: device-first-hybrid-inference
technique: consented-cloud-escalation
stack: react
status: forged
verified_on: 2026-11-30
verified_against: react@19.3
---

# A page-reading web app and extension: ask once for web checks, per letter for photos

Read at commit `52dd62124d0355bd4bea21e1c9126cb00dd322a4` (master, 2026-11-30) of the
`distill` repository; paths are relative to its root. Two features cross to the cloud on
the person's yes: a web check of a claim on the page (cloud only, with search grounding),
in the extension; and a reading of a photographed letter, in the web app, when the device
cannot read it. Their failure words pass the app's one translation function, so this
application also records what that function does under quota.

## Confirmed: the web check asks once and sends the minimum

- **Asked before the first byte, remembered on the device.** The question names what
  leaves (`apps/extension/src/caption/frame/ClaimCheck.tsx:61 "Checking facts sends sentences of this page to Google. Check facts?"`),
  and a check pressed before an answer waits for it
  (`apps/extension/src/caption/frame/ClaimCheck.tsx:222 "if (!state.consent) {"`).
- **The payload is the consent's list.** The claim, the title, the address - and the
  address without its query, because a GET form puts typed values there
  (`apps/extension/src/caption/frame/ClaimCheck.tsx:106 "(what was typed into a GET form lands in the query)"`;
  `apps/extension/src/caption/frame/ClaimCheck.tsx:107 "export function addressOnly(url: string): string {"`).
  The router pins the task to the cloud and records the same list as its reason
  (`packages/engine/src/route.ts:52 "only this sentence, the page's title and its address are sent"`).
- **Cloud-only calls attach the search tool without a schema** and let the door do the work
  (`apps/web/src/ai.ts:450 "tools: [{ googleSearch: {} }]"`), the lesson folded into
  small-model-output-discipline.

## Confirmed: the letter photo is consented per item

- **Device first, cloud per letter.** The reader probes the image modality, reads on the
  device when it can, offers the download when it could, and asks otherwise
  (`apps/web/src/ui/LetterView.tsx:113 "const state = await localModelState({ image: true });"`).
  The ask names what the photo contains
  (`apps/web/src/ui/LetterView.tsx:230 "It will contain what the letter shows: names, addresses, amounts."`)
  and its yes covers this photo only
  (`apps/web/src/ui/LetterView.tsx:233 "Send this photo to the cloud"`).
- **Figures read from the photo are claims to check**
  (`apps/web/src/ui/LetterView.tsx:368 "Check the dates and amounts against the letter before you act."`).
  In the demo recording the device model read a printed "31. 3. 2027" as "3. 3. 2027";
  the line is the only defence, which is why the technique asks for it beside the figure.

## Confirmed: one function turns failures into words

The function is named as the one place
(`apps/web/src/ai.ts:85 "The ONE place a failure becomes words."`); attestation is
initialized before the AI client
(`apps/web/src/firebase.ts:82 "App Check first, so every later SDK call carries a token."`),
and the client timeout was cut from the SDK's default after a measurement
(`apps/web/src/ai.ts:278 "The SDK's default is 180 s, which a person reads as a frozen screen."`).
Surfaces phrase kinds in their own words but key them by the same closed kind and keep its
retry flag (`apps/extension/src/caption/frame/ClaimCheck.tsx:130 "return { words: WORDS[err.kind] ?? err.message, retry: err.retry };"`).

## Deviation: a busy service fails every claim one by one

In the demo recording the grounded check answered busy (429/5xx) for every claim under the
project's quota. Each claim then shows its own "Not checked: The AI is busy right now." with
its own Try again (`apps/extension/src/caption/frame/ClaimCheck.tsx:195 "problems: { ...s.problems, [claim.id]: problemOf(e) }"`),
and the automatic checks of the top claims spend the allowance on every page view after
consent. The standard stays: aggregate a repeated cloud busy into one line for the
feature, stop automatic checks for the session after it, keep what was checked.

## Deviation: nothing yields the on-device session

No surface in the extension or the web app releases or queues the shared on-device model
session across tabs; a search for visibility or contention handling finds none outside the
caption's motion code. In the demo recording, automatic tasks in several open tabs held the
session and later tasks hung without a word. The standard stays (local-model-lifecycle:
background work yields, queue visibly, bound the wait).
