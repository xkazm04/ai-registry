---
layer: technique
type: technique
subject: page-transforming-extension
technique: reversible-page-overlay
status: forged
laws: [record-precedes-effect, creation-names-reaper]
shared_with: []
use_when: [an extension changes a page someone else published, adding a show-the-original control, closing the extension must leave the page exactly as it was]
---

# Reversible page overlay

Every change the extension makes to a live page is laid over it, not written into
it. One control shows the untouched original and the same control returns to the
transformed view. Closing the extension puts the page back exactly as it was. Every
feature after the first is built on this, so it is designed first.

## Marks plus one gated stylesheet

The default way to express a change is **an attribute on the element plus a rule
in the extension's own stylesheet**:

- Hiding an element sets a data attribute naming the item id. The stylesheet hides
  anything carrying it.
- Every rule is scoped under the absence of one flag on the root element, in the
  form "root without the original flag, then the marked element".
- Showing the original sets that flag, and every rule stops matching in one style
  recalculation. Turning it off makes them match again.

Edits fail where this holds:

- **Atomic.** The original is one attribute flip, not a walk that can throw half
  way and leave a half-restored page.
- **Robust to the page's own changes.** The page's scripts can replace an
  element's inline style or class list at any time. A per-node undo then restores
  a stale value over the page's newer one. An attribute the page does not know
  about, and a rule the page does not own, are left alone by both sides.
- **Inspectable.** A query for the extension's attributes lists every change it
  has made. A test of "close leaves nothing behind" is one count that must be zero.

Use `!important` inside the extension's rules, because the page's own specificity
is unknown and will win otherwise. Name every attribute with one extension prefix
so the inventory query is a single selector.

## When a change cannot be a rule, record before you write

Some changes are values: a translated text node, a pinned media source, a pressed
pause. For those, the original is captured *before* the write
([record-precedes-effect](../../../../_laws.md#record-precedes-effect)). If the
capture fails, the write does not happen. Keep the record per node, holding
each view's value, and make the restore conditional: **a node is put back only if
it still holds what the extension wrote.** A node the page rewrote meanwhile is the
page's now, and overwriting it with the extension's stale "original" corrupts the
page in the act of restoring it.

## The ledger has a reaper

Everything the overlay creates names what removes it
([creation-names-reaper](../../../../_laws.md#creation-names-reaper)): the
stylesheet, the host element of the control surface, a spacer at the end of the
document, each mark, each observer, each resize listener. Close calls every
module's clear function in a fixed order, so that a module that splits text nodes
rejoins them before the translation module restores the words. Close also
releases the module state, so the next open starts empty.

## Original is a mode with consequences

While the original shows, the extension also stops acting:

- Late-content watchers note that something changed but do not re-apply, and
  re-apply once the transformed view returns.
- Marks are withdrawn, because they point at a view that is not on screen.
- Measurements wait. The page laid out bare is not the page the next measurement
  will be applied to.

The toggle has a keyboard shortcut, announced to assistive technology on the
button that carries it. It is ignored while the person types in a field and when
any modifier key is held. Scope the key to the extension's own surface rather than
listening on the page, because a key handler on the page competes with the page's
own shortcuts. The control that leaves the original view is labelled as the way
back ("Back to" the transformed view), not as a second "Original".

## Revertible versus recorded

Not every effect can be taken back, and pretending it can is worse than saying so:

- **Presentation** (hiding, spacing, colours, replaced text) is revertible and must
  revert.
- **Actions with consequences outside the page's presentation** (pressing a
  consent banner's reject button, pausing media) cannot be un-pressed. Keep these
  out of the overlay, gate them behind an explicit switch, list them where the
  person can see them, and leave their result in place on close. Media that
  suddenly resumes playing sound when the extension closes is a surprise, not a
  restore.
- Never perform an action the person could object to (accepting tracking, a
  submit) on their behalf at all.

## Per-item restore

Beyond the global toggle, each removed item is individually restorable from a
list. An item the person brought back stays back for the session, and later
re-judging never removes it again, nor anything that contains it. Item ids are
minted once and never reused, so a list built before a late re-judgement still
addresses the same elements after it.

## When not to use it

A transformation the person explicitly asked to keep permanently, such as a saved
per-site preference, is still applied through the overlay on each visit. What
persists is the preference, never the modified page. An extension that never
changes the page, and only reads it into its own panel, needs none of this.
