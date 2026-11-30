---
layer: technique
type: technique
subject: gameplay-runtime-patterns
technique: closed-schema-for-generated-content
status: forged
laws: [declaring-an-input-is-not-consuming-it, unmeasured-is-not-a-pass]
shared_with: []
use_when: [a machine builder writes content files that one runtime reads, deciding whether a reader should reject or ignore an unknown key, a generated content file validated but the game did not do what it said, choosing between null, zero and an omitted key for a value that is not set]
---

# Closed schema for generated content

The named concern: content that a machine writes — an automated builder, a generator, a
language model authoring a level or a game description — and that exactly one runtime reads.
That runtime owns the version gate, and the writer is produced against it. Three rules govern
that seam:

1. **Unknown keys are errors.**
2. **An absent value is an omitted key**, never null, and never zero meaning "not set".
3. **Anything a game may have more than one of is a list**, from the first version.

Each one removes a way for generated content to under-deliver while still loading.

## Why the general web rule does not apply here

The robustness rule that readers must ignore keys they do not know is right for an open
ecosystem. There, many independent writers and readers run different versions on release
schedules nobody controls, and ignoring the unknown is what lets a newer writer talk to an
older reader.

None of that holds at this seam. There is one reader. The writer is generated against that
reader's current version and iterates against its error messages within the same session. An
ignored key is an instruction the author believes it gave and the runtime silently dropped.
A machine author misspells a key, invents a plausible one, or puts a real one at the wrong
nesting level, and in each case the file looks configured. A tolerant reader turns all three
into content that loads, runs and lacks what was asked for. That is the commonest way a
generated layout under-delivers without failing. A field the writer filled and no reader
consults is a declared input nobody consumes, and the closed schema reports it at the moment
it is declared.

The error is written for an author that will correct itself. It names the file, the key and
the line, and states the rule ("unknown keys are errors") so the author learns the contract
and does not just fix one key.

## One representation of "not set"

A value that is not set is an omitted key. Null adds another state that every reader has to
handle, and in practice some readers treat null as zero. Zero as "not set" collides with a
real zero: no gravity, no lives, a free item. A reader that meets a null fails, naming the
rule. A default is applied only to an omitted key, lives only in the reader, and is
documented beside the key. The writer never writes the default, because a written default
becomes a second authority that drifts from the reader's.

This is the same discipline as refusing to let an unmeasured quantity stand in as a neutral
number. "This game has no timer" and "nobody said whether this game has a timer" have to be
different states. In the file they are an omitted key and an explicit value.

## Lists, not singletons

The first schema for a generated place usually has one arena, one house, one wall length,
because the first example had one. The second request needs two. A singleton that later
becomes a list is a breaking change for every writer and every stored file. A list holding
one item is free. Anything a game might plausibly have more than one of — venues, spawn
points, rules, cameras, teams — is a list from the first version. Each list states whether
its items are ordered or unique by an id, so that a writer cannot depend on an order the
reader does not promise.

## The reader owns the version gate

Content declares the interface version it was built against. The reader declares the version
it offers. Content runs when the major versions match and its minor version is not greater
than the reader's. Otherwise the content is refused, with the reason. Because the reader owns
the gate, closing the schema costs nothing: a new key is added to the reader first, the minor
version goes up, and writers are regenerated against the new version.

## When to open the schema

The rule inverts when the writer is the authority and the readers are many, at other
versions, or outside your release. Run reports, telemetry and logs are the usual cases: a
runtime writes them, and tools that ship on their own schedule read them. A reader there that
rejects unknown keys turns every addition by the writer into an outage of the reader.

The disciplined opening is narrow. Top-level keys stay fixed, so a reader can still tell a
malformed document from a newer one. A named extension slot, such as a map of metrics or an
open set of check identifiers, is additive. Readers ignore unknown entries inside that slot
and nowhere else.

To decide which side of the line a seam is on, ask: **who is regenerated when the schema
changes?** If it is the writer, close the schema. If the readers cannot be updated in
lockstep with the writer, open one named slot.

## Procedure

1. Name the one reader and the writers. Confirm that the writers are produced against the
   reader's version.
2. Declare every key with its type, whether it is required, its legal values and its unit.
   Reject unknown keys, nulls, wrong types and duplicate list items, each with file, line
   and the rule's name.
3. Make every countable thing a list, and state its ordering.
4. Put the version gate in the reader and refuse incompatible content with the reason.
5. Where the same file family also flows outward to independent readers, open one named
   extension slot and keep the top level closed.
6. Plant one fault of each kind (an unknown key, a null, a singleton where a list belongs)
   and confirm each is refused. A validator nobody has seen fail is unmeasured.

## Decision rules

- **When the writer is generated against this reader, an unknown key is an error**, because
  an ignored key is a silent under-delivery.
- **When a value is not set, omit the key.** Never write null, never write zero, and never
  write the reader's default.
- **When a second instance of something is conceivable, make it a list now.**
- **When independent readers consume the file, open one named slot**, not the whole
  document.
- **When the schema validates, do not call the content correct.** A schema cannot see a
  light in front of the camera or a goal placed out of reach. Validation is necessary and not
  sufficient.

## When not to use this

- **For an open format with independent writers.** The robustness rule exists for that
  case, and a closed reader there breaks every writer it did not anticipate.
- **For a stored save the next build must read.** The writer is an older build, so the
  reader migrates known old keys. It still rejects keys from a future version, through the
  version gate.
- **For hand-written configuration that nobody regenerates and that has no error loop.** A
  closed schema is still better, but its errors need a human-readable path to a fix, and the
  author may be someone who cannot edit the reader.
