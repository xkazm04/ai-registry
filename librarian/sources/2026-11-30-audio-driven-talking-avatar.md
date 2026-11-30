---
source: youtube:HiUy1rxsa_c
kind: video
url: "youtube:HiUy1rxsa_c"
urls:
  - https://www.youtube.com/watch?v=HiUy1rxsa_c
title: "LongCat Avatar 1.6: Create Realistic AI Talking Videos! | ComfyUI"
author: "The Ai Blueprint (first-party ComfyUI tutorial-tester, unsponsored, workflow behind a Patreon link; first sighting in this vault)"
words: 1489
extracted: 12
accepted: 0
declined: 0
leads: 1
already_covered: 3
untriaged: 2
currency: 2
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: audio-driven-talking-avatar
siblings: 2
fetches: 3
rescan_when: the operator chooses to test an audio-first face pass on arm d's on-screen lines (lead L1, held row shift-lead-adta-audio-first-face-pass) and its weights arrive by a night download, the operator's call; or a second channel shows an audio-driven avatar holding a distressed expression from a reference that shows distress (row C2); or a ComfyUI release ships the LongCat avatar node with a judged two-speaker output (row U1); or 8 weeks elapse (2027-01-25)
---

# Audio-driven talking avatar, mined under /shift, 2026-11-30

Plan `plan-20261130-132547`, cluster `audio-driven-talking-avatar`, board run
`audio-driven-talking-avatar`. The question: does an open audio-driven avatar model now carry speech
and emotion well enough for our dialogue shots, against the shipped route of H3 picture with the
ElevenLabs arm d layer? One miner read the cached captions in full (1,489 words, 8:58, published
2026-11-24) and the description. Nothing on screen was watched. No GPU, no ComfyUI call, no
download, no install, no login. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a first-party ComfyUI tutorial-tester. He shows the
vendor's demo, walks his own workflow and makes three generations of his own (a crying line, a
salesman monologue, a 38 s two-speaker clip), judged by eye. Expected: currency, catches, one lead.
That held: 0 accepted, 1 lead, 2 currency, 3 caught, 2 untriaged, 4 dropped.

**Voices.** One channel, one voice, no convergence. The upstream model card and README are
primaries for what the model *is*, not a second voice on quality; their only quality statement is
the vendor's own.

**Admission.** The **+3 bar** stands: `SCORECARD.md` read on 2026-11-30 shows the last nonzero fp on
2026-11-19 and no recorded re-derivation, so the Phase 5 Step 4 step-down has not fired. No row reached
the scored gate: U1 and U2 are V2 vetoes, recorded untriaged and not scored (the miner's 1/2/1 = -1
would not reach +2 either); currency rows and the lead ran under the corroboration table. `auto=0/0/0`, **fp=0**: the miner accepted nothing. **Escalation:** L1 is E1-shaped
(it would change the order of a shipped route), so it is a proposal and a held row, not a landing.

## What landed

This note, its ledger lines, and one held backlog row, `shift-lead-adta-audio-first-face-pass`,
blocked on the operator's choice and a night download. No corpus file changed, no code changed, no
project touched.

## What the promotion read found

The lander re-read the miner's report whole, the transcript at [00:01:44]-[00:05:09], the Front Row
Job replica's `verdict.json`, `plan.md` steps 11-15, `timing.json` and `sides.json`, the 11-19 study
(`shift-1119-md/study.md` lines 60-72), `reference-shows-only-invariants` § Decision rules,
`talking-avatar` § Three routes, the `music-video-production` golden path, and listed the ComfyUI
model folders and checkout (`63be2f9`, 2026-10-18). No fetch.

- **Confirmed (nothing on disk).** `models/diffusion_models` holds LTX 2.5, H3 fl2va and ref2va,
  Pixal3D and TRELLIS 2. `audio_encoders/` holds only `sheetsage2_bf16`, `detection/` is empty, and
  no `longcat_avatar` node is in `comfy/` or `comfy_extras/`. Avatar 1.6 (2026-11-15) postdates the
  checkout.
- **Confirmed (the smiling line).** "The character is smiling even though I specifically asked for a
  crying expression. I'm not entirely sure why" [00:04:17]-[00:04:43]; 1.5 "would often end up
  smiling or looking happy" [00:02:36]-[00:03:01]. He never states the reference's expression; SAM 3
  finds "the people in the reference image" [00:03:01].
- **Narrowed (the miner's re-aim to arm d).** The miner moved the lead from micro-drama to arm d's
  mouth/voice mismatch, citing the operator's Front Row Job verdict, "Voice clear even if not
  matching always" (2026-11-20, sighted). That sentence is ambiguous: it can mean the voice does not
  fit the character (the casting half, which the verdict follow-up listed as "voice-to-character
  match") or the mouth does not follow the line. The second reading has evidence in the run: the
  twelve clips were FL2VA from a start frame with a motion line and **no spoken line in the prompt**,
  native audio dropped (`plan.md` steps 13 and 15), yet 7 character lines sit on screen in 6 cuts
  (C03 Tomas and Vera, C04 Otto, C05 Ines, C07 Rafi, C11 Vera, C12 Otto; C06 Ines is off screen,
  `sides.json`). So those mouths were never driven by their words. An audio-driven pass answers only
  that half; the casting half stays with v3 Voice Design. The lead keeps the re-aim with both
  readings named, and asks the operator which he meant.
- **Kept (micro-drama stays parked).** The only acting test here failed confounded, so it shows
  neither capability nor clean incapability. The 11-20 parking condition (new microexpression
  intakes) is unchanged.
- **Corrected (the plan).** "Answers microexpressions with a negative" becomes a currency row with
  its confound written in (C2). "Wan 2.2 based" is the ComfyUI port's description; the card names
  LongCat-Video as the base and only acknowledges Wan and UMT5-XXL. The speaker-to-face binding is
  the wrapper's (SAM 3 per text prompt); upstream has two audio-layout modes (U1), and neither
  `viseme-drive` nor `per-sentence-face-sidecar` is its home.
- **Stage observation (Phase 6 step 2), not landed.** No media-generation subject owns the step
  "drive a dialogue face from a finished voice line". `music-video-production` § Sync owns it for a
  sung performance against a fixed track; `talking-avatar` owns it for one companion face, live.
  A dialogue scene dubbed onto generated picture sits between them. One untested voice does not
  build a stage; L1's test is where that evidence would come from.

## Candidates

Rule column: "corroboration table" for currency and leads; "catch" for rows the corpus already
holds; "V2" for vetoed rows.

| # | Candidate | Voices | Anchor | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | An MIT open audio-driven avatar model (LongCat-Video-Avatar 1.6, 2026-11-15) takes image + audio (+ text) to video for one or several characters, continues autoregressively past 10 minutes, runs 8 steps (DMD distill then OPSD) on a Whisper-large-v3 encoder with INT8/FP8 modes; the ComfyUI INT8 file is about 16 GB in about 12 GB VRAM (narrated) | one, plus card and README | card; README; [00:00:27]-[00:02:11] | Currency, ledger only | corroboration table | `talking-avatar` § Three routes: this is the neural talking-head route at offline production scale. The subject names no model, which is right. Per `motion-route-selection` step 2, the encoder, SAM 3 and UMT5 each carry their own terms, unread here. Install targets CUDA 12.4 with FlashAttention; the ARM64 path on Lynx is unchecked |
| C2 | One tester: v1.6 still renders a distress line smiling; neutral and happy talking is "quite good", emotion "still a bit of a weakness" | one | [00:04:17]-[00:04:43], [00:05:09], [00:08:12] | Currency, with the confound | corroboration table | n=1, the reference's expression unknown, unblinded. `reference-shows-only-invariants`: a reference outvotes the prompt on the state channel. Not a refutation of anything the corpus says |
| L1 | Audio-first face pass for arm d's on-screen lines | one, plus the 11-20 verdict | C1; Front Row Job run files | Lead, held row | corroboration table | Below |
| K1 | The crying line rendered smiling, and his fix was an adjective in the prompt | one | [00:04:17]-[00:04:43] | Caught | catch | `reference-shows-only-invariants` § Decision rules: "change the reference before the prompt"; "the adjective competing with an image is the weaker authority"; "say what state the reference was in" |
| K2 | Lip sync is steadier and less exaggerated than 1.5 | vendor | [00:00:52]-[00:01:44]; card | Caught | catch | Judged on the vendor's comparison video, not his runs. `motion-route-selection` § The concern: the choice is made "on the evidence that is cheapest to obtain, which is the route's own demo" |
| K3 | 38 s of two-speaker video took 30-40 minutes | one | [00:06:55] | Caught | catch | `motion-route-selection` step 6 and `paced-realtime-measurement`: cost is reported on the target machine. No GPU is named, so the figure does not translate |
| U1 | Two-speaker turn-taking is authored in the audio layout (`para` sums two equal-length tracks, overlap allowed; `add` concatenates with silence, person 1 first), and the ComfyUI port binds each face by SAM 3 text detection with its own audio input | one, plus README | README; [00:05:36]-[00:06:29] | Untriaged | V2 | Nearest `multi-speaker-speech-production` (stems per speaker) and `viseme-drive` (one face). The README states modes, not effects, and the two-speaker output went unjudged |
| U2 | A long continuation re-reads its reference: "repeated actions can occur", tuned by `ref_img_index` and `mask_frame_range`, and large mask ranges add artifacts | README | README limitations | Untriaged | V2 | Nearest `reference-shows-only-invariants` and `segment-on-the-master-clock`; neither covers in-model autoregressive continuation. Vendor statement only |
| D1 | "Based on Wan rather than Minimax" | one | [00:01:44] | Dropped | corroboration table | A passing aside, corrected above |
| D2 | GGUF under 8 GB | one | narration | Dropped | corroboration table | Untested by him |
| D3 | Length field "set to 4,000" | one | [00:03:52] | Dropped | corroboration table | Unit never stated |
| D4 | The outro and the vendor's English-lesson demo clip | - | - | Dropped | corroboration table | Sample content |

## Lead L1: an audio-first face pass for arm d's on-screen lines

Arm d (shipped 11-19) lays ElevenLabs voices over H3 picture whose mouths were made without those
lines. On the Front Row Job the picture carried no spoken line at all; in the dub rounds the mouths
followed H3's own stripped speech. An audio-driven model inverts the order: the shipped ElevenLabs
take drives the face. That is the 11-19 study's A10, "dialogue before picture so mouths follow the
line", once "routed" to H3 `ref_audios`, which the operator has since rejected for speech, and never
built. Per-speaker inputs fit arm d's per-character stems.

**Return when all of these hold:**

1. The operator says which mismatch "not matching always" meant, and chooses to test the mouth
   half. This changes the order of a shipped route (E1), so it is his call.
2. The weights are on disk from a **night download, operator's call**: the INT8 transformer (about
   16 GB), Whisper-large-v3, UMT5-XXL, a Wan 2.1 VAE, the distill LoRA and SAM 3. The avatar node
   runs from a ComfyUI checkout separate from the one H3 production runs in, and the CUDA and
   FlashAttention path is confirmed on Lynx's ARM64 stack first.
3. The test is the Front Row Job's on-screen lines with their arm d voices, judged against the
   shipped cut, with each reference's expression stated, and one distressed line from a reference
   that shows distress beside one from a neutral reference, so C2's confound separates.
4. The components' licences are read per `motion-route-selection` step 2.

Lip timing stays sighted until Lynx has a landmark instrument ("lip motion: no landmark library on
Lynx", el-dub-r2).

## Against the operator's routes

- **Arm d stays shipped.** This source does not show an audio-driven model beating it, only that an
  MIT local route exists that would put the ElevenLabs take first.
- **Casting (v3 Voice Design) is untouched**; L1 would consume those voices.
- **H3 `ref_audios` for dialogue stays superseded for speech** (11-19); nothing here revives it.
- **Micro-drama stays parked** until new intakes show microexpressions working.

## Replication

Nothing remade. His three clips have no goal (a betrayal line, a stock monologue, a demo two-hander),
so a remake would decide nothing (`tests-need-content-with-a-goal`), and nothing runs from on-disk
models. The workflow is Patreon post 176263676; the fetch returned HTTP 403, so whether it is public
is unverified. No login, no retry.

## Proposals (not landed)

- **E1, L1:** test an audio-first face pass on arm d's on-screen lines, held as
  `shift-lead-adta-audio-first-face-pass`, blocked on the operator's choice and a night download.

## Plan homes

Rows drew on `talking-avatar` (`motion-route-selection`, `paced-realtime-measurement`),
`character-identity-continuity` (`reference-shows-only-invariants`), `generated-speech-acceptance`
(`instruction-following-judged-on-audio`: emotion adherence needs a watching judge),
`multi-speaker-speech-production` and `music-video-production`. `voice-io`, `video-assembly`,
`live-system-demo-film` and `generated-music-acceptance` drew no row: nothing here reports a live
voice path, an assembly step, a demo film or music.
