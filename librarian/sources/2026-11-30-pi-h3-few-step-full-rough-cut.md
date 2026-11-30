---
source: batch
kind: batch
url: "youtube:KqS_vNY26vQ"
urls:
  - https://www.youtube.com/watch?v=KqS_vNY26vQ
title: "Pi-H3 few-step adapters for a full rough cut, /shift batch of 1 video from 1 channel"
author: "1 channel: AI Ninja (first-party tester of open ComfyUI releases on a 16 GB card, unsponsored), with the vendor's model card (Lakonik/pi-H3) as the primary"
words: 612
extracted: 10
accepted: 0
declined: 0
leads: 2
already_covered: 1
untriaged: 4
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
run_id: shift-1130b-pi-h3-few-step-full-rough-cut
siblings: 0
fetches: 4
rescan_when: the held replica shift-replica-pi-h3-everything-mode-rough is judged (P-L1, P-U1); or the operator downloads the two Pi-H3 LoRAs at night; or a gravitone take swaps in another distilled H3 adapter (P-U1); or 8 weeks elapse (2027-01-25)
---

# Pi-H3 few-step adapters for a full rough cut, mined under /shift, 2026-11-30

Plan `plan-20261130-210103`, cluster `pi-h3-few-step-full-rough-cut`, board run
`shift-1130b-pi-h3-few-step-full-rough-cut`. The question: can MiniMax H3's 2-step and 4-step
distilled adapters render a whole rough cut fast enough to judge a production at speed, without
losing the finish where it matters? One miner read the cached captions, the description, both
Hugging Face trees, the practitioner's saved workflow and the vendor's model card. The lander re-read
the report whole and re-fetched the four primaries (below). No GPU, no ComfyUI call, no download, no
install, no login. Phase 7.7: gate=skipped.

- **P** = `youtube:KqS_vNY26vQ`, AI Ninja, "MiniMax H3 Just Got Faster: Pi-H3 Turbo Setup, Kijai LoRAs
  & Optimal Settings" (612 words, 3:34). A second-hand review of a third-party release with a
  first-party half: his own runs and timings on an RTX 5060 Ti 16 GB. By that class's rule the vendor
  card and the shared workflow are the extraction, not corroboration.

**Class and expected yield, stated first.** Expected: one replica row and one currency row, with dated
settings for the route. That is what came out: 0 accepted to the corpus, 1 currency, 2 leads (one of
them the held replica), 1 caught, 4 untriaged, 2 route facts.

**Admission.** The **+3 bar** governs. Checked today: `SCORECARD.md` shows the last nonzero fp on
2026-11-19 and no recorded re-derivation, so the Phase 5 Step 4 step-down has not fired; it was not
lowered. Highest scored row +1 (P-U1, lander re-score; the miner had +2). `auto=0/0/0`, **fp=0**: the
miner accepted only the currency row, which runs under the corroboration table, and it survives.
**Escalations:** none. Nothing blocks.

## Promotion read

The lander re-fetched, on 2026-11-30:

- **The practitioner's workflow** `AiNinja94/MiniMax-H3` `Pi-Flow-H3/Pi-Flow-H3-FL2V.json`, 56,183
  bytes (blob a9634b3f). Confirmed verbatim: `UNETLoader minimax_h3_fl2va_pruned_int8_convrot`
  (our file, 20,970,379,616 bytes on Lynx); `LoraLoaderModelOnly` 2-step LoRA at 0.88; `ManualSigmas`
  "0.99377, 0.86534, 0" and "0.99654, 0.96445, 0.89930, 0.69565, 0"; `KSamplerSelect euler`;
  `RandomNoise` 757358688076805 fixed; the strength note "2-Step: 0.85 – 0.90 / 4-Step: 0.93 – 1.0";
  `BlockSparseAttention` node 148 active (sol-attn, tau 1.3), node 172 bypassed and unwired;
  `MiniMaxH3ImageToVideo` with `last_frame` unwired.
- **The vendor card** `Lakonik/pi-H3` README. Confirmed: four adapters (2- and 4-step, each DWD and
  VAE-decoder), DWD also as INT8 ConvRot "for ComfyUI only"; "All adapters support text, first-frame,
  and last-frame conditioning. We recommend the DWD adapters."; `MAX_RAW_T = {2: 0.93, 4: 0.96}`;
  video scheduler `shift=12.0, final_step_size_scale=0.6`, audio `shift=3.0`; Sol sparse attention
  "after the first 2 blocks"; frames 17n + 5; licence: Model Derivatives under the MiniMax H3 Community
  License.
- **The sigmas, recomputed by the lander.** Equal steps from max_raw_t with the last scaled 0.6
  (h = T / (N - 0.4)), then sigma = 12t / (1 + 11t): 2-step t = 0.93, 0.34875, 0 gives 0.99377,
  0.86534, 0; 4-step t = 0.96, 0.69333, 0.42667, 0.16, 0 gives 0.99654, 0.96445, 0.89930, 0.69565, 0.
  Both match the workflow to five decimals.
- **Kijai's tree** (`loras/pi-H3`): `minimax_pi_h3_2step_fl2va_pruned_rank_64_fp16.safetensors`
  582,380,600 bytes and the 4-step file 582,380,616 bytes, 1.165 GB together. Neither is in
  `C:\Users\<user>\ai\ComfyUI\ComfyUI\models\loras` (no `pi-H3` folder). C: has 245 GB free.
- **Everything Mode on disk and in the DB (read-only).** `foundry-out/gravitone.sqlite`
  `productions`: High Noon on the Rug (`prdn:high-noon-on-the-rug`, stage rough) has 5 panels, each
  with one `still` and no last frame. Everything Mode has no DB production row: it lives as a folder,
  `foundry-out/scout-outlines/2026-11-09/rethink-1116/spice/2026_10_24_c_15/`, approved to production
  by the operator on 11-17 (memory). Its `h3/frames/` holds 19 `sNN-first.h3.png` and 19
  `sNN-last.h3.png`; `h3/manifest.json` has 19 prompts with seeds 5001-5019 and per-shot `speed`/`inS`;
  `plot.json` has 19 shots summing to 57.2 s; `h3/rough-cut-h3.mp4` is 704x1280, 57.208 s, silent.
  Wall time over the 19 clips: 13,833 s.
- **gravitone `lib/imaging/video/comfyH3.ts` at c5802d54.** `H3Schedule = "flex6" | "turbo8"`;
  `flex6` sets node `140:134` lora_name, `140:123` sampler `lcm`, points `140:125` at a `ManualSigmas`
  node `140:143` and deletes `140:124`, `140:136`, `140:137`, `140:138`. The graph's turbo branch is
  `res_multistep`, `BasicScheduler simple`, 8 steps. `flex6` landed in e2ecfcd9 on 2026-11-19, after
  the Everything Mode clips were rendered (doneAt 11-17), so **the baseline cut is the turbo-8 route**.
- `docs/comfy-packs.md:64` lists "the Pi-H3 turbo" under "Same channel, not yet read".

**What the promotion read contradicted or corrected.**

- The plan's host is wrong (miner right): High Noon's 5-panel board has no last frames. The approved
  "Everything Mode" has 19 first/last pairs and a rendered turbo-8 baseline. Correction to the miner:
  Everything Mode is a folder production, not a `productions` row.
- The miner's control rationale: `plot.json` productionNotes name shots **4, 5, 10, 15 and 16** as the
  ones that change most first-to-last, not only 10 and 16. The operator's direction fixes the control on
  10 and 16, a subset of that list, so the row keeps them.
- **A trap the miner did not name:** `run-h3.mts` passes no `schedule`, so re-running it today renders
  Flex 6-step, not the baseline's turbo; and it writes into the production's own `h3/clips/`, skipping
  clips that exist. The replica must never run it in place.
- The vendor ships DWD as INT8 ConvRot for ComfyUI, so "Kijai stripped DWD out" (plan) is not the news:
  Kijai's files are pruned rank-64 conversions of the VAE-decoder adapters for the fl2va model.
- The plan's "sparse attention bypassed at 2 steps": transcript, description and saved workflow give
  three answers; the saved file runs it active at 2 steps. Our graph has no sparse node, so the replica
  runs dense and says why.
- Not contradicted: sigmas, file sizes, strengths, the UNET match.

## Voices and convergence

One channel, one voice: no convergence. The vendor card is the primary that the practitioner's
settings rest on, not a second voice. Where they chose opposite defaults (DWD), the discriminator is
recorded on P-L2.

## Candidates

G/R/C as the miner scored them, re-read by the lander. Rule per row: currency and leads under the
corroboration table; upper-layer rows under the +3 Phase 5 score.

| # | Title | Outcome | Rule | Home / reason |
| --- | --- | --- | --- | --- |
| P-L1 | Choose a few-step adapter's step count per shot by its motion: 2 steps for still and product shots, 4 for fast motion | **lead, held replica** (raw +1: G2 new technique, R1 V2 one voice, vendor silent) | render-bound: may not land without a verdict | no corpus home: registry-query on two phrasings finds nothing on step count by shot motion. Return: the held replica's verdict |
| P-C1 | H3 has 2-step and 4-step distilled adapters (pi-H3), DWD and VAE-decoder versions; ComfyUI conversions for fl2va pruned are 582 MB rank-64 LoRAs (Kijai); sigma knots: shift 12, start t 0.93 / 0.96, last step 0.6x | **currency, admitted** | corroboration table (vendor fact, primary fetched) | no published claim moved: the corpus names H3 nowhere it would date (`python--generated-shot-sourcing` concerns pacing on another model), so no `verified_on` moves and no `/deepen`. Signal recorded here; the project seam is a proposal |
| P-U1 | Derive manual sigma knots from the adapter's own scheduler (shift, start time, final-step ratio), never from a generic step scheduler | untriaged, **+1** (G2 R1 C0; miner +2, its convergence point struck: one voice) | +3 score | gravitone `comfyH3.ts:36` already does it for Flex (local evidence, not a voice); no media subject owns sampler schedules (home contested) |
| P-L2 | DWD: the vendor recommends it, the practitioner drops it for contrast burns | lead | corroboration table | **Discriminator:** vendor "We recommend the DWD adapters" against practitioner "unstable ... heavy contrast burns". Only a render settles it and it needs the piFlow node (not installed). Return: a VAE-path verdict on P-L1 that is too slow |
| P-U2 | Sparse attention at 2 steps | untriaged | none reached | three answers in one source; kernel for the N1X unverified |
| P-U3 | Few-step adapters are weak at text-to-video; give frames | untriaged | none reached | moot: our route is always first and last frame; vendor says all adapters take text |
| P-U4 | Low-step audio sounds metallic; feed reference audio or a high-step audio pass | untriaged | none reached | does not bite: rough cuts are silent, dialogue goes to ElevenLabs (11-19) |
| P-K1 | Frame counts snap to 17n + 5 | caught | n/a | `process--generated-shot-sourcing`; gravitone renders 124 = 17x7 + 5 |
| P-F1 | Strengths for the rank-64 conversions: 2-step 0.85-0.90, 4-step 0.93-1.0 | route fact | n/a | into the replica (0.88, 0.95) |
| P-F2 | ~130 s for a 10 s clip at 0.88 MP (2-step), ~70 s for 8 s on ref2va (4-step), on a 16 GB card | route fact | n/a | measured by the replica's STOP 2 |

## Held

1. **`shift-replica-pi-h3-everything-mode-rough`** (replica, GPU, about 115 min estimated, **blocked on
   the night download** of the two Pi-H3 LoRAs, 1,164,761,216 bytes; the shift never downloads). The
   whole 57.2 s "Everything Mode" re-rendered from its own 19 first/last keyframes, prompts and seeds
   on the Pi adapters: cut A all 19 at 2 steps; cut B with the 8 fast-motion shots (s04, s05, s09, s10,
   s14, s15, s16, s17) at 4 steps; a copy of B with s10 and s16 at Flex 6-step as the production
   control; the turbo-8 `rough-cut-h3.mp4` as the baseline, not re-rendered. **use:** the default speed
   tier of the rough stage for kept gravitone productions. Exact route, commands, STOP conditions and
   the unblock command are in the row. It does not reopen the 11-19 Flex pick for finals.

## Proposals (not landed)

1. **Night download** (operator's call, about 1.17 GB), then add the line to
   `C:\Users\<user>\ai\RESUME-DOWNLOADS.txt`:
   `"C:\Users\<user>\ai\tools\hfenv\Scripts\hf.exe" download Kijai/MiniMax-H3_comfy loras/pi-H3/minimax_pi_h3_2step_fl2va_pruned_rank_64_fp16.safetensors loras/pi-H3/minimax_pi_h3_4step_fl2va_pruned_rank_64_fp16.safetensors --local-dir C:\Users\<user>\ai\ComfyUI\ComfyUI\models`
2. **gravitone seam, `lib/imaging/video/comfyH3.ts`:** widen `H3Schedule` to
   `"flex6" | "turbo8" | "pi2" | "pi4"` and add a branch beside `flex6` that sets `140:134`
   `lora_name` (`pi-H3\minimax_pi_h3_{2,4}step_fl2va_pruned_rank_64_fp16.safetensors`) and
   `strength_model` (0.88 / 0.95), `140:123` `euler`, and `140:143` `ManualSigmas` to the knots above,
   deleting the same four nodes. Size S. Not changed by this run; the replica patches its own copy of
   the graph. Lands only if the verdict keeps the Pi tier.
3. **gravitone `docs/comfy-packs.md:64`:** move "the Pi-H3 turbo" from "not yet read" to read, with
   P-C1's wording and "not yet rendered on Lynx". Project doc, after the verdict or with the download.

## Replication

The source's finished work is a perfume ad and a product film, generic tests with no story, so neither
is remade. The method is remade on our own production with a goal and story (Everything Mode's
`whyWatch`), judged as a finished rough cut, per the operator's direction for this plan.

## Fetches

Miner 6 (description, both HF trees, two workflow JSONs, the vendor README). Lander 4 re-fetches (the
FL2V workflow, the vendor README, both HF trees). No Discord, login or affiliate link was followed.
