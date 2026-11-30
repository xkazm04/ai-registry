---
layer: technique
type: technique
subject: machine-builder-kit
technique: one-look-authority
status: forged
laws: [one-authority-per-quantity, law-and-check-share-one-source]
shared_with: []
use_when: [builder-made packages do not look like one game, a builder creates its own materials lights or environment, deciding how an imported mesh takes on the house look]
---

# One look authority

Palette, sun, sky, toon bands, fog, ink and grade are one style file, applied through one
shared palette material and one install call. Builders may not create materials, lights or
environments. Meshes store a palette column per face rather than a colour, so swapping the
style file recolours the whole world as a lookup with nothing rebuilt.

## Why one, and why behind a door

Builders do not hold a look in mind across packages. Each one that is allowed to make a
material makes a reasonable one, and twenty reasonable materials are not a style. Worse,
builders learn by analogy from the packages already in the tree: one hand-made material in an
early package becomes the pattern every later builder copies. A single authority with no
public door for alternatives is the only arrangement that survives that dynamic; it is
[`one authority per quantity`](../../../_laws.md#one-authority-per-quantity) applied to the
look.

## Procedure

1. **The look is data.** One file holds palette keys in a fixed order, light, sky, bands,
   ink and grade. A second file of the same shape is a second mood, not a second system.
2. **Load validates and refuses.** Unknown sections and unknown keys are errors and the file
   is not applied; the previous look stays. A value outside its reviewed range is clamped and
   reported as a note, distinct from an error.
3. **One install call sets the stage.** Sun, environment, sky, ink and grade arrive together,
   idempotently, under one node. A builder calls nothing; the engine installs the look.
4. **One palette material for every toon surface.** Faces carry a palette column; the colour
   is read from a lookup built from the file. Special materials (glass, water, glow, additive
   effects) are named, few, and also come from the authority.
5. **Headless is a first-class mode.** In runs with no display, no shader, texture or
   viewport work happens and every call still succeeds, so verification never depends on a
   graphics device.
6. **Bodies made outside the parts get the same material.** When the simulation makes a body
   for a shape no part gives, it asks the authority for the material. The builder never has a
   reason to make one.

## Foreign meshes go through the door too

The first imported mesh tests the rule. The right admission draws it in the house look: its
material names are read as palette keys, every face is re-emitted through the vocabulary's own
face emitter with a palette column, and its own materials are discarded. An unknown key draws
a neutral colour and warns. A style swap then recolours the import with everything else. An
import that keeps its own materials is a second look, however good it is.

## Decision rules

- **When a builder needs a colour the palette lacks, add a key; never accept an inline
  colour.** Swapping the look only works while every surface is a key.
- **Swaps require the same keys in the same order.** A second style file that reorders keys
  silently recolours the world wrong; validate the order, not only the set.
- **Material, light and environment creation in builder code is counted, then walled.** In a
  builder's working package it is a counted bypass. In the packages kept in the tree as
  exemplars that later builders learn from, it is an error at the commit boundary, because an
  exemplar is copied. The pattern list both checks use is one statement, read by both, per
  [`law and check share one source`](../../../_laws.md#law-and-check-share-one-source).
- **A rig's shading travels with it.** Shader parameters that anchor hatching or mottle to a
  moving body are set by the rig builder, so a body's surface does not swim through world
  space.

## When not to use this

- **Games whose identity is varied hand-painted art.** One palette material flattens what the
  artists were paid to vary. Keep a look authority for light and grade; leave surfaces to
  them.
- **Physically based realism.** A per-asset material set is the content there; a palette
  lookup is the wrong representation.
- **Tools and debug overlays.** Diagnostic drawing may use its own flat materials, kept out of
  shipped scenes and out of captures used for review.
