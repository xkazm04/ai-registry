---
layer: application
type: application
subject: ship-pipeline-gating
technique: shipped-media-provenance-ledger
stack: process
status: forged
verified_on: 2026-11-30
---

# A complete schema, a half-reviewed log, and a coverage check still owed

gtai is a top-down open-city action game whose character, city, vehicle and weapon art is
largely generated and then packed by scripts. It is built for a storefront that asks about
generative content. Read at gtai `d8628cc7f` on 2026-11-30, and every anchor below was
re-opened at that commit. This is a process application: the realization is a standard, a
line schema and an append-only log. The counts below come from parsing that log and hashing
the tracked media files at that commit, not from the tree's own summaries.

## Conforms: the line schema, append-only corrections, masters behind a manifest

The standard names every field the technique asks for:
`STANDARDS.md:684` "one line per asset: `{file, sha256, tool, model, date, prompt_ref, references, seed, human_edits, accepted_by, ships_in}`"
Corrections are new lines:
`steam/ai-provenance/README.md:4` "Append only; a correction is a new line for the same `file` with a later `date`."
Human-made files get their own kind of line:
`steam/ai-provenance/README.md:20` "A purely human-made file gets a line with"
Masters stay out of version control behind per-set manifests
(`art_src/MASTERS.md:3` "Raw generations, layered files, contact sheets and `work/` folders never enter git."),
and the human-authored layer is recorded for the ownership question
(`docs/provenance.md:11` "Pure AI output may not be copyrightable: record the human-authored layer in `human_edits` (LEG-11).").
The disclosure is meant to be derived from the log
(`docs/provenance.md:9` "The disclosure text for the store (REL M16) is drafted from this log in").
The log is used heavily. The month's file holds 2,936 lines for 2,109 distinct files, and
827 of those lines are corrections to a file already recorded.

## Deviation: the coverage check is a TODO

The standard says a check exists:
`STANDARDS.md:684` "CI checks that every shipped image and audio file has a provenance line or a `human:` line."
The log's own readme says it does not yet:
`steam/ai-provenance/README.md:20` "CI (TODO, the"
`steam/ai-provenance/README.md:21` "lint job) checks that every shipped image and audio file has a line."
Measured by hand at this commit: of 2,323 tracked image and audio files under the game
folder, 349 have no line. Nine are a test add-on's icons that probably never ship. Sixteen
are test goldens. The other 324 are game art, the largest groups being weapons (101) and
the prologue (66). Of the 1,974 files that do have a line, 224 have a latest line whose hash
does not match the committed file. A sampled one, a police head, was recorded on
2026-11-04 and committed again on 2026-11-05, so its line is stale. Four more have a latest
line with no hash field at all; it was written in a different shape that carries a prompt
hash and a round number instead. Another 65 recorded files no longer exist in the tree. None of this is visible from the log,
because nothing enumerates what ships and compares. The technique calls the ledger a claim,
not a verdict, until that check runs. The enumeration should start from the export's
include filters, because the source tree contains the test goldens and add-on icons above,
and they would make a coverage count from the tree wrong.

## Deviation: about half the files are accepted by an agent, pending review

Counting the latest line per file, 1,054 of 2,109 files are accepted by an automated lane
whose own acceptance string says the owner has not reviewed them, for example
`steam/ai-provenance/2026-11.jsonl:1` "agent:f08-lane-b (owner review pending)".
Across all lines it is 1,620 of 2,936. Two files are accepted by the owner by name. The rest
are accepted by named agent, director or lane identities. The schema has one free-text
`accepted_by` field, so *pending review* is a substring, not a state. A release report
cannot count it without parsing prose. The technique asks for person, agent-pending and
human-made as three counts.

## Deviation: the disclosure the log should feed is empty

The pointer names a file that is not in the tree:
`docs/provenance.md:10` "`steam/content/ai-disclosure.md`."
The disclosure sheet that does exist has its generative-content section headed but blank:
`steam/content/disclosure-sheet.md:14` "## Generative AI: pre-generated content (LEG-07)"
`steam/content/disclosure-sheet.md:4` "this sheet. Build: TODO."
Before release, both should be derived from the log by one function, so the answer to the
survey and the log cannot disagree.
