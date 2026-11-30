---
layer: application
type: application
subject: machine-builder-kit
technique: constructed-entries-share-the-asset-manifest
stack: process
status: forged
verified_on: 2026-11-30
---

# One manifest for kit parts and foreign files, and the foreign art that sits where it does not look

Read against a fixed-step game engine whose game packages are written by LLM builders
(`third-life`), at `e80533f4` on the checkout's branch `fix/test-temp-cleanup`; the
repository's `main` (`2689d4cb`) is a separate line of history and was not the tree these
anchors were resolved against. This is a contract application: the asset spine is a written
contract (`contracts/ASSETS.md`), a manifest, and a dependency-free checker in the project's
tooling. No runtime version applies.

## Confirmed: the spine was written for the first file, before it arrived

`contracts/ASSETS.md:3 "Today the kit generates everything from GDScript; no imported asset exists"`
— and the same paragraph commits to governing the growth "from the first file". One manifest,
written only by the scan and add commands:
`contracts/ASSETS.md:14 "every registered asset; written only by"`.

## Confirmed: one entry shape, two identities

- Both kinds share one entry: `contracts/ASSETS.md:21 "procedural|imported|generated"`, with
  owner, licence and provenance on every row.
- A constructed part's hash is the kit's own identity hash, chosen deliberately so the
  manifest and the determinism tests compare the same string:
  `contracts/ASSETS.md:25 "because that is the identity the kit already defines and"`. The
  manifest row reads `assets/manifest.json:6 "tlkit:arch_rib"`, zero bytes, its kit hash.
- The scan rebuilds every part twice:
  `contracts/ASSETS.md:70 "built twice from defaults; a non-deterministic part fails the scan"`.
- A foreign entry carries the hash of its bytes, and a model-made one its model and prompt
  hash: `contracts/ASSETS.md:28 "asset (made by a model) must carry"`.
- Budgets are derived where measured and labelled policy where not:
  `contracts/ASSETS.md:64 "the kit_part limit is that plus 25 %"` and
  `contracts/ASSETS.md:65 "is a policy number until real imports exist"`.

## Confirmed: owner directories are closed and code-capable formats are code

- `contracts/ASSETS.md:16 "Nothing else may live there"`.
- `contracts/ASSETS.md:59 "a file in an owner directory that the manifest does not list is a failure."`,
  implemented at `devx/lib/assets/check.mjs:78 "file is not registered in the manifest"`.
- `contracts/ASSETS.md:56 "(scene and resource files can embed scripts)"`, and magic-byte
  sniffing behind harmless extensions at `contracts/ASSETS.md:57 "rejected by magic bytes"`.
- The checker prints what it examined beside the verdict:
  `devx/lib/assets/check.mjs:81 "files in owner dirs, no executable content"`.

## Upward lesson: an import is admitted through the look, not beside it

The first foreign mesh is drawn by re-emitting its faces through the kit's own emitter with
its material names read as palette keys (`engine/kits/KIT.md:49 "in the house look: a material"`).
That became the technique's "drawn through the look authority" rule and the matching section
of this subject's look technique.

## Falsifier 1: the founding contract still says never

The vocabulary's contract forbids exactly what the manifest now lists:
`contracts/KIT-RIG-STYLE.md:9 "No Blender, no imported asset, no hand-made file."` against
`assets/manifest.json:4 "blender-4.2.1:engine/tools/assets/pip_blender.py"` — a mesh built by a
script in a content-creation tool, admitted by a dated decision recorded only in the kit's own
notes (`engine/kits/KIT.md:46 "D2 of 18 Nov 2026"`). The asset contract's opening line, quoted
above, also still says no import exists. Builders are briefed from the contracts; reviewers read
the manifest. Two sibling artifacts contradict a third, which is the technique's decision rule
"amend the contract in the same change" failing in practice. The standard stays.

## Falsifier 2: imported art bypasses every check by where it sits

The engine carries a figure imported from another engine's shipped character:
`engine/rigs/RIGS.md:209 "own skater, not a member of"` the rig families, with
`engine/rigs/RIGS.md:220 "the baked mesh + skeleton, the 202 clips, the clip table"`. Those files
live in the rig module, not in an owner directory, so:

- the hygiene walk never reads them — its scope is the asset root only,
  `devx/lib/assets/check.mjs:68 "const assetsDir = path.join(root,"`;
- the baked scene and the clip resource are formats the contract refuses in any asset
  directory (`contracts/ASSETS.md:56 ".tres .res .scn .pck"`), and they pass because they are not in one;
- none has a manifest row, a licence field or a provenance field. The manifest holds two
  foreign entries, neither for this figure.

A census by tracked path (`git ls-files` for mesh, scene, resource, texture and audio formats
under the engine tree, outside the kit and style modules) found **768** such files at this
commit: 736 audio files in a game core's audio folder, 28 textures, two baked scenes, one
resource and one mesh. The known positive — the figure's baked scene in the rig module — was
in the list. None of the 768 is in the manifest.

This is the scope trap the technique names: a closed directory proves nothing about files put
somewhere else, and here the somewhere else holds two orders of magnitude more foreign files
than the directory does. The fix the technique prescribes is a tree-wide census by kind and
magic bytes, with every hit either registered or on a reviewed exception list with its reason.
Licence and provenance for a figure lifted from another engine's shipped build are exactly the
fields the manifest exists to hold.
