---
source: github:Ahmet-Dedeler/awesome-gta6-reverse-engineering
kind: reference-index
url: https://github.com/Ahmet-Dedeler/awesome-gta6-reverse-engineering
title: awesome-gta6-reverse-engineering
author: Ahmet-Dedeler (curator; also author of several listed repos)
commit: c7280ea7f992612c3e7cbdc96f60033c51f2cab7 (2026-11-29)
words: 10,806 landing (ingest) / 12,109 in-tree markdown (README 11,520, AGENTS.md 275, CONTRIBUTING.md 314)
refs_found: 487            # every URL in every .md/.yml/.cff/.html file, before dedupe
refs_distinct: 334         # normalized; 136 are badges, 3 fonts, 5 self/chat/site links
refs_ranked: 171           # distinct repositories, ranked at cluster granularity (see the ranked table)
refs_read: 16              # across 3 waves, 8 workers (cluster of 2-3 per worker: the operator caps parallel agents at 5)
waves: 3
refs_untriaged: 155        # ranked, unread, recorded below - NOT declined
fetches: 41                # gh api calls by workers (README, tree, 1-3 files each); 2 by the director
extracted: 14
accepted: 1
applied: 2
shipped: 0
declined: 0
leads: 6
already_covered: 5
untriaged: 2
dispatched: 0
run_id: intake-gta6re-1130
siblings: 1 live at claim (intake-mindustry-1130, a game-engine repository; it holds new game-production taxonomy entries mid-run), 1 at landing
rescan_when: when the index's "Format Documentation & Research" section gains a measured world-streaming or memory-pressure entry with a before/after protocol, or when a listed runtime publishes a frame-time harness with a control arm; or 8 weeks elapse (2026-01-25)
---

# awesome-gta6-reverse-engineering: the tools are for a closed game; the measurement habits are not

## Class, and the yield said out loud

A **reference index** in the plain form. One README of 11,520 words holds 171 distinct repositories
across five tables. There are no sub-lists. The rest of the tree is the curator's AGENTS.md (graphics
rendered from HTML sources, and a rule against a look that "reads as AI-generated") and a
contributing guide (clean-room, factual entries). The list indexes community work around one
console game's file formats and, since its executable leaked on 2026-11-23, translation layers that
run that executable on PC.

The operator asked for this source for a studio that makes Windows games on an open engine. So the
expected yield, said before triage, is **low for tools and moderate for techniques**. Nothing that
reads a closed game's archives, decrypts it or runs its binary is a tool such a studio adopts. What
can transfer is how the field measures and documents itself: about 34 runtime forks racing on frame
rate on shared hobby machines, three teams writing evidence-graded format specs, and two independent
viewers re-implementing the game's level-of-detail streaming. That is how it came out.

**Scope rule held by every worker:** source, docs and READMEs only; no binaries, no leaked material,
no instructions for obtaining either.

## What was swept

- The tree at `c7280ea`: the README in full (compacted, badges stripped), AGENTS.md, CONTRIBUTING.md.
- URL extraction by instrument over every text file (487 raw, 334 distinct), plus `git log -p` over
  the last 50 commits for removed rows (dead or taken-down entries: americas-recomp, Leonida,
  GTA6-Asset-Info, the two AMD forks removed 2026-11-27).
- **Dedupe by voice, not by row.** The 61 rows of the translation-layer table are about 8 voices: one
  runtime and its forks trading patches by the hour. The 11 macOS rows are ports of the same runtime.
  Counting them as 72 references would have inflated the sample. The ranking below clusters them.

## Ranked reference table (cluster granularity; every repository is named)

Score bands are the reference-wave weights: whether a cluster maps to a subject with attention points
or a hole, whether it can authorize (repository with code), and whether its rows claim a measurement.
"Taste" scored zero.

| Band | Cluster (rows) | Map hit | Read? | Outcome |
| --- | --- | --- | --- | --- |
| A | Fork perf protocols: VIctory-Hydra, kelvaroq, portwatch-vi (tracker) | perf-regression-gating (9t), agent-benchmark-design | **wave 1** | covered x4, 1 seam (see Applied) |
| A | Memory-pressure forks: cool_fox, VIctory-LITE, victory-memory-stack | adaptive-fidelity-tiers (partial), hole for VRAM pressure | **wave 1** | lead x2, covered x1 |
| A | Evidence-graded specs: leonidaforge/research, ttpf-spec, rdna2-conformance | conformance-checking, cross-runtime-rules-conformance | **wave 1** | untriaged x1 (scored), lead x1 |
| A | LOD streaming viewers: 6stars, RageForge | **hole** (no subject) | **wave 2** | **accepted** (technique) |
| B | Timecycle demo: weather-study | **hole** | **wave 2** | lead |
| B | Modding SDK and framework: gta6-modding-sdk, viper | test-harness, standards-layered-runtime | **wave 2** | lead, covered (the consumer is ahead) |
| B | Census and generated tables: victory-shader-census, rdna2-dis | conformance-checking | **wave 3** | covered x1, lead x1 |
| B | Run notebooks: xbox-hle-lab, gta6-wiki | runtime-observation-evidence | **wave 3** | untriaged x1 (scored) |
| C | Remaining format docs: gta-vi-port-research, 0x52504639, rpf9-research, gta6-namehash, gta6-hash-database, rage-tools-vi, VI-vr-port, rdna-isa-ref, victory-xcl-graft, leonida-framelab, RPF9-tools, rage9-re, scripthook-vi, GTAVI-Native-Database, gta-vi-data-dumps, GTA6-StringsDatabase | native-document-format, conformance | unread | untriaged |
| C | Texture and audio decoders: ttpf-studio, ttpf-viewer, bcpack-rs, bcpack-gpu-hlsl, rage-texture, bcpack-decoder, rpf9-audio, AWC_from_RPF9_Extractor, GTA-VI-RadioSimulator, gta-vi-audio.rpf-dump, bink2-decoder, gta6-video-reader, BK2toMP4 | none fitting (closed codecs) | unread | untriaged |
| C | Archive explorers: PercyStar, Percy6Stars, SixNG, rpf9-explorer, 6to5m, vice-lens, gta6-explorer, OpenRPF9, OpenVI, openrage, Two-Play/openRAGE, OpenSix, forge9, leonida-forge, Chomp, Lineup, ViceViewerVI, rpf9-extract, zeozeozeo/rpf9 | none fitting | unread | untriaged |
| D | Translation layers, not perf (28 rows): Xbox2Windows, xcl, XSEmu, VIctory, ScarlettPort, xbox-emulator, TomBox, OpenScarlett x2, ScarlettX, XValkyrie, TuxBox, Scarlight, PercyScarlett, five-star-recomp, AnyXboxX, AnyBox, OpenEra, G6Recomp, ProjectReCity, GTA6-BootTest, g6shim, Xbgtasix, ScarlettCompat, nativ64, scarlett-layer, GTAVI-Recomp, AnyPS5 | none; runs a leaked binary | unread by scope | untriaged |
| D | Remaining runtime forks (28 rows): VIctory-NVIDIA, victory-fork, VIctoryUnified, VI-BR-PORT, Vice-Tay, VIctory_sm86, El1xr, victory-sley-fork, ReVIctory, VIctyx, SlaktarnVI, Broadside-RT, klbf-lab, RAZDA4A-XEN, VIctory-RDNA, victory-rx580, VIctory-Intel-Arc, DexNom/VIctory, victory-amd x2, BRVIctory-ka1qux, flamingo, victory-nvidia-8gb, VItoriaBr, rorodev6/victory, leonida (legacy), CHIMERA, VIPort, vilkan | perf-regression-gating (already read via band A) | unread | untriaged |
| E | macOS ports (11 rows + inline): VIctory-macOS-halfwave50, VIctory-macOS, Mandy-MacOS, Native-Victory-macOS, MetalVI, ScarlettMac, MacBox, xcl-mac, victory-mac, XSXEmu, Xenora, rdna2-metal-lab | none for a Windows studio | unread | untriaged |
| E | Save and console payloads: ps5-fpsunlocker-gta6, gta6-ps5-to-victory, ztrx-ps5-save-import, save-garage, gta6-save-editor | none | unread by scope | untriaged |

Stop rule: wave 3 returned two covered rows, one lead and one scored row. The next bands are tools for
a closed format (C), work on a leaked binary (D) and another platform (E). None has a seam in the
consuming project, and the measurement habits they share were already read in band A. Stopped on
yield, not on count.

## Wave returns, by row (the triage table)

Admission bar +3 (`GAIN - RISK >= 3`, `GAIN >= COST`). Currency and leads are admitted under the
corroboration table, not scored.

| # | Lane | Shape | Eff | Title | Prior art | Impact | G/R/C | Read | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | K | technique | M | Swap a level only when its replacement is resident | render-submission-economy (prepare-off-the-render-thread-commit-on-it covers one-off transitions, not a hierarchy) | new-technique | 3/0/2 | real gap | **accept** |
| 2 | K | technique | M | Grade a claim on two axes: status and evidence class, with admissibility rules | runtime-observation-evidence/tiers-of-truth; conformance-checking/derived-expectation-needs-an-evidence-floor; recruiting provenance-trust-ladder (other bundle) | new-technique | 3/2/2 | partial, home contested | untriaged |
| 3 | K | amendment | S | Interleave arms in one session; read the paired difference | noise-floor-before-the-threshold step 8; baseline-bound-to-build-and-machine | none | - | likely catch | **covered** |
| 4 | K | amendment | S | Report p50 with p95; a median that improves while p95 worsens is not a win | percentile-and-hitch-gate | none | - | likely catch | **covered** |
| 5 | K | amendment | S | A work count that falls is not a time that falls | host-independent-work-counts | none | - | likely catch | **covered** |
| 6 | K | amendment | S | A sample filter conditioned on a count the change alters biases the comparison (heavy frames >= N draws) | bracketed-capture-window | none | 1/1/1 | partial | untriaged |
| 7 | K | technique | M | Normalize self-reported results onto a reference machine with a hardware index, flag peer outliers | agent-benchmark-design/comparable-cell-construction; host-independent-work-counts says no scale factor | none | - | the source contradicts us; the corpus holds | **covered** (a negative example: the index cannot see a single-thread bottleneck) |
| 8 | K | lead | M | Hysteretic memory-pressure flags: trip low, clear high; release spare pools before live assets | adaptive-fidelity-tiers/asymmetric-tier-transitions; measurement-honesty/noise-band-and-hysteresis | - | - | partial | **lead** |
| 9 | K | lead | M | Evict by consumer-recorded access recency (60/50 start/stop lines), measured 12.6 -> 8.55 GB on one card | residency-budget-checked-before-decode | - | - | partial | **lead** |
| 10 | K | lead | M | Time-of-day table: one shared hour grid, per-weather parameter arrays; a weather change freezes its blended snapshot when interrupted, discrete fields flip at the midpoint | hole | - | - | real gap, demo data | **lead** |
| 11 | K | lead | S | A mock runtime's lies are written down; each call carries a verification status, so the mock refuses what the real backend refuses | test-harness | - | - | partial | **lead** |
| 12 | K | lead | S | A census reports the first failing stage per item and treats a crash as a result row | conformance-checking/pass-ratio | - | - | partial | **lead** |
| 13 | K | amendment | S | Typed run verdicts include null-test (the change never landed) and no-run; an append-only falsified ledger with "do not retest unless" | runtime-observation-evidence (three outcomes) | - | 2/2/1 | partial | untriaged |
| 14 | K | amendment | S | A downstream gate that accepts what an upstream validator rejects is a hidden pass; record both stages | conformance-checking/checker-false-positive-discipline | none | - | likely catch | **covered** |

Row 1's corroboration has three parts:
- **Code read in two independent trees.**
  - `6stars@480d9a4` `Sources/SixStars/Renderer.swift:323-339`, re-opened by the director: `let want = n.drawable < 0 || d < n.childLodDist * k + n.radius * 0.25`, with `ready = false` for any missing child, swapping only on `want && ready`.
  - RageForge, as the worker reported: `Hysteresis = 120f`, `RetireGrace = 4`, and a retiring chunk kept while an overlapping wanted chunk is missing.
- **Training-data convergence.** Replacement refinement in tiled streaming withholds children until the set is loaded.
- **The consuming tree.** It already embodies the rule, as the application records.

Row 2 was not promoted. Its blocker is a contested home, not only an unchecked worker report, so a
promotion read would not change the decision.
- Anchors: leonidaforge/research `RESEARCH-POLICY.md` "Evidence type and confidence are separate axes"; "Two HISTORICAL sources MUST NOT corroborate each other"; "SYNTHETIC fixtures MUST NOT be the only support for a claim about how the game executable behaves".
- Convergence: ttpf-spec `SPEC.md` per-field "agreed / S1 only / S2 only / conflict / open" with a "what would settle the conflicts" section; rdna2-conformance's per-probe pass / FAIL(n) / info / skip.
- Return condition: when a subject on reference-game teardowns exists, or when runtime-observation-evidence gains a stage for claims about a system the team did not build.

Row 13 anchors:
- xbox-hle-lab `docs/RUN-LOG.md` "A run that reproduces the previous failure without changing the reason is a null test".
- `docs/FALSIFIED.md` "Append only; never delete a row, because a deleted row gets retested."
- gta6-wiki `runs.csv` raw `exit_status` and `reported_fps_samples` (blank figures when 0).

## Leads (with return conditions)

- **Row 8, memory-pressure hysteresis.** Return when a consuming project targets a fixed VRAM tier and
  can read its own spill to shared memory.
  - Anchors: VIctory-LITE `residency.rs` next_shared_pressure (critical 88/82, pressured 80/72);
    cool_fox `residency.rs` (trip at 3 GiB physical / 4 GiB commit, clear at 5/6).
  - The forks pick tiers by the launcher the user chooses. That is the declared capability
    `measured-not-declared-capability` warns against.
- **Row 9, access-recency eviction.** Return when an engine exposes per-texture read feedback.
  - Anchor: victory-memory-stack `MEMORY_STACK.md` "Eviction starts above 60% of the card's budget and stops at 50%".
  - One before/after, on one 16 GB card, warm cache.
- **Row 10, timecycle.** Return when a second independent source with real (not invented) data appears,
  or when game-production gains a category with room for a lighting/time-of-day subject; both of its
  categories near the topic are at the 10-subject cap (V1).
  - Anchor: weather-study `weatherEngine.ts` "const pick = s >= 0.5 ? b : a".
- **Row 11, mock lies.** Return when a consuming project ships a mock of its own runtime.
  - Anchor: gta6-modding-sdk `docs/script_layer.md` "DISABLE_CONTROL_ACTION does nothing (tests count its calls)".
  - The consuming project here runs its real engine headless, which is better.
- **Row 12, census.** Return when a consuming project reports a pass ratio over a corpus without stage attribution.
  - Anchor: victory-shader-census `census_report.py` ST list.
- **Patch stack portable behind off-by-default switches**, with "measure first" and pairs that must
  land together. Return when a consuming project keeps a numbered patch series over vendored code
  beyond five patches.
  - Anchor: victory-memory-stack `AGENTS.md` "Every switch is opt-in. Unset, the code takes exactly the old path."
  - Measured portability: 24 of 26 patches failed to apply on a drifted fork. The consuming project
    already does this, with core patches 0001-0005, all switches off giving parity.

## Already covered (catches)

Rows 3, 4, 5, 7 and 14. The performance cluster was the strongest wave by volume and the weakest by
novelty. `perf-regression-gating` already says every rule two independent forks converged on:
interleaved pairs, p50 beside p95, warm-up excluded, the machine stamped, and counts not durations.
Row 7 is the useful negative. A tracker normalizes frame rates across machines with a guessed hardware
index, which is the scale-factor estimate `host-independent-work-counts` forbids. Its own sibling
project shows why: the limiter was one submission thread, which no GPU index predicts.

## Boundary finding (the curator's edge)

The list's stated inclusion rule is "real code ... backed by actual commits", and it excludes leaked
executables and pirated downloads. But since 2026-11-23 the largest share of rows (61 of 132) exists to
run exactly such an executable, and the list documents takedowns of them as news. The boundary it
draws is around what it *hosts*, not around what it *serves*. For this registry the edge is the
reverse. The measurement and documentation habits of a hobby field under pressure transfer; the
artifacts do not. That is why bands D and E were left unread by scope rather than by rank.

## Applied

- **swap-a-level-only-when-its-replacement-is-resident**, against third-life's World: simulation over
  three real incidents in the tree's history, verdict `better` (predicted, labelled). The structural
  read used a seam chosen to falsify the technique, and it held: the picture layer switches on
  distance to the edge with a band both ways, and falls back to any built picture. See the application.
- **noise-floor-before-the-threshold / host-independent-work-counts** (existing techniques; the seam
  hunt as a second source). third-life's `invariants.many_budget` gates a pack's frame p50 against an
  absolute 1.0 ms on a shared machine. It already takes each frame's best of several idle runs. It has
  failed on unchanged trees at 1.04-1.45 ms in at least four verdicts, and each was explained away as
  "inherited, wall-clock". Mode `task`, verdict `unmeasurable` until run. The plan is in the project's
  `.ai/`: an interleaved reference arm in the same job, with the gate on the ratio and the count beside
  it. The experiment was not run here because the machine stood at 83 % CPU against an owner rule of
  70 %, and a load test that breaks the load rule is not a result.

## Directions not proposed

- third-life: a low-end tier (texture caps, half-resolution 3D under full-resolution UI, a hysteretic
  pressure flag). Its scope names low-end PCs, but no measurement of the current exe on a 4 GB card
  exists. Proposing a tier before that number would repeat the forks' declared-capability error.
