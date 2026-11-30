---
source: batch
kind: batch
url: "youtube:iA2TOpyY218, youtube:11uD9yG--Go"
urls:
  - https://www.youtube.com/watch?v=iA2TOpyY218
  - https://www.youtube.com/watch?v=11uD9yG--Go
title: "H3 steering without training, /shift batch of 2 videos from 1 channel"
author: "1 channel: AI Ninja (first-party tester of open-source ComfyUI releases, unsponsored, RTX 5060 Ti 16 GB; first sighting in this vault)"
words: 3233
extracted: 30
accepted: 0
declined: 0
leads: 4
already_covered: 10
untriaged: 5
currency: 5
dispatched: 0
applied: 0
shipped: 0
held: 2
run_id: h3-steering-without-training
siblings: 1
fetches: 2
rescan_when: the bypass-vs-merge proof shift-proof-h3-lora-bypass-vs-merge-c01 is judged or closed on its floor (S-U2); or the operator answers the held replica shift-replica-ainj-motion-dial-front-row-opener (D-U1, D-U2); or a production pins a mid-clip pose with AddGuide (S-U1, S-U3); or a take needs identity repair and the operator approves the night download (S-L1); or micro-drama is unparked (D-L1); or 8 weeks elapse (2027-01-25)
---

# H3 steering without training, mined under /shift, 2026-11-30

Plan `plan-20261130-132547`, cluster `h3-steering-without-training`, board run
`h3-steering-without-training`. The question: how far can a MiniMax H3 generation be steered without
training a LoRA, and by which handle? Two miners read the cached captions in full. Nothing on screen
was watched. The lander re-read both reports whole and re-checked the load-bearing claims on disk: the
Front Row Job `verdict.json` and `graphs/C01.graph.json`, its `results.jsonl` timing, ComfyUI at
`63be2f9` (`comfy/ops.py` `set_weight`, `comfy_extras/nodes_lora_debug.py`), the dial files in
`models/loras/dials/`, and in gravitone at `c5802d54` `docs/comfy-packs.md` rows 17, 27 and 28,
`.claude/skills/music-clip/LESSONS.md`, `lib/imaging/video/comfyH3.ts`, `pipeline/production-shots.py`
and the quest's `techtests/T1` jobs. No GPU, no ComfyUI call, no download, no install, no login.
Phase 7.7: gate=skipped.

- **D** = `youtube:iA2TOpyY218`, AI Ninja, "Minimax H3 + Pika + ComfyUI Dial (No Training Required!)"
  (1,074 words, 8:11, published 2026-11-02). A walkthrough of ComfyUI-Dials (matlowai, AGPL-3.0): two
  opposite prompt sets become one signed vector added to the refined prompt tokens. Three dog renders at
  0, -0.5 and +0.5, then the dial-maker workflow.
- **S** = `youtube:11uD9yG--Go`, AI Ninja, "Best Character Swap for Minimax H3: Viggle AI or
  Alissonerdx?" (2,159 words, 13:34, published 2026-11-12). Viggle-Remake (an fl2va LoRA with painted
  keyframes pinned by frame number and released below sigma 0.9) against Alissonerdx's ref2va
  guide-latent swap and his TARA temporal-attention LoRA. The miner fetched Viggle's model card and its
  `COMFYUI.md`.

**Class and expected yield, stated first.** The planner expected one technique (a signed motion dial on
the production FL2VA route) if a remake held, one amendment on pinned-frame stiffness, and leads. That
did not hold: 0 accepted, 4 leads, 5 currency, 10 caught, 5 untriaged, 6 dropped, two held GPU rows.
Nothing lands in the corpus.

**Admission.** The **+3 bar** stands: `SCORECARD.md` shows the last nonzero fp on 2026-11-19 and no
recorded re-derivation, so the Phase 5 Step 4 step-down has not fired. Highest scored row +2 (D-U1,
D-U2). `auto=0/0/0`, **fp=0**. **Escalations:** one possible E2 (S-U2's corpus home would be a new
local-inference subject), a proposal below. Nothing blocks.

## The planner's record, corrected

The plan is not inherited. Four of its premises were wrong, and the two held rows are written against
the corrected record.

- **The dial was already rendered on this box and rejected.** Gravitone's Unlatched quest rendered
  `h3_motion` on 2026-11-25 (`techtests/T1`: none, zero, minus, plus, curve, plus-hold, plus-camneg;
  seed 23014, 192 frames). The operator judged them on 2026-11-26 and rejected every setting: the curve
  "After is too active and deforms the character"; constant -1 "No dial is better variant"; +0.5 and 1
  "both too buggy, more motion more buggs we do". A custom camera dial (`unl_cam_close`, agreement 0.82)
  was rejected too. The music-clip lessons carry the rule: "Write the lowest movement that still tells
  the action." Gravitone also filed it as a registry lead (`.ai/registry-leads.jsonl`, 2026-11-30,
  nearest `frame-direction`).
- **The rejection was on another route.** The lander opened the T1 jobs: they carry `refs` (the quest
  ran ref2va with reference pictures) and no Flex LoRA. So the 11-26 verdict was given on ref2va at the
  quest's frame size, on one dancing figure with a 25-45 px face. Our FL2VA Flex 6-step route has never
  had a dial on it. That does not reopen the rule. It is why the dial row asks one bounded question and
  waits for a yes.
- **The operator never named C01 static.** His 2026-11-20 verdict on the Front Row Job reads in full:
  "Good job, the final output looks almost natural, video quality solid. Voice clear even if not
  matching always. We can keep as we learned some lessons." The "near-static C01" (median
  consecutive-frame MAE 0.28 against a 0.2 floor, freezes of 0.5-0.9 s) is the runner's own fault list
  in `result.json`. The dial row's `use` is weaker for it, and says so.
- **C01 pins a first frame only** (`first_frame` from `s1`, no last frame), and **it rendered in
  111.1 s**, not about 500 s (832x448, 124 frames, Flex 6-step, 2026-11-20). The 500 s figure is
  1280x704. Each held row is about 10 GPU minutes, not 25-35.
- **Smaller corrections.** "Above 0.6 means the dial will show" is the node README's pair-agreement
  score, a build-time consistency measure, not a predictor of a visible or accepted effect (gravitone's
  0.82 dial moved its number threefold and still lost). "13:34" is S's length, not a timestamp. "175
  frames at 736p" is a row in Viggle's VRAM table (32 GB, int8), not a model limit: the card runs
  1280x736 to 345 frames at Q8_0. The swap half's real finding is about the LoRA loader, which the plan
  did not see.

## Voices and convergence

One channel made both videos, so there is one voice and no convergence. For D-U1 and S-U1 the only
other evidence is our own lab (gravitone's quest log and verdicts), which counts as local evidence,
not as a second source.

## Candidates

Row ids are prefixed with the source letter. G/R/C as each miner scored it, re-read by the lander.

| # | Title | Outcome | Home / reason |
| --- | --- | --- | --- |
| D-C1 | Training-free steering dials for H3 are released (ComfyUI-Dials a0a8a8f, 14-16 KB signed vectors, a motion dial and an eight-flavour villain pack, stacks with LoRAs; negative prompts do nothing because H3 is guidance-distilled) | currency, verified on disk | no registry home; gravitone `docs/comfy-packs.md` row 17 records the install |
| D-K1 | Prompting cannot push motion past a limit | caught | `performance-direction` § The zero-beat performance (adjectives colour motion; beat starvation). Tested by the dial row's beats arm instead of accepted |
| D-K2 | A dial holds a quality while the prose stays as written | caught | `typed-input-owns-its-channel`, as `performance-direction` already applies it to dials |
| D-K3 | The motion dial on our stack | caught against our own history | gravitone T1, operator-rejected 2026-11-26 |
| D-K4 | Build your own dial from a prompt pair | caught against our own history | gravitone `unl_cam_close`, operator-rejected 2026-11-26 |
| D-U1 | A motion booster trades movement for deformation; write the lowest movement that tells the action | untriaged, +2 (G2 R0 C1) | nearest `performance-direction`, which does not say it. Gravitone's lead carries the same claim from the same verdicts, so only one of the two may ever land. A control or neither pick on the dial row adds a second production: re-score +3 |
| D-U2 | A signed text-space motion dial per cut on the production FL2VA route | untriaged, +2 | none in the registry; `generated-shot-sourcing` § Rung zero is the gap it would fill. Against use while the 11-26 verdict stands; a dial-arm pick re-scores it with that verdict as its boundary |
| D-L1 | The villain-pack mood dials change a character's speech tone | lead, low | **Return when** micro-drama is unparked or a production keeps H3's native dialogue (our dub route strips it) |
| D-L2 | De-rope cleans high-motion smear | lead | needs ComfyUI-MAINodes, not installed. **Return when** a kept dial arm shows smear; installing is the operator's call |
| S-C1 | Viggle released open swap and edit LoRAs on H3 fl2va (rank 256/128/64; MiniMax H3 Community License, code Apache 2.0) | currency | no swap subject |
| S-C2 | Alissonerdx's ref2va motion transfer: guide latent (v1.0) and temporal attention (TARA v1.0) | currency | no swap subject |
| S-C3 | A 9 s local swap takes minutes on a 16 GB card (Viggle about 300 s, TARA 400-500 s); one tester ranks Viggle > TARA > v1.0, unblinded | currency, one viewer | none |
| S-C4 | Swap frame rules: 17n+5, 90-345 frames, short edge 480 or 736; the 736 ceiling is memory, not model | currency | corrects the plan's theme |
| S-K1 | Frame counts snap to 17k+5 | caught | `process--generated-shot-sourcing` |
| S-K2 | Painted keyframes from an image-edit model drive the video, with a sticker-like finish | caught | `generated-shot-sourcing` § The anchor imports its maker's texture |
| S-K3 | A guide-latent swap shifts colour | caught (project) | gravitone `production-shots.py`: the guide returns about 5.5 levels darker |
| S-K4 | Motion from one clip, appearance from a reference | caught | `motion-plate-library`; our training-free version is the previs reskin closed 11-08 |
| S-K5 | Over-pinning a frame stiffens motion | caught (general half) | `generated-shot-sourcing` ("An anchor can also over-pin the motion"; ends-pinned idle and snap) |
| S-K6 | Pins also fix composition | caught | `generated-shot-sourcing` § anchor |
| S-U1 | A hard pin mid-clip decelerates into its frame and jerks out; release it for the last sampling steps | untriaged, -2 (G1 R3 C1) | `generated-shot-sourcing` § A clip pinned at both ends has no mid-clip case and no release lever. Core `MiniMaxH3AddGuide` has no sigma window (code read). The effect is narration only, and the narrator's "final 10 %" contradicts the release below sigma 0.9, which is the last 2 of 6 steps on Viggle's schedule |
| S-U2 | Load a LoRA as a side branch, not merged, on a quantized base | untriaged, +1 (G2 R1 C1) | **no home**. Viggle measured on bf16 that a merge keeps 37-73 % of the update (21.2 against 24.7 dB). On our int8 convrot base the merged weight goes back through `requantize_from_float(..., stochastic_rounding=seed)` (`comfy/ops.py`, lander re-read), a coarser grid than bf16. Both gravitone graph builders load the Flex and turbo LoRAs with `LoraLoaderModelOnly`. The held proof decides it; the first landing would be in gravitone |
| S-U3 | On a few-step schedule a sampling-window lever has only a few positions | untriaged, +1 | no row; gravitone's lab already met it on ControlNet ("released at 75% = identical output"). One sentence wherever S-U1 lands, if it lands |
| S-L1 | Identity repair of a kept take by swap (Viggle-Remake on fl2va from Codex-painted frames) | lead | **Use:** the Front Row Job's 11-20 identity faults (Otto not found in C12, Vera in C06). **Return:** night download, operator's call: the swap LoRA at rank 64 (0.67 GB) plus Viggle's two node files, Python reviewed before install, loaded per S-U2's outcome |
| S-L2 | One-photo swap on ref2va (Alissonerdx TARA v1.0) | lead, low | **Return:** night download, operator's call (74 MB LoRA and workflow), and only if S-L1 fails on painted-frame effort |

**Dropped (6):** D: "this will change character LoRAs entirely" (not shown; the description says dials
do not replace them), the nightly-build caution (our stable 0.42.1 imports the node), the busker preview
and outro (no story). S: Qwen-Image-2.1 as the painted-frame engine (Codex image_gen is the stills
route), Viggle's long-video agent (window looping is chaining, and chained-H3 continuity was dropped on
11-19), the unidentified face and body swap image models.

## Held

1. **`shift-proof-h3-lora-bypass-vs-merge-c01`** (proof, GPU, about 10 min, no vendor credits, **not
   blocked**). C01 of the Front Row Job re-rendered from its own graph with the Flex LoRA loaded as
   shipped, then with only node `140:134` changed to core `LoraLoaderBypassModelOnly`. Same seed,
   prompt, still and sigmas, so the scene is pinned and the only difference is the loader. If the arms
   sit within the floor (the control's own distance from the shipped clip, and never above 40 dB PSNR
   on every frame), it closes with no sighted pick spent. Otherwise it is a blind pair spliced into
   the 46.3 s film. **use:** gravitone's H3 graph builders (`comfyH3.ts` `setH3Graph` for the FL2VA
   multi-cut route, `production-shots.py` for the turbo ref2v LoRA). It decides whether they change
   their LoRA loader, and whether the 11-19 Flex 6-step pick must be re-measured. **Startable without
   an operator yes:** every model and node is on disk, nothing is downloaded or installed, it changes no
   route by running, and the operator's blind pick is the verdict. That is the bank's normal path. The
   shipped route stays as it is until then.
2. **`shift-replica-ainj-motion-dial-front-row-opener`** (replica, GPU, about 10 min, **blocked on the
   operator**: `render.blockedOn`). Four versions of the 46.3 s film, differing only in C01: the shipped
   control, `h3_motion` at +0.25 and +0.5 on the FL2VA Flex graph, and a dial-free arm that writes the
   action as beats. The question for `/shift decisions`: *"You rejected the motion dial on Unlatched (a
   dancing figure on ref2va; more motion deformed her). Should we test it once on the opposite case, the
   near-static four-person opener of The Front Row Job on the FL2VA Flex route, about 10 GPU min?"* A no
   closes the row and leaves D-U2 untriaged with the 11-26 verdict as its boundary.

## Proposals (not landed)

1. **Answer the dial question** above. It reopens a booster the operator rejected, on a defect only the
   runner named, so it waits for him.
2. **If the bypass proof shows a gap the operator picks:** a gravitone change to both H3 graph builders,
   then a re-measure of the 6-step Flex pick on the new loader before any other setting moves. Size S,
   inside the route's scope (not E1).
3. **E2, only if S-U2 is confirmed:** a corpus home for local-inference numerics (merge against side
   branch on quantized weights). One finding is not a subject, so nothing is drafted now.
4. **S-L1 night download** (Viggle swap LoRA rank 64, 0.67 GB, plus two node files to review): the
   operator's call, and only when a kept take needs identity repair.

## Replication

D's finished work is one dog prompt and a busker preview, generic tests with no story, so neither is
remade. The method is remade on our own content in the held dial row, once the operator says yes. S's
shown swaps need a trained swap LoRA in every arm, and none is on disk. The only training-free swap on
our stack is the previs reskin (ref2va plus the depth ControlNet), which the operator closed on 11-08,
so remaking it would reopen a closed verdict. S has no replica. Its one GPU question is the loader proof.

## Fetches

D 0 (the node's README, code and dial headers were on disk). S 2 (Viggle's Hugging Face model card and
its `COMFYUI.md`). The lander made none. No Discord, login or affiliate link was followed.
