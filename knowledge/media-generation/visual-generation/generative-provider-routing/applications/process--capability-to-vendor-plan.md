---
layer: application
type: application
subject: generative-provider-routing
technique: capability-to-vendor-plan
status: forged
stack: process
verified_on: 2026-08-24
refresh_by: 2026-11-24
---

# The local tier enters the video plan — open-weights vendors, August 2026

The capability-to-vendor-plan technique says the vendor split is an
environment decision held in one table. As of 2026-08 that table gains a row
it did not have a year ago: **local open weights** is now a real vendor tier
for text-to-video and image-to-video, not just for stills. This application
records the eligibility facts that decide whether the local row may serve a
given deployment — and the trap that makes "open weights" and "routable
vendor" different claims.

## License is a plan-eligibility fact, not a footnote

The event that forced this row: **MiniMax H3** (Hailuo 3.0, 33B, native
32 kHz audio, 4–15 s clips) shipped open weights on 2026-08-03 and became
the first open-weight model to place top-3 in the hosted video arenas
(#2 T2V-with-audio, ~1242 Elo). Every "best local video model" headline
traces to it. But its Community License **excludes the US, EU, UK and South
Korea from the applicable territory for local deployment — including use of
the outputs** — and requires written authorization above $20M revenue, H3
attribution in UI, and forbids distillation. A routing plan that lists H3
as a local vendor for a US/EU deployment has confused *downloadable* with
*licensed*. The plan's local row therefore carries a license column, checked
per deployment territory, before any capability fact is consulted.

**Re-checked 2026-11-16, licence only.** The exclusion stands, and so does a
route through it, which this row first recorded as a flat block. The licence
dated 2026-08-02 defines the Excluded Territories as "the European Union, the
United Kingdom, the Republic of Korea and the United States of America". Use
outside the Applicable Territory "is not authorized by this Agreement". The
same section says deployers in those regions may "contact us about obtaining
a license", issued "based on robust controls and guardrails", and the model
page now links an "Application form(only for USA/EU/UK/South Korea)". So the
licence column for an excluded deployment reads *needs a separately issued
licence*, not *blocked*. Whether a given deployment holds one is a deployment
fact this ledger cannot see. The $20M written-authorization threshold, the UI
attribution and the ban on using outputs to improve other models are
unchanged. The open weights are still 768p, and H3-Regenerate-2K is "not yet
open-sourced". Only this paragraph's facts were re-read, so `verified_on`
and `refresh_by` do not move.

Second trap, same headline: the arena score belongs to the hosted pipeline
(2K via H3-Regenerate-2K). The open weights emit 768p base output; the stage
that earned the ranking is not in the release. A plan that routes "quality"
to the local H3 row on the strength of the hosted benchmark has priced the
wrong artifact.

**Re-checked 2026-12-10, the 2K stage only.** The stage now has an open
counterpart, though not from the model's vendor. A third party publishes "An
open replacement for the closed H3-Regenerate-2K API". It takes "a 768P H3
draft (1344×768, 121 frames)" to 2560×1440: a latent upscale, a partial
re-noise (start state `(1 - 0.909375) * upscaled + 0.909375 * noise`), then
three Euler steps at CFG 1 under one merged LoRA (a refiner, a few-step turbo
and a sharpening adapter, rank 576). Its card times one 5 s clip at 87.26 s on
one B200 (dense BF16, latent upscale plus refine plus decode, warm, median of
3), and 22.45 s on its own engine and fast decoder. It follows the H3 Community
Licence, the territory exclusion included. Whether the vendor's own stage has
been opened was not re-checked. So "768p local ceiling" now reads *768p base,
2K through a local refine pass whose quality on local hardware is unproven*,
and "draft locally, finish hosted" stays the routing default until a local
finish pass has a verdict at the final clip. Only this paragraph's facts were
re-read, so `verified_on` and `refresh_by` do not move.

## The local video plan that survives the license check (2026-08)

| Vendor row | License | 24 GB-class fit | Facts (dated) |
|---|---|---|---|
| Wan 2.2 / 2.5 (Alibaba) | Apache-2.0 | yes — TI2V-5B ~10 GB fp16; 14B via fp8/offload | T2V+I2V one checkpoint, 720p24; community-cited leader for photoreal humans; ~9 min per 5 s clip on RTX 4090 (14B class) |
| LTX-2.x (Lightricks) | permissive (LTX license) | yes — fastest of the class, ~3× faster than H3 in community tests | speed/production leader; quality trails Wan on humans |
| HunyuanVideo 1.5 (Tencent) | community license | yes, quantized | ~280 Elo behind H3 hosted; superseded feel by 2026-08 |
| MiniMax H3 (open weights) | **US/EU/UK/KR excluded unless separately licensed** (re-checked 2026-11-16) | marginal — pruned INT8 19.5 GB + NVFP4 encoder 14.6 GB, needs ~62 GB host RAM, 21.9 GB peak VRAM, ~300 s per 5 s 768p clip on a 4090 | best raw open-weights quality where licensed; 768p base, a third-party open 2K refine exists, unproven locally (re-checked 2026-12-10) |

Hosted APIs (Veo 3.x, Kling 3.0, Sora, H3's own API at ~$0.08–0.13/s) still
hold the quality ceiling: 2K, stronger physics, no quantization loss. The
routing consequence mirrors the image-side ledger: **draft locally, finish
hosted** — the local row serves the exploratory and volume stages where
per-render price dominates, the hosted row serves the promoted winner.

## Proof on the reference machine (RTX 4090 24 GB, 64 GB RAM)

Measured on 2026-08-24, ComfyUI 0.21.1, torch 2.6.0+cu124, Wan 2.2 TI2V-5B
fp16 + umt5-xxl fp8, native workflow, 1280×704, 49 frames (~2 s @ 24 fps),
20 steps uni_pc: **76 s cold end-to-end** (51 s sampling at 2.5 s/step;
text encoder 6.4 GB + DiT 9.5 GB loaded fully, no offload; ~10 GB GPU
memory resident after the run). n=1 — a smoke proof that the local row
exists on this hardware class, not a throughput benchmark.

**Host memory is part of the local row's hardware class, not only VRAM**
(read from the ComfyUI 0.33.0 source on 2026-09-17). On NVIDIA or AMD under
Windows the engine caps pinned host memory at **40% of system RAM**
(`comfy/model_management.py`, `MAX_PINNED_MEMORY = ram * 0.40`), and on
Linux it goes higher: at least 40%, up to 90% of RAM less 4 GB, bounded by
RAM plus swap less 16 GB. The only stock switch is
`--disable-pinned-memory`, which turns pinning off entirely. On this 64 GB
machine that is about 26 GB kept for faster model transfers. On a 32 GB host
it is about 13 GB, before the offloaded weights of a large video model need
their own RAM. A practitioner on 32 GB reported that capping pinning at 10 GB
with a custom loader node let them run the large video model comfortably
(n=1, not measured here). So a local-row plan sized from VRAM alone can
exhaust system RAM on the smaller host class.

## Sources (accessed 2026-08-24)

- https://www.minimax.io/blog/minimax-h3 (2026-07-31)
- https://huggingface.co/MiniMaxAI/MiniMax-H3
- https://comfyui-wiki.com/en/news/2026-08-03-minimax-h3-open-weights-comfyui (2026-08-03)
- https://www.techtimes.com/articles/322904/20260804/minimax-h3-open-weights-exclude-us-eu-uk-korea-local-deployment.htm (2026-08-04)
- https://www.atlascloud.ai/blog/tips/minimax-h3-commercial-use-license
- https://www.pedroalonso.net/blog/minimax-h3-local-rtx-4090/ (2026-08-09) — 4090 run: flags, peak VRAM, timings
- https://www.virse.ai/blog/minimax-h3-reddit-review (2026-08-07) — community speed/quality consensus
- https://www.aimagicx.com/blog/open-source-ai-video-models-comparison-2026 — Wan vs LTX vs Hunyuan
- https://curiousrefuge.com/blog/minimaxh3-review — quality dissent vs Seedance
- Accessed 2026-11-16, for the licence re-check only:
  https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE (Definitions 3
  and 5, Sections II, IV.1, IV.2, V.3, V.4) and https://huggingface.co/MiniMaxAI/MiniMax-H3
- Accessed 2026-12-10, for the 2K-stage re-check only:
  https://huggingface.co/Efficient-Large-Model/Open-H3-Regenerate-2K (input and
  output sizes, sampling recipe, LoRA composition, B200 timings, licence)
