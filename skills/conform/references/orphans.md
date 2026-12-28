# Orphans: verdicts whose context left the map

Read this when `.ai/registry-map.json` has entries in `orphans[]` for a subject or files you are
judging. When a context leaves the context map, its verdicts are kept there as
`{ context, name, group, paths, subjects: [<pairs>] }`. Each one is a decision for a reader.

**Find where the code went by the files the orphan's own `evidence` cites.** Do not use its
`paths` list: that is a sample of twelve, and it can disagree with the evidence.

- **Adopt** when that code now lives under another context. Move the pair into that context's
  `subjects[]` with `source: "conform"` and `adoptedFrom: "<orphan key>"`, and remove it from
  `orphans[]`. If the subject's rules have changed since the verdict, judge it again in this run.
  If you cannot, leave the orphan where it is and name the target in the report: moving an
  unchecked verdict stamps a claim about a document nobody read.
- **Leave** when nothing governs that code now, or you cannot tell. The generator keeps orphans
  across rebuilds. An undecided orphan costs a glance; a deleted one costs the verdict. **Never
  delete one by hand.**

**Never copy an orphan's `digest`.** It dates from the build that orphaned the pair, and the
registry may have moved past it. Take the digest and the revision from the registry's index.

**When the target context already has a verdict on the same subject, the two may disagree.**
Judge the pair again and say which one was right. Do not trust the one that survived: a merge can
keep the flattering verdict and orphan the true one.

Adopting writes the map directly, so do it only as the single writer, with no merge running.
