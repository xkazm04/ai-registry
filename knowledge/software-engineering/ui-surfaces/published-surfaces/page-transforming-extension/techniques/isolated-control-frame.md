---
layer: technique
type: technique
subject: page-transforming-extension
technique: isolated-control-frame
status: forged
laws: [limits-are-derived, one-authority-per-vocabulary]
shared_with: []
use_when: [placing an extension's own controls on a third-party page, the extension's bar looks different on every site, deciding how the in-page controls talk to the page side]
---

# Isolated control frame

The extension's own controls sit on a page whose styles, scripts and event
handlers were written by someone else. Drawn as ordinary elements, they inherit
the page's cascade, their typed input is readable by the page's scripts, and
their keys can be intercepted. The surface needs a boundary the page cannot
cross.

## The containment stack

1. **A host element** appended to the root element, with every property reset
   (`all: initial` with high precedence), fixed position, the maximum stacking
   order, and `contain: strict`, so that nothing inside affects the page's layout
   and nothing in the page's cascade styles the host.
2. **A closed shadow root** on the host, so page scripts cannot walk into it and
   page selectors cannot match into it.
3. **A frame** inside the shadow root whose document is served from the
   extension's own origin, declared as a web-accessible resource. This is the
   layer that matters most. A different origin means the page cannot read the
   frame's document or its fields, and its stylesheets do not apply to it. The
   frame loads its own fonts and theme.

A shadow root alone isolates styles only partly (inherited properties and custom
properties still cross it) and does not isolate scripts. The frame does both.

**Fingerprinting.** A web-accessible resource at a fixed address lets any page
probe for the extension. Where the platform offers per-session dynamic addresses
for such resources, turn them on once they are verified on live sites.

**Delegated features.** A cross-origin frame is denied policy-controlled browser
features, such as an on-device model, unless the frame element delegates them
through its allow list. A site's own policy header can forbid the feature for
itself and all its frames regardless of that delegation. Detect that case and
route the work through an extension-owned context the page cannot govern, and
tell the person where it ran.

## The message contract

The frame and the page side exchange typed messages through the extension's
internal messaging, addressed to the tab's top frame. **Never use window messages.**
Any script on the page can post them, and the receiver cannot tell an extension
message from a forged one by content. The page-side listener also checks that the
sender is the extension itself. The message vocabulary lives in one module that
both sides import
([one-authority-per-vocabulary](../../../../_laws.md#one-authority-per-vocabulary)).
A request the page side cannot honour returns a typed failure with a reason, not
silence.

Keep page text inside the browser and out of messages that do not need it. When
the page side notices late text, it tells the frame *how many* blocks wait, and the
frame asks for them when it is ready.

## Sizing: the frame asks, the page clamps

The frame cannot size itself in the page's layout, so:

1. The frame measures its **natural** content height with a resize observer, after
   its fonts have loaded. A height measured in the fallback font is a visible jump.
2. It sends that height to the page side.
3. The page side clamps it between a floor (the slim first-sight height) and a
   ceiling that is a **share of the viewport**, not a pixel count. Use one share
   at rest, a larger one when the person opens a detail panel, and on a narrow
   screen a bottom sheet with its own share that still leaves part of the page in
   sight. Each share is written with what it guarantees, such as "at least 40% of
   the page stays visible", so a later change can see what it trades away
   ([limits-are-derived](../../../../_laws.md#limits-are-derived)).
4. The page side applies the height to the host **and to a spacer at the end of
   the document**, so the page's last lines can scroll clear of the strip. It
   replies with the granted height and the window height.
5. If the grant is smaller than the ask, the frame shrinks its own scrollable
   body, so the controls row is never the part cut off.
6. On window resize, the page side re-applies the last ask against the new window,
   and the frame re-measures once per animation frame, coalesced.

The strip's first-sight share is a measured product bar (for example, at most a
single-digit percentage of a desktop window), and the end-to-end suite asserts it.

## Staying on top

Maximum stacking order is not "always on top". Top-layer dialogs, popovers and
fullscreen elements paint above any stacking order. Check on real pages that
points along the strip hit the host, and fix a miss per mechanism, not per site.

## Theme follows the page and the person

The strip is dark only when the person's system prefers dark **and** the page under
it is not light, or when the extension has darkened the page. A dark strip on a
bright page reads as a hole in it. Read the page's lightness once, before the
extension changes anything. The frame element itself sets `color-scheme: normal`,
so that the page's scheme does not paint an opaque backdrop behind a transparent
frame.

## Focus in and out

- Opening a detail panel moves focus into it, onto its first meaningful control.
  A keyboard user should not have to cross the whole host page to reach what they
  just opened.
- Closing it, by Escape or its own button, returns focus to the control that
  opened it.
- Escape unwinds in a stated order: end a running tour, then close the panel,
  then leave the original view.
- The strip announces one status line, built from what the eye reads, rather than
  several live regions competing with each other.

## When not to use it

A browser-provided side panel or popup needs none of this: the platform already
isolates it. The frame is for surfaces that must sit *on* the page. Keep them
few: one strip, not a constellation of widgets.
