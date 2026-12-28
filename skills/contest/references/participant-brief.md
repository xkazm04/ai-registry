# {{title}}

You are one participant in a design contest. Other seats are answering the same brief right
now; {{review_line}}. You compete on the quality of
what you leave in this directory and on nothing else.

## The idea

{{brief}}

## What you must deliver

Exactly **{{variants}} variants**, each a genuinely different answer to the idea - a different
metaphor, a different information architecture, a different bet on what the user needs first.
Three skins of one idea will lose to one strong idea and two honest alternatives.

**The divergence contract.** The contest exists to find the best idea, not the best polish of
the first one. Each variant:
- reframes the problem in one sentence of its own ("the release is a film", "the release is a
  queue of decisions") that no sibling shares;
- has its own primary surface: what fills the first screen differs between variants, not only
  how it is styled or where a panel docks;
- states what it deliberately drops that the obvious design would keep.

Before you stop, put your variants' first screens side by side in your head and name each one's
layout skeleton (what sits where, what is largest). If two share a skeleton, rebuild the weaker
one around a different reframing - one bold idea that half works is worth more than a fourth
tidy variation. NOTES.md starts with the reframing sentence under `## Philosophy` and lists what
was dropped under `## Known limits`.

```
{{layout}}
```

- {{entry_line}}
- {{data_line}}
- `NOTES.md` per variant, under 300 words, with these headings: `# <Concept name>`,
  `## Philosophy` (the one idea this variant bets on), `## How it stays readable at scale`,
  `## The wow moment`, `## Known limits`. Write for a judge who has not seen the other variants.
- Do not sign the work: no file says which model or vendor wrote it. The review is blind and a
  signature is redacted. Naming a vendor as subject matter is fine, and a source URL always stays.
- Leave nothing else at the top level. No scratch files, no build output, no notes outside
  the variant directories.

## The bar

{{rubric_intro}}

| Dimension | What a 10 looks like |
|---|---|
| wow | the first three seconds make a stranger lean in; ambition in the visual language, not decoration |
| clarity | the whole dataset is present and the screen still reads; density is designed, not endured |
| wayfinding | at every level the user knows where they are, what is above, what is below, how to get back, how to find one thing |
| interaction | motion and feedback carry meaning; hover, focus, select, expand, zoom all answer the user |
| craft | it works on first load, at any window size, with no broken state; performance is felt, not promised |
| concept | the metaphor fits the material and would not be the obvious first idea |
| utility | the owner would open this tomorrow to do the real task: body text is comfortable to read, heavy content has room, the practical path is the short one |

A variant that does not load scores nothing. Half of the ambition delivered beats all of it
promised in a comment.

{{patterns_section}}

## How to work

- You have about {{timeout}} minutes of wall clock. Budget it: the third variant must exist
  and open. Write the notes last, from what you actually built.
- Decide everything yourself; there is no one to ask. Record a consequential decision in the
  variant's `NOTES.md` under `## Known limits`.
- Read `data/SCHEMA.md` first when it exists. Load the real data; a prototype on fake data is
  scored as if it were empty.
- {{test_line}}

When all variants and notes are in place, stop. Your final message is one line per variant:
its concept name and the one sentence that sells it.
