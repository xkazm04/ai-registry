---
layer: technique
type: technique
subject: page-transforming-extension
technique: on-demand-page-marks
status: forged
laws: [creation-names-reaper]
shared_with: []
use_when: [highlighting claims, actions or dates on a page you do not own, deciding when annotations appear and disappear, a note or highlight lands under the extension's own bar]
---

# On-demand page marks

The extension found things worth pointing at: claims to check, things to do,
dates. Pointing at them on the page is useful while the person is working through
them, and noise the rest of the time. The page is the author's. Marks are a tool
the person picks up and puts down.

## Marks live while their list is open

- A kind of mark is drawn **only while the list of that kind is open** in the
  extension's surface. Opening the claims list draws the claim marks. Switching to
  the to-do list swaps them. Closing the panel removes all of them.
- Tie the lifetime to the list's own mount: the list says "draw mine" when it
  appears and "none" when it goes away. Then no path can leave orphaned marks
  behind ([creation-names-reaper](../../../../_laws.md#creation-names-reaper)).
- A person who wants marks to stay while reading turns on a persistent switch.
  It is off by default and kept on the device.
- While a guided step runs, the marks it relies on show, because the step itself
  is the context.

Since a mark only appears beside its open list, **the list is the legend.** A
separate legend, if one exists at all, names only the kinds present on the page
right now. A legend entry for a kind with zero marks teaches the person to ignore
the legend.

## Draw with ranges, not wrappers

Use the browser's highlight registry: named highlights made of ranges over the
page's own text nodes, painted by a highlight pseudo-element rule in the
extension's stylesheet. No element is inserted, so the tree, the page's selectors
and its scripts see nothing change. Removing a mark is deleting a range. Wrapping
text in spans for highlighting splits text nodes that translation and other
modules address, and changes what the page's own code finds.

Find a mark's range by its quote within its block. If the quote is no longer on
the page (the page changed, or a translation is showing), the mark is not drawn,
and the "show me" action says "that sentence is no longer on the page". Never
mark the nearest guess. Re-find ranges once the page's text goes quiet after a
translation or an original toggle.

## Look: quiet versus active

- **Quiet marks** sit in the text: an underline in the text's own colour, offset
  from the glyphs and never covering them. Different kinds or states differ by
  **line style** (dotted, solid, wavy, dashed, double), not by colour alone.
- **The active mark** answers "here it is". Words get the system's find-in-page
  colour pair, which works on any page and follows forced-colours mode. A place
  without exact words (a block, a field) gets a two-colour ring, so one of the two
  stands out on any background.
- Use system colours or `currentColor` only, so marks carry no colour of the
  extension's own. Set priorities so the active mark paints over quiet ones.
- Check the contrast of each pairing against light and dark pages, computed rather
  than eyeballed, and keep the numbers.

## Clear of the strip and the page's controls

- **Notes** (where a link goes, what a word means) sit below the words if they
  fit above a **floor**, and otherwise above them. The floor is read from the
  extension's strip *as drawn now*, a few pixels above its top, because the strip
  changes height. A fixed allowance puts the note under a taller strip, where the
  strip takes the press.
- **"Show me" scrolls** bring the target into the upper third of the window, or
  just above the strip when a tall panel would cover that third. Skip the scroll
  entirely if the target is already in sight above the strip. Scroll instantly
  under reduced motion.
- Notes are boxes in closed shadow roots with pointer events off, so they never
  intercept clicks on the page's own controls. A mark never sits on top of an
  input, button or menu as a separate layer.

## When not to use it

When the page's purpose is to be marked up, such as an annotation or study tool,
persistent marks are the feature, not noise. That is a different product with
its own storage and identity rules.
