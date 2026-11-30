---
layer: technique
type: technique
subject: machine-builder-kit
technique: procedural-part-vocabulary
status: forged
laws: [declaring-an-input-is-not-consuming-it, a-verdict-is-bound-to-its-content]
shared_with: []
use_when: [deciding what a part is in an engine that machine builders compose from, builders pass parameters a part silently ignores, a part's identity must survive a generator change]
---

# Procedural part vocabulary

Every part a builder may place is built at load time by the engine's own generator from a
kind, a parameter set and, where the part varies, a seed. A spec table declares each kind's
parameters; a validator enforces the table; the same kind and parameters always give a
byte-identical result, so the hash of the generator's output is the part's identity. No
part is a hand-made file.

## The spec table

One row per kind, kept as data the builder can read and the validator reads too:

| Field | Meaning |
| --- | --- |
| kind | the part's name, a stable word a builder can type |
| doc | one sentence: what it is and what it is for |
| material id | the default collision tag (see the material technique of this subject) |
| fractures | whether the part ships pre-broken pieces |
| params | per parameter: type, default, range or options, one sentence of meaning |

Parameter types stay few and checkable: number with a range, whole number, flag, choice
from a list, palette key, list of points with a least count. A palette-key type is checked
against the look authority, not against a copy of its keys.

The table is the builder's documentation. A builder told "use the part table" and handed a
listing of kinds, docs and parameter tables is briefed from the same source the validator
enforces, which is the only way the brief and the check stay in agreement.

## Procedure

1. **Validate before building.** The validator returns readable errors, one per problem,
   and an empty list when valid. Build refuses invalid parameters, reports why, and returns
   nothing rather than a best guess.
2. **Unknown parameters are errors.** A builder that writes a plausible invented parameter
   must be told so at once. Dropping it silently leaves a part that ignores the builder and a
   builder that believes the part obeyed — the case
   [`declaring an input is not consuming it`](../../../_laws.md#declaring-an-input-is-not-consuming-it)
   names. Reserve one visible escape for annotations (a
   comment prefix) so the strictness does not push builders into stripping notes.
3. **Variation comes only from the seed.** A part never calls a global random source and
   never reads a clock. Its generator draws from a seeded stream it owns.
4. **Hash the generator's output.** Walk the built part in tree order and fold in every
   mesh's content hash taken from the generator's own arrays, every transform, every
   collision shape and every engine tag. That string is the identity.
5. **Prove determinism by building twice.** An inventory scan builds every kind twice from
   defaults and fails on any pair whose hashes differ. A claim of determinism no run has
   compared is an anecdote.
6. **A part has no position parameter.** Placement belongs to whoever places it; a part with
   its own position cannot be reused or cached by key.

## What the hash buys

- **Visible generator changes.** Editing a generator moves the hash of exactly the parts it
  builds. Review sees which parts changed without rendering anything.
- **Build ahead by key.** Because equal calls give equal parts, the engine can record the
  calls a builder's package makes, build the same calls ahead on a worker the next time, and
  serve each request by its key. A vocabulary that is not deterministic cannot be cached
  this way.
- **Verdicts that know what they judged.** A review of a part, a budget measurement, a
  triangle count, binds to the hash. When the hash moves, the verdict is evidence about the
  previous part ([`a verdict is bound to its content`](../../../_laws.md#a-verdict-is-bound-to-its-content)).

## Decision rules

- **When a builder needs a shape no part gives, add a part; do not open a raw-geometry
  door.** Adding a row and a generator branch is cheap; every builder after that uses it.
  Where a raw door must exist, route it through the same look and body authorities and count
  its use.
- **When two parts differ by one parameter, they are one kind.** Kinds multiply into a
  vocabulary nobody can search; parameters keep the word list short enough to brief.
- **When a parameter is added, its default reproduces the old part.** Otherwise every
  existing part's hash moves for a change that was meant to be additive.
- **When validation and build disagree, build is wrong.** The validator is the contract;
  build must refuse what the validator refuses, so a builder never sees a part the check
  would have rejected.

## When not to use this

- **Hero assets with authored silhouettes.** A character's face or a landmark whose identity
  is hand-made art does not reduce to a parameter table without losing what made it worth
  having. Admit it as a foreign file under the shared manifest instead.
- **Volumes of organic detail a function cannot express cheaply.** Where a generator would be
  a thousand lines to approximate a scanned surface, the function is the wrong unit.
- **Content authored by skilled humans in their own tools.** The parameter table is a cage
  around their judgement and buys nothing a file and a review would not.
