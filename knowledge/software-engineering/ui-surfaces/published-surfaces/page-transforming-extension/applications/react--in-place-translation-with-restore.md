---
layer: application
type: application
subject: page-transforming-extension
technique: in-place-translation-with-restore
stack: react
status: forged
verified_on: 2026-11-30
verified_against: react@19
---

# Text-node translation with per-view values, a quiet bracket and plain failure words

Read at commit `52dd621` of the source repository. The page side,
`apps/extension/src/caption/translate.ts`, runs in the content script. The run,
its validation door and the status words live in the React frame,
`apps/extension/src/caption/frame/Translate.tsx`.

## Skip set and language

`apps/extension/src/caption/translate.ts:30 "const SKIP = "` lists what is never
read or changed: scripts, preformatted text, form parts, editable regions, the
standard no-translate attribute and class, what the extension hid, and what is
hidden from assistive technology. A page with no language attribute gets one from
its words (`apps/extension/src/caption/page.ts:600 "const found = detectLang(text);"`).
The first live run found an old site with no attribute that would otherwise never
have offered translation (`docs/caption.md:170 "Translate must detect the language from the text."`).

## Spread over the block's own nodes

`apps/extension/src/caption/translate.ts:466 "export function spread(translation: string, slots: readonly string[]): string[]"`
spreads one block's translation over its text nodes. A node whose words come back
unchanged keeps exactly them, and the rest is shared out by source length at word
boundaries, so links and emphasis keep words of their own.

## Views, language attribute, conditional restore

Each written node keeps one value per view (source, translation, plain words of
either). A translated view sets the block's language
(`apps/extension/src/caption/translate.ts:548 "el.setAttribute("`). The quote stops
at the attribute name's quote mark. Leaving the view restores the page's own
value, or removes the attribute if the page had none (`:551`–`:552`). A node is
written back only if it still holds what the extension showed:
`apps/extension/src/caption/translate.ts:541 "if (node.isConnected && node.nodeValue === was[i])"`.

## Late text without fighting the page

- The extension's own writes run inside a bracket that first hands over the
  page's pending mutation records, then drops its own:
  `apps/extension/src/caption/translate.ts:713 "function quiet<T>(write: () => T): T {"`.
- A block the page keeps rewriting is let go:
  `apps/extension/src/caption/translate.ts:670 "const MAX_REWRITES = 3;"`, applied
  at `:422 "if (rounds > MAX_REWRITES) continue;"`.
- An orphaned content script, left running after the extension went away, stops
  watching when its message fails:
  `apps/extension/src/caption/translate.ts:818 "this copy of the script is orphaned"`.

## Failure says why; partial is not done

- Batches go in as they arrive. The first failure leaves the page untouched, and
  a later one keeps what landed:
  `apps/extension/src/caption/frame/Translate.tsx:121 "Throws when the first call fails (the page stays as it was)"`.
- Short failure reasons for "Not translated:" are at
  `apps/extension/src/caption/frame/Translate.tsx:86 "const SHORT"`.
- Zero usable blocks is a failure, with the dropped count:
  `apps/extension/src/caption/frame/Translate.tsx:344 "the AI's answer could not be used"`.
- Mixed locations read as cloud:
  `apps/extension/src/caption/frame/Translate.tsx:116 "sources.every((s) => s === sources[0])"`.

## Upward lessons taken into the technique

- **Flush before the bracket.** Taking the page's pending records before the
  extension writes, and discarding only the records produced during the write,
  keeps a page change that coincided with the write from being lost with the
  extension's own records.
- **Orphaned scripts** after an extension update are a real state and need a stop
  path (golden path, failure modes).

## Deviations

- **Inline code is translated.** The skip set holds `pre` but not the inline
  `code`, `kbd`, `samp` or `var` elements. A command name or identifier inside a
  paragraph is sent to the model and may come back translated. The technique's
  skip set covers code at every level.
