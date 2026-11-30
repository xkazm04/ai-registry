---
layer: application
type: application
subject: machine-builder-kit
technique: procedural-part-vocabulary
stack: gdscript
status: forged
verified_on: 2026-11-30
verified_against: gdscript@4.7
---

# A part kit built from a spec table, refused on unknown params, named by its build hash

Read against a fixed-step game engine whose game packages are written by LLM builders
(`third-life`), at `e80533f4` on the checkout's branch `fix/test-temp-cleanup`; the
repository's `main` (`2689d4cb`) is a separate line of history and was not the tree these
anchors were resolved against. The engine version is witnessed by
`engine/project.godot:11 "config/features=PackedStringArray("` (the next token is 4.7). The kit
is the static class `TLKit` in `engine/kits/`.

## The founding rule and why it was taken

The contract states the vocabulary's whole premise in one line:
`contracts/KIT-RIG-STYLE.md:9 "Everything is generated from GDScript at load time. No Blender, no imported asset, no hand-made file."`
The project's own evidence for it is a builder run, not a taste:
`docs/PLAYER-CONTENT-IDEAS.md:8 "the quality came from the engine (kit, style, seeds), not from the model"`.
That sentence is the subject's thesis observed in the field; it is why the kit, not the
model, is treated as the quality floor.

## Confirmed: the spec table is data both the builder and the validator read

- The table is one dictionary, one row per kind:
  `engine/kits/tl_kit.gd:16 "Compact spec table. kind -> [doc, material id, fracturable, {param: [type, default, min, max, doc]}]"`.
  Every row carries a doc sentence per parameter, so `TLKit.spec(kind)` is the builder's
  documentation and the validator's input at once.
- Unknown parameters are errors, by contract and in code:
  `contracts/KIT-RIG-STYLE.md:26 "unknown params are errors"` and
  `engine/kits/tl_kit.gd:155 "unknown param '%s' (params: %s)"` — the message lists the legal
  names, which is what a builder needs to correct itself in one round.
- The one escape for annotations: `engine/kits/tl_kit.gd:152 "n.begins_with("` skips keys
  that start with an underscore, the same comment convention the layout schema uses.
- A palette-key parameter is checked against the look authority, not a copy of its keys:
  `engine/kits/tl_kit.gd:173 "not TLStyle.has_key(String(v))"`.
- Build refuses what validate refuses:
  `engine/kits/tl_kit.gd:313 "var errs: PackedStringArray = validate(kind, params)"`, and
  returns nothing on error (`engine/kits/tl_kit.gd:7 "null + push_error when the params are invalid"`).
- No position parameter: `engine/kits/KIT.md:16 "A part has no position param"`.
- Variation comes only from the seed:
  `contracts/KIT-RIG-STYLE.md:43 "they never call global random functions"`.

## Confirmed: the output hash is the identity, and it is proved by building twice

- The contract: `contracts/KIT-RIG-STYLE.md:42 "Same kind and params give a byte-identical mesh"`.
- The hash walks the built tree:
  `engine/kits/tl_kit.gd:326 "Identity of a built part or rig: every mesh (content hash from the generator's arrays), every transform, every"`,
  folding each mesh's generator hash (`engine/kits/KIT.md:30 "SHA-1 of the generated vertex data"`),
  every transform, every collision shape and every engine tag, including the material tag —
  but never a material property, which is what lets the simulation retune a material without
  moving a part hash.
- Determinism is measured, not asserted: the inventory scan builds each kind twice
  (`engine/tools/assets/scan_kit.gd:17 "var a: Node3D = TLKit.build(kind, {})"`) and fails a
  pair that differ (`engine/tools/assets/scan_kit.gd:25 "nondeterministic hash: "`).

## Upward lesson: determinism pays for build-ahead by key

The technique's "build ahead by key" paragraph comes from this tree. Because equal calls
give equal parts, the loader records a package's outermost build calls and builds the same
calls on a worker next time:
`engine/kits/tl_kit.gd:253 "One result serves one call. Same kind and params give the same part."`,
taken at `engine/kits/tl_kit.gd:238 "n = _take_ahead(_key_of(kind, params))"`. Only a
deterministic vocabulary can be served from a cache keyed on its call.

## Upward lesson: the table tells the builder what to reach for

`engine/kits/KIT.md:20 "Look in the table below before you make a box"` maps the shapes
builders hand-make (a floor, a wall, a box, planks, a ball) to the parts that already are
those shapes. It is the briefing face of the bypass count: each bypass row names a primitive,
and this sentence names a part.

## Deviation: a second door that is not a part

`engine/kits/KIT.md:47 "The first imported mesh is"` a file drawn by `TLKitAsset.build(path)`,
used from the simulation side at `engine/kernel/world/terrain/landmarks.gd:26 "TLKitAsset.build(path)"`.
That door has no spec row, no parameter validation and no kit hash; its identity is a file
path and the file's byte hash in the manifest. It is honest that it routes every face through
the look authority, but it sits beside the vocabulary, not inside it, and the founding rule at
`contracts/KIT-RIG-STYLE.md:9 "no imported asset"` was never amended to admit it. The standard stays: admit the
door, amend the contract in the same change, and give the import an entry a builder can
validate against. The manifest side of this deviation is in this subject's process
application.
