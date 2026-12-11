---
source: "youtube:0mT4p86ZxGQ"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=0mT4p86ZxGQ
title: "Generate ENTIRE AI MOVIES with this NEW METHOD! [FREE & LOCAL]"
author: "Mickmumpitz"
words: 2240
extracted: 37
accepted: 1
declined: 0
leads: 5
already_covered: 19
untriaged: 1
currency: 1
dispatched: 0
applied: 1
shipped: 0
held: 1
fetches: 4
run_id: local-ltx-shot-by-shot-pipeline
siblings: 0
rescan_when: "the operator's verdict on the held replica shift-replica-lsbs-keepers-answer; or his workflow file is readable without a sign-up (sampler, steps, colour-match settings); or an audio ID-LoRA for LTX 2.5 ships; or 8 weeks elapse (2027-02-05)"
---

# Mickmumpitz, modular shot-by-shot LTX movie pipeline, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `local-ltx-shot-by-shot-pipeline`, one video, one voice. A 642 s feature demo
of a node-graph movie workflow: a face close-up and a full-body reference (turned slightly) and a voice sample per
character feed a start-frame image model; each shot is image-to-video on LTX 2.3 with an audio-reference identity
LoRA; each new shot group carries a colour-match node referencing the first shot; an assembler cuts the shot groups
in order. The shown payoff is a re-cast: new reference images and voice, no prompt edits, the trailer re-queued
(07:20-07:45). Expected yield for this class (feature demo, sample of one, no parameters spoken): leads and one
replica, rarely a rule.

**Outcome.** One amendment lands, and it does not come from the video: it comes from the attached LTX-2 subtitles
thread, checked against the runtime we run. **At a guidance scale of exactly one a negative prompt is absent, not
weak**, and the runtime's generic attention-guidance node does not hook the LTX transformer. Our own default LTX graph
carries a negative that nothing reads, and its notes claim an effect. Amendment to `negative-prompting`, application
`node--negative-prompting` (applied `task`, `unmeasurable` until one render pair). The video's own method (reference
start frames, per-shot colour match, prop sheets, a re-cast for the price of one regeneration per shot) is held as one
full-video replica for the operator's watch.

## Verification of the miner's report

- **Runtime source (lander, read only, version file 0.42.1).** `comfy/samplers.py:610-611`: at a scale close to 1 the
  unconditioned pass is set to `None` unless `disable_cfg1_optimization` is set. `comfy_extras/nodes_lt.py:1225-1230`:
  `Guider_LTXAVDualCFG.predict_noise` falls back to single CFG when `video_cfg` equals `audio_cfg`; only the unequal
  path sets `disable_cfg1_optimization` (comment at :1242). `comfy_extras/nodes_nag.py:84-85`: `NAGuidance` sets
  `attn1_output_patch` and disables the cfg1 skip. `attn1_output_patch` call sites in `comfy/`: `ldm/flux/layers.py:247,352`,
  `ldm/krea2/model.py:102`, `ldm/modules/attention.py:1125` (inside the generic `BasicTransformerBlock` at :1023);
  nothing under `ldm/lightricks/` reads `transformer_patches`. **Correction:** the miner cited the LTX block as
  `lightricks/model.py:510-564`; the audio-video model our graph loads uses `BasicAVTransformerBlock`
  (`lightricks/av_model.py:85`). It does not call the hook either, so the finding stands.
  `LTXVReferenceAudio` exists (`nodes_lt.py:1005`, "~5 seconds recommended (training duration)", identity guidance
  default 3.0 with an extra forward pass). No LTX LoRA in the loras folder. No third-party node pack with an LTX NAG.
- **Gravitone @ `19c89737`.** `pipeline/video/ltx-i2v-api.json` `452:419` text as quoted; `452:427` and `452:445`
  `LTXVDualCFGGuider` at 1/1; `lib/imaging/video/comfyLtx.ts` touches neither scale nor the negative.
  `ltx-i2v-api.md:64-66` claims the negative "leans against illustrated looks", and **`:79` (missed by the miner)**
  credits the still's look holding "through the 'cartoon' negative". `scene.ts:326` motion line confirmed;
  `scene.ts:41` `REPLICA_NEGATIVE` exists for stills. `pipeline/trailer/cut.mts:33` (`Scene` type) and `:71` (video
  filter chain, no grade) confirmed.
- **LTX-2 discussion #37 (lander fetch 1).** Comments confirmed: the poster says text and Chinese in the negative did
  not help; an LTX.io org member suggests "subtitles" in the negative; "cfg 1 will ignore negative prompt i think";
  a third user points at a third-party "LTXV NAG" node "for negative prompts with CFG 1". No reply confirms any fix.
  The miner's "Lightricks staff" is the org badge, not a stated role.
- **Aurel Manea post (lander fetch 2).** 480p first pass with actor images prepended, saved at 12 fps; two 1920x1088
  inputs; "always use only 3 steps in LTX"; "when the action gets going everything fails"; OOM, split in two runs.
  **Corrections:** the 0.6 denoise that "starts adding hands to the legs" above 1920p is the **Wan refiner's**, not an
  LTX refine (A2); the page names a 3090 and 64 GB RAM, "24 GB" is inferred (A5).
- **Transcript sample (8 of 37 catalogue rows, 22 %).** M02 (07:20-07:45, swap images and voice, "I don't touch a
  single prompt"), M04 (01:16, "the new LTX ID LoRA"), M13/M14 (04:12-04:28, combined sheet "usually works best";
  turned slightly "improves consistency a lot"), M17 (05:07-05:25, vague description plus a short one), M23 (06:24,
  colour match "references your first shot ... you can bypass it"), M24 (06:35, references the previous shot to zoom
  in), M25 (06:49, asset group "right above the shot where I first used the asset"), M28 (08:27-08:56, 360 image,
  crop per character). All found as stated.

## Catalogue

Our words; evidence is a transcript timestamp, the attached page, or runtime file:line. Defect classes per the
2026-12-11 defect ledger (A identity, B face size, C seams, D ghosts, E props, F camera, G motion, H beats, I voice,
K edit, L "visibly AI", M story, N colour, O burned-in text).

id | rule, our words | evidence | class | our stack today | verdict
---|---|---|---|---|---
M01 | A movie is built shot by shot: references, a start frame per shot, then image-to-video per shot | 00:00-00:25, 04:35-05:58 | A, C | board-first (keyframes then clip), operator 11-20 | covered
M02 | Nothing baked in: every shot pulls from one reference group, so swapping images and voice re-queues the film with no prompt edits | 07:20-07:45 (checked) | A, I | never measured; no re-cast timed | test (replica)
M03 | Pick the video model for iteration speed; recent LoRAs closed most of the gap | 00:51-01:16 | L | operator 10-20: LTX default plus x2 | covered (decision on record)
M04 | Voice identity per character through an audio-reference ID-LoRA | 01:16 (checked), 04:16, 05:42 | I | node present in the runtime, weights absent; ElevenLabs | lead L1
M05 | Two image-model sizes, licence trade-off | 01:36-01:57 | - | that model family retired 11-08 | not ours
M06 | Custom-node installs fail silently; update the host first | 02:06-02:35 | - | weight doctor in gravitone | not ours
M07 | Each loader carries a note naming the download and folder | 02:35-02:58 | - | `ltx-i2v-api.md` file table | covered
M08 | Quantised weights for low VRAM | 02:58-03:10 | - | int8 weights in use | not ours
M09 | Image resolution: default, higher if the GPU allows | 03:35-03:45 | B, L | stills from Codex image_gen | not ours
M10 | Video at 720p first, 1080p often possible | 03:45-03:55 | B | 960x576 (`comfyLtx.ts`) | untriaged (raises face px; no cost or quality measure here)
M11 | Two character references: face close-up and full body | 03:55-04:05 | A | cast sheet on every keyframe request | covered (reference-shows-only-invariants)
M12 | Strip the background and join face and body on one sheet | 04:05-04:12 | A, D | neutral field rule | covered
M13 | Face, body or combined; combined usually best | 04:12-04:16 (checked) | A | one sheet | covered (unmeasured preference)
M14 | Full-body reference turned slightly, for the side view | 04:16-04:28 (checked) | A | three-quarter head angle ruled; body angle not stated | covered (claim unmeasured)
M15 | Improvise or script, but work through shots in order | 04:28-04:45 | M | board-first, beat sheets | covered
M16 | Up to four references per start frame; places and props too | 04:58-05:07 | A, E | sheet plus plate | covered
M17 | Keep the character vague in shot prompts so the lead can be swapped; add a short description for consistency | 05:07-05:25 (checked) | A | identity-split-from-state: one identity slot | covered (our rule resolves the tension)
M18 | Run only the nodes an output needs | 05:25-05:32 | - | per-shot API graphs | not ours
M19 | Unhappy with an image: change prompt or seed | 05:32-05:42 | L | same | covered
M20 | Video group sets length, seed, native or low-then-upscale, voice reference on or off | 05:42-05:55 | C, I | half-size pass plus x2 latent upscale, seed and seed+1 | covered
M21 | A fixed prompt format per video shot | 05:55-05:58 | L | motion, camera, light (`scene.ts:326`) | covered (format not shown)
M22 | Shot duplicator and a reorderable shot list | 06:00-06:24 | K | `cut.mts` edit order | covered
M23 | Every new shot gets a colour match against the first shot; bypassable | 06:24-06:35 (checked) | N, C | none in `cut.mts:71`; range and matrix rule only | test (replica, three arms)
M24 | A close variation in one scene references the sheet and the previous shot's start frame | 06:35-06:46 (checked) | A, C | end frames painted from their start | covered (image conditioning, not the dropped video chain)
M25 | A prop is designed once in an asset group above its first shot, then referenced | 06:46-07:05 (checked) | E | cast sheet only, no prop step | test (replica, prop shots)
M26 | A hand sketch can seed the prop | 07:05-07:20 | E | attached images accepted | covered
M27 | Assembler in set order; shots saved individually; versions labelled | 08:56-09:25 | K | `cut.mts`; raw kept beside graded | covered
M28 | 360 environment, cropped behind each character for shot and reverse | 08:27-08:56 (checked) | C, F | Blender blockout chosen 12-10 | lead L3
M29 | The finished trailer: one protagonist across shots, lip-synced lines, an anchor insert, a re-cast version | 00:00-00:51, 09:25-10:13 | A, I | - | practice evidence for M02, M11-M14, M23 (one voice, no retake counts)
A1 | Low-res motion pass with actor images prepended, then a 3-step refine with the same images | Aurel (checked) | A, L | two-stage refine judged below the floor 12-11; first-stage model not on disk | not ours
A2 | Refine denoise 0.6 above 1920p repeats hands on legs; lower it at high output size | Aurel (checked; Wan refiner, not LTX) | E, D | no refine pass in use | lead L4
A3 | Fast action fails, slow motion holds | Aurel (checked) | G | ledger G "more motion more bugs" | covered (second voice for G, no mechanism)
A4 | Two 1920x1088 inputs: actors on grey and the real first frame | Aurel (checked) | A | sheet on grey | covered
A5 | Both stages in one graph ran out of memory; split into two runs | Aurel (checked; 3090 named, 24 GB inferred) | - | one graph per clip | not ours
S1 | "subtitles" in the negative (LTX.io org member, untested) | #37 (checked) | O | negative node exists, inert at 1/1 | covered by S2 (inert as wired)
S2 | At CFG 1 the negative is ignored; a third-party LTX NAG node gives negatives at CFG 1 | #37 (checked) | O | negative inert (verified); pack not installed | landed (amendment) + lead L2
S3 | The runtime's generic attention-guidance node patches a hook the LTX blocks never call | `nodes_nag.py:84-85`; call sites above | O | - | landed (amendment, application)

Counts: 37 rows; 1 landed (S2+S3 as one amendment, S1 inside it); 3 into the held replica (M02, M23, M25); 5 leads;
19 covered; 7 not ours; 1 untriaged (M10); 1 currency (00:51, his "fast enough" claim: our own 101 s per 5 s clip
at 960x576 is the better number, nothing to land).

## Burned-in text: the ledger and the prompt disagree

The cluster prompt called burned-in subtitles open; the defect ledger's row O says "solved by rule", with 0
operator verdicts on our cuts and two near-misses. Both are partly right. **In our evidence the defect has not
appeared in a cut**, so it is not an open blocker. **But the rule is not enforced at the video stage of the LTX
route**: the stills carry a real negative (`REPLICA_NEGATIVE`), the edit layer keeps text out of keyframes, and
then the LTX motion line carries no exclusion clause and the LTX negative is read by nothing. "Solved by rule" holds
for keyframes and the edit; for LTX video it is unobserved and unenforced. The ledger row should read so. The
replica below has four on-camera dialogue clips (the case where models burn captions most), so it reports whether
the exposure is real on our route before any proof is spent on it.

## Triage (lander re-score; bar +3, G/R/C)

row | read | G | R | C | decision
---|---|---|---|---|---
Amendment: scale one means the negative is absent; attention-space guidance only if the blocks call the hook (S1-S3) | real gap | 2 (step 4's rule "raise the guidance scale a step" inverts on a distilled model at exactly one) +1 convergence (a forum user, unconfirmed, and the runtime authors' own code and comment, independent of each other; the poster's failed negative is consistent) = 3 | 0 (lander read the runtime and the tree; append: every existing sentence stays true) | S | **accept, +3**, landed. Not render-bound: a property of the guidance arithmetic and the code path, not of how a frame looks
Application `node--negative-prompting` | real gap | records the seam of the landed amendment (Phase 7.5 step 4) | 0 | S | landed with the amendment
C4 per-shot colour match, origin the shot's own start frame vs the first shot | partial | 1 (boundary of continuation-level-matching to independent shots) | 1 (one voice; does our LTX drift from its start frame at all?) | M | held: replica arms; return: the operator's verdict on the colour arms
C5 re-cast costs one regeneration per shot | partial | 2 | 2 (prose, one shown re-cast, no retake count) | M | held: replica re-cast pass
C6 prop sheet minted once and attached wherever the prop shows | partial | 1 | 2 | S | held: replica prop shots
P1 subtitle-clause proof (one dialogue shot, 4 seeds, 3 arms, about 25 GPU min) | thin | - | - | - | **not banked**: the replica's four dialogue clips answer first whether the defect occurs on our route; spec kept below with its return condition

`auto=1/0/0`, `fp=0` against the miner: his accepts were the amendment and the application, and both survive, with
the LTX block citation corrected and the doc claim at `ltx-i2v-api.md:79` added. His application-only score G3 was
not used; the application lands as the amendment's apply record.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

Gravitone at `19c89737`. Nothing edited there.

1. **Blocker 1, identity across cuts (A):** no code seam before the replica. If the re-cast holds, the trailer
   folder gains a `cast/` sheet referenced by every keyframe request (`.claude/skills/trailer-clip/SKILL.md`, the
   keyframe stage), so a re-cast is one folder swap. Measure: in the replica, shots needing any retake beyond the one
   regeneration (claim: zero), and identity on shots 3 and 8.
2. **Blocker 3, props through action (E):** same shape, one `assets/` sheet per prop attached to every start frame
   showing it. Measure: lens intact on shots 6-9 of the replica.
3. **Blocker 4, continuity across cuts (C, N):** spec G3. `pipeline/trailer/cut.mts:33` adds
   `grade?: { r: number; g: number; b: number }` to `Scene`; `:71` inserts, after `setsar=1,` and only when `grade`
   is set, a per-channel offset in full range with range and matrix stated both ways (the music-clip lessons' colour
   rule). Offsets fitted by a separate script against each shot's own approved start frame on regions the subject
   does not occupy, slope 1 (continuation-level-matching, grade-only-the-excess). Before/after: mean per-channel step
   at each same-scene cut, and each clip's level against its start frame at 0.5 s and at its end. Decided by the
   replica's three colour arms.
4. **Blocker 5, voice across shots (I):** no seam; lead L1 (identity LoRA) and lead L5 (audio-in path).
5. **O, burned-in text:** spec G1, a correction: `pipeline/video/ltx-i2v-api.md:64-66` becomes "At `video_cfg` =
   `audio_cfg` = 1 (`452:427`, `452:445`) the guider falls back to single CFG and the sampler skips the unconditioned
   pass, so this negative is unused; exclusions go in the motion line", and `:79` drops "through the 'cartoon'
   negative". Measure: none needed; the replica's byte-identity control confirms it. Spec G2, render-gated:
   `lib/foundry/scout/scene.ts:326` appends "No subtitles, captions or on-screen text." to the motion line for
   dialogue or unlettered scenes. Built only if the replica shows lettering on a dialogue clip and P1 then shows the
   clause removes it.

## Held proof

One row in the GPU bank, `shift-replica-lsbs-keepers-answer` (`kind: replica`): an original 40 s trailer of 10
shots, "The Keeper's Answer", on the default LTX 2.5 route (five weight files listed on disk 12-11), Codex image_gen
for the cast sheet, two location plates, one prop sheet and ten start frames, a scripted cut with three colour arms,
then a re-cast pass that swaps only the cast sheet. Two on-camera lines per film, LTX native voice; an ElevenLabs
trailer voice-over only over shots 1, 3 and 10, because our LTX graph has no audio-in lip-sync path. Plus one
control clip: shot 5 again with only the negative text changed, same seed, expected frame-identical at 1/1.
`render.use`: the gravitone LTX default route, whether multi-shot pieces use reference-built start frames, a
per-shot colour match (and against which origin), scripted assembly, and whether a re-cast is cheap enough to plan
for; also G1 and whether G2 is needed. About 45 GPU minutes. Nothing lands from it before the operator's watch.

**P1, not banked, with its return condition.** One dialogue shot, 4 seeds, 3 arms: as wired; the motion-line clause;
`video_cfg` 2.0 with `audio_cfg` 1.0 and the negative "subtitles, captions, on-screen text, watermark" (the dual path
then runs the negative; judge also for the distilled model's degradation). About 25 GPU minutes; any frame with
lettering fails the take. Bank it when the replica shows lettering on any dialogue clip.

## Leads (return conditions)

- **L1** An audio-reference identity LoRA for LTX: the node is in the runtime, the weights are not on disk; the
  published one targets 2.3. Operator decision to fetch one, and only if a 2.5-compatible file exists.
- **L2** A third-party "LTXV NAG" node (one unconfirmed forum reply, no settings given): an install is the operator's
  decision; if installed, it becomes P1's fourth arm.
- **L3** 360 environment plus per-character crop for shot and reverse: paywalled, described for 30 s, not shown
  working. Return: if the Blender blockout route stalls on geography.
- **L4** Refine denoise against output size (limbs repeat at high size and high denoise): return when a refine pass
  re-enters our route.
- **L5** (lander) The runtime has audio VAE encode and audio-video latent concat nodes, so a fixed voice track might
  condition the video for lip-sync on LTX. Unverified; return when a dialogue shot needs a designed voice on LTX.

## Untriaged

- M10, 720p vs 1080p first passes: would raise face pixels (blocker 1 with B), no cost or quality figure here.

## Not read

His workflow file (free tier of a membership site, sign-up required; every numeric setting lives there), the
sampler pack's settings, the identity LoRA card, the third-party node pack's source, Aurel's workflow JSON, and the
course report on negatives in distilled audio-video models named in discovery (a possible third voice for the
amendment). Fetches: miner 2, lander 2 of 5.
