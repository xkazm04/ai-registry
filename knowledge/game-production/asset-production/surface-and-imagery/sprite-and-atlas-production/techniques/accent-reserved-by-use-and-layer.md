---
layer: technique
type: technique
subject: sprite-and-atlas-production
technique: accent-reserved-by-use-and-layer
status: forged
laws: [one-authority-per-quantity, law-and-check-share-one-source, a-number-carries-its-unit-and-basis]
shared_with: []
use_when: [a style rests on a restrained baseline with a few accent colours that must stay rare, an accent colour is spreading onto assets nobody meant it for, deciding what a colour audit may tolerate and for how long]
---

# An accent reserved by use and by layer

## The concern

Some styles are built on scarcity: a near-monochrome world in ink and paper, and two or three
saturated accents that each mean one thing. A red that appears only on danger is a signal. A red
that also appears on a lamp, a car and a shop sign is decoration, and the player stops reading it.
The style does not fail at once. It inflates, one justified exception at a time: the prop artist
wanted the barrel to read, the effects pass wanted the siren to pop, the interface wanted a badge.
Every exception was reasonable, and together they spent the signal.

The palette technique next door answers *which colours exist*. This one answers a narrower question
the palette cannot: *where may this colour appear, and what does it mean there*. The answer is a
token with two allow-lists and an audit that counts against them.

## The token row

Each accent is one row in one table, the single authority every producer and every check reads
([one-authority-per-quantity](../../../../_laws.md#one-authority-per-quantity)):

- **an id and its recogniser**, the colour or the classifier gate that decides whether a rendered
  pixel belongs to this accent. A gate is better than a hex value, because lighting, grading and
  filtering move the pixel off the authored value and the audit has to recognise it anyway;
- **allowed uses**, the meanings it may carry: threat, objective, the pickup that matters;
- **allowed layers**, the render layers it may appear on: actors, effects, world markers,
  interface. A layer left off the list is a promise that this accent never prints there.

The two lists do different jobs. Uses are for authors and reviewers: a meaning cannot be read off
pixels. Layers are for the machine: a render layer can be hidden and its contribution counted. Write
both, and do not let the machine-checkable one stand in for the other.

## The audit

1. **Render a fixed scene.** A seeded, deterministic scene that exercises the cast, the effects and
   the interface, at every presentation scale the game uses. Accent counts move with pixels per
   world unit, so a count is quoted with the scale it was taken at
   ([a-number-carries-its-unit-and-basis](../../../../_laws.md#a-number-carries-its-unit-and-basis)).
2. **Attribute pixels to layers by hiding them.** Capture the full frame, then the same frame with
   each layer hidden in turn, and count what hiding it removes. Freeze the simulation between the
   captures. Two captures taken frames apart attribute motion to a layer, and that is an instrument
   defect, not a colour defect.
3. **Classify with the table's own gates.** The audit reads the recognisers from the token table,
   never from a copy typed into the check
   ([law-and-check-share-one-source](../../../../_laws.md#law-and-check-share-one-source)).
4. **Count per accent, per layer, per frame.** An accent on a layer its row does not allow is an
   offender. Report offenders with the scene, the scale and the pixel count. A run that rendered
   nothing reports that, never zero offenders.

## Debt is the only tolerance

An audit with no tolerance is turned off within a week, because some offenders cannot be fixed
today. The one legitimate tolerance is a **debt row**: the accent, the layer, a ceiling in pixels at
a stated scale, the source, the payer (a named team or lane), and the condition under which the row
is deleted. A row is debt, not a permission. Any offender without a row, or above its ceiling, fails.

Three rules keep the ledger honest:

- **A row names its payer and its exit.** "Goes when the audit compares same-frame captures" is an
  exit. "Known issue" is not.
- **A row says whether the source is proven.** Many debt rows turn out to be the instrument's own:
  pixels that sit on the boundary between two accent gates flip class between captures. That debt
  belongs to whoever owns the audit, and it should be labelled *not a source* so nobody goes looking
  for an asset to repaint.
- **A paid row is deleted.** A row whose offender no longer appears is stale. Report it, and remove
  it, or the ledger becomes a set of standing permissions.

## Fix the doctrine per class, not the asset

When a whole class of assets breaks the reservation (every red prop on the world layer prints the
danger accent), do not write a debt row per asset. The audit samples frames, so it sees only the
assets in its scene, and every prop outside that scene stays unguarded. Change the rule for the
layer instead: the world layer carries no accent at all, a red prop prints as its ink density, and a
world danger cue moves to the effects or marker layer where the accent is allowed. One project found
a single plaza scene holding twenty times the debt of its audited junction this way, and paid both
with one layer rule.

## The honest limit: a hue is not a meaning

The audit counts pixels by layer. It cannot check that each accent means one thing, and that is
where the reservation usually leaks. In one project the reserved second accent was "for the souls"
in the player-facing description, "for the dead" in a rendering decision, and the token row listed
three uses: souls, the dead and a torch tip. Each document was internally consistent. Together they
gave one hue three meanings, and only one of them reached the player as intended.

Two rules follow:

- **One use per token is the target.** A second use is a decision written into the row with its
  reason, and a review of the uses list belongs in the audit's report even though no pixel count can
  run it.
- **A hue is never the only carrier of a meaning.** A meaning the player must act on also gets a
  shape, an outline, a motion or a position. Colour-vision differences, small sizes and two accent
  gates that sit close together (a red and an amber that differ by one channel threshold) all
  defeat a colour-only signal, and a signal that fails for some players is not reserved, it is lost.

## Decision rules

- **When an accent appears where its row does not allow, fix the asset or write a debt row with a
  payer.** Never widen the layer list to make the audit pass.
- **When the same class of asset produces offenders again and again, change the layer rule.**
- **When a debt row's source is the instrument, the audit's owner pays it.**
- **When a new meaning wants an existing accent, add a token.** Borrowing a reserved hue is the
  inflation this technique exists to stop.

## When not to use it

- **Full-colour styles where colour is not scarce.** There is nothing to reserve; the palette
  technique is enough.
- **Before the style is decided.** A reservation on a look still being explored freezes it early.
- **For meanings carried mainly by shape.** If the silhouette already carries the meaning, the
  accent is emphasis, and a looser rule costs little.
