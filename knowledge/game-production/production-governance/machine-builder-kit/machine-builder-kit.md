---
layer: golden-path
type: golden-path
subject: machine-builder-kit
status: forged
use_when: [designing the engine surface that LLM builders will author content against, builder-made games look inconsistent or keep re-making boxes lights and bodies by hand, deciding whether a builder may import or hand-make an asset, measuring whether builders are using the engine or working around it]
techniques:
  - procedural-part-vocabulary
  - geometry-tags-material-simulation-owns-bodies
  - visual-only-rig-ticked-by-frame
  - one-look-authority
  - counted-bypass-as-drift-figure
  - closed-vocabulary-module-wall
  - constructed-entries-share-the-asset-manifest
---

# Machine-builder kit

A machine-builder kit is the vocabulary an engine exposes when the people authoring its
content are not artists and not engine programmers but machine builders: language-model
agents that write code against the engine, one package at a time, from a brief. A builder
of that kind can write a hundred lines of plausible geometry code in seconds; it cannot look
at the result, it does not remember what the last builder chose, and it will make a box by
hand rather than search for the part that already is one. Whatever the engine leaves open,
builders fill in, each a little differently, and the game that comes out looks and behaves
like a committee of strangers.

The practitioner reading is that under machine authorship **the quality comes from the
vocabulary, not from the model**. A builder that composes a venue from a closed set of
validated parts, under one look, on bodies the simulation owns, produces work at the
vocabulary's floor every time. A builder that is free to hand-make produces work at its own
floor, which varies by run. The engine's job therefore moves: it is no longer a toolbox a
skilled hand reaches into, it is a language whose every word was decided once, built by
code, checked by code and named by a hash.

The boundary is deliberately narrow. Which producer is allowed to supply which asset class,
and the origin fields a generated file must carry, belong to the gating of generative
artifacts. How a builder is briefed, and how the vocabulary's spec reaches its prompt,
belongs to production prompt architecture. Meshes and textures produced by a generative
model, and their budgets, belong to asset production. This subject owns the vocabulary
itself: its words, its authorities, its wall, its inventory and the figure that tells you
whether builders are speaking it.

## A part is a function, and its output hash is its name

The first decision is what a part *is*. The naive answer is a file someone made. Under
machine authorship the better answer is a function: a kind, a typed parameter table, and a
seed where the part has variation, built at load time by the engine's own generator
(procedural-part-vocabulary). Three properties follow, and each is load-bearing.

The parameter table is the contract a builder reads and the validator enforces. Every
parameter has a type, a default, a range or an option list and a sentence of meaning, and a
parameter the table does not name is an **error**, never ignored. A builder that writes a
plausible but invented parameter otherwise receives a part that silently disregards it,
and from the builder's side the part looks configured. This is
[`declaring an input is not consuming it`](../../_laws.md#declaring-an-input-is-not-consuming-it)
at the vocabulary's front door.

Same kind and parameters give a byte-identical result, so the **hash of the generator's
output is the part's identity**. Determinism is proved by building twice and comparing, not
asserted. Identity by output hash buys three things a file path never did: a change to a
generator is visible as a changed hash in every part it touches; a recorded build can be
replayed and served ahead of time by key; and a verdict about a part binds to the hash it
saw, the way [`a verdict is bound to its content`](../../_laws.md#a-verdict-is-bound-to-its-content)
asks.

## Geometry says what it is made of; the simulation says what that means

A part carries collision shapes, and a collision shape needs friction, bounce, density, a
contact sound and a way of breaking. The tempting design puts those numbers on the part. Then
fourteen parts made of wood carry fourteen opinions about wood, and retuning ice means
regenerating every frozen surface.

The rule is that **geometry only tags; the simulation owns both the table and the bodies**
(geometry-tags-material-simulation-owns-bodies). A part labels each collision shape with a
material id from a closed list. One table, owned by the simulation, turns the id into
physical and audible behaviour. Only the simulation creates simulated bodies: a part that
moves ships a shape, a mass hint and a material id and no body at all, and a part that
fractures ships its pieces as data for the simulation's fracture primitive. Retuning a
material changes behaviour everywhere at once and moves no part hash, because the id, not
the property, is what the part contains. This is
[`one authority per quantity`](../../_laws.md#one-authority-per-quantity) applied to matter.

## A rig draws; it never owns

Characters and vehicles need skeletons, clips and attachment points, and builders must not
author skeletons. The vocabulary offers a small set of rig families, each **visual only**
(visual-only-rig-ticked-by-frame): the simulation's controller owns the body and parents the
rig under it; the rig exposes the metrics a controller sizes its body from, the clips it can
play, and named sockets other things attach to. A rig that owned its own body would be a
second authority on where a character is.

The rig advances by **tick count, never by a clock**. This inverts the usual rule that
presentation lives on the frame clock, and the inversion is deliberate. Under machine
authorship no human watches each run; the witness is a recorded replay compared against
another. A pose that depends on frame timing makes two replays of the same input disagree
in pixels and in socket positions, and a socket is where a held object, a prop or a camera
attaches. So poses are a pure function of clip and tick, with no residue from the clip
before, and two runs give the same pose. Effects with no game meaning may stay on the clock,
provided they are skipped in headless runs and never enter the simulation's state hash.

## One look, behind one door

Builders are bad at colour, worse at light, and incapable of keeping either consistent across
packages. The look is therefore one authority (one-look-authority): palette, sun, sky, toon
bands, ink and grade live in one style file applied through one shared palette material.
Builders may not create materials, lights or environments. Meshes store a palette *column*
per face, not a colour, so swapping the style file recolours the world as a lookup with no
mesh rebuilt. A body the simulation makes for a shape no part covers gets the same style
material, so no builder ever has a reason to reach for its own.

The same door governs anything admitted from outside. When a foreign mesh is eventually
allowed in, it is not drawn with its own materials: its material names are read as palette
keys and every face is re-emitted through the vocabulary's own emitter. A foreign asset that
keeps its own look is a second authority on what the world looks like.

## The wall keeps the vocabulary portable

Parts, rigs and style form one closed module (closed-vocabulary-module-wall). They reference
nothing outside themselves, they move together, and the simulation and the builder packages
meet them only by name, through duck-typed contracts. The simulation ships stand-ins that
answer the same calls, so it runs and is tested without the vocabulary present. The wall is
enforced by a check at the commit boundary that reads the module's own code, not by a
convention in a document, and the statement of the wall and the check cite one source.

## Constructed and foreign assets share one inventory

Once a single foreign file exists, an engine has two kinds of assets: constructed ones that
are functions, and foreign ones that are bytes. The failure is to give them two inventories.
Instead **constructed entries are registered in the same manifest as foreign files**
(constructed-entries-share-the-asset-manifest): a constructed entry's identity is its
generator-output hash, rebuilt and compared by a scan that builds every part twice; a foreign
entry's identity is the hash of its bytes, plus its licence and provenance. Each owner
directory is closed, so a file the manifest does not list fails, and scene and resource
formats that can embed code count as code. The trap this subject names: a closed directory
proves nothing about a foreign file that was put somewhere else.

## Drift is counted, not policed

The last decision is how to know whether builders are speaking the vocabulary. Refusing every
hand-made body, material or mesh at the gate sounds strict and ends badly: the first
legitimate exception blocks a build, the rule is weakened in a hurry, and the signal is lost.
The practitioner move is to **count every place a builder hand-made what a primitive provides,
report it per built artifact beside the uses of the vocabulary, and never gate on it**
(counted-bypass-as-drift-figure). Each counting rule names the primitive that exists for the
pattern. A row is promoted to an error only when harm is shown, and the promotion is
recorded. A falling use count after a critic's feedback round is how you learn a feedback
loop is teaching builders the wrong thing.

## Where each decision is made

In the order a project meets them: the part vocabulary and its validator come first, because
every other decision tags, draws or counts parts. The material table and body ownership come
with the first collision shape. The look authority comes before the first builder package,
because a material made by hand in package one is copied by analogy into package ten. Rigs
come when anything must move under its own animation. The wall is drawn the day the module is
split from the simulation. The shared manifest is due the day the first foreign file is
proposed, not after. The bypass count runs from the first builder package onward, because
drift is cheapest to see before anyone has decided it is normal.

## Failure modes worth naming

- **The vocabulary as advice.** Parts exist and a document says to use them; nothing counts
  hand-made boxes. Builders comply on the first job and drift by the fifth.
- **Silent parameters.** Unknown parameters are dropped rather than refused. Builders invent
  them, parts ignore them, and every builder believes its venue is configured.
- **The part that owns a body.** One convenient exception, and now two systems create bodies,
  each with its own idea of friction, and fracture works on half of them.
- **A rig on the clock.** Replays drift by a frame in socket positions, held objects jitter in
  review captures, and the comparison that was the only witness reads noise as defect.
- **The second look.** One package ships its own material because the style lacked a key.
  Every later builder that reads that package as an example copies it.
- **A closed directory, an open tree.** The manifest and the hygiene rules hold for the asset
  directory, and an imported figure lands in the rig module where no scan reads. A check
  scoped by location is bypassed by location.
- **A contract that still says never.** The vocabulary admits its first foreign file and the
  founding contract still forbids it. Builders read the contract; reviewers read the
  manifest; the two disagree and neither side sees it.

## When this subject does not apply

When skilled humans author the content in a tool built for them, a closed constructed
vocabulary is a cage around their judgement; give them a look authority and a manifest and
leave the parts to them. When the content is a small fixed set made once, a function per part
costs more than the files. And when a game's identity is hand-made art, the right move is to
keep builders away from content altogether and let them author only rules and wiring against
assets someone else made.
