---
source: "github:Hearmeman24/comfyui-minimax @ 20b77ed5"
kind: practitioner build-walkthrough in repository form (a rented-pod template that ships its graphs)
url: https://github.com/Hearmeman24/comfyui-minimax
title: "MiniMax-H3 video with its own soundtrack, ComfyUI on a rented pod"
author: "HearmemanAI"
commit: 20b77ed5093a87572a24448fd86cf8895b569666
words: 4529 (README 1224, operating notes 1681, publishing runbook 1624) plus 11 H3 video graphs parsed
fetches: 1 (lander; the miner made 3)
extracted: 12
accepted: 0
declined: 0
leads: 9
already_covered: 3
untriaged: 6
currency: 1
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-runtime-and-two-stage-graphs
siblings: 3
rescan_when: "a redesigned refine proof clears the 1.5x floor at the final clip (rows 1 and 2 re-score against it; the 2026-12-11 pick was below it); or the template's Upscaling graphs switch to the latent upscaler; or 8 weeks elapse (2027-02-04)"
---

# Hearmeman24/comfyui-minimax, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-runtime-and-two-stage-graphs`, one of four repositories (siblings:
[[2026-12-10-comfyui-h3-tela]], [[2026-12-10-mie-tela]], [[2026-12-10-vast-video-pipeline]]). This note
carries the cluster's merged proof and its merged content candidate. AGPL-3.0: design only, no code copied.
The infrastructure (Dockerfile, CI, provisioner, CMS checker) does not apply. Expected yield, stated before the
table: low to medium, leads plus a proof correction. That is what came out.

**Boundary finding.** The template relays a primary that can be fetched. Fetching it re-scoped the cluster's
proof. The base 2K refiner family, which the rank-16 file on disk belongs to, is documented only from a 768P
draft (1344x768, 121 frames) to 2560x1440. Its header also says what the miner could not read: the file holds
"refiner ranks 0:384 of the rank-576 merge (refiner|turbo|sharp)", resized from 1152 to 16. It is the refiner
delta alone, with no turbo and no sharpening adapter.

## Admission

The +3 bar governs (`/intake` Phase 5). Currency and leads run under the corroboration table. Phase 7.7 is
skipped (`gate=skipped`). The lander opened every graph line cited below, the base refiner card (one fetch, no
operator or project detail in it), the rank-16 file's safetensors header, the installed upscaler's code and
example graphs, the ComfyUI 0.42.1 core nodes and the gravitone seam. `auto=0/0/0`, **fp=0**. The miner's accept
of row 1 survives the re-score, and the render clause holds it.

## Triage

| # | Claim | G/R/C, read | Outcome, rule |
| --- | --- | --- | --- |
| 1+2 | **Draft-anchored refine.** Promote a reviewed draft by enlarging it, re-noising it part way (start state about 9 % draft at sigma 0.909) and re-sampling only the last 3 steps. Hold every channel already reviewed out of the denoise and carry the draft's soundtrack. Merged across the cluster: Mie-Tela rows 1, 2, 4 and 7, Tela row 1, vast row 2 | 3/0/2 (lander: G2 for a new technique, since the subject's scan rank was not re-run, +1 convergence across four authors; R0, code and card opened). Real gap: `resolution-as-stage-property` § Promotion names only a re-render and a pixel upscale | **held, render-bound** (Phase 6b) until 2026-12-11; now a **lead**: the operator picked c below the 1.5x floor, which may not author a landing (Verdict, below). Return: a redesigned proof that clears the floor. Draft text below, unlanded |
| 3 | An open third-party 2K regenerate stage exists; the vendor-plan application still read "768p local ceiling" with `refresh_by` 2026-11-24 past | currency | **landed**: `process--capability-to-vendor-plan` gained a dated 2K-stage paragraph and a corrected table cell, read at the card. The miner's "published 2026-10-26" is not on the card and was dropped |
| 4 | Dynamic VRAM off because an int8 H3 fault ("illegal memory access") poisons the process | lead | Return: an H3 int8 job on the media box dies with that error. The box runs dynamic VRAM today with no such error in its log |
| 5 | Step-skipping feature forecasting changes the trajectory, so seeds do not carry; off for finals | lead | Return: a forecasting node is installed here |
| 6 | A task line before the refine prompt | lead, a correction | The IC card (miner's fetch) says to pass the draft's prompt unchanged. The proof uses the draft's prompt unchanged |
| 7 | Quant chosen per GPU class with one variable and a loud int8 fallback | covered for this fleet | the vendor-plan application holds the quant sizes |
| 8 | Named prompt sections; a thin soundscape gives a near-silent clip | covered | gravitone writes the sections; the 12-10 prompt-template verdict is not reopened |
| 9 | Sigma-shift node at 12 video / 3 audio | covered, a catch | equals the engine's model defaults, so the node is a no-op |
| 10 | Newer turbo adapters are the template's defaults | lead, ledger currency | the 11-19 Flex 6-step pick is not reopened; no download proposed |
| 11 | A faster int8 decoder while the encoder stays stock | lead | Return: decode time measured as a real share of a 2K finish |
| 12 | Reference encodes saved and reused without training | lead | Return: the voice path is switched on and its encode share measured |
| b1 | The miner's proof arm b1, a 2K finish pass on arm a's own clip | **lead, out of the proof** | It decides a 2K finish tier, which the proof's `render.use` does not name. 124 frames at 2560x1408 is 130,240 tokens, 4x a full-size step. The same box stopped a 2x whole-frame refine on 2026-11-26 with its first step unfinished after 30 min. Return: a delivery needs more than 1280x704, or the proof's refiner arm wins |

Untriaged (not declined, nobody verified them): the 121-against-124 frame-count disagreement between the card
and the graphs; a 1088 short edge as the fallback when the refine is too slow; the pixel finish (1.5x
super-resolution plus 2x interpolation); R2V `job_type`; reference videos resampled to 24 fps; the image graphs.

## The held proof (one row for the cluster)

`shift-proof-h3-two-stage-refine` in the backlog merges the plan's proof with the four miners' arms. Three arms;
b and c share one draft and one upscaled latent, so the b-c pair is pinned by design and only the refine differs.

- **a**: gravitone's current single pass, FL2VA Flex 6-step at 1280x704, 124 frames.
- **draft for b and c**: the same graph at 640x352 (both multiples of 32, x2 lands on 1280x704), same frames,
  seed and prompt. Then core `LTXVSeparateAVLatent`, the installed `MinimaxH3LatentUpscaler3D` (3D conv v1,
  target 1280x704) on the video half, and core `LTXVConcatAVLatent` with the draft's audio latent behind a zero
  noise mask, so the track is held clean. The installed upscaler reads `latent["samples"]` as a plain tensor and
  has no audio path, and its own example graph wires exactly this split and concat.
- **b, the 2K refiner off its documented scale**: base FL2VA int8 model plus the rank-16 refiner plus the
  on-disk fl2v 8-step turbo v1.0, euler, `ManualSigmas 0.909375, 0.857143, 0.666667, 0`, CFG 1.
- **c, the adapter's own tail**: the Flex adapter already in use, lcm, `ManualSigmas 0.571429, 0.333333, 0`
  (the last knots of its trained schedule).
- **Held constant**: the draft's prompt unchanged; first and last frames on both passes; the draft's audio as the
  output soundtrack.
- **Scenario**: one shot of a kept production with fast motion and one face of about 60-120 px at 1280x704. That
  face is 30-60 px in the draft, where failure is likely but not foregone. Gravitone measured no refine gain at
  30 px or less.
- **Judged**: a sighted pick of a, b and c at the final clip, with GPU minutes per arm. The draft's minutes count
  in both b and c. b against c may also be shown blind, because its floor is pinned.

**Disagreements carried, not settled.** (1) The audio held during the refine: the reference regenerate node
holds encoded silence by default and offers the draft's audio; this template also holds silence; WAS and the
upscaler's example keep the draft's sound in the latent and let it be re-noised; Mie-Tela passes it with a zero
mask to a closed runtime. The proof holds the draft's audio clean in b and c, because silence may close mouths
on a face shot. That choice is the main deviation for arm b from how its refiner was trained. (2) Frame locks in
the refine: Mie-Tela and Tela leave them off; WAS and the upscaler's example keep them. The proof keeps them,
because gravitone's long takes share boundary keyframes with the next cut. (3) The refine schedule: Mie-Tela
trims a generic schedule ("denoise 0.2" starts at sigma 0.75), WAS runs the adapter's own tail knots, and the
reference runs its own 3-point list. Arms b and c are two of the three.

**Blockers named.** The rank-16 refiner is the refiner delta alone, at 16 of its 384 ranks. Its reference merge
also carried a turbo (v1.2; v1.0 is on disk) and a sharpening adapter (not on disk). It is documented only for
768P to 2560x1440 at 121 frames. The 3D upscaler has never run in a graph on this box: if it fails to load,
switch both b and c to `VAEDecode`, lanczos `ImageScale` and `VAEEncode` (core only), and record the switch.
Whether core H3 gives a masked audio stream a clean timestep or only blends it back each step is unverified.
Either way the track is held.

**What each result decides** (`render.use`: the gravitone clips-h3 render tier). b or c at least as good as a,
in less time: the default for kept productions becomes draft, upscale and refine with the winning refine, per
the builder spec below. a wins: the single pass stays, and row 1 lands with its boundary rewritten from the
verdict. c over b: the refine runs on the adapter's own tail, which also measures the vast row 1 and the
2026-11-30 P-U1 row.

## Verdict (operator, 2026-12-11)

The operator's blind pick on the one three-output pair, `c209`, was Y. `shift-review verdict` revealed it
as **arm c**: the Flex adapter on its own tail knots (0.571429, 0.333333, 0), over the shared 640x352 draft
enlarged x2 in latent space (`verdict.json`, key X=a, Y=c, Z=b). The shot was the Unlatched music clip's
C209 (seed 5030). Its face is about 75 px at 1280x704 and about 25-35 px in the draft, by the seat's
estimate. C205 stood in as the last frame because C209 has no end frame in the clip plan, and the seat
recorded that deviation.

**The floor did not clear on any pair.** The measure declared before rendering was mean absolute pixel
difference at 320x176. On it, a-b was 12.38 and a-c 13.20 against a's own second seed at 10.69 (1.16x and
1.24x), and b-c was 6.18 against c's second refine seed at 4.27 (1.45x). b-c is the pair pinned by design,
and it came closest. After that measure failed, the seat chose a fine-detail "finish" measure (mean
absolute Laplacian of luma), and on it the arms cleared at 2.24x (0.553 against 0.247). That measure was
picked after seeing the first one fail. The supervisor ruled that it does not count as clearing the floor,
and this note follows the ruling.

**GPU per route** (one clip, 124 frames at 1280x704, display on): a 348.09 s; b 276.85 s (including a
re-run of the 57.59 s draft); c 199.39 s (the draft plus 141.8 s for the upscale and refine). The upscaler
and each refine were not timed separately. The 3D latent upscaler ran with no fallback, after a utf-8
restart of ComfyUI.

**What the pick may land: nothing.** `/intake` Phase 6b says a pair below 1.5x "may not author a
landing", and a pick does not change that. So:

- Rows 1 and 2 (draft-anchored refine) do not land. `resolution-as-stage-property` and the rest of
  `knowledge/` are unchanged. The draft text below stays a draft, and the rows return as a lead.
- This row does not change gravitone's clips-h3 render tier (the row's `use`). The builder spec below is
  not seated. The pick is a preference at n=1 on one shot, and on that shot the cheapest route came out
  ahead (c used 199 s against a's 348 s). Adopting c without a floor would be an operator direction.
  This lander proposes it and does not make it.
- c over b does **not** measure the 2026-11-30 P-U1 row or vast row 1. That pair reached 1.45x, so P-U1
  stays at +2 and untriaged, as [[2026-12-10-vast-video-pipeline]] left it.
- The audio and frame-lock disagreements above are still open. Arm c held the draft's audio clean and
  kept both frames locked, and the pick does not test either choice against its alternative.

**What would decide it.** A floor for the single pass drawn across at least two seeds on two shots of
different kinds. The composition of a fresh sample dominates a against the two-stage route, so a
one-shot ratio cannot clear. The finish measure, or any other, has to be declared before the renders.
Only the b-c pair compares like with like, and it missed by 0.05x. A third refine seed would show
whether that gap is real.

## Draft text for row 1 (lands only on a verdict that clears the floor)

The home is open: an amendment to `resolution-as-stage-property` § Promotion, or a new technique
`draft-anchored-refine` in the same subject. It carries three rules: the route, strength stated as the start
noise level, and reviewed channels held. Three mechanisms with one home argue for a technique. Core paragraph,
in our words:

> Diffusion video has a third route up a rung, between the two ends: enlarge the reviewed draft, re-noise it
> only part of the way, and re-sample only the tail of the schedule. What the early steps decide (framing,
> blocking, camera path, timing) comes from the draft. What the late steps decide (faces, edges, fine surface)
> is drawn again at the new size, so re-verify those at the top. State a refine's strength as its start noise
> level, never as a "denoise" label: under a shifted schedule a label of 0.2 can start three quarters noise.
> Hold every channel already reviewed out of the denoise and carry it into the output: a picture refine that
> re-samples the sound voids the review of the track. The route saves time only when the draft's steps plus the
> refine's steps at full size cost less than one full-size pass. [Evidence line: the proof verdict.]

## Builder spec, gravitone (written here; gravitone not edited)

Only after a proof win for b or c. `lib/imaging/video/comfyH3.ts`: `:34` `H3Schedule` gains a third value named
for the winning arm. `setH3Graph` (`:62-90`) gains a branch beside `flex6` (`:82-89`): node `140:131` at
640x352, the split, upscale and concat nodes above after sampler `140:125`, a second `SamplerCustomAdvanced` on
the winning refine's model chain and sigmas, and decode and `CreateVideo` from the refine's video with the
draft's audio. `renderH3Clip` (`:93-109`) already passes `schedule` and returns `wallMs`. **Before/after:**
`wallMs` per 124-frame clip against the recorded 325.77 s single pass (`:9`), and a node-drift unit test of the
branch. Seat a builder only on the verdict.

## Design record

- decision: the Upscaling graphs enlarge the draft in pixel space (super-resolution, then VAE encode), not with
  the latent upscaler. forces: the in-context refine needs the draft as pixels anyway, as its reference. where:
  `src/note_sections.md:161` "IC Upscale: enlarges the draft to a 1440 px short edge"; `src/note_sections.md:170`
  "These workflows don't use the Minimax H3". corpus: resolution-as-stage-property (partial).
- decision: the refine is a partial re-sample from 0.834942 in three Euler steps, the draft as `<Video 1>`.
  forces: a full 2K sample re-rolls composition at 4x the tokens. where: `src/note_sections.md:162` "refines it
  in 3 steps with the Pika, Sharp and IC". corpus: NONE (row 1).
- decision: the soundtrack is frozen in the refine (silent audio latent, zero noise mask) and the draft's audio
  is muxed back. where: `src/note_sections.md:157` "the draft's audio". corpus: unreferenced-channels-resample
  models the force across calls, not inside a refine.
- decision: dynamic VRAM disabled at launch. where: `template.json:125` "--disable-dynamic-vram". corpus: NONE
  (row 4, lead).

## Fetches

Lander: 1, `huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K` (card): input 1344x768 at 121 frames,
output 2560x1440, sigmas, CFG 1, start-state formula, LoRA composition, B200 timings, licence. No release date
on the card. Miner: 3 (a model search, both cards).
