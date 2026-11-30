---
source: youtube:s5lhrzcRNqc
kind: video
url: "youtube:s5lhrzcRNqc"
urls:
  - https://www.youtube.com/watch?v=s5lhrzcRNqc
  - https://arxiv.org/abs/2110.09958
title: "How We Make AI Films Faster and Save Thousands of Credits"
author: "JOEY (first-party filmmaker account, Higgsfield-sponsored, affiliate links; free Claude skills Shotcaller, Castkit, Scenecraft, Motiondojo behind a public blog page)"
words: 1937
extracted: 9
accepted: 0
declined: 0
leads: 2
already_covered: 5
untriaged: 1
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-thirty-degree-coverage-and-clean-sound
siblings: 0
fetches: 5
rescan_when: held row shift-replica-tdcs-jump-coverage gets its verdict; or a second channel reports a generator's music bed surviving a no-music clause, or a local dialogue/music/effects separator lands on disk; or gravitone music-clip moves past 2.12.0; or 8 weeks elapse (2027-01-25)
---

# Thirty-degree coverage and a clean track, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `thirty-degree-coverage-and-clean-sound`, board run
`shift-1130b-thirty-degree-coverage-and-clean-sound`. The question: what director's discipline
turns generated coverage of one scene into cuts that do not jump, and the model's sound into a
clean track? One miner read the transcript (1,937 words, 11:37), the description, the blog page
behind the description's link and the Shotcaller v1 skill (4 fetches). The lander fetched one
primary (arXiv 2110.09958). CPU only: ffmpeg scene-detect, demucs on CPU by the miner. No ComfyUI
call, no download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a first-party practitioner account with sponsor
framing. Its operating half is five sentences about what happened to him (draft-regen saved
credits, the piano bed survives prompting, "don't" notes to the LLM leak into prompts, the
generator makes sub-30-degree jump cuts, the edit stays his). The rest is film grammar everyone
teaches and a sales close. Expected: catches, one boundary row, one currency row, no accept.
That held.

**Voices.** One channel, one voice, no convergence. His own Shotcaller v1 (54 KB, no licence,
quoted only) contradicts him twice: it has no 30-degree rule, and it closes every prompt on a
12-item "no music" negation tail while his blog says the bed survives "regardless of how you
prompt". Voicesheet, named in the description, is not on the linked page.

**Admission.** The **+3 bar** governs. `SCORECARD.md` re-read 2026-11-30: last nonzero fp
2026-11-19 (fp=1), no re-derivation recorded, every 11-30 row fp=0, so the Phase 5 Step 4
step-down has not fired. Highest raw score 1 (K1, K2). `auto=0/5/0`, **fp=0**. No escalation landed.

## What landed

This note, its ledger lines and one held backlog row, `shift-replica-tdcs-jump-coverage`. No
corpus file, no project code, nothing in ComfyUI or gravitone.

## What the promotion read found

- **Both inner jump cuts re-measured.** `ffmpeg scdet` (threshold 12) on gravitone
  `foundry-out/scout-outlines/2026-11-09/rethink-1116/spice/2026_10_23_4_c_20/h3/clips/`:
  s07 scores 16.48 at 1.708 s with neighbouring frames under 0.6; s23 scores 14.45 at 3.333 s
  with neighbours under 1.2. Both are isolated spikes, so hard cuts. s06 (12.40 at 2.125 s) sits
  in a run of 3-6 scores: motion, not a cut, as the miner said. Frame strips: s07 snaps from a
  wide of the drone lowering Roxie to a ~2x closer framing from nearly the same angle, and the HUD
  vanishes; s23 snaps to a different tableau framing while the blue rabbit glitches. The s23
  frames also show a capped plumber and a blue rabbit close to famous originals (the row's STOP).
- **The production is as the miner said.** `plot.json`: 24 shots, slot sum 73.5 s; `h3/rough-cut-h3.mp4`
  probes 73.500 s. Room shots are s01, s02, s05, s08, s11, s14, s15, s20, s21, s22, s24 (11); s07
  and s23 split to 4; the other 11 game shots are reused: 15 new clips, 26 cuts. Cast sheets for
  all seven in `cast/`; voice designs as text in `cast.json` (no saved voice ids).
- **The miner's line count was low.** The plot's 27 spoken lines (22 shots) hold 975 characters
  after speaker labels and tags, not ~650, before the GROUP and whisper layers. The credit
  estimate rises (row below).
- **demucs weights present.** `~/.cache/huggingface/hub/models--adefossez--HTDemucs/.../955717e8.safetensors`,
  84,025,440 B, 2026-11-07; `TORCH_HOME` unset. The plan's "~80 MB download" blocker is false.
  htdemucs is a 4-stem music separator (vocals, drums, bass, other), so it cannot do the source's
  dialogue/music/effects move; the row does not use it.
- **music-clip 2.12.0's warning is in place.** gravitone `.claude/skills/music-clip/SKILL.md`
  (version 2.12.0, last changed 26eb055d, 2026-11-30) l.375-381: "A different framing for the end
  frame causes an inner cut, even in the same place ... Draw the end keyframe at the start frame's
  distance, or leave it out. The contact sheet (frames at 0.1, 2.6 and 5.0 s of every clip) catches
  both." The spice `run-h3.mts` path never applied it.
- **No code writes the plot.** No tracked gravitone file outside `foundry-out` contains `lensAngle`;
  the rethink plots are authored JSON per batch (`rethink-1116/batch-2-summary.md`). A camera-delta
  check therefore has no existing code seam; it is a new pre-spend step (proposal).
- **The corpus says the rule without the number, and the inner-cut mechanism already.**
  `scene-grammar-progression.md` step 5: "Consecutive shots of the same subject must differ
  decisively in angle or size, or the cut reads as a stutter"; failure mode "The stutter cut".
  `generated-shot-sourcing.md` l.472: "The burst is a near-cut inside one continuous shot."
- **The corpus overstates unmixing.** `generated-shot-sourcing.md` l.593-597: "Where a model
  generates speech, effects and score jointly as one waveform, none of the three survives contact:
  demoting the music demotes the dialogue with it". arXiv 2110.09958 (Petermann, Wichern, Wang,
  Le Roux, MERL, 2021-22) formalises three-stem separation of a mixed soundtrack into speech,
  music and effects and reports SI-SDR improvements of 11.2 dB (speech), 11.0 dB (music) and
  10.8 dB (effects) over the mixture on its DnR set. That carries "a mixed soundtrack can be
  split three ways"; it does not carry jointly generated audio, and no such separator is on disk.
  So the correction stays a lead.
- **Memory checked.** 11-19: native H3 speech rejected, arm d shipped ("Remove the native track
  completely"); 11-20 Front Row Job closed positive on Flex 6-step + arm d; 11-10 full videos of
  kept productions start only on the operator's signal; ElevenLabs is the default for voice work.
  No standing rule authorises a ~3,000-4,500 credit spend, so the row is blocked on the operator's ok.

## Candidates

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K1 | Move at least 30 degrees and change lens between same-subject cuts | one | [00:06:22]-[00:07:30] | 1/0/1 | 1 | Caught, number recorded | +3 | `scene-grammar-progression` step 5 ("angle or size"); the source's "and" over-asks. The number is tested by the replica's camera-delta table |
| K2 | The generator inserts jump cuts on its own | one | [00:07:05] | 1/0/1 | 1 | Caught, live seam | +3 | `generated-shot-sourcing` l.464-472; music-clip 2.12.0 l.375-381. Our s07 and s23 show the rule is unenforced where plans are written |
| L3 | Joint generated audio can be unmixed after the fact | one + primary | [00:04:22]-[00:05:41] | 2/2/2 | 0 | Lead | +3 | `generated-shot-sourcing` l.593-597 says it cannot. arXiv 2110.09958 carries three-stem separation of mixed soundtracks, not of joint generation; no separator on disk; arm d drops the native track, so no local use |
| U4 | A "no music" clause does not hold on some generators | one | [00:04:48]; blog | 1/2/1 | -1 | Untriaged | +3, V2 | `music-spotting-against-picture` l.104-110: write the clause; silent on failure. With L3 one boundary: where the clause fails, the cue decision moves to post. The miner's htdemucs read of 6 H3 room clips found invented speech, not a bed (n=6, no listening) |
| C5 | Draft at low res, regenerate the same shot at high res | one, sponsor | [00:02:06]-[00:02:55] | - | - | Currency | table | `resolution-as-stage-property` "Promotion, not regeneration": a new size is a new sample. A vendor-side content-locked re-render is an unrecorded third case; "thousands of credits" unmeasured. No local use |
| K6 | Correct the prompt writer with camera positions, not prohibitions | one | [00:05:41]-[00:06:22] | 1/2/1 | -1 | Caught | +3 | `negative-prompting`; music-clip Stay Here v5 |
| K7 | Mirror one asset folder tree on platform, disk and editor | one | [00:02:55]-[00:04:22] | 0/0/1 | 0 | Caught | +3 | Gravitone run folders already do it |
| L8 | FOV degrees before millimetres in video prompts | his skill | Shotcaller §8 | - | - | Lead | one model's claim | Untested on H3; folded into the replica's prompts at no cost |
| K9 | The editor stays human | one | [00:07:35]-[00:09:04] | 0/0/0 | 0 | Caught | doctrine | The operator's verdict on every cut |
| R | Replica: Nobody Makes the Jump re-cut as real coverage with a clean track | - | - | - | - | Held, blockedOn ElevenLabs ok | render-bound | Below |

## The replica, held: `shift-replica-tdcs-jump-coverage`

The whole 73.5 s *Nobody Makes the Jump* (gravitone `prdn:same-time-next-week`, spice rethink)
re-cut as production coverage with a clean track, judged beside its 11-19 native-audio turbo rough
cut. Order: a camera-change table for all 24 shots before any spend (subject, azimuth, height,
FOV in degrees with mm in brackets; flags for a same-subject pair under 30 degrees with no FOV
step, and for a clip whose first and last frames are different setups); s07 and s23 split in
two, each half one setup; 15 Codex keyframes (11 room shots, 4 split halves) with the cast
sheets attached; 15 H3 FL2VA Flex 6-step clips from first frame (an end frame only at the start's
setup and distance); contact sheet and scdet on every clip, one redraw per flagged cut; 11 game
clips reused; native track dropped; ElevenLabs v3 voices designed from `cast.json`, room tone and
synced spot effects (arm d); ffmpeg cut on the plot's timeline. ~60-100 GPU min, ~25 min Codex,
~3,000-4,500 ElevenLabs credits. Music cues are owed, not made. Verdict sighted: keep developing,
close or drop, plus "does any cut still jump" and "is the track clean".

Blocked on one operator ok: the ElevenLabs credit spend.

## Against the operator's routes

- Arm d stays shipped; the native track is dropped, so no stem separation is needed.
- Board-first with first-frame clips is the Front Row Job route (11-20, closed positive).
- Full videos of kept productions start on signal; this row waits for the credits ok.

## Proposals (not landed)

- gravitone: a pre-spend camera-delta check over a plot JSON (same-subject consecutive shots
  under 30 degrees with no FOV band step; first and last frame at different setups), run before
  any keyframe draw. No code writes plots today, so it is a new script or a music-clip step,
  decided after the verdict.
- `scene-grammar-progression` step 5: record "30 degrees or a lens step" as the working number,
  only with a second voice or the verdict.
- `generated-shot-sourcing` l.593-597: soften "none of the three survives" to "survives only
  through a dialogue/music/effects separator, none local", only with a second voice or a local test.
- `generative-provider-routing`: C5 as a ledger line on a second report.

## Plan homes

Rows drew on `cinematic-language` (scene-grammar-progression), `video-assembly`
(generated-shot-sourcing, music-spotting-against-picture), `image-prompt-composition`
(negative-prompting) and `generative-provider-routing` (resolution-as-stage-property).
`character-identity-continuity` and `sound-effect-generation` drew no row: the source teaches
nothing on identity, and its effects layer is named, not described.
