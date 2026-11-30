---
layer: application
type: application
subject: page-transforming-extension
technique: reversible-page-overlay
stack: react
status: forged
verified_on: 2026-11-30
verified_against: react@19
---

# Marks, one gated stylesheet and an ordered close in a manifest-v3 extension

Read at commit `52dd621` of the source repository: a TypeScript extension whose
content script transforms the page, with a React frame as its strip. The content
script lives in `apps/extension/src/caption/`. Every module there changes the page
only through something it can take back.

## Marks plus one gated stylesheet

The page side injects one style element whose every rule is scoped under the
absence of the original flag on the root element:

- `apps/extension/src/caption/page.ts:63 "html:not([${ORIGINAL}]) [${HIDE}] { display: none !important; }"`
  is the clean-up's rule. Hiding is an attribute naming the item id.
- `apps/extension/src/caption/page.ts:245 "doc.documentElement.toggleAttribute(ORIGINAL, on)"`
  is the whole Original toggle on the page's side. The translation and form-text
  modules hear it next (`originalShown(on)`, `formOriginal(on)`), because replaced
  text values cannot be gated by a rule.
- The dark-page module follows the same pattern under two flags:
  `apps/extension/src/caption/dark.ts:240 "html[${ON}]:not([${ORIGINAL}])"`.

## Recorded writes, restored only if still ours

Replaced text keeps each view's values per text node, and a view change writes a
node only when it still holds what the extension showed:
`apps/extension/src/caption/translate.ts:541 "if (node.isConnected && node.nodeValue === was[i]) node.nodeValue = next[i]"`.
This is the conditional restore the technique requires.

## Close is the reaper, in order

`apps/extension/src/caption/page.ts:191 "export function close(doc: Document): void"`
calls every module's clear function in a fixed order. Text that another module
split is rejoined before the translation restores its words
(`apps/extension/src/caption/page.ts:198 "clearTerms(doc); // r3-07: before the translation goes"`).
Close then removes the host, the spacer and the stylesheet. The end-to-end suite
asserts the result as a count that must be zero:
`apps/extension/e2e/caption.spec.ts:67 "document.querySelectorAll("`. The quote
stops before the selector's own quote mark. The selector is
`[data-distill-hide], [data-distill-spacer], style[data-distill]`.

## Revertible versus recorded

Calm pauses autoplaying media and deliberately leaves it paused on close:
`apps/extension/src/caption/calm.ts:4 "it paused stays paused then (sound coming back when Distill closes would be a surprise)"`.
It also stops contesting a page that keeps restarting its own media:
`apps/extension/src/caption/calm.ts:33 "const MAX_FIGHTS = 3;"`. The consent-banner
reject press sits behind its own switch, and accept is never pressed (the
behaviour spec, `docs/caption.md:14 "Accept is still never pressed"`).

## The toggle's key

`apps/extension/src/caption/frame/rowParts.ts:26 "return !(tag === "` is the
first half of the editable-target check (the quote stops at a quote mark). The
O key is ignored in inputs, text areas, selects and editable regions. Modifiers
are rejected at `:24`. The listener sits in the frame
(`apps/extension/src/caption/frame/main.tsx:228 "toggles Original from anywhere in the strip"`), so the key works while
focus is in the strip and never competes with the page's own shortcuts.

## Upward lessons taken into the technique

- **While Original shows, follow-ups wait.** The page re-applies layout-dependent
  modules only when the original is not shown
  (`apps/extension/src/caption/page.ts:426 "if (!s.report || originalOn(ctx.doc)) return;"`).
- **Ids are never reused.** New items get ids after the highest so far:
  `apps/extension/src/caption/page.ts:385 "an id once given never names anything else"`.

## Deviations

- **Restore failures cross the boundary as prose.** `restore` throws
  `"That part of the page is no longer there."` and the content script forwards
  it as `{ ok: false, error: message }`
  (`apps/extension/src/content.ts:192 "(e: unknown) => send({ ok: false, error: e instanceof Error ? e.message : String(e) })"`).
  The frame can display the failure but cannot branch on it. The technique asks
  for a typed failure with a reason.
