---
layer: technique
type: technique
subject: machine-builder-kit
technique: constructed-entries-share-the-asset-manifest
status: forged
laws: [a-verdict-is-bound-to-its-content, an-instrument-proves-it-had-input]
shared_with: []
use_when: [the first foreign file is about to enter an engine whose parts are all constructed, deciding how constructed parts and imported files are inventoried, foreign art may be sitting outside the asset directory]
---

# Constructed entries share the asset manifest

Constructed parts are registered in the same manifest as foreign files. A constructed entry's
identity is its generator-output hash, verified by a scan that builds each part twice; a
foreign entry's identity is the hash of its bytes, with its licence and the provenance of the
tool or model that made it. Every owner directory is closed: a file the manifest does not list
fails. Scene and resource formats that can embed code count as code and never enter an asset
directory.

## Why one manifest

An engine whose parts are all constructed tends to have no asset inventory at all, because
there are no files to list. The first foreign file then arrives into a vacuum: it gets its own
list, its own budget, its own review, and from that day the engine has two answers to what its
assets are. A single manifest, written from the first file, keeps one census, one budget table
per tier and kind, and one check that both kinds pass.

## Procedure

1. **One entry shape for both.** Namespaced id, kind, source (constructed, imported or
   generated), origin, hash, bytes, triangles or pixels, licence, provenance, owner, tier.
2. **Constructed entries are rebuilt, not trusted.** The scan builds every part twice from its
   defaults, fails any part whose two hashes differ, and writes sorted, byte-identical output.
   The stored hash is the vocabulary's own identity hash, so the manifest and the determinism
   tests compare the same thing; a verdict about a part binds to that hash
   ([`a verdict is bound to its content`](../../../_laws.md#a-verdict-is-bound-to-its-content)).
3. **Foreign entries carry their bytes' hash and their provenance.** A file made by a model
   carries the model and the prompt's hash; a file made by a script in a content tool carries
   the tool and the script. Pixel dimensions are checked against the file's header.
4. **Owner directories are closed.** Each owner (the engine, each package) has one directory;
   a file there that the manifest does not list is a failure, not a warning.
5. **Code-capable formats are code.** Executables, scripts, and scene or resource formats that
   can embed scripts are refused in any asset directory, by extension and by magic bytes, and
   symbolic links are refused.
6. **The check reports what it examined.** Registered entries, files found in owner
   directories, and parts rebuilt, printed beside the verdict
   ([`an instrument proves it had input`](../../../_laws.md#an-instrument-proves-it-had-input)).

## The scope trap

A closed directory proves that nothing unlisted lives *in that directory*. It proves nothing
about a foreign mesh, a baked scene or a texture that was put somewhere else — beside the rig
code that uses it, say. Any check scoped by location is bypassed by location, and a team under
deadline puts the file where the check does not look without meaning to.

So the census runs the other way as well: walk the whole tree for files of foreign kinds, by
extension and by magic bytes, and require each one either to be listed in the manifest or to
sit on an explicit, reviewed exception list with a reason. The asset directory is where foreign
files *should* live; the tree-wide census is what proves they do.

## Decision rules

- **When the founding contract forbids foreign files and the first one is admitted, amend the
  contract in the same change.** Builders are briefed from the contract and reviewers read the
  manifest; a contract that still says never while the manifest lists an import is two sibling
  artifacts in contradiction.
- **When a foreign file has a constructed equivalent, prefer the constructed one.** An import is
  justified by a shape the vocabulary cannot express, and the entry should say which.
- **When a foreign mesh is admitted, it is drawn through the look authority,** never with its
  own materials.
- **Budgets derive from measurement where measurement exists.** The constructed limit is the
  largest measured part plus a stated margin; numbers for kinds with no real imports yet are
  marked as policy, not as measured.

## When not to use this

- **Projects that are all foreign files.** A conventional art pipeline already has an asset
  database; adding constructed entries to it is the subject of this technique only when
  constructed parts exist.
- **Throwaway prototypes.** A manifest before the first ship candidate is ceremony, provided
  the first foreign file triggers it.
- **Runtime-generated content that is never stored.** A part built per session and discarded
  has its identity in its generator and parameters, not in an inventory.
