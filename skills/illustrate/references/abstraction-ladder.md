# The abstraction ladder

Six families of illustration for a concept section, ordered roughly from most literal
to most abstract. Phase 3 draws at least one candidate from each family before choosing
three. The families differ in **what evidence they offer**, not in how they look.

| Family | Evidence it offers | Good for | Implies falsely when misused | Cost |
| --- | --- | --- | --- | --- |
| Product-true (real content, reduced) | "this is what you will see": the real layout with a few real rows, names and states - fewer of them, never skeleton bars | features, onboarding, hero, anything the reader will meet in the product | a screen or control the product does not have; a number that reads as a metric | medium; decays when the product changes, so name what it copies |
| Mechanism | "this is how it works" | pipelines, hand-offs, sync, anything with order, overlap or waiting | a sequence the system does not follow; timing that implies speed | medium-high; needs a beat list, step controls, a still form |
| Transformation | "this is what changes" | automation, cleanup, extraction, before/after value | a before that is a strawman; an after nobody gets on day one | low-medium |
| Spatial metaphor | "this is how the parts relate" | architecture, ecosystems, integrations, hubs and layers | structure the system does not have (a hub where there is none) | medium |
| Physical metaphor | "this is like something you know" | abstract capabilities with no screen (memory, trust, reasoning) | properties of the object that the product lacks (a relay team drops batons) | low-medium; ages well |
| Data-as-art | "this is the real shape of it" | products whose data is the story (events, connectors, logs) | data volumes or variety the reader will not have | medium; needs real nouns |

## Choosing the triad

The default is **one mechanism or transformation + one product-true (real content,
reduced) + one spatial or data-as-art**. It gives the owner three different
*arguments* for the same claim:

- mechanism/transformation answers "how does it work / what changes?",
- product-true answers "what will I see?",
- spatial / data-as-art answers "how do the parts relate / what is it made of?".

A **physical metaphor** replaces one of them only when its parts carry this
product's nouns and behaviour (it passes the competitor-swap test). Generic metaphors -
a puzzle, a balance scale, a staircase, a mended bowl - were the weakest variants in
every round they entered: they read as "complete", "fair", "better" and "fixed" for any
product. An accepted nested vault worked because each ring was labelled with a real layer
(Device, OS keychain, AES-256-GCM).

What accepted illustrations shared: one specific mechanism, drawn at a size that fits its
content (23-33% empty), every word a product noun or state, labels at 14-19px, and a
heading and lede that state the claim in plain words.

Break the default when the brief says so:

- **No real artifact** (the capability has no screen): replace product-true with
  data-as-art or a second metaphor.
- **A state, not a process**: replace mechanism with transformation.
- **The page already leans on one family** (five sections of mockups): weight the triad
  away from it. Distinctness from the rest of the page is scored.

## Tests every candidate must answer

1. **Would it change?** If the claim were false, would the picture be different?
2. **Swap test.** Would it read wrong beside the neighbouring section's claim?
3. **Caption test.** One line of what to notice, not a restatement of the heading.
4. **Still test.** Take one frame (thumbnail, reduced motion, print). Does the claim
   survive? For a mechanism, it survives only if the art gives time an axis or ships a
   filmstrip.
5. **Mute test.** Hide every word. The idea must still read from shape, position,
   colour, grouping and motion. If it does not, the candidate is a text layout.
6. **False-implication test.** Name what the picture implies that the product does not
   do. If it cannot be removed, the candidate is out.
7. **Competitor-swap test.** Put the picture on a competitor's page. It passes only if it
   would be wrong there. If it fits unchanged, it says nothing about this product: add the
   product's real nouns, states and order, or drop it.
8. **Cold-read test.** A stranger sees a still of the whole section (heading, lede,
   art) for five seconds. Can they say, specifically, what the product does here? If
   the answer is vague, the picture is too abstract, too sparse or too silent.

## The balance

Every family is judged against the balance table in SKILL.md ("Picture and words,
balanced"). Each family has a default way to break it:

- **Product-true** breaks the ceiling (a faithful screen is full of real sentences)
  and, when over-corrected, the floor (skeleton bars say "a screen" and nothing
  else). Show three real rows with their real names and states, not six skeleton bars;
  cut quantity, never meaning, and animate only what the product itself moves. It also
  imports the app's own jargon, which a stranger cannot read: translate a term only users
  know, or explain it in the lede.
- **Mechanism and transformation** break the floor when stages are unlabelled marks;
  give each beat a short caption naming what happens.
- **Metaphors** break the floor by default: silent and generic. Label every part with
  the product's real noun, or do not use one.
- **Any family** breaks the size rule when a layout offers more room than the content
  needs. Size to content.
