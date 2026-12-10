---
source: "github:ganarajpr/comfyui-h3-master-extender @ 10022756"
kind: practitioner codebase (a builder's multi-clip node pack, first-party sign-offs in the changelog)
url: https://github.com/ganarajpr/comfyui-h3-master-extender
title: "comfyui-h3-master-extender"
author: "ganarajpr (builder)"
commit: 1002275601e3c9f7a28a90a4ef2fb33967ed9cfe
licence: GPL-3.0 (design only, no code copied)
words: about 5 MB tree, 278 files; about 1,300 lines of code read by the lander
fetches: 0 (lander and miner)
extracted: 9
accepted: 1
declined: 0
leads: 2
already_covered: 4
untriaged: 2
currency: 0
held: 0
dispatched: 0
applied: 1
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the repo ships render evidence for chain memory or its seam thresholds (a log, a test on real seams, sample clips with prompts); or a gravitone builder lands the continuation grade (re-read the applied row); or 8 weeks elapse (2027-02-04)"
---

# comfyui-h3-master-extender, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. This note carries the cluster's one landed
technique and the gravitone builder specs. Sibling notes: [[2026-12-10-h3-long-videos-node]],
[[2026-12-10-minimax-h3-pro-nodes]], [[2026-12-10-hawk-h3-director]].

A two-pass multi-clip node pack for H3. Its motion carry is the known latent-tail mechanism, credited to its
author in its header. What is new is the repair layer around it: a seam-frame shift, a photometric seam
correction, an audio seam stage (pair decode, gain match, entry ramp, declick) and an insert-aware "chain memory".
"Clip validation" is a human approval with a chained cache key, not a check. No threshold in the repo has a test,
log or raw data behind it. Expected yield for the class: one or two repairs worth a rule. That is what it gave.

**Boundary finding.** The pack corrects level at the join, against the previous clip's last four frames, then
lifts every later frame by a fixed 3.5 % (`motion_context_disk.py:1937`, "the same +3.5% stable continuation
lift"): a constant standing in for the sink a clip anchor produces after the join. Its audio stage names the other
half: "the gain offset introduced by independent H3 pair decodes" (`:2365`). ComfyUI core `63be2f9`
`comfy_extras/nodes_audio.py:109-111` divides every audio decode by max(1, 5 x its own std), read by the lander.

## The merged technique (landed)

`continuation-level-matching` in `media-generation/production-ops/video-assembly`. Three of the four repositories
grade or claim to hold level across a continuation join, and they disagree:

| Voice | What it fits | Against | When | Handover |
| --- | --- | --- | --- | --- |
| this pack | luma mean, std, median of first 4 frames; ramp on frames 0-2; fixed +3.5 % after | previous clip's last 4 frames | at final decode | latent carry, so the grade never feeds forward |
| [[2026-12-10-h3-long-videos-node]] | per-channel mean and std over 12 sampled frames, half strength, clamped | shot 1, always | before the handoff frame is cut | the corrected frame is handed on (`render.py:1218-1229`, re-read) |
| [[2026-12-10-hawk-h3-director]] | nothing; claims "same people, place, light" (`docs/long-videos.md:29`) | - | - | raw tail, 60 ms audio crossfade |
| gravitone quest log 11-23/24 (our run) | per-channel offset per frame on the room, smoothed 1 s; plane at the join eased out over 2 s | the graded previous link | in the edit, and the next guide cut from the graded file (`round5/r5.py:114`, `round6/r6.py:200`) | pixel guide clip |

The two sources are independent voices (convergence +1). The miner's draft rule "fit against the origin, never
the previous link" did not survive the lander's read: gravitone's operator-confirmed cut path fits the graded
neighbour, and its 8.3-level sink by 2:14 came from a lossy RGB round trip compounding through neighbour fits
(LOG 306), not from fitting a neighbour as such. Landed instead: grade per frame, hand graded frames forward,
check every link against the origin, make conversions exact. The LongVideos miner's note that gravitone "ran only
one link" is also wrong: rounds 5 and 6 chained up to seven links from graded files.

**Score: 3/0/2, accepted** (new technique in a subject outside `librarian-scan`'s top 15: 2; convergence +1; no
refutation point taken; RISK 0: ComfyUI core, both clones and gravitone code and log opened; a new file plus one
list entry and one paragraph in the golden path, so an append). Mode recorded in `librarian/applied.md`.

**Verified in run (scripts in the lander's scratch, outside every clone):**
- Per-decode normalisation: equal material with decode std 0.25 against 0.30 steps 1.58 dB; 0.18 against 0.30
  steps 3.52 dB; anything under std 0.2 is left alone.
- The dropped 12-01 replica `shift-replica-lat-breath-of-the-organ` (verdict "drop, video and audio quality is not
  representative for any use", its 5.6 and 7.3 dB joins): all eight segment decodes on disk have std 0.009-0.167,
  so the normaliser never fired. The miner's confound is real in general and ruled out for that row.
- The handover bias on our own material, outside the cleaned quest: the 11-19 replica
  `shift-replica-mccc-continuity-r2` (ref2va int8, 4-step turbo, 832x448) returned frame 0 1.8-2.7 levels under
  the PNG it was handed on five handovers, and a sixth (in-graph decode) 2.7-3.4 under the source frame. Six of six
  darker; smaller than the quest's 5.5 at 1280x704. The PNG extraction itself lost 0.9-1.5 levels (default
  conversion), the pipeline loss the technique names.
- Chain arithmetic (supervisor's item 1): 5.5 per link, half-gap correction clamped at 12.75: fed forward -5.46
  at link 8, edit-only -25.75. Holds.

## Triage

Accept bar +3. Phase 7.7: gate=skipped.

| # | Candidate | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | Continuation level: grade per frame, hand graded frames forward, check against the origin; audio steps from per-decode normalisation | 3/0/2 | **landed**, merged with LongVideos row 1 (`continuation-level-matching`) |
| 2 | Insert-aware carry: picture context from before an insert, sound from the true end, a scoped state picture (`chain_memory.py`) | 1/2/1 | lead, render-bound |
| 3 | Seam-frame shift when the step exceeds 1.35x recent motion (`motion_context_ram.py:687-705`) | 1/2/1 | lead; a second implementation for `join-seam-continuity`'s open band question, thresholds unbacked |
| 4 | Fixed frame side per character, eyeline derived | - | covered: `scene-grammar-progression` |
| 5 | Chained cache key | - | covered: `chained-block-identity` |
| 6 | Render-one-pause-approve validation | - | covered: `approval-reads-forward` |
| 7 | Per-subject current-state line, aftermath ledger | - | covered: `identity-split-from-state` |
| 8 | Thinking off for per-clip decisions (1,937 questions, data not in the repo) | - | untriaged, off theme |
| 9 | Repair calls only for render-breaking findings (pilot data not in the repo) | - | untriaged |

## Builder specs (gravitone `pipeline/production-shots.py` at `19c89737`; nothing edited there)

Order: **(a) first, with (b) folded into the same change, then (d), then (c) only after a verdict.** (a) is the
only one the file's own docstring already promises, and every continuation the driver writes is off-level without
it. Use is low today: the operator closed the one-long-take quest on 2026-11-30 and steered H3 toward many-cut
clips, and production defaults to one long generation per shot. So these are correctness fixes for when a
continuation is next used, not a production blocker.

- **(a) Grade continuations (this note, row 1; LongVideos row 1).** Line 30 says "grade the continuation to the
  kept take's room"; line 35 writes "what H3 made, no grade"; the working grade lives only in the cleaned quest's
  `round4/r4.py` `grade()` (kept on disk, gitignored). Smallest change: a job field
  `"grade": {"against": "<previous take, graded>", "at": <its join frame>, "locked": true}` used with
  `guideClip`. After the save, keep `<out>` raw and write `<stem>-graded.mp4`: per frame and channel an offset to
  the reference's room percentiles (outer thirds and top band), 25-frame median, slope 1, fit-and-hold over the
  first 3 s when not locked; exact conversions both ways, BT.709 tags as in `grade()`; log the fitted offsets and
  `levelVsOrigin` in `ledger.jsonl`. Callers cut the next `guideClip` from the graded file. Port our own code, not
  the GPL pack's. **Measure, corrected:** the miner said the grade is CPU-measurable on takes already on disk. It
  is not: the quest's cleanup on 11-30 removed every .mp4, and 0 of the 113 `guideClip` jobs in gravitone have
  their output. CPU instrument available today: the 11-19 replica's E and H chains in the registry's local
  replica folder (single-frame handovers, 1.8-2.7 levels measured above), room level at join, +1 s and end against
  the chain's first clip, before and after the grade. The multi-frame sink needs one new continuation (GPU),
  which is the next real use, not a proof.
- **(b) Cut a clip join on frame 17** (see [[2026-12-10-minimax-h3-pro-nodes]]): one sentence at line 13 and the
  comment at line 104, and `cutAt` in `rec` when `guideClip` is set (17 for a 22-frame clip, 34 for 39).
- **(d) Stale continuation** (see [[2026-12-10-hawk-h3-director]]): line 166 skips any job whose file exists, so
  a continuation survives a re-rendered parent.
- **(c) Guide clip sound** (see the Hawk note): lines 104-106 wire only `GetVideoComponents` output 0.
  Render-bound, and it sits on the route the operator dropped twice (11-19, 12-01); wait for a verdict that keeps a
  native-sound carry.

## Leads

- Row 2, insert-aware carry. Return: a gravitone route continues a take after an insert, with a render judged at
  the final clip.
- Row 3, seam-frame shift. Return: graded seams for its 1.35x band, or `join-seam-continuity`'s band question
  reopened by a measurement.

## Licence and execution

GPL-3.0: design recorded in our words; no code copied into the corpus or the specs. Nothing in the clone was run.
