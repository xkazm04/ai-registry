---
layer: application
type: application
subject: device-first-hybrid-inference
technique: privacy-class-routing
stack: react
status: forged
verified_on: 2026-11-30
verified_against: react@19.3
---

# A page-reading web app and extension: classes in the engine, enforcement before the model exists

Read at commit `52dd62124d0355bd4bea21e1c9126cb00dd322a4` (master, 2026-11-30) of the
`distill` repository; paths are relative to its root. The product reads pages,
foreign-language forms and photographed letters; its AI runs through a hybrid SDK whose
mode strings (`prefer_on_device`, `only_on_device`, `only_in_cloud`, `prefer_in_cloud`)
the engine mirrors exactly. The web app and the browser extension share one React 19.3
UI layer (`apps/web/package.json:30 "^19.3.1"`) and pin the SDK at
`apps/web/package.json:28 "13.4.0"`.

## Confirmed

- **The class table is the one authority.** Every task has a class in one record
  (`packages/engine/src/route.ts:3 "const CLASS_OF: Record<Task, PromptClass> = {"`), and
  questions the person types to the product are values, as the technique asks
  (`packages/engine/src/route.ts:13 "askPage"`).
- **Class beats configuration, with a readable reason.** The router's contract is stated
  in one line (`packages/engine/src/route.ts:38 "task is only_on_device whatever is configured."`)
  and returns a sentence the source chip shows
  (`packages/engine/src/route.ts:46 "This uses your own details, so it runs only on this device and is never sent to the cloud."`).
  A cloud-only task is pinned the other way regardless of configuration
  (`packages/engine/src/route.ts:51 "checkClaim"`).
- **The wrong prompt is unconstructible.** The wire types split structure from values
  (`packages/engine/src/types.ts:40 "is the only form shape a cloud-eligible prompt may carry, and it has no value field."`;
  `packages/engine/src/types.ts:81 "export type FormValues = Record<string, string>;"`).
- **The payload test is the guard, and it sees the target.** Sentinel values are typed into a
  real fixture, every cloud-eligible builder runs after typing, and the builder count is
  asserted so the list cannot silently empty
  (`packages/engine/test/privacy.test.ts:48 "expect(built.length).toBe(4 + structure.fields.length);"`).
  Routing is asserted under every configured mode, garbage included
  (`packages/engine/test/privacy.test.ts:256 "garbage"`).

## Upward lesson: "device only" is enforced in the app, not by the SDK

The incident comment that became the technique's section "Device only is a request until
you enforce it":
`apps/web/src/ai.ts:239 "// ONLY_ON_DEVICE alone does not keep a prompt on the device: when the browser has no LanguageModel at all, the SDK"`.
The app refuses before a model object exists
(`apps/web/src/ai.ts:242 "if (pinned && typeof LanguageModel ==="`),
gives a pinned call no cloud configuration
(`apps/web/src/ai.ts:269 "inCloudParams: pinned"`), and treats a cloud request for a values
task as a programming error
(`apps/web/src/ai.ts:206 "refusing to send it anywhere but the device."`).
A test proves no model is even built on a browser without the engine
(`apps/web/src/ai.values.test.ts:22 "refuse as device-only and never build a model, so nothing can reach the cloud"`).

A second upward lesson, from the same function: the SDK's default expected inputs asked
for image input on every session, so a text-only device read as unavailable and
`prefer_on_device` went to the cloud quietly; the app now always sets them
(`apps/web/src/ai.ts:252 "// expectedInputs is ALWAYS set."`). It is folded into
local-model-lifecycle.

## Deviation: the photo of a letter is filed as page content

The letter reader's task is classed with page content
(`packages/engine/src/route.ts:7 "readLetter"`). Its privacy rests on the one
screen that calls it always passing a placement by hand - device first, cloud only after a
per-letter yes (`apps/web/src/ui/LetterView.tsx:2 "the cloud is used only after the person says yes for THIS letter."`).
That screen is correct today. The standard stays: the person's own records get their own
class (device first, cloud only through per-item consent) so the router, not the call
site, refuses a photo on the configured `prefer_on_device` fallback. A second caller of
`readLetter` that forgets `place` would send a letter photo to the cloud when the device
model is missing.
