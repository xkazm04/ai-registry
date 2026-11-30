---
layer: application
type: application
subject: device-first-hybrid-inference
technique: inference-provenance-display
stack: react
status: forged
verified_on: 2026-11-30
verified_against: react@19.3
---

# A page-reading web app and extension: the chip reads the response, the line waits for certainty

Read at commit `52dd62124d0355bd4bea21e1c9126cb00dd322a4` (master, 2026-11-30) of the
`distill` repository; paths are relative to its root. The project's law states the rule
the technique carries: every AI result shows where it ran, from the SDK response. One
`run()` function in `apps/web/src/ai.ts` makes every model call for the web app and the
extension, and one chip component renders the result's place.

## Confirmed

- **The response is the authority.** The place comes from the response the SDK returned
  (`apps/web/src/ai.ts:297 "r.response.inferenceSource"`, inside the non-streaming call),
  and on streams from the final response, not the first chunk
  (`apps/web/src/ai.ts:355 "return { text: soFar, inferenceSource: final.inferenceSource };"`).
  It then travels as a typed value with the result
  (`apps/web/src/ai.ts:300 "const source = sourceOf(inferenceSource, decision, mode);"`).
- **The status line names a place only once it is settled.** Said at once when routing
  pinned it, else when the local model's state decides it, and never after the answer
  (`apps/web/src/ai.ts:288 "const now = placeOf(mode, null);"`;
  `apps/web/src/ai.ts:291 "if (p && !answered) onPlace(p);"`).
- **Words on the mark, cause in its detail.** The chip's label is always visible text
  (`apps/web/src/ui/chips.tsx:11 "On this device"`), with the reason on
  hover, focus and tap. The reason is the cause of this run, read after it
  (`apps/web/src/ai.ts:313 "export function causeOf(source: InferenceSource, mode: string, model: LocalModelState): string | null {"`),
  tested at
  `apps/web/src/ai.cause.test.ts:23 "names why a prefer-on-device task went to the cloud, from the model on this device"`.
- **The model row has a fifth state.** Before the first probe returns, the row reads
  "checking", never a definite state
  (`apps/web/src/ui/chips.tsx:58 "Checking the model on this device"`).

## Upward lessons

- **Unknown takes the cautious place.** The draft said "render unknown as unknown". The
  repo's rule is sharper and was adopted: claim what the call's construction proves (a
  device-pinned call has no cloud configuration, so it ran on the device), otherwise the
  cloud (`apps/web/src/ai.ts:492 "If an older runtime omits it, say only what the mode proves."`;
  `apps/web/src/ai.ts:497 "the cautious claim when the runtime did not say"`).
- **The reason must be true about what was sent.** A cloud reading the person chose for
  their own photo carries its own sentence, because the standard "not your own details"
  line would be false there
  (`apps/web/src/ai.ts:147 "Read in the cloud because you chose to send it. Only what you chose was sent, for this one reading."`).
- **A compact mark for several results says cloud if any went there.** The extension's
  strip has one chip; once any claim check ran in the cloud, the cloud wins its word
  (`apps/extension/src/caption/frame/ClaimCheck.tsx:275 "the cloud wins the chip's word when either ran there."`;
  `apps/extension/src/caption/frame/ClaimCheck.tsx:280 "const cloud = done.some((id) => checks.meta[id]?.source ==="`).
- **From the demo recording:** a device-first run's line said it was working on this
  device, and the SDK went to the cloud; the chip, reading the response, was right and the
  line was not the evidence. That is why the technique separates the attempt's tense from
  the mark's.
