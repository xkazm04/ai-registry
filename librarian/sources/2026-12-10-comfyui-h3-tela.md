---
source: "github:dsAI-Q/comfyui-h3-Tela @ 11eb0fb5"
kind: vendor repository, no rules page (a ComfyUI wrapper over a closed H3 engine)
url: https://github.com/dsAI-Q/comfyui-h3-Tela
title: "comfyui-h3-Tela"
author: "dsAI-Q"
commit: 11eb0fb5ebe3642b2655bc5da3a918179608b936
words: about 18k characters of README (Chinese); 6392 lines in tree, 278 comment lines
fetches: 0
extracted: 13
accepted: 0
declined: 0
leads: 3
already_covered: 3
untriaged: 6
currency: 1
held: 0
dispatched: 0
applied: 0
shipped: 0
run_id: h3-runtime-and-two-stage-graphs
siblings: 3
rescan_when: "a tela release reads a latent canvas, or an ARM64 tela build appears, or a redesigned refine proof clears the 1.5x floor (the 2026-12-11 pick was below it); or 8 weeks elapse (2027-02-04)"
---

# comfyui-h3-Tela, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-runtime-and-two-stage-graphs`. The merged proof and content candidate
are in [[2026-12-10-hearmeman-minimax-template]]. A ComfyUI wrapper over a closed C++/CUDA engine that ships for
Windows x64 and Linux x86_64 only (runtime.py:72), so nothing runs on an ARM64 box. MIT for the plugin, with a
notice that the engine and the weights carry their own terms. Nothing was copied. The 173 tests all mock the
engine. Expected yield: low, mostly leads.

**Boundary finding.** The plugin runs the engine through its native library in a child process for one reason:
the engine's CLI cannot hand back the final latent (abi_worker.py:3). That latent re-enters as a canvas at partial
denoise. The latent's geometry overrides the requested size and length, and denoise 1.0 is refused because it
"discards the latent" (nodes.py:261). This is the first code voice for the latent promotion route that two
earlier notes banked from prose (2026-11-06 lead 2, 2026-11-10 B1).

## Triage

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | Re-enter the draft's latent at partial noise; the latent fixes geometry; full noise is refused (nodes.py:255-269) | merged | **held**, merged into row 1 of the Hearmeman note; a lead since 2026-12-11 (Verdict, below). Proof input kept: the draft at 640x352, the only half scale on the 32-pixel grid that lands on 1280x704 at x2; the refine takes its geometry from the latent |
| 2 | End a self-written mp4 at the picture's duration, never at the shortest stream (backend.py:972) | 1/0/1 | untriaged as knowledge; **builder spec** for gravitone below, narrowed by the lander |
| 3 | Frames 17k+5, latent time 5n+2, sides multiples of 32 | covered | gravitone renders 124 frames at 1280x704 |
| 4 | Engine windowing: CFG 1.0, no keyframe lock in windowed mode, blend modes | covered as a mechanism (`step-synchronous-windows`); lead | Return: a windowed H3 sampler loads on this box's ComfyUI. Not the dropped 11-19 chained continuity: this is single-pass windowing |
| 5 | Cap the engine's total host memory, not only pinned memory (backend.py:311) | 1/2/1 | untriaged (n=1, no raw data) |
| 6 | Refuse engine-incompatible combinations before the weight load | covered | `silent-defects-get-a-code-or-an-error` § Move one |
| 7 | Native transport, parity claimed bit-exact with the CLI | untriaged | the parity number cannot be checked |
| 8 | Resample a reference video to 24 fps with the engine's own picker | lead | Return: a production wires a reference video |
| 9 | Reference-token pruning for long reference videos | lead | Return: reference-video conditioning is too slow on tokens |
| 10-12 | Prompt as a UTF-8 file on Windows; LoRA fold against branch by base precision; speed-mode claims | untriaged | an anecdote, a dated engine fact, vendor claims without numbers |
| 13 | No tela release up to 0.5.18 reads a latent canvas; the engine is x64 only | currency, ledger only | dated 12-10, first-party |

The miner's suggested refine on the Flex tail (0.571429, 0.333333, 0) is the proof's arm c. The source's
"0.3-0.6" strength range is a tooltip, unmeasured.

## Builder spec, gravitone: the reel mux (written here; gravitone not edited)

The miner proposed a guard at `lib/reel/encode.ts:95`, where `muxBed` copies the picture and ends at
`-shortest`. The lander re-read the code, and the case is narrower than the report said.

- **Already guarded.** `lib/reel/film.ts:88-92` (`bedProblem`) refuses a bed shorter than the desktop film when
  it is attached (`withBed`, `:99-104`), with 0.05 s of tolerance. The phone film is the shorter face, so the bed
  covers both. Within that tolerance nothing is lost: measured here, a 5.12 s bed under a 124-frame, 24 fps film
  kept all 124 frames.
- **The hole.** `withFilmRender` (`film.ts:78-85`) keeps the bed when a face is re-rendered ("The bed stays")
  and does not re-run `bedProblem`. The studio page shows the refusal again (`app/(studio)/reels/[slug]/_steps/Steps.tsx:23`),
  but the mix act (`lib/producers/reel/boxActs.ts:169`) calls `muxBed` without checking. A desktop film
  re-rendered longer than its bed then loses its tail in the mix, silently, and its planned fade never plays.
- **Smallest change.** In the `mix:` branch of `boxActs.ts` (before `:169`), refuse with
  `bedProblem(bed, film.renders.desktop?.seconds ?? render.seconds)` when it returns a sentence, the same sentence
  the page already shows. Optional second line: `apad,` before `atrim` in `bedFilter` (`encode.ts:84-86`) and
  `-t <seconds>` in place of `-shortest`, so that a mix can never shorten the picture.
- **Before/after measure.** Measured here on synthetic media with `muxBed`'s exact argument shape: a 124-frame
  film under a 5.0 s bed came out at **120 frames** (5.000 s). With `apad` and `-t 5.167` it kept **124 frames**
  (5.167 s). Test home: `tests/next-server/reel-film.test.ts:172`, which already calls `muxBed`. Add a case that
  re-renders the desktop film longer than its bed: before, the mix succeeds short; after, it is refused.
- **Honest scope.** It guards a rare path, a re-render after the bed. No real bed was seen short. Size S.

## Verdict (operator, 2026-12-11)

The operator's blind pick on `shift-proof-h3-two-stage-refine` (pair `c209`) was **arm c**, the Flex
adapter on its own tail knots over the shared draft. Every pair was below the 1.5x floor on the pixel measure
declared before rendering (a-b 1.16x, a-c 1.24x, b-c 1.45x). A finish measure picked after that (2.24x) does
not count. A pair below the floor may not author a landing (`/intake` Phase 6b), so nothing in `knowledge/`
changed. Numbers, GPU seconds and what would decide it: [[2026-12-10-hearmeman-minimax-template]] § Verdict.
Here: row 1 is a lead with the Hearmeman row. The source's "0.3-0.6" strength range is still unmeasured,
since arm c started at 0.571429 and no other strength was rendered.

## Design record

- decision: return the final latent through the engine's native library in a child process, not its CLI.
  where: abi_worker.py:3; abi_worker.py:9 (a crash takes only the child). corpus: NONE (a transport choice).
- decision: a supplied latent overrides the requested size and length, and denoise 1.0 is refused. where:
  nodes.py:261 "if denoise >= 1.0:". corpus: resolution-as-stage-property (two routes only).
- decision: end the mp4 at the picture's duration, never at the shortest stream. where: backend.py:972. corpus:
  `silent-defects-get-a-code-or-an-error` does not name a mux.
- decision: refuse incompatible combinations before a weight load of up to 19 GB. where: backend.py:343 "if
  cfg > 1.0:". corpus: silent-defects § Move one, a catch.
- decision: cap total host memory, not only pinned memory. where: backend.py:311. corpus: NONE.

## Untriaged

Rows 2 (as knowledge: one voice, a boundary case, no convergence), 5, 7, 10, 11 and 12, with anchors above.
Return for row 2 as knowledge: a second source, or a real truncated deliverable.
