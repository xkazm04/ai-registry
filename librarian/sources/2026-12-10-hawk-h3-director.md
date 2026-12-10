---
source: "github:Srioff-ashish/Hawk-Minimax-H3-Directory @ a1d7280d"
kind: practitioner build-walkthrough in repository form (a ComfyUI Director node pack plus a hosted studio API)
url: https://github.com/Srioff-ashish/Hawk-Minimax-H3-Directory
title: "Hawk MiniMax H3 Directory (Director, Story Planner, studio API)"
author: "Srioff-ashish (builder)"
commit: a1d7280d15563b745769c875ea8fcd4b6970fca2
licence: MIT
words: 1,651 README; 23,294 in-tree docs (long-videos.md whole, the join sections of troubleshooting.md); about 161,000 words of hawk_api code not read
fetches: 0
extracted: 12
accepted: 0
declined: 0
leads: 2
already_covered: 4
untriaged: 6
currency: 0
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the repository publishes a rendered film with its seam numbers; or the operator names a beat that must run past one generation with a line across the join (the held replica lead below); or 8 weeks elapse (2027-02-04)"
---

# Hawk MiniMax H3 Directory, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. The merged technique and the builder specs are
in [[2026-12-10-h3-master-extender]].

A builder's ComfyUI Director that chains H3 reference-mode segments into one film. The tree ships mechanism and no
measurement: no clip, no seam numbers, no benchmark. Its carry is gravitone's own 11-23 `guideClip` (the previous
segment's last 5/22/39 frames at frame 0 of the stock guide node) with one addition: the tail's sound rides in the
same guide (`hawk_h3/director.py:215-235`, re-read; "A 1-frame guide is 42 ms -- too short to carry meaningful
sound").

**Boundary finding.** Its continuation "keeps same people, place, light" (`docs/long-videos.md:29`), and
`director.py` and `media.py` hold no colour, level or grade step (grep, re-read). On our stack the guide comes back
darker every time it was measured (5.5 levels at 1280x704 in gravitone's log; 1.8-2.7 at 832x448 on the 11-19
replica, re-measured this run). Its join repair is a 60 ms crossfade "to hide any click or level jump"
(`long-videos.md:31`; `media.py:75-100` fades inside the trimmed span, so length stays locked). A tens-of-ms fade
hides a click; a sustained gain step survives it. Its audio is decoded per segment through ComfyUI's
`vae_decode_audio` (`director.py:37, 537`), the normalising decode the landed technique names. This source is the
negative case the technique's audio section answers.

## Triage

Accept bar +3. Phase 7.7: gate=skipped. Rows 2 and 5 reach +2 with our own tree as the second voice and are
render-bound; nothing here clears the bar alone.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | The guide carries the tail's sound with its frames, in one keyframe | 1/0/1 | covered (the 11-30 re-mine caught "overlap audio carried"); seam (c) below |
| 2 | Trim the re-rendered head from the picture, crossfade the sound inside the trimmed span | 2/0/2 | untriaged, render-bound; its boundary (a crossfade is not a gain match) is in the landed technique |
| 3 | Resume on a chained fingerprint (`script.py:774`) | 1/0/1 | covered: `chained-block-identity`; seam (d) below |
| 4 | Per-segment reference subsets, renumbered | 0/0/1 | covered (the 11-19 tag-order bullet) |
| 5 | A longer tail makes the model cling and inherit the camera; one frame frees a changing beat | 2/0/2 | untriaged; gravitone's round 4 measured the camera inheritance (LOG 138-140) |
| 6 | A segment that starts on an exact picture is a cut and takes no tail (`script.py:732`) | 1/1/1 | untriaged |
| 7 | Never carry continuity across an outfit change | 1/2/1 | untriaged |
| 8 | Bind each line to the speaker's body; say what speaker and listener mouths do | 2/2/2 | untriaged, render-bound |
| 9 | Segments past 12 s crash natively on one rented GPU, so the cap is 12 s (`script.py:18-22`) | - | lead; contradicted here (345-frame segments rendered 12-01) |
| 10 | Encode every segment's conditioning first, so the encoder and DiT swap once | 1/2/1 | untriaged |
| 11 | One music bed under the whole film after rendering | 0/0/1 | covered |
| 12 | The continuation keeps the light | 1/0/1 | **refuted on our stack**; folded into `continuation-level-matching` and the H3 application bullet, no separate row |

## Builder specs (gravitone `pipeline/production-shots.py` at `19c89737`)

Order and the grade spec are in [[2026-12-10-h3-master-extender]].

- **(d) Stale continuation, CPU.** Line 166 `if os.path.exists(out): ... continue`: a continuation whose
  `guideClip` was cut from a parent since re-rendered is skipped, and its join no longer matches. Line 18's "Nothing
  here reads another take's pixels" has been untrue since `guideClip` (lines 13, 104). Smallest change: key = hash
  of the sorted job JSON plus the bytes of every input in `files` (line 82); write `<out>.key`; skip only on a match,
  otherwise rename the old output `<out>.stale-<time>.mp4` (never delete) and render. Hashing the guide clip's bytes
  gives the chain property without a previous-key field. Measure with `run()` stubbed: build A, then B with its
  guide cut from A; change A's bytes; re-run. Before: B skipped. After: B re-queued.
- **(c) Guide clip sound, render-bound.** Lines 104-106 pass `video(g, "gcl", ...)`, and `video()` (lines 68-71)
  returns only `GetVideoComponents` output 0 (images); output 1 (audio) is never wired. The stock node takes a
  clip's soundtrack and crops it only to the video's remaining length (ComfyUI `nodes_minimax_h3.py`, re-read), so
  the extraction would have to cut it to exactly frames/24 s. Smallest change: a `"guideClip": {"file", "sound":
  true}` flag that wires `audio_vae` and output 1, refused when `"audio"` is also given. **Hold until a verdict**:
  native-sound carry is the half the operator dropped on 12-01, and gravitone production lays the track's slice or a
  dub, not H3 speech.

## The replica: held as a lead, not filed

The source's example film (`example_workflows/02_multi_segment_film.json`) is a script with placeholder people:
826 frames, 34.42 s, recomputed by the miner. Nothing to remake.

The miner's scenario on our material: the Front Row Job's C09, C11 and C12, all on plate P6 (Lena takes her seat;
Vera's "Morning, Lena." across join 1; Otto's "Nine years. Took you long enough."), about 27 s as three
`guideClip`-with-sound segments with level fit and trimmed overlaps, beside the shipped cut and one 362-frame
generation. It is a good falsifier: a line falls on a join and two people enter off the tail, where 11-19 failed.

It is held, because the record says no one would use the answer today:
- 2026-11-19: chained H3 continuity dropped (one-frame chains; "visual quality drops with each scene").
- 2026-11-20: the Front Row Job closed positive cut board-first; board-first works.
- 2026-11-23/24: gravitone's quest r4 measured 9 of 9 continuations smooth, and the operator accepted a chained
  opening (T9); on 2026-11-30 the operator closed that quest for its one-long-take aim and pointed H3 at clips with
  many cuts.
- 2026-12-01: the latent picture-and-sound handover dropped (`shift-replica-lat-breath-of-the-organ`, joins 5.6 and
  7.3 dB). Its row stays as recorded; it is not re-filed.

Filing it would reopen two drops on one source that rendered nothing. **Return condition:** the operator names a
beat that must run past one 362-frame generation with a line across the join, or asks to reopen native-sound carry.
Then the row is ready as written above, with `render.use` = gravitone production long takes, a rehearsal at
960x544 on segments 1-2 as its STOP rule (a join step over 3 dB or an audible room restart ends it), and "find the
cut" asked before any join time is shown.

## Licence and execution

MIT: code reusable with the notice; nothing was copied into the corpus. Nothing in the clone was run.
