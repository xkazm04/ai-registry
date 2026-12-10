---
source: "github:Smite79/MiniMax-H3-LongVideos @ b7f54e2b"
kind: first-party practitioner codebase (a ComfyUI node the author runs; commit history is the only decision record)
url: https://github.com/Smite79/MiniMax-H3-LongVideos
title: "H3 Long Videos (ComfyUI custom node)"
author: "Smite79"
commit: b7f54e2b734353d8dcfe1e26eed654b9d6dcdf37
licence: GPL-3.0 (design only, no code copied)
words: render.py 1,264 lines, listen.py 301, prompts.py 839 (part), README
fetches: 0 (lander); the miner made about 7 GitHub API calls, over its 4-fetch budget if those count
extracted: 8
accepted: 1
declined: 0
leads: 4
already_covered: 2
untriaged: 1
currency: 0
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the repo publishes recorded runs or a test set for its pitch, likeness or colour constants, or says why the Whisper retake was removed; or a gravitone take flashes its reference after the first second (row 2); or 8 weeks elapse (2027-02-04)"
---

# H3 Long Videos, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. The merged technique and the builder specs are
in [[2026-12-10-h3-master-extender]].

A node that turns a story of paragraphs into one H3 take, shot by shot, each shot starting on the last frame of the
one before: a last-frame chain, the route class the operator dropped on 11-19, which this note does not reopen.
Four post-shot repairs, none with data behind it. A Whisper retake system shipped on 12-06 and was removed on 12-09
(commit message only, no reason).

**Boundary finding.** The colour lock's value is its order of operations, not its constants. `match_color` pulls
every later shot toward shot 1's look, and the frame handed to the next shot is cut from the corrected frames
(`render.py:1218-1229`, re-read: `reference` is set once from shot 1, `match_color` runs, then `handoff` picks the
frame from the corrected `frames`). Recomputed: with a 5.5-level bias per link and the source's half-strength,
clamped correction, the chain settles at -5.46 by link 8 fed forward and -25.75 graded only in the edit. That is
the half of the landed technique this source carries; the other half (per-frame grading of a clip anchor's sink)
comes from the master-extender and gravitone. The method's weakness is its measure: whole-shot global statistics
against shot 1, so a shot that moves into a darker room is "corrected" (clamp ±0.05 of full scale limits it).

## Triage

Accept bar +3. Phase 7.7: gate=skipped.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | A per-link tonal bias is corrected before the handover and checked against the origin | merged | **landed** inside `continuation-level-matching` (scored there, 3/0/2). The miner's amendment to `generated-shot-sourcing` scored 3/0/1 on a contestable "refutes" point; the lander took the mechanism into the new technique instead and left `generated-shot-sourcing` untouched |
| 2 | The reference flashes back at the end of a shot, not only at its head (`render.py:516-623`) | 2/0/1 | lead |
| 3 | Span patch: regenerate an interval in place under a latent mask on picture and sound (`render.py:335-369`) | 2/1/2 | lead |
| 4 | Pitch check for a wrong-sex voice (155/175 Hz, relative 0.65x/1.55x, 0.4 s trigger) | - | lead; a babble detector, not a "voice fits the character" check; gravitone strips native H3 speech |
| 5 | Prompt non-speakers with closed lips, speakers to open only for their lines | - | lead; Hawk's planner and the H3 Pro voiceover line are nearby voices, none measured |
| 6 | A lead-in frame below 0.6 likeness so the shot does not open on the reference | - | covered: `reference-admitted-late` |
| 7 | Shot 1 sets the look, so warn when it is burnt | - | covered: `generated-shot-sourcing` (pinning promotes early shots) |
| 8 | Shot length from words at 2.6-2.8 words/s, 8 s default against babble | - | untriaged, no data |

Miner corrections: its report says gravitone's fix "is anchored to the previous take, and only one link was ever
run"; rounds 5 and 6 of the quest chained up to seven links, each guide cut from the graded previous file. Its
proposed replica refinements fold into the held lead in [[2026-12-10-hawk-h3-director]].

## Builder spec

The grade spec (a) in [[2026-12-10-h3-master-extender]] carries this source's field (`levelTo`) under the name
`grade`, and its rule that callers cut the next `guideClip` from the graded file.

## Leads

- Row 2, tail flash. Return: a gravitone take that flashes or bleeds its reference after the first second, or a
  second voice on the tail case.
- Row 3, span patch. Return: a take right except for a bounded span, with span patch against re-seed judged at the
  final clip.
- Row 4, pitch check. Return: H3 native sound kept in a cut with people on screen, plus any false-positive data.
- Row 5, mouths closed. Return: a dubbed multi-person shot where a non-speaker visibly mouths.

## Licence and execution

GPL-3.0: design in our words, no code copied. Nothing in the clone was run.
