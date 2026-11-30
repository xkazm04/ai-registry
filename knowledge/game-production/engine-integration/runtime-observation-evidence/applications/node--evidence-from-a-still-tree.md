---
layer: application
type: application
subject: runtime-observation-evidence
technique: evidence-from-a-still-tree
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# An evidence writer that refuses a moving tree, voids per kind, and guards its own exemption

gtai is a top-down open-city action game on a deterministic native city simulation. Its
evidence writer is one Node script that runs lint, unit tests, scenarios, a parity check,
a render selftest, a release compile and a bench, and writes one record per kind for an
external consumer. Read at gtai `d8628cc7f` on 2026-11-30, and every anchor below was
re-opened at that commit. The Node major is witnessed by `README.md:95` "Node 24 and Python with".
Most of the technique was drawn from this writer. The parts that were not are marked.

## The revision is the full identifier, and the consumer decides staleness

`tools/evidence/run.mjs:103` "const commit = git('rev-parse', 'HEAD');"
`docs/data-contracts.md:27` "`commit` (full HEAD"
`docs/data-contracts.md:31` "differs from HEAD as stale, so commit first, then run the writer."
The same value is spread into every kind's record from one `base` object, so one run
cannot mix revisions.

## Refuse a dirty start; an override says so everywhere

`tools/evidence/run.mjs:10` "A dirty tree is refused (the evidence would describe code that is not HEAD) unless"
`tools/evidence/run.mjs:11` "--allow-dirty, which says so in every summary."
The refusal lists up to twenty offending paths, exits with the usage code, and launches
nothing.

## Stamp at start, re-check after each kind, void with the paths named

Each uncommitted code path is stamped by size and modification time:
`tools/evidence/run.mjs:68` "st.mtimeMs"
and every kind's result passes through the same check as it finishes:
`tools/evidence/run.mjs:99` "const settled = (res, kind) => applyEdits(res, kind, editedSince(start, stampOf(dirtyLines())));"
A kind that finished after an edit is voided with the paths in its record:
`tools/evidence/run.mjs:87` "so it read neither HEAD nor a settled edit"
The incident behind it is in the header:
`tools/evidence/run.mjs:16` "a mid-run edit poisoned the selftest, and it read as a"
A run that dirties the tree itself, through import churn, fails the unit kind:
`tools/evidence/run.mjs:58` "tree changed during run ("
The header, and the void message after it, point at the snapshot alternative:
`tools/evidence/run.mjs:17` "tools/gate/run.mjs runs the same kinds on a snapshot and lets you keep editing."

**Deviation.** A voided kind is carried as a fail
(`tools/evidence/run.mjs:86` "ok: false,"). The record format has only pass and fail
(`docs/data-contracts.md:28` "`status` (`pass`/`fail`)"). Its summary says INVALID, so a
reader can tell, but a count of fails includes observations that were never made. The
technique asks for not-observed with a reason, and fail is only the conservative carrier
while the format has two values.

## A skipped kind is left stale

`tools/evidence/run.mjs:7` "skip a kind (its file is not rewritten, so PoF sees"
`tools/evidence/run.mjs:8` "it stale or absent, never a fake pass"
This is the source of the technique's rule that a skipped kind's previous record stays
untouched.

## The inert set is narrow, named, and guarded by a test that proves it looked

The set is exact locations, not a file type:
`tools/evidence/scope.mjs:8` "const INERT_DIRS = ['docs/', 'evidence/'];"
`tools/evidence/scope.mjs:9` "const INERT_FILES = ['JOURNAL.md', 'REPORT.md', 'ASSETS-REPLIES.md'];"
The header records why root prose is not all inert:
`tools/evidence/scope.mjs:3` "Root *.md is NOT blanket-inert: tools/debt/metrics.mjs reads AGENTS.md and justfile"
The guard scans every evidence kind's tooling for reads of the set, and before asserting
none, it asserts it scanned something:
`tools/evidence/scope.test.mjs:52` "assert.ok(sources.length > 10, `expected the kind tools, got ${sources.length}`);"
`tools/evidence/scope.test.mjs:53` "assert.deepEqual(readersOfInert(sources), []);"
**Upward lesson.** The non-empty-scope assertion is the instrument-proves-input law applied
to the guard itself, and the technique now names it as part of step 6.

## Carrying evidence across inert-only commits was refused

`docs/decisions.md:1022` "Carrying envelopes across inert-only commits was rejected for now (it changes what commit means to PoF)"
**Upward lesson.** The technique's rule against silently carrying evidence forward comes
from this decision. The draft had not considered it.
