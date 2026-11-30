---
source: youtube:wuH3UNajxXI
kind: video
url: "youtube:wuH3UNajxXI"
urls:
  - https://www.youtube.com/watch?v=wuH3UNajxXI
title: "Seamless Continuation workshop for AI Filmmaking Tutorial | Effy short + more (re-mined)"
author: "Fox Fur Essence Films (first-party live workshop on local MiniMax H3, author of the Civitai workflow Seed Hunter; voice F of the 2026-11-22 batch)"
words: 21278
extracted: 16
accepted: 0
declined: 2
leads: 5
already_covered: 2
untriaged: 4
currency: 3
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-seamless-talking-take-quality-wave
siblings: 0
fetches: 5
rescan_when: the held replica shift-replica-1130b-top-physics-plate returns its verdict (rows 1, 3, 10); or a second external channel shows a locked audio latent timing a non-speech action; or gravitone pipeline/production-shots.py gains audioLock, loraStrength, sampler, scheduler or unet keys; or Seed Hunter 3.5 (de-roping) is published; or 8 weeks elapse (2027-01-25)
---

# Seamless continuation workshop, re-mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `seamless-talking-take-quality-wave`, board run
`shift-1130b-seamless-talking-take-quality-wave`. The operator ordered a re-process of a video
already mined on 2026-11-22 as voice F of
[2026-11-22-composing-continuity-batch](2026-11-22-composing-continuity-batch.md). This note
records only what is new against that note, and closes that note's open rows where this run
settles them. One miner read the whole transcript (2 h 22 m, 21,278 words) and the source's
published workflow. No GPU, no ComfyUI call, no model download. Phase 7.7: gate=skipped.

**Class and expected yield, stated first:** a first-party practitioner workshop, live sub-class.
What happened on stream is reliable; what his workflow does is a claim. Expected: currency, the
11-22 leads settled one way or the other, catches against a corpus now mature on H3 from our own
labs, no accepts. That held: 0 accepted, 5 leads, 2 caught, 4 untriaged, 3 currency, 2 declined,
1 replica held.

**Voices.** One channel. RuneXX (a published Hugging Face workflow set) and the NativeAudioLock
workflow author enter only as published graphs our lab read on 2026-11-27, each counted once
where it states the same thing. Our own lab and quest runs are evidence read in our tree (V2),
never voices.

**Admission.** The **+3 bar** governs. `SCORECARD.md` read on 2026-11-30: the last nonzero fp is
2026-11-19 and no re-derivation is recorded, so the Phase 5 Step 4 step-down has not fired. Not
lowered. The highest scored row reaches +1 raw. `auto=0/4/0`, **fp=0**.

## Operator direction this run carried

Every video stands alone and must produce its own evidence of its technique at production
quality. The plan's row, The Top as one 60-75 s talking take built from overlap continuations
with an end pin every second link, asks the question the operator already closed (2026-11-19:
chained-H3 continuity of that shape dropped; 2026-11-30: the one-room long take ended). It is
**not banked**. The miner's replacement, a cut film that tests the workshop's two new techniques
on The Top's real defects, is banked held instead.

## What the stream actually showed

On stream he produced one continuation (15 s, 5-frame overlap, 12 steps, turbo LoRA off, 1.0 MP),
and it failed twice: the walk-to-the-door prompt cheated (a 360-degree turn, then a door from
nowhere, [01:01:30], [02:15:05]) and the line timed "at 1 second" started at 0 s ([01:33:54],
[01:46:09]). He concluded the seam was "really just a regen situation" [02:02:30]. Never shown:
the forced-audio regen (it ran while he was away, [02:04:14]), the end-pin quality wave
([00:56:35]-[00:58:18]), any chain of three or more links.

## What the promotion read found

- **The workflow is what the miner read, and its new parts ship switched off.** Civitai model
  2881362, version 3453566 "v3.0" (2026-11-05), file "FoxFurEssence H3 Seed Hunter v3.json",
  446,274 bytes, re-downloaded by the lander: byte-identical to the miner's copy (sha256 prefix
  `8c4df9a03003da05`). Parsed as data only, nothing executed. The group "Force <Audio 1> into
  Latent (Custom Audio)" holds `VAEEncodeAudio` (256), `SetLatentNoiseMask` (255),
  `SolidMask` value 0, 32x32 (257), `LTXVSeparateAVLatent` (253) and `LTXVConcatAVLatent`
  (254), **all bypassed (mode 4) in the shipped file**. The continuation guide ("Guide for 1st
  Pass", `MiniMaxH3AddGuide` frame 0, node 296) and "Audio Overlap" (`TrimAudioDuration`, 327)
  are muted (mode 2). Live defaults: UNET `minimax_h3_fl2va_pruned_int8_convrot` driven through
  `MiniMaxH3ReferenceToVideo` (node 5, 1344x768, 124 frames, `max`), `er_sde`, `beta` 8 steps,
  LoRA `minimax_h3_ref2v_turbo_silver_dareties_comfy_pruned_v2` at **0.75**. The label "multiple
  of (17n+5) like 5, 22, 39, 56 ... otherwise you get ghosting" is present verbatim.
- **Licence, read at the source.** The JSON states none. Civitai's model permissions (API,
  fetched by the lander): `allowCommercialUse` Image, Rent, RentCivit, Sell; `allowDerivatives`
  true; `allowNoCredit` true; `allowDifferentLicense` true. Rebuilding the five-node lock from
  stock nodes copies no file of his; the replica does exactly that.
- **Our ComfyUI supports the lock with stock nodes.** Version 0.42.1. `SetLatentNoiseMask`
  (`nodes.py` l.1567), `SolidMask` (`comfy_extras/nodes_mask.py` l.180), `VAEEncodeAudio`
  (`nodes_audio.py` l.67), `LTXVConcatAVLatent` (`nodes_lt.py` l.897), `LTXVSeparateAVLatent`
  (l.972). `LTXVConcatAVLatent.fit_audio` reshapes the 32x32 mask to the audio latent and pads a
  short track with zeros under a mask of ones, so the model generates freely after the forced
  audio ends. A track must therefore cover the whole clip if the whole clip is to conform.
- **Three external publishers wire the same lock; one claims it times action.** Seed Hunter (F),
  RuneXX's music-video stage 1 (lab `research/R2-graphs.md` l.110-111) and the NativeAudioLock
  node (l.20, l.127; no LICENSE file in any of its three repos) all lock audio for **lip sync**.
  Only F says it also times a non-speech action ("the timing of that [vomit] was automatic"
  [00:17:28]), in prose, unshown. Our lab proposed the lock (R2 proposal 3) and never ran it.
- **A caution the miner did not carry.** Quest LOG l.33 (2026-11-21, S13): the track anchored
  at frame 0 as a typed input made the take follow its blockout's motion curve **less**, r 0.59
  to 0.31. That was the `MiniMaxH3AddGuide` audio anchor, not the latent lock, but it says an
  audio input can compete with a video reference. So the banked row tests the lock **without** a
  plate, and drops the miner's plate-plus-lock arm.
- **The Top's script says what the miner quoted.** gravitone
  `foundry-out/scout-outlines/2026-11-09/rethink-1116/2026_10_24_c_20.json`, format: "No lip-sync
  anywhere: while he spins the face is a blur of stripes, and when it shows it is a painted face
  that changes only on cuts." 13 shots summing 47.0 s; 12 lines T1-T12, 837 characters with tags.
  Its own first risk: "If nobody laughs at 'I'm resting', rewrite, do not render."
- **The LTX rough-cut defects hold, re-sampled by the lander** (`production/2026_10_24_c_20/
  clips/`, 2 fps contact sheets from the clips themselves). s06 (121 frames): the top stands
  upright and nearly still for 5 s; the script wants it to "circle visibly faster with a bigger
  lean". s07 (73 frames): the top stays at the centre of the dashed circle while the frame
  zooms; the script wants "a widening spiral". s04 (97 frames): the lean straightens and the
  body drifts; no circle sweeps and no pencil circle draws. The film's payoff, the run-down
  performed, never happens. The rough's last frames are lost ("Codex --ephemeral", manifest).
- **`production-shots.py` hard-codes what the miner said, and one more key.** gravitone
  `pipeline/production-shots.py` at 2311abdb (2026-11-23): `strength_model: 1` (l.87),
  `res_multistep` (l.119), `simple` (l.120), and `UNET =
  minimax_h3_ref2va_pruned_int8_convrot` (l.42). It already takes `refVideos` (l.7), `refAudios`
  and `guideClip` (l.102, no audio carry). It has no audio-lock path.
- **The 11-22 rescan condition was met before this run.** gravitone
  `foundry-out/production-fixture/quest-2026-11-21/LOG.md` rendered chains of 3 to 17 links. The
  look hardened link by link (l.191: chain A edge x1.84, grain x3.6, flat share 0.41 to 0.24),
  and with pinned painted destinations it still hardened in the last minute (l.362).
- **Models and tools on disk.** `minimax_h3_fl2va_pruned_int8_convrot`,
  `minimax_h3_ref2va_pruned_int8_convrot`, `minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16`,
  `pika_h3_flex_fl2va_comfy_bf16`, audio VAE; Blender 4.2. Not on disk and not needed:
  Singularity v1.3, Dareties, the latent upscaler (needs ComfyUI 0.44).

## Candidates

G/R/C per Phase 5; raw = GAIN - RISK. Leads and currency run under the corroboration table.
"New" = not in the 11-22 note.

| # | Candidate | Voices | Anchor | G/R/C | Raw | Outcome | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Lock a supplied track into the audio latent (noise mask 0): lips, head moves and sound-timed action follow it; every other sound is lost (new) | F; lock wiring also RuneXX, NativeAudioLock (lip sync only) | [00:15:57]-[00:17:28], [00:24:24]-[00:25:17]; workflow group, bypassed | 3/2/2 | +1 | **Lead, held replica arm L** | +3; render-bound | No home: `music-video-production` and `video-assembly` say "locked track" only in the edit sense. The action-timing claim is one voice, prose, unshown. A third mechanism, distinct from the `fully_copy` copy marker and the AddGuide audio anchor |
| 2 | Pad a forced line with leading silence when "at 1 s" is ignored at a continuation head (11-22 row 4) | F | [01:33:54]-[02:04:14] | n/a | n/a | Lead, mechanism now named | corroboration table | The regen was never shown. Folds into row 1 on a dialogue host; recommended as a third arm on the FRJ teaser row, not applied |
| 3 | A reference video dropped to ~480 px copies motion, not appearance (new) | F | [00:15:07]-[00:15:32]; V2V note | 2/2/1 | 0 | Untriaged, **render-bound: arms P480/P768** | +3 | Boundary on `motion-plate-library` (appearance-free plates, lowest render tier). Miner's +1 convergence (11-22 row 12, Sirio) struck: limbless pills, not resolution as the normaliser |
| 4 | Pick the emotional stretch of a voice-clone source (new) | F | [01:13:10]-[01:14:01] | 1/2/1 | -1 | Untriaged | +3 | `character-voice-design` covers design, not clone selection; our cast voices are v3 designs |
| 5 | Shape a character's intonation per phrase in the edit (+40/-30 pitch) (new) | F | [01:19:14]-[01:21:33] | n/a | n/a | Lead | corroboration table | No home. Use: the gravitone dub layer (11-19: the man's voice still off). CPU, needs an operator listen |
| 6 | Never name what must not appear; describe the wanted state (new) | F | [01:15:45]-[01:16:38] | 2/1/1 | +1 | Untriaged | +3, convergence struck | F is the first external voice beside inbox 2026-11-30 (image-prompt-composition, a gravitone lead, our run). Quest l.363: naming an unwanted window as absent "did nothing". Miner's +2 counted our lead as a voice |
| 7 | Relative height by comparison, "slightly taller than subject one" (new) | F | [00:58:44]-[01:00:01] | n/a | n/a | Lead | corroboration table | No home; prose, one model |
| 8 | After three failed rewrites, give a rough pose keyframe (new) | F | [01:26:03]-[01:27:47] | - | - | Caught | catch | Inbox 2026-11-30 music-video-production "start from a still" says it more strongly |
| 9 | An ultra-wide location picture informs a portrait tracking shot (new) | F | [01:41:48]-[01:43:34] | 1/2/1 | -1 | Untriaged | +3 | Our record leans against it: moves that reveal space invent the room (inbox 2026-11-30 frame-direction, cinematic-language) |
| 10 | FL2VA chases a clean picture, ref2va follows references; his default loads FL2VA weights through the reference node (new) | F | [00:44:41]-[00:45:58]; workflow node 4 + 5 | n/a | n/a | Currency; arm F | corroboration table | Dates the 11-19 Flex FL2VA pick. Arm F removes the model confound |
| 11 | Same-seed fine-tune comparison: Prism/Eros waxy against Singularity v1.3; "v2 ... still sucks" (new) | F | [00:04:45]-[00:12:58] | n/a | n/a | Currency, recorded only | corroboration table | Models not on disk |
| 12 | De-roping: temporal upscale of fast spans, resample, restore speed (new) | F | [02:15:30]-[02:18:35] | n/a | n/a | Lead | corroboration table | Seed Hunter 3.5 unreleased. Return: its release |
| 13 | The published continuation recipe: 17n+5 overlap or ghosting, overlap audio carried, cuts when you can | F | workflow label 502, nodes 296, 327 | - | - | Caught, plus currency | catch | `generated-shot-sourcing` § moving reference; `production-shots.py` `guideClip` carries no overlap audio (a detail for the latent-handover row) |
| 14 | End-pin quality wave every second link (11-22 row 2) | F | [00:32:43]-[00:33:34], [00:56:35]-[00:58:18] | n/a | n/a | **Declined for now; 11-22 row 2 closed** | corroboration table | Never shown on stream. Our quest chains (3-17 links) with pinned painted destinations hardened anyway (LOG l.191, l.362). The per-link reset test belongs to a shape the operator closed 11-19 and 11-30. Return: an operator call to reopen long takes |
| 15 | 12 steps without the turbo adapter on continuations; full-strength turbo cooks skin (11-22 row 9) | F, RuneXX | [00:03:54]-[00:04:19], [00:33:59]-[00:34:25]; workflow 0.75; R2-graphs l.35-36, l.109 | n/a | n/a | **Currency; 11-22 row 9 resolved** | corroboration table | Under-drive the adapter, do not drop it. See below |
| 16 | Keep VRAM headroom to edit while rendering (`--reserve-vram 2`) | F | [01:17:05]-[01:17:32] | - | - | Declined | no use | Lynx is unified memory; a machine setting, not a technique |

Auto: 0 accepted, 4 rejected below the bar (3, 4, 6, 9), 0 escalated. No accept, so no Phase 7.5
seam is owed; the held row's seam is named below.

### Row 15, resolved: the "three voices" count

The miner wrote "convergence (3rd voice: RuneXX 0.6, lab 0.6, Seed Hunter 0.75)". Counted by
channel: **two external voices**, F (workflow LoRA 0.75 with `er_sde`/`beta`, his tip "8+4 ...
Turbo LoRA at 0.5-0.75 str" for quality) and RuneXX (Shot-by-Shot and Long-Shot graphs: ref2v
turbo 4-step v0.1 at 0.6, `er_sde`/`beta`, 6 steps; R2-graphs l.35-36). Our lab's 0.6 result (0
pasted second figures in 100 takes at 6 steps, 15 of 15 at 4; music-clip LESSONS 2.12.0 l.58) is
local evidence, not a voice. **Opposite default, recorded with its discriminator:** the
NativeAudioLock template runs no LoRA at 20 steps (`res_multistep`/`beta`), and F's own stream
ran the continuation at 12 steps with the LoRA off. Our lab measured that branch: at a face of
about 105 px the base model at 20 steps is no better than the 4-step turbo, at three times the
cost (`production-shots.py` l.30; LESSONS 2.12.0). The discriminator is the step budget: a
template that never counts cost drops the adapter; every graph that runs 4-8 steps under-drives
it. So 11-22 row 9 resolves as "under-drive the adapter (0.6-0.75, `er_sde`, `beta`), never drop
it for more steps". The skin claim itself stays unmeasured. Nothing lands in the corpus: the
inbox application (2026-11-30, character-identity-continuity, 0.6/er_sde/beta) gains F and
RuneXX as external voices on the recipe, not on its duplicate-figure effect.

## The 11-22 note's open rows

| 11-22 row | Status after this run |
| --- | --- |
| 2 end-pin reset | Closed against for now (row 14) |
| 3 never grade before continuing | Unchanged, untriaged: no new evidence |
| 4 forced audio at a continuation head | Still a lead; its mechanism is now named (row 1, row 2) |
| 5 three takes of a blocked 12 s gen | Unchanged, untriaged |
| 7 last frame as a blocking reference across a cut | Unchanged, untriaged |
| 9 turbo adapter strength against steps | Resolved (row 15) |
| 16 words from the built scene | Not this source (voice S) |

The 11-22 note is edited in this commit: rows 2 and 9 marked resolved, row 4 annotated, `leads`
5 to 3.

## The replica, held: `shift-replica-1130b-top-physics-plate`

The Top Who Could Not Fall (gravitone plot 2026-10-24/c-20, 47 s, 9:16, 704x1280, 13 shots, no
lip-sync) finished on H3, with the workshop's two new techniques aimed at its three physics
shots, judged as a finished film.

- **Plates (CPU, Blender 4.2, Workbench):** one continuous run-down, a striped two-grey lathe of
  the top with a marker sphere on the stem, on a bare near-white plane. Heavy symmetric top,
  Euler equations by RK4, spin decaying so precession and nutation rise; the shot 7 spiral is
  authored to the script (said so on the page); Bullet takes the rim contact for the fall.
  Cameras matched to shots 4, 6, 7. Each plate rendered at 480x864 and 768x1344. The .blend is
  kept as the asset.
- **Arms on the physics shots** (frames on the 17k+5 grid, all <= 158): s04 107, s06 124, s07 90,
  s10 90. **A** FL2VA Flex 6-step, first+last keyframes, the production route (control, all 13
  shots). **P480** ref2va int8, ref2v 4-step LoRA 0.6, `er_sde`, `beta`, first keyframe
  `AddGuide(0)`, the 480 plate as a soft `<Video 1>` (s04, s06, s07). **P768** as P480 at 768
  (s06, s07). **L** ref2va as P480, no plate, the shot's premix forced into the audio latent by
  stock nodes (s06, s10). **F** Flex FL2VA weights through `MiniMaxH3ReferenceToVideo` with the
  480 plate (s06).
- **Sound:** T1-T12 in The Top's saved ElevenLabs v3 design voice; whirr, wow-wow and clatter
  synthesised on the CPU from the plate's own spin, precession and contact times, so plate and
  locked track agree by construction. YuE2 is not used for any sound.
- **Pass/fail, written before render:** s06 circling rate in the last second >= 1.3x the first
  and r >= 0.6 against the plate; s07 path radius grows across two turns; s10 rim impact within
  2 frames of the locked clatter; look leak = top-region saturation drop over 25 % (P768 vs
  P480). Falsifier: if P480 does not beat A on s06 and s07, a soft reference does not carry rigid
  physics here; if L misses by more than 2 frames, the lock does not time action on our stack.
- **GPU about 160 min** (13 Flex-6 clips at about 326 s = 71 min; 8 ref2va arm clips at about
  5-6 min; a reseed allowance).
- **Blocked on:** ElevenLabs credits (~1k for 837 characters plus retakes), and the
  `production-shots.py` job keys below landing as a gravitone change. Nothing is written in
  gravitone by the replica.

## Proposals (not landed)

- gravitone `pipeline/production-shots.py`: read `loraStrength`, `sampler`, `scheduler` and
  `unet` from the job (l.42, l.87, l.119-120), and add `audioLock: {file}`: `VAEEncodeAudio` ->
  `SetLatentNoiseMask(SolidMask 0)` -> `LTXVConcatAVLatent` with the video half from
  `LTXVSeparateAVLatent`, into the sampler latent; padded tails stay generated.
- **FRJ teaser row** (`shift-replica-1130b-studio-teaser-critic`): a third gate arm with the
  Tomas line locked into the audio latent, padded with about 1 s of leading silence, beside its
  AddGuide-audio and copy-marker arms. Recommended, not applied: that row is another lander's.
- `music-video-production` or `video-assembly`: row 1 as a technique only after the replica's
  arm L verdict or a second external voice on action timing.

## Plan homes

Rows drew on `video-assembly` (`motion-plate-library`, `generated-shot-sourcing`),
`music-video-production`, `character-voice-design` and `image-prompt-composition`.
`character-identity-continuity` drew row 15's recipe only; `frame-direction` and
`visual-style-locking` drew no row.
