---
layer: technique
type: technique
subject: deterministic-simulation-authority
technique: snapshot-saves-that-survive-a-changing-game
status: forged
laws: [a-verdict-is-bound-to-its-content]
shared_with: []
use_when: [saves must load after content is added, removed or renamed, or after extensions come and go, a seed-and-tape save cannot survive the next rules change and a snapshot must, designing the record layout and the old-save tests of a long-lived save format]
---

# Snapshot saves that survive a changing game

The named concern: a save that must outlive the code that wrote it. A seed-and-tape save is a
program for one version of the rules, and a rules change turns it into a refusal. A game that
ships content updates, renames things, retires things and lets players add and remove
extensions needs saves that a newer build can still read. That means a snapshot of the state,
written so that a reader which no longer knows part of it can still cross it.

The defect this prevents comes in two forms. One is the save that breaks when one record type
changes shape, because the reader loses its place and every byte after it is read as something
else. The other is the save that loads "successfully" with silently wrong content, because a
numeric id that meant one thing when written means another thing now.

## The record rules

1. **Every region and every record carries its length.** A reader that does not recognise a
   record, or whose code for it is gone, skips it by its length and keeps its place. A reader
   that does recognise it checks that it consumed exactly the declared length. A mismatch is a
   reader-writer disagreement, and it is reported at that record with its name, not discovered
   later as garbage in an unrelated system.
2. **Every record carries its own revision under the file version.** The file version says how
   the container is laid out. The record revision says which field list this record was written
   with. Records change at different rates, and a file-wide version that bumps for every record
   change forces every reader to know every other record's history.
3. **Content is referenced by name through a per-save table.** The save writes a table of the
   content names it uses, per content kind, and the records refer to positions in that table.
   On load the table is remapped to the running build's ids. Runtime ids are an accident of
   load order and are never written as identity.
4. **Renames go through an alias map; unknown names get a declared default.** A renamed item is
   found through an old-name to new-name map that is kept as long as old saves are supported.
   A name that resolves to nothing, because content was retired or an extension is missing,
   maps to a default the game declares per content kind, never to whatever happens to sit at
   that id now.
5. **A persisted enumeration is never reordered.** Its ordinal is on disk. New members go at
   the end; a retired member keeps its slot under a name that marks it unused.
6. **Readers are generated from committed field lists, one per revision.** When a record's
   fields change, the build writes a new field-list snapshot and commits it beside the old ones.
   The writer always uses the newest. The reader has one branch per revision, and for a field
   that no longer exists it reads the value and discards it, so the stream stays aligned. A
   revision the reader has no branch for is an error with the record kind and revision in it.
7. **Every save is stamped with the build that produced it.** The stamp is what turns an
   unreadable save into "made by a newer build" rather than "corrupt", and it is what lets a
   later build single out saves from a known-bad range.
8. **Old-build save fixtures are loaded in continuous integration.** A save from each shipped
   format generation is committed and loaded on every change, and the test asserts what was in
   it, not only that the load returned.

## Decision rules

- **When a loaded value exceeds what the current content allows**, clamp it to the current
  bound on load. A save written before a balance change carries the old maximum; the game's
  rules today are the authority, and the save is evidence of the past
  ([L6](../../../_laws.md#a-verdict-is-bound-to-its-content)).
- **When unknown content is replaced by the default**, decide whether the next save keeps the
  original name. A placeholder that carries the unresolved name lets a player remove an
  extension, play, restore it and get the content back. Writing the default over it makes the
  loss permanent on the first save after the missing load. Choose deliberately and say which.
- **When content can be removed at run time**, the name table must be written from each item's
  own id, or the run-time list must be checked to be dense before a save is written. A name
  table written by list position and records written by id disagree the moment something is
  removed from the middle.
- **When a record is retired entirely**, keep its reader only if old saves must still recover
  its data. Otherwise the length prefix already lets a reader skip it, and no code is needed.
- **When the format version is newer than the reader knows**, refuse with the stamped build in
  the message. Do not attempt a partial read of a container whose layout is unknown.
- **When a migration needs to act on saves from a range of builds**, select them by the stamp
  and quarantine rather than delete: a wrong range costs a fix, not a player's save.

## How it composes with the tape

A snapshot and a tape are not rivals. A checkpoint may carry both: the snapshot for loading
after a rules change, the seed, tape and digest for proving the state when the rules are the
same. On the producing build, load from the snapshot, replay the tape's tail and compare the
digest, and a mismatch is a real defect in the snapshot writer. On another build, the snapshot
is the only thing that loads and the digest comparison is skipped and reported as skipped,
never as passed. The snapshot also serves as the tape's acceleration when re-simulation
outgrows the load budget.

## When not to use it

- **A seed-and-tape save whose content references are only input integers.** If the tape holds
  button states and analog values and no content identity, a rules change is a refusal, not a
  migration. A build stamp alone suffices to make the refusal honest.
- **Saves that never outlive one build**, such as a quick-resume slot cleared on update.
- **A game whose content never changes after release and has no extensions.** The rules still
  cost little at the start, but the name table and the per-record revision are what a later
  update will wish it had. Reserve the revision field even when it is constant.

## What the naive format gets wrong

- **It writes runtime ids**, and an update that adds one item at the front shifts every id
  after it.
- **It retrofits a version into a spare bit** of an existing field because no revision was
  reserved, and every reader afterwards carries both layouts.
- **It skips a record it cannot read without a length**, so it cannot skip it at all.
- **It tests old saves by loading them and checking nothing**, so a load that silently turned
  half the world into the default content passes.
