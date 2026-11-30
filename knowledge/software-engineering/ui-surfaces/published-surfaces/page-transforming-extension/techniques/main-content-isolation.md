---
layer: technique
type: technique
subject: page-transforming-extension
technique: main-content-isolation
status: forged
laws: [count-carries-predicate]
shared_with: []
use_when: [cleaning a live page down to its main text, removing ads, consent walls and navigation without losing content, widening or restyling the reading column of a page you do not own]
---

# Main-content isolation

Find the page's main text, quiet everything else, and make what remains
comfortable to read, all inside the live page and all reversible. This is not a
reader view: the page keeps its forms, media, interactions and look.

## Protect first, then judge

The order matters more than the heuristics. **First decide what must never go,
then judge clutter among the rest.**

The protected set:

- every element a main-text extractor took text from, and the common ancestor that
  holds them, which is the main column;
- the first visible top-level heading, even when the extractor dropped it for
  repeating the document title;
- the corridor between the headline and the running text: lead paragraph, lead
  picture, byline;
- the page's main video (the largest in the first screen or by the main column),
  protected as the whole player, not the bare media element;
- a form someone came to fill: three or more visible fields anywhere, or a small
  form inside or right after the main column that is not search, login or a
  sign-up;
- the landmark that holds the main text, and skip links.

Only then judge clutter among the rest: advertising, consent walls and their
backdrops, navigation, sidebars, related and recommended blocks, comment threads,
floating widgets (chat buttons, feedback tabs, app banners), and tall sticky
header stacks. A block that **names itself** as clutter by class, id, role or a
few words can go even from inside the main column. Everything else inside it
stays.

On a **thin** page (little text, no form, no video), the menu may be the only way
to the content. Remove only self-named clutter there. "Nothing to remove" is a
correct, common answer.

## Apply as restorable items

Each quieted element becomes an item with a minted id, a kind and a human label,
and the extension shows the list ("Removed 17 distractions") with per-item
restore. The count is honest when it states what it counted
([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).
Hiding is a mark plus a gated rule (see the overlay technique), preceded by a
short fade, or none under reduced motion.

Three courtesies:

- **Keep the reader's place.** Before hiding, note the first protected element on
  screen and its offset. After hiding, scroll by the difference.
- **Rescue focus.** If focus was inside something now hidden, move it to the main
  content, so a keyboard user is not left on an invisible element.
- **Undo the scroll lock.** A consent wall often locks the document's scroll.
  Hiding the wall without unlocking leaves a page that cannot move, so unlock it
  through a gated rule.

Hide a consent wall **without answering it**. Pressing "reject all", where the
banner offers it, is a separate action behind an explicit switch. "Accept" is
never pressed.

## Stay clean, without fighting the person

Pages add clutter late: lazy adverts, delayed pop-ups, a single-page app's next
view. Watch for new elements and judge them like the first pass, with three
exceptions:

- never re-hide what the person brought back, or anything containing it;
- never hide what the person is using (focused, typed into);
- a box that appears within a few seconds of the person's own click, at the same
  address, is something they opened (a menu, a dialog), unless it names itself as
  an advert.

## Reflow the container, not the blocks

After clutter goes, the main column often keeps the width it had beside a
sidebar, next to an empty hole. Widen the **column's boxes** into the freed room,
up to a comfortable measure of about 65 to 75 characters per line, centred. Do
this through one rule per box in the extension's stylesheet, not by styling every
paragraph. A widened box returns to its own width as soon as the element beside
it is restored.

A reading layer (a minimum text size, line height, paragraph gaps, heading
spacing, table figures aligned) applies **only where the page falls outside the
comfortable range**. It changes spacing and sizes, never the site's fonts or
colours, and sits behind its own switch.

**Measure bare.** Before any layout measurement, switch the extension's own
reading-layer rules off and back on within the same task, so no frame is painted
in between. Otherwise each measurement sees the previous adjustment and the same
page comes out a different width on each pass. Cache per-element style and box
reads within one judgement, because computed style is read many times per element.

## The page's own darkness

Read the page's background lightness under the main text before changing
anything. A page that is already dark is left alone by a "dark page" option and
tells the extension's strip to be dark. When darkening a light page, map light
backgrounds to dark ones of the same hue, and lift text only as far as needed for
4.5:1 contrast. Never invert or filter images, video, canvases, frames or vector
graphics, and leave text over pictures alone.

## Measure on real pages

Assert after cleaning: how much of the main text's long paragraphs is still on
screen, with a hard floor and a warning band; the headline present; the main
picture or video present (not the site logo); no sideways scroll added; no large
fixed overlay left; the page scrolls; and Original brings back what was hidden.
Faults seen on real pages become unit fixtures. Typical ones are a video player
carrying advert-like class names, a recommendations column read as one long
paragraph, a consent backdrop left behind, and a lead paragraph lost between the
headline and the extracted text.

## When not to use it

A page that is already only its content, or an application rather than a
document (a mail client, an editor), gains nothing and risks breakage. Detect
"application" and offer nothing beyond the original.
