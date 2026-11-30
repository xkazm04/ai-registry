---
layer: technique
type: technique
subject: runtime-observation-evidence
technique: evidence-from-a-still-tree
status: forged
laws: [a-verdict-is-bound-to-its-content, unmeasured-is-not-a-pass, an-instrument-proves-it-had-input]
shared_with: []
use_when: [a consumer reads evidence as a statement about one commit, an evidence run takes long enough for someone to keep editing, deciding what a skipped evidence kind leaves behind]
---

# Evidence from a still tree

The concern: an evidence run is read as a statement about one exact revision, and the
run itself reads whatever is on disk while it goes. A consumer compares the revision the
evidence names with the revision it is looking at and calls the evidence current or stale.
That comparison is only worth something if the run read the revision it names, all of it,
and nothing else. Three things break that silently: uncommitted changes present when the
run starts, changes made while it runs, and a kind that did not run but left a file
behind that still reads as a result.

The neighbour rule, content-hash-binding in the verdict-integrity subject, binds one
verdict to the payload it graded. This one binds a whole multi-kind evidence run to a
revision and makes sure the revision is what was actually read.

## Procedure

**1. Name the full revision identifier in every record.** Write the complete identifier,
not an abbreviation. The consumer compares strings, and an abbreviated identifier can
match more than one revision as history grows. Record it once per run and stamp the same
value into every kind's record, so one run cannot mix revisions.

**2. Refuse to start on uncommitted code changes.** A dirty tree means the evidence would
describe code that is not the named revision. Refuse with the list of offending paths and
the instruction to commit first. An override may exist for local exploration. When it is
used, every record and every summary says the tree was dirty and how many paths were
uncommitted. An overridden run must never look like a clean one.

**3. Stamp the dirty set at the start and check it after every kind.** Kinds usually run
in sequence and each reads the live tree. Record, at start, each uncommitted path with a
cheap identity (size and modification time, or a hash). After each kind finishes, take the
stamp again. If a code path is new, changed or gone since the start, that kind read neither
the named revision nor a settled edit. Void it and name the changed paths. Kinds that
finished before the change stay valid. Voiding the whole run would throw away good
observations, and voiding none would let one edit spoil a kind that then reads as a
regression.

**4. Void the kind whose own work dirtied the tree.** A run that rewrites files as a side
effect, such as an import step regenerating caches or metadata, has changed the thing it
was measuring. Compare the dirty set before and after that kind. New code paths that it
produced fail that kind and are named.

**5. Leave a skipped kind's previous record untouched.** When a kind is not run, because
the runner lacks a native library, a display or the time, do not write anything for it.
The previous record still names its old revision, so the consumer sees it as stale.
Writing a placeholder pass is a lie. Deleting the file loses the last real observation.
Writing a failure condemns code nobody looked at. Stale is the honest state: unmeasured at
this revision, and visibly so.

**6. Declare an inert path set, and guard it with a test.** Some paths no evidence kind
can read: lane notes, decision logs, previously captured evidence, reports. An edit there
during a run cannot change a result, so the dirty-tree gate and the churn check should
ignore it and only mention it. The declaration is a claim about every kind's reader, so it
is guarded by a test that scans each kind's tooling for reads of the inert set and fails
when one appears. The guard asserts that it scanned a non-empty, plausibly sized set of
files. A guard that found no tools would otherwise pass while proving nothing.

**7. Offer a snapshot path for people who must keep working.** When an operator needs to
keep editing while evidence is gathered, run the same kinds against an exported copy of
the revision rather than the live tree. The live-tree writer refuses and voids. The
snapshot runner lets people keep working. Name the snapshot runner in the refusal message
so the person refused knows where to go.

## Decision rules

- **When a kind is voided, record it as not observed, with the reason.** A tree that moved
  under the observer is a measurement failure, not a content failure. If the record format
  has only pass and fail, carry it as a fail whose reason names the void. Never carry it as
  a pass, and never route it to the code's author as something to fix.
- **When deciding what is inert, prefer narrow over convenient.** A file type that looks
  like prose is not inert if any tool reads it. An instruction file that a metrics tool
  parses, or a readme inside the shipped content tree, is code for this purpose. Name
  inert paths by exact location, not by extension.
- **When a commit touches only inert paths, do not carry the previous evidence forward
  silently.** Carrying it changes what the revision identifier means to every consumer.
  If you want it, change the contract and tell the consumer. Until then the evidence goes
  stale and is re-run.
- **When the override is used, keep it out of anything that gates a merge.** Dirty-tree
  evidence is for the person at the keyboard. A gate that accepts it has accepted an
  observation of a revision that does not exist.
- **When a mid-run edit is detected, name the paths in the record itself**, not only in the
  console. The person reading the record later has to tell an edit-spoiled kind from a
  regression without the console that produced it.

## When not to use

Skip it when every kind already runs against an immutable export of the revision. There
is no live tree to move, and the snapshot is the guarantee. Skip it for a single quick
check that a person reruns on demand and nobody stores. The technique is for evidence that
is written once and read later by something that trusts its revision field.
