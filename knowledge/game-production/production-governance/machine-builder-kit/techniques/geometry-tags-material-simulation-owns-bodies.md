---
layer: technique
type: technique
subject: machine-builder-kit
technique: geometry-tags-material-simulation-owns-bodies
status: forged
laws: [one-authority-per-quantity]
shared_with: []
use_when: [deciding where friction bounce and contact sound live for kit geometry, a part or a builder package creates its own physics body, retuning a material forces geometry to be rebuilt]
---

# Geometry tags the material; the simulation owns the bodies

A part says what each collision shape is made of by tagging it with a material id from a
closed list. One table, owned by the simulation, turns that id into density, friction,
restitution, hardness, flammability, contact sounds and what the material breaks into. Only
the simulation creates simulated bodies. Geometry never carries a physical property and never
instantiates a body.

## Why the split

Two failures recur when parts carry their own physics. The first is drift: every part made of
wood holds its own idea of wood, and a builder tuning one crate makes it skid differently from
the planks beside it. The second is double ownership of bodies: a convenient part that spawns
its own moving body escapes the simulation's ordering, its state hash, its fracture and its
contact routing, and nobody notices until a replay diverges at that part. A material id and a
simulation-owned table solve both: there is exactly one wood, and there is exactly one place
that makes things move — [`one authority per quantity`](../../../_laws.md#one-authority-per-quantity)
for matter and for motion.

## Procedure

1. **Fix the material id list in the contract both sides read.** It is the key set of the
   simulation's table, written down once, so the vocabulary and the simulation agree without
   importing each other.
2. **Tag every collision shape.** A static part returns static collision with a material tag
   per body; one part may carry several bodies with different tags (a floor of ice inside an
   apron of concrete).
3. **Pairwise behaviour lives beside the table.** Where two materials meeting behave unlike
   either alone, a pairwise override table owned by the same authority holds it, not the
   parts.
4. **A part the game moves ships data, not a body.** It carries a shape, a shape offset, a
   material id and a mass hint and is marked dynamic; the simulation reads those and creates
   the body.
5. **A fracturable part ships its pieces as data.** An intact child and a hidden set of
   pieces, each with its shape, tag and mass hint. The simulation's fracture primitive hides
   the intact child, makes the pieces into bodies, and settles them when they sleep.
6. **A shape no part covers goes through the simulation too.** The simulation offers one call
   that makes a body from a shape, dimensions and a material id; it also gives that body the
   look authority's material, so a builder never needs to create either by hand.

## Decision rules

- **When a builder wants a material the list lacks, extend the table; never add a per-part
  override.** An override on one part is a second authority on what that material is.
- **Retuning a material must move no part hash.** The part's identity contains the id, never
  the property, so a tuning pass is a table edit, reviewed once, effective everywhere. If a
  tuning change moves a part hash, a property has leaked into geometry.
- **When geometry and the table disagree, the table wins and the geometry is wrong.** A part
  that hard-codes a friction value is a defect even when the value happens to match.
- **Count body creation outside the simulation.** A builder package that instantiates a body
  directly is a counted bypass, reported beside its uses of the simulation's body calls.

## When not to use this

- **Purely visual scenery with no contact.** A distant backdrop needs no tag; tagging it
  invites someone to collide with it later.
- **A simulation whose material model is per-object by design.** Some genres tune each object
  individually as content (a hand-tuned pinball table). There the object is the authority and
  a shared table is the wrong abstraction.
- **Prototypes with one material.** A single default is fine until a second material
  appears; introduce the table at the second, not the fifteenth.
