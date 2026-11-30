---
layer: technique
type: technique
subject: page-transforming-extension
technique: in-place-translation-with-restore
status: forged
laws: [failure-not-empty-success, count-carries-predicate]
shared_with: []
use_when: [translating a live page where it stands, a translation must keep links, lists and form fields working, showing the source language again without reloading]
---

# In-place translation with restore

Translate the page by changing only text values, node by node. Keep every
element, link, attribute and bound script, and keep every original word so the
source can come back exactly.

## Units and the skip set

A **unit** is the smallest element that holds its own words: a paragraph, a list
item, a table cell, a heading, a caption. A list then stays a list and a table
stays a table, and each unit gives the model a whole sentence of context rather
than a fragment.

Start from the main text only (the running text, the headline, the lead and the
main column's headings), not the whole document. Navigation and widgets cost calls
and make mistakes. The **skip set** is never read and never changed:

- code and preformatted text, scripts, styles, templates;
- form controls and anything inside a form's fields; the person's own typing is
  not page text;
- editable regions;
- anything the page marks as not to be translated, by the standard attribute or
  the conventional class;
- what the extension itself hid, and what is hidden from assistive technology.

Form labels and option texts can be translated by a separate, form-aware pass that
never touches a value.

Detect the page's language from its text when it has no language attribute.
Without that, a whole class of older sites never offers translation at all. Skip
units already in the reader's language with a cheap local check, and send
anything uncertain to the model.

## Writing: spread, do not replace

One unit's translation comes back as one text, but the unit may hold several text
nodes (a link, a bold phrase). Spread the translation back over the unit's own
nodes:

- A node whose words reappear unchanged in the translation (a name, a number, an
  address) keeps exactly those words.
- The rest is shared out in proportion to the source lengths, at word boundaries.

The link still covers roughly the right words and still works. Replacing the
unit's inner content with a new string would destroy every inline element and
every listener bound to it.

## Per-view values

For each node it writes, the extension keeps one value per **view**: the source,
the translation, and any further rewrite such as plain words of either. Which view
shows follows from a small set of switches: original, keep the source language,
plain, and whether the unit was translated. A switch change re-derives each unit's
view and writes only the nodes whose view changed. While a translated view shows,
set the unit's language attribute to the target language, and restore the page's
own value, or its absence, when it does not. A screen reader otherwise pronounces
the translation with the source language's rules.

**Restore is conditional.** Write a node back only if it still holds what the
extension last showed there. A node the page rewrote is the page's.

## Late and rewritten text

While a translation shows, observe the main column for new or changed text (the
next view of a single-page app, "load more", a section brought back from the
removed list) and hand it over in quiet batches, debounced with a ceiling. Two
guards keep the loop from fighting the page:

- **The extension's own writes run inside a "this is me" bracket.** The observer
  drops mutations caused inside it, so a translation never triggers a translation.
  Before writing, hand over the page's pending records. Discard only the records
  produced during the write, or a page change that coincided with the write is
  lost along with the extension's own records.
- **A unit the page keeps rewriting is let go after a few rounds.** A clock or a
  live counter would otherwise cost one model call per tick.

Keep a bounded memo from source text to translation. A unit that comes back with
the same words needs no model.

## Failure says why, and partial is not done

- Translate in batches and write each batch as it arrives. The page fills in
  progressively and a later failure does not discard earlier work.
- **The first batch fails:** nothing was written, and the page stays as it was.
  The status reads "Not translated:" followed by a short reason in plain words,
  such as "the model on this device is not ready" or "the service is busy". Offer
  "try again" only when trying again can help.
- **A later batch fails:** keep what landed, and report translated versus total.
- **The model answered but nothing usable came back:** that is a failure, not
  "done with zero" ([failure-not-empty-success](../../../../_laws.md#failure-not-empty-success)).
- **Answers the validation door rejected** are counted and shown, such as "2 of
  the AI's answers were left out", with the predicate of what was dropped
  ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).
- **Where it ran is stated.** If any batch ran in the cloud, the whole run reads
  as cloud. "On device" is claimed only when every call ran there.

## Restore

"Keep the source language" shows the source in every unit, and plain words are
turned off with it, because the person asked for the page as written. Original and
close show every original word and every original language attribute. Close also
stops the observer and forgets the memo.

## When not to use it

When the person needs the whole page in another language including its widgets,
or the page is a canvas-rendered application with no text nodes, the browser's
built-in page translation is the right tool. Do not run both on one page: they
rewrite the same nodes and each restores the other's output as "original".
