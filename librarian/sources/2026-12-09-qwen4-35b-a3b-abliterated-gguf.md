---
source: https://huggingface.co/Abiray/Qwen4-35B-A3B-GSQ-RCO-Uncensored-abliterated-GGUF
kind: web
url: https://huggingface.co/Abiray/Qwen4-35B-A3B-GSQ-RCO-Uncensored-abliterated-GGUF
title: "Abiray/Qwen4-35B-A3B-GSQ-RCO-Uncensored-abliterated-GGUF"
author: "Abiray (derivative of Qwen/Qwen4-35B-A3B, ISTA-DASLab GSQ-RCO quants, OpenUncensored delta)"
words: 1238
extracted: 8
accepted: 0
declined: 0
leads: 4
already_covered: 2
untriaged: 1
currency: 1
dispatched: 0
applied: 0
shipped: 0
run_id: intake-qwen4-35b
siblings: 0
---

Class: **vendor release announcement, derivative-publisher variant**. A third party's model card for
its own quantized and weight-edited build of someone else's release. It is reliable for its own
numbers (perplexity and KLD tables, a zero-alpha control) and its file sizes. It is not reliable for
sizing advice on hardware it did not consider. Expected yield, stated before triage: currency, a
feasibility verdict for this machine, and leads. No upper-layer landing was expected, and none was
made. Fetches: 2 web reads (the official base-model card and the serving layer's library page) plus
API listings of five model repositories and two release feeds. Operator framing: re-establish a
local text and vision LLM on the media-bench machine after the Qwen 3.6 / 3.8 rounds, prepare a
download, a harness and a coding bench, and record when to use the model and when to avoid it.

## Feasibility on the 64 GB unified-memory bench machine: feasible, with conditions (2026-12-09)

- The base model has 35B MoE parameters (3B active), a 20B n-gram table and a 2B MTP head. Its 40
  layers are 30 linear-attention and 10 sparse-attention, with 2 KV heads. Context is 1M, with image
  and video input. Apache-2.0. The KV cache works out to about 20-23 KB/token, so roughly 1.5 GB at
  64k, 6 GB at 256k and 24 GB at 1M (computed from the card's shapes, not yet measured).
- The installed serving layer (0.40.6) cannot load it. 0.40.21 (2026-12-04) adds the model and the
  Windows-on-ARM CUDA preset for this GPU generation. It was installed side by side and the server
  was swapped. Probe: CUDA compute 12.1 detected. The bundled llama-server supports MTP drafting
  and an image projector. Upstream llama.cpp publishes no Windows ARM64 CUDA build.
- The stock 4-bit build is 37 GB, and the machine idles at about 24 GiB under dev load. At 64k
  context that totals about 40 GB, which fits. At 256k it fits only with dev load trimmed. 1M is out.
  It never fits beside a GPU media job.
- **The pointed-at build is the wrong pick for coding here.** The full write-up and the run plan
  live in the machine's local bench project, not in this vault.

## Candidates

| # | Claim (source terms) | Anchor | strip | Shape | Rule | G/R/C | Read | Outcome |
|---|---|---|---|---|---|---|---|---|
| 1 | Qwen4-35B-A3B shipped 2026-12-03; the serving layer supports it from 0.40.21 with WoA CUDA for sm120 | base card; release notes "add sm120 to cuda woa preset" | nothing (dated) | currency | corroboration table | - | real | **currency**: the local server was upgraded and the machine memory updated. No application in the corpus carries the old version, so no clock moved |
| 2 | "Est. GPU Size" leaves out the n-gram shard, which sits "in system RAM (0 MiB VRAM)"; on unified memory both come from one pool, so IQ3_XXS + Q8 table (38 GB) is the same footprint as stock Q4_K_M (37 GB) | card "Est. GPU Size = Shard 1 minus token_embd"; "memory-mapped in system RAM" | a memory-mapped table reported as zero accelerator memory still counts against a unified pool; a VRAM-sized quant tier buys nothing there | amendment (boundary) | Phase 5 | 1/0/1 | partial | **landed 2026-12-10 as an amendment** (boundary paragraph in step 1, measured 38 vs 37 GB; two read-back failures in step 3: silent processor fall-back, mmapped table outside the serving layer's figure). Was untriaged (+1 < +3). Promoting question run: `self-hosted-residency-is-part-of-the-target` step 1 already prices residency by *total* parameters, but it frames the split as accelerator vs host and never names the unified case. Return when the bench reads peak resident for stock Q4 and arm B on this machine |
| 3 | The serving layer reports the iGPU pool as 109.7 GiB on a 64 GB machine and derives a 262144 default window from it | serve log 2026-12-09 `total="109.7 GiB" ... default_num_ctx=262144` | a serving layer that sizes its default window from a misread unified pool loads every model at a window the machine cannot hold | catch | - | - | likely catch | **already covered**: the same technique's step 2 says "a default window chosen by the serving layer is an undeclared knob". This is a dated instance of that rule. The window is pinned in the local start script |
| 4 | MoE memory is priced by total parameters, not active (57B on the badge) | HF size badge "57B params" | covered | catch | - | - | likely catch | **already covered**: technique step 1 |
| 5 | A zero-alpha splice separates quantizer drift (KLD 0.065) from the edit's own drift (+0.022, -1.27% top-1) | card "Zero-abliteration control (alpha = 0.0)" | a weight edit re-quantized into a mixed-format file needs a zero-strength control, or the edit is charged with the format's error | technique? | Phase 5 | 2/2/2 | partial | **lead**: rests on the source's prose. Return when a second source uses a zero-strength control for a weight edit, or when a fleet project ships an edited-weight model |
| 6 | Hybrid linear/sparse attention keeps long-context memory near-flat | base card layer layout | a model whose attention layers are a minority is sized by its weights, not its window | lead | table | - | thin | **lead**: computed, not measured. Return when the bench's `context` phase reads peak memory at 64k/128k/256k |
| 7 | MTP drafting (`--spec-type draft-mtp --spec-draft-n-max 3`) speeds decode | card usage block | dated | lead | table | - | thin | **lead -> measured 2026-12-10**: +25-35% decode on code answers (28 -> 34-38 tok/s, draft mean length 2.3-2.9), same scores (lossless). Hung with the server's default 4 slots; works with one. A dated serving fact, so it stays a lead: no subject models speculative-decoding settings for this serving layer |
| 8 | Abliteration "passed in nearly all tested cases" | card "Refusal Behavior" | nothing | lead | table | - | thin | **lead (folded into 5's return)**: no automated refusal benchmark was run. Off-goal for coding, and not tested here |

Nothing reached the upper layers. No technique or amendment landed, so Phase 7.5 owes no row. The
apply-shaped work is the local bench project, which waits for the night download (operator rule:
multi-GB pulls only at night). The harness was validated end to end on a throwaway 0.6B model,
since deleted. The coding tasks were checked against reference solutions (all pass) and against
the buggy original (1/7).

## Measured on the bench machine (same day, stock 4-bit, serving layer 0.40.21, window pinned 64k)

The operator lifted the night rule and the pull ran in the afternoon. Numbers come from the local
bench project; n=3 per coding cell.

- **Residency.** The serving layer reported 20.7 GiB, 100% on the accelerator. Whole-machine peak
  was 34-42 GiB from a 20.5 GiB baseline at windows up to 128k. At a 256k window the runner
  process's working set reached **38 GB while the serving layer still reported 22 GB**: the
  memory-mapped n-gram table is outside its residency figure. That measures row 2's boundary
  directly (risk now 0). It is still a boundary case of an existing technique, so it stays banked
  at +1 and is not landed.
- **Speed.** Decode was 25-35 tok/s warm and 12-15 tok/s in the first minutes after a cold load,
  while the table paged in. Prefill was 300-720 tok/s at a light memory baseline and **132 tok/s
  at 256k** under memory pressure, which put the first token at 30 minutes.
- **Coding (4 hidden-test tasks x 3).** Thinking off solved 7/12 (70/81 tests). Thinking high
  solved 10/12 (72/81) at about 9x the tokens and 10x the wall time. Thinking off repeated one
  edge-case error 3/3. Thinking high fixed it and introduced two new failures.
- **Vision.** 3/3 exact in about 2 s. **Recall** 12/12 at 16k-128k, and 1/1 at 256k.
- Row 6 resolved: memory is near-flat with the window up to 128k (+6 GiB over 16k). At 256k,
  pressure comes from the table's pages, not the cache. Row 7 (MTP drafting) is still open.
- Harness faults found and fixed, recorded so a later run does not repeat them. A source-text
  ban check matched a code comment, and one run was rescored. The HTTP client aborted any response
  whose headers took more than 300 s, which is every prefill past about 150k tokens here.

## Arm B measured (2026-12-10, the abliterated build through the serving layer's bundled server)

- **Harness trap, recorded first.** The bundled server started by hand scans only its own folder
  for accelerator backends; the serving layer adds the CUDA folder itself. Without it the server
  warns `no usable GPU found`, ignores the offload flag and runs on the CPU (40 tok/s prefill,
  15 tok/s decode). The first arm B pass measured that and was discarded: read the server log
  for where the weights landed, not the flag that was passed.
- **On the accelerator the abliterated build matched stock and gained nothing for coding.**
  Thinking off solved 7/12 (67/81 tests, stock 70/81). Thinking high 3/4 at one rep. Vision 4/4
  fields, recall 6/6 at 16k and 58k, whole-machine peak about 41.6 GiB, the same band as stock.
  This confirms the source's own control (more drift, no coding gain) and closes row 5's coding
  half; the refusal half (row 8) was not tested.
- **Agentic repo task (Pi, hidden tests):** 3/3 solved, 39-45 s, never touched tests. Stock 3/3 at
  ~20 s warm; a Haiku agent 3/3 at 18-21 s. The fixture is too easy to find a ceiling.
- **Frame of reference.** Haiku solved the four single-shot coding tasks 12/12 (81/81 tests) at
  4.5-25 s each.
- The server run directly put the first token at 87 s for a 58k prompt; the serving layer took about
  2 minutes at 60k on the stock build. The harness differs, so that is not a property of the build.

## Landed and closed (2026-12-10, run `intake-qwen4-35b-d`)

Operator decision: keep the abliterated build as the only local copy; the stock 4-bit model was
deleted. Row 2 landed as an amendment to `self-hosted-residency-is-part-of-the-target`, now
measured on the machine (n=3 coding cells per arm, two builds, two harnesses). Not landed, and why:

- **Agent loop vs single shot.** A local model that lost single-shot (7/12 against Haiku's 12/12)
  solved the agentic repo task 3/3, as did the hosted agent. The fixture never failed anyone, so
  it carried no risk and decides nothing. **Lead**: return with a fixture a hosted agent fails at
  least once.
- **MTP needs a single slot on this serving build** (row 7). Dated to one binary; a lead until a
  second release or source says the same.
- **Thinking high as escalation.** +3 solved of 12 at 10x the time, with regressions; n=1 per task
  on arm B. Stays in the local bench README as an operating direction.

## Corrected premise (the reusable part)

The source located something true: on a machine with tight discrete VRAM, its 2-3-bit tier plus a
memory-mapped table is the cheapest way to hold this model. The rule it gives, "use the Q8 table
whenever you have 32-64 GB+ system RAM", inverts on unified memory. There the table and the weights
share one pool, the size advantage disappears, and its own control shows the build adds drift.
Row 2 is that inversion. It is banked rather than landed only because the peak has not yet been
measured on this machine.

## Untriaged (nobody verified these; carries no judgment)

| # | Row | Anchor | Why banked |
|---|---|---|---|
| - | (none left: row 2 landed 2026-12-10) | - | - |

rescan_when: n/a (not a repository). Rows 6 and 7 measured; row 2 stays banked at +1. Revisit when a second source or fleet project
prices a memory-mapped table on unified memory, or when the
base model's official GGUF or a 0.40.2x serving release changes the 4-bit footprint.
