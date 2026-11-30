---
source: youtube:xOCEMDqVd4I
kind: video
url: "youtube:xOCEMDqVd4I"
urls:
  - https://www.youtube.com/watch?v=xOCEMDqVd4I
title: "How to Make 2D Animation Videos with AI (Full Guide)"
author: "Creating with Conor (step-by-step guide, Higgsfield-sponsored, affiliate prompt pack behind a sign-up, not opened)"
words: 1855
extracted: 12
accepted: 0
declined: 0
leads: 4
already_covered: 6
untriaged: 2
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-2d-cartoon-from-sheets
siblings: 0
fetches: 2
rescan_when: held row shift-replica-2dc-moon-2d-cel gets its verdict; or a second channel shows a prompt-side frame rate obeyed or ignored with a measurement; or a second voice states the two-direction location sheet or the cast-count lock; or Front Row Job's stray-figure defect is re-tested; or 8 weeks elapse (2027-01-25)
---

# A 2D cartoon from sheets, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `2d-cartoon-from-sheets`, board run
`shift-1130b-2d-cartoon-from-sheets`. The question: can our stack make a finished 2D cartoon in an
original style the way a sponsored guide does on a hosted model? One miner read the transcript
(1,855 words, 11:15), the description, and the on-screen prompt cards frame by frame from the
1080p stream (2 fetches; the stream stayed in scratch and is deleted). The prompt pack sits behind
an affiliate sign-up and was not opened. The lander re-measured the cut's cadence from that stream
and read gravitone read-only. CPU only. No ComfyUI call, no download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a second-hand practitioner walkthrough of one happy
path on a hosted platform, every planner request shown as a card. Expected: catches, a few leads,
no accept; the remake is the yield. That held.

**Voices.** One channel, one voice, no convergence. No sibling report in the cluster folder.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: last nonzero fp
2026-11-19 (fp=1, cited in the 11-20 rows), no re-derivation recorded, every 11-30 row fp=0, so
the Phase 5 Step 4 step-down has not fired and the bar is not lowered. Highest raw score 0 (rows
1, 5, 6, 7). `auto=0/6/0`, **fp=0**. No escalation landed.

## What landed

This note, its ledger lines and one held backlog row, `shift-replica-2dc-moon-2d-cel`. No corpus
file, no project code, nothing in ComfyUI or gravitone.

## What the promotion read found

- **The host is as the miner said, and the plan's look is wrong for it.** gravitone
  `foundry-out/gravitone.sqlite` (read-only, gravitone at c5802d54): `prdn:the-moon-takes-a-night-off`
  is stage `rough`, started by the operator 2026-11-09 from outline `2026-10-23-4/c-11`; its
  captured board opens every panel prompt with "Felt and wool stop-motion look, visible stitched
  seams, soft wool texture". Two takes (hero take-1 on `minimax-h3-fl2v-turbo`, rough take-2), no
  lessons, no cuts, no roles, no audio. The rethink
  (`foundry-out/scout-outlines/2026-11-09/rethink-1116/2026_10_23_4_c_11.json`) `look` opens
  "Needle-felt and knitted wool miniature". A 2D cel version restyles a started production: the
  operator's call. The rethink's risk 2, "Felt texture swims when the video model moves it", is
  the reason to try it.
- **K1's promise confirmed.** `foundry-out/scout-channels/K1.json`: "Calm 2-3 minute stories
  built on an original idea, never a retold fairy tale." The rethink runs `durationS` 174 in 8
  structure blocks and 26 shots (shot `durS` sum 174). The plan's 60 s four-scene fold would cut
  two thirds of an approved story, so length is an operator STOP with both figures stated.
- **The existing felt cut is 179 s, not 174.** `production/2026_10_23_4_c_11/rough-cut.mp4` probes
  179.125 s (26 LTX clips, 2026-11-17); no verdict recorded on it.
- **Narration is the spine.** The rethink's `narration.script`: 24 lines, 195 words, 1,034
  characters, one ElevenLabs v3 narrator (miner said 193 words). Without it the remake loses the
  count-along and the whispered "closer".
- **The 326 s a clip is measured.** gravitone `lib/imaging/video/comfyH3.ts` line 9: "Measured
  2026-11-11 alone on the card: 325.77 s a clip on six steps against 413.0 s on the turbo"; `flex6`
  is the default (commit e2ecfcd9, 2026-11-19). That is 1280x704, 124 frames. 26 clips x 326 s =
  141 min; a 12-clip fold = 65 min. The plan's "100 min at ~500 s" was the turbo or contended rate.
- **The twos measurement holds in direction, the miner's count was low.** Re-measured from the
  miner's stream: `tblend=difference` + `signalstats` YAVG over 09:44-10:30 (30 fps container),
  zero-difference frames per second at YAVG < 0.3. 09:44-09:49 is the editor's export dialog, not
  the result. Over the result, 09:50-10:29 (40 s): about **26 s native 24 fps** (6 zero frames a
  second), **about 9 s in the twos band** (15-25 zero frames: 09:54, 09:57-58, 10:06-10:10, 10:13),
  3 s near-frozen, 2 s between. At YAVG < 0.15 the twos band is 7 s. The miner had ~5 s on twos
  and ~25 s native. Either way the prompt's "animated at 12 frames per second" held in a minority
  of the cut: impose the hold in ffmpeg.
- **H3 already holds frames on its own sometimes.** gravitone `pipeline/production-shots.py`
  (2311abdb, 2026-11-23) lines 21-26, from the 11-21 quest log: without a control or video
  reference "H3 animates this look on twos", and in round 3 about 40 % of ref2va takes "hold frames
  whatever the sampler". So the replica's cadence step measures each raw clip first and resamples only a
  native-24 clip; resampling an already-held clip would put it on fours. No twos tool exists in
  gravitone code (grep `fps=12`, "on twos": only that docstring).
- **Cast-count lock touches Front Row Job.** Memory `verdicts-1119-directions` (11-20): FRJ closed
  positive with open defects "stray figures wearing the leads' coats, a static opener,
  voice-to-character match". The source's "Exactly one man and one dog, never more, no duplicates"
  is a free test of the first defect's cause; recorded as a lead with that use.
- **On disk.** Codex CLI present; `minimax_h3_fl2va_pruned_int8_convrot` (20,970,379,616 B) and
  `pika_h3_flex_fl2va_comfy_bf16` (1,956,172,176 B) in ComfyUI models; gravitone
  `lib/music/elevenlabs.ts` (`POST /v1/music`) and one ELEVENLABS line in `.env.local` (not printed).
- **Not verified.** The plan's cite that FL2VA keeps flat 2D studio style better than ref2va
  (youtube:wuH3UNajxXI 01:44:52) is not in its 11-22 note and was not reopened: the replica's first
  clip is the check. The planner replies past scene 1 and the cut-off card endings stay unread.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Impose drawn cadence in post, never in the prompt | one + two measurements of its cut | [00:06:12]; [00:09:50]-[00:10:29] | 2/2/2 | 0 | Untriaged | +3 | No corpus row on generated-clip cadence; `style-onboarding-from-sample` names cadence in the motion signature only. Measured: ~9 of 40 s on twos. Tested at the gravitone seam by the replica's twos step, raw-clip check first |
| 2 | Show clothing on a headless outfit panel | one | [00:03:40] | 1/2/1 | -1 | Caught | +3 | `reference-shows-only-invariants` |
| 3 | Keep the style frame out of clip references | one | [00:06:22] | 1/2/1 | -1 | Caught | +3 | `visual-style-locking`, "The unlabeled reference" |
| 4 | One role line per reference | one | [00:06:18] | 0/2/1 | -2 | Caught | +3 | `image-prompt-composition/reference-role-map` |
| 5 | Draw a location from both directions | one | [00:04:16]-[00:04:32] | 2/2/2 | 0 | Lead | +3 | No subject owns a reverse-view location reference. Local example: the replica's two location sheets |
| 6 | Give every shot a named look target | one | [00:06:51], [00:07:57] | 2/2/2 | 0 | Lead | +3 | No coverage beyond eyeline as reference state. Collides with the Moon's hook (the yawn straight at the viewer): one stated exception |
| 7 | Lock the cast count in every prompt | one | [00:06:18] reply | 2/2/1 | 0 | Lead | +3 | No coverage. Use: Front Row Job's open defect "stray figures wearing the leads' coats" (11-20) and the Moon's risk 1 ("suddenly six" stars) |
| 8 | Planner lists repeated assets before animating | one | [00:02:44] | 0/2/1 | -2 | Caught | +3 | `approved-reference-sheet`; board-first (FRJ 11-20) |
| 9 | Check a sheet across its views before shooting | one | [00:06:18] reply | 1/2/1 | -1 | Untriaged | +3 | `approved-reference-sheet` names ratification, no cross-view check |
| 10 | Carry scene state forward in the prompt | one | [00:07:36], [00:06:12] | 0/2/1 | -2 | Caught | +3 | `identity-split-from-state`; `generated-shot-sourcing` |
| 11 | Effects in the clip, music in the edit, ducked, fades | one | [00:06:12], [00:09:17] | 0/2/1 | -2 | Caught | +3 | `music-spotting-against-picture` |
| 12 | Hosted 15 s multi-shot clip with timestamped hard cuts | one, vendor | [00:05:32], [00:06:18] | - | - | Lead | table | Local ref2va renders 362 frames (memory 11-22); timestamped cuts in one local generation untested |
| R | Replica: The Moon Takes a Night Off as a 2D cartoon | - | - | - | - | Held, blockedOn four operator STOPs | render-bound | Below |

## The replica, held: `shift-replica-2dc-moon-2d-cel`

*The Moon Takes a Night Off* (gravitone `prdn:the-moon-takes-a-night-off`, stage rough) as a 2D
cartoon built with the source's method: a style frame composed from written traits only (dark
brown outlines, flat colour, two-tone cel, the rethink's palette roles, one soft glow on light
sources; no third-party frames); sheets in the source's layouts (outfit-only analogue, back, face
close-up) for the moon, the smallest star (lantern in the same hand in every panel), a five-star
line-up and the fox; two-direction location sheets for the sky over the hills and the cloud bed;
the source's planner card adapted (start and end camera per scene, a new angle at every scene
start, asset list); a named look target per shot, with the hook's yawn the one stated exception;
"exactly five stars, never more" in every prompt; ~59 Codex stills; H3 FL2VA Flex 6-step per shot
from first and last keyframe at one camera; frames held on twos in ffmpeg, never in the prompt,
after a raw-cadence check; ElevenLabs v3 narration from the rethink script; a music bed, never
YuE2; fade to black. Two lengths: **full 174 s, 26 clips, ~141 GPU min**, or **a 12-clip 60 s
fold, ~65 GPU min**. Verdict sighted beside the 179 s felt LTX cut: keep developing, close or drop,
and whether the twos read as hand-drawn or as stutter.

Blocked on four operator STOPs: restyle felt to 2D, length, music source, narration credits.

## Against the operator's routes

- Codex image_gen for stills (11-08), H3 FL2VA Flex 6-step for clips (11-19), ElevenLabs for voice.
- YuE2 never for effects (11-06) and the music bed is not YuE2.
- Full videos of kept productions start on signal (11-10); this one also restyles a started
  production, so it waits for the operator. Never marked proven.

## Proposals (not landed)

- gravitone: a twos step in the production edit (measure raw cadence, resample only native-24
  clips, stretch to slot), decided after the verdict.
- gravitone production prompts: a cast-count lock line, first tried on Front Row Job's stray
  figures.
- `visual-style-locking` or `video-assembly`: row 1 as a technique, only with a second voice or
  the verdict. `concept-scene-parity` or `character-identity-continuity`: row 5, same condition.

## Plan homes

Rows drew on `visual-style-locking`, `character-identity-continuity`, `video-assembly` and
`image-prompt-composition`. `cinematic-language` and `concept-scene-parity` hold rows 5-6 only as
nearest neighbours. `animatable-character-design` and `sound-effect-generation` drew no row: the
source's sheets are for references, not rigs, and its effects layer is named, not described.
