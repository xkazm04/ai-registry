---
layer: golden-path
type: golden-path
subject: page-transforming-extension
status: forged
use_when: [building a browser extension that cleans, translates or annotates the page a person is reading, an extension's own controls must sit on someone else's page without inheriting its styles, a change made to a live page must be undoable in one step, testing an extension end to end in a real browser]
techniques:
  - reversible-page-overlay
  - isolated-control-frame
  - in-place-translation-with-restore
  - main-content-isolation
  - on-demand-page-marks
  - real-browser-extension-testing
---

# Page-transforming extension

A page-transforming extension works on a document it did not write, for a person
who did not write it either. It cleans the page down to its main text, translates
it where it stands, marks the sentences that matter, and puts a small control
surface somewhere on screen to drive all of that. Every other surface in this
category is published by its owner; this one is laid *over* a publication by a
third party, and that one fact sets every rule below.

The page has an author who never heard of the extension. Its styles were written
without the extension in mind, its scripts keep running and keep rewriting the
document while the extension works, and its markup can change tomorrow. The person
reading it trusts the page's own content more than any transformation of it. So
the discipline is not "make the page better". It is **make it better reversibly,
without fighting its author, and never cost the reader the page they came for.**

## The page is borrowed, and the original is never lost

The first commitment, ahead of every feature, is that one control returns the
untouched original and the same control brings the transformed view back. The
original is not a mode the extension remembers to support. It is the floor every
change is built on. A clean-up that cannot be undone has taken the reader's choice
away. A translation that cannot show the source has made the reader trust the
model blind.

The cheap way to honour this is also the robust one: **express changes as marks
plus one stylesheet, not as edits.** An element the extension hides carries a data
attribute. A rule in the extension's own stylesheet hides it, and that rule is
gated on the absence of one "original" flag on the root element. Showing the
original is then one attribute flip: no walk over the page, no per-node undo, no
chance that the hundredth restore throws and leaves the page half-transformed.
Where a change cannot be a rule, such as replaced text, the original value is
recorded before the write and the write is reversible by lookup. Closing the
extension removes the stylesheet, every mark and every recorded write. Its test is
a page with zero extension attributes left behind. The ledger, the gating rule and
the line between what can be reverted and what is merely recorded are
[reversible-page-overlay](./techniques/reversible-page-overlay.md).

## The extension's own surface lives outside the page's reach

The control surface (a strip, a bar, a small panel) has to sit on the page and be
immune to it. Page stylesheets reach anything in the document. Page scripts can
read anything in the document, including what the person types into the
extension's own field before it is written anywhere. Page event handlers can
intercept keys. A control surface drawn as ordinary elements inherits all three.

The standard answer is a host element with its styles reset and a closed shadow
root, holding a frame whose document is served from the extension's own origin.
The frame has its own styles, its own fonts and its own scripts. The page can
neither style it nor read it. The frame talks to the page side only through the
extension's internal messaging, never through window messages, which any script on
the page can forge. Because the frame cannot size itself in the page's layout, it
reports the height it wants. The page side clamps that height to a stated share
of the viewport, reserves the same space at the end of the document so the last
lines can scroll clear, and clamps again when the window is resized. Height,
clamp, theme and focus handoff are
[isolated-control-frame](./techniques/isolated-control-frame.md).

## Translating where the words stand

Translating a page by rebuilding it, by extracting text and rendering a new
document, loses everything the page's structure carries: links, emphasis, list
and table shape, form fields, the page's own scripts bound to its own nodes. The
standard is **in place, text node by text node**. The element tree stays, every
attribute stays, and only text values change, each with its original kept.
Inline structure survives because one block's translation is spread back across
that block's own text nodes, with names and numbers kept where they stood.

The hard parts are the skip set (code, form fields, editable regions, anything the
page marks as not to be translated, and what the extension itself has hidden), the
page rewriting text after the translation went in, and failure. A run that fails
before anything was written leaves the page as it was and says why in plain words.
A run that fails half way keeps what landed and says how much. A run that wrote
nothing never reads as success. Restore puts back every original word, including
the block's language attribute that assistive technology reads. See
[in-place-translation-with-restore](./techniques/in-place-translation-with-restore.md).

## Quieting the rest, not rebuilding the page

A separate reader view, the main text lifted into a fresh document, is simple and
loses the page: its forms, its media, its interactions, its look. The extension
version **keeps the page and quiets what is not the main text**: advertising,
consent walls, navigation, sidebars, related links, floating widgets. Each quieted
part is a recorded, individually restorable item. The reading layout that follows
(the column widened into the hole a sidebar left, a comfortable measure, readable
spacing) is applied to the main container through rules, and only where the page
falls outside the comfortable range. Most well-made pages need nothing, and
nothing is the right answer for them.

Content loss is the defect that matters here. A heuristic that confidently removes
the lead paragraph, the headline or the main video has failed worse than one that
leaves an advert. So the standard is to protect what the main text is made of
before judging anything else, and to measure on real pages how much main text is
still on screen afterwards. The page's own dark mode, scroll lock and reflow also
belong to this technique:
[main-content-isolation](./techniques/main-content-isolation.md).

## Marks appear when asked, and only then

An extension that finds claims to check, things to do or dates to note will be
tempted to decorate the page with all of them all the time. The page then stops
being the author's and becomes a highlighter accident. The standard is **marks
drawn only while their list is open**. Closing the list removes them, and the list
itself is the legend. Marks are ranges over the page's own text, painted by the
browser's highlight registry rather than wrapper elements that would change the
tree. They use system colours or the text's own colour, distinguished by line
style and not colour alone. Notes and "here it is" scrolls are kept above the
extension's own surface and never cover the page's controls. See
[on-demand-page-marks](./techniques/on-demand-page-marks.md).

## Only a real browser proves it

None of this can be verified in a simulated document. Isolation is a property of
a real engine's origin and style boundaries. Permission grants are a property of
the real extension platform. Paint and occlusion are properties of real windows.
Unit tests cover the decisions (which element is clutter, how a translation is
spread over nodes). The surface itself is proven only by the built extension
loaded into a real browser engine and driven through its own entry points. A
test-only copy of the build grants the host access a toolbar click would have
granted. The side panel is opened as an ordinary extension page pinned to a tab.
Service-worker hooks exist only in the test build and are checked absent from
every shipped one. A stand-in model makes AI paths deterministic and lets them
fail on demand. See
[real-browser-extension-testing](./techniques/real-browser-extension-testing.md).

## What this subject owns, and where it stops

It owns the conduct of software that modifies a page published by someone else,
on the reader's behalf, inside the reader's browser.

- **[long-form-reading-surface](../long-form-reading-surface/long-form-reading-surface.md)**
  owns the chrome around a document its owner publishes: anchors, contents panel,
  scroll spy, the offset budget. Its offset-budget idea reappears here as the
  strip's reserved space. The difference is ownership: that subject can change the
  markup, this one may only lay over it.
- **[guided-tours](../../shell-and-navigation/guided-tours/guided-tours.md)** owns
  coaching overlays inside a product its authors control, with anchors as
  contracts. A tour an extension runs over a foreign page has no such contract. Its
  anchors are found text, so it inherits this subject's degradation rule: a stop
  whose quote is not on the page is dropped and counted.
- **[accessibility](../../feedback-and-style/accessibility/accessibility.md)** owns
  the app-wide contracts. This subject owes it the extension's half: focus never
  left inside something just hidden, skip links that still lead somewhere, the
  language attribute kept truthful, and marks that do not rely on colour.
- **[i18n](../../../client-architecture/i18n/i18n.md)** translates a product's own
  strings through a catalog its authors maintain. Translating a third party's live
  text at runtime, with no catalog and no author, is this subject's.
- **[agent-browser-control](../../../llm-agent/runtime-and-io/agent-browser-control/agent-browser-control.md)**
  drives a browser *for an agent*. This subject runs inside the browser *for the
  person*. When an agent acts through such an extension, its writes are proposals
  the person accepts. [web-scraping](../../../integration/acquisition-and-ingest/web-scraping/web-scraping.md)
  reads pages unattended and at scale. This subject reads one page, once, with the
  reader watching.
- **[design-tokens](../../feedback-and-style/design-tokens/design-tokens.md)** and
  **[motion](../../feedback-and-style/motion/motion.md)** govern the extension's
  own surface inside its frame. On the page itself it brings no colours of its own
  beyond system colours, and its motion is short, one thing at a time, and an
  instant swap under reduced motion.

## Failure modes of the naive reading

- **Edits instead of marks.** The extension rewrites styles inline, removes
  elements, or wraps text in its own spans. Undo then becomes a reconstruction
  that the page's own scripts have already invalidated.
- **Fighting the page.** A single-page app re-renders, and the extension re-applies
  and re-applies. Every change the extension makes while watching must run inside
  a "this is me" bracket so its own writes do not wake its own observer. A part of
  the page that keeps rewriting itself (a clock, a live counter) is let go after a
  few rounds.
- **A control surface in the page's cascade.** The strip renders in the page's
  font on one site and collapses on another. Or the page reads what the person
  typed into it.
- **Window messages as the control channel.** Any script on the page can send
  them, so a forged "close" or "write this value" is one line of hostile script
  away.
- **Silent capability gaps.** An extension frame is denied a policy-controlled
  browser feature, such as an on-device model, unless the embedding frame element
  delegates it. A site's own policy header can still forbid it. Both must be
  detected and reported, never mistaken for "AI said nothing".
- **Orphaned scripts.** When the extension is updated or reloaded, the copy already
  injected into an open tab keeps running with no extension behind it. Its next
  message fails, and that failure is the signal to stop watching and go quiet.
- **Double injection.** Injecting the content script on every activation adds a
  second set of listeners unless the script guards itself with a page-global flag.

## The techniques

- [reversible-page-overlay](./techniques/reversible-page-overlay.md): marks plus
  one gated stylesheet, recorded writes, one original toggle, close leaves nothing.
- [isolated-control-frame](./techniques/isolated-control-frame.md): an
  extension-origin frame in a closed shadow host, a sizing contract with a derived
  clamp, internal messaging only, theme and focus handoff.
- [in-place-translation-with-restore](./techniques/in-place-translation-with-restore.md):
  text-node replacement with per-view values, the skip set, late text, failure
  that says why, every word restored.
- [main-content-isolation](./techniques/main-content-isolation.md): protect the
  main text first, quiet the rest as restorable items, reflow the container,
  respect the page's own darkness and keep the reader's place.
- [on-demand-page-marks](./techniques/on-demand-page-marks.md): highlight ranges
  only while their list is open, system colours, styles beyond colour, clear of
  the strip and the page's controls.
- [real-browser-extension-testing](./techniques/real-browser-extension-testing.md):
  the built extension in a real engine, a test-only manifest grant, compiled-out
  hooks, a stand-in model, pictures per state, and the recorder's paint lessons.
