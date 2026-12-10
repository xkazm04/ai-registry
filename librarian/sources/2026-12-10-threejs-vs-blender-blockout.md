---
source: youtube:a23gfI0mVqw
kind: video
url: "https://www.youtube.com/watch?v=a23gfI0mVqw"
title: "Forget Blender. ThreeJS + Claude Is The NEW AI Video Meta"
author: "Chase AI (first-party build walkthrough, Higgsfield-sponsored; sixth note on this channel)"
words: 2868
extracted: 14
accepted: 0
declined: 0
leads: 2
already_covered: 9
untriaged: 1
currency: 2
dispatched: 0
applied: 2
shipped: 0
run_id: intake-a23gfI0mVqw
siblings: 1
fetches: 0
---

# Three.js against Blender as the agent's blockout tool, 2026-12-10

One video, 12:46, uploaded the day of the run. Captions only (json3 `en-orig`). Nothing on screen was
watched. The ingest instrument failed first (exit 2): the standalone yt-dlp binary cannot impersonate a
browser, and the `curl_cffi` it asks for has to be installed into an interpreter it does not use. The run
installed `curl_cffi` 0.17.1 and yt-dlp under `py` and fetched the captions with `py -m yt_dlp --impersonate
chrome`. The `en` track returned 429 and `en-orig` worked. The transcript was then ingested from the file.
1 sibling was live (`intake-qwen4-35b-d`, holding `llm-observability/.../cross-provider-benchmark-operations`),
which has no overlap with this source. Phase 7.7: gate=skipped (no proposals).

**Class and expected yield, stated first:** a first-party build walkthrough with a sponsor half. Expected:
catches across the five steps and one or two currency lines. The one first-party measurement is the tool
comparison ([00:00:31]-[00:01:02], [00:11:15]-[00:12:16]), and that is the row worth testing. That held:
9 catches, 2 currency, 2 leads, 1 untriaged, and the measured row tested in-run and **not reproduced**.

**The source contradicts itself on the generator.** The first 40 seconds say "Runway plus Blender" and
"the brand new Runway". The body and the description say "HappyWan on Higgsfield". Either the opening
was re-voiced for the sponsor or the comparison clips were made on another engine, so which generator
made the side-by-side is unknown. That doesn't touch the tool comparison, which stops before the
generator.

Declared focus read (12-08, Filee): "when a banked row's only missing piece is a run of the source's own
code, name the toolchain and check the machine for it at Phase 1". Here the source ships no code, but the
same move applied: the row's missing piece was a run, the machine had both tools, and the run executed
it before triage instead of banking it.

## What landed

Nothing in `knowledge/`. This note, its ledger lines, one `applied.md` row (experiment, unmeasurable after the operator's verdict),
and two local blockouts of Halvorn shot 4 saved beside the held row
`shift-replica-1130b-mid-stride-blockout-ad` under its item directory (`intake-a23gf-shot4/`, local,
gitignored, not committed). No project tree changed.

## The test: same shot, two tools (row 1)

**Claim** [00:00:31]-[00:01:02], [00:11:15]: with the same brief, the three.js grey box took 54 min
(build 40 + one edit 14), $11.48 and 3M tokens. Blender took about 93 min (75 + 18), about $15 and 47M
tokens. "I don't think either one looks obviously better". n=1, a 25 s 12-shot film, on the top model.

**Seam:** the held Halvorn ad (gravitone `prdn:built-in-mid-stride`), whose brief plans Stage 1 as an
agent-written Blender `block.py` and estimates "1.5 to 2.5 h" for shots 4 and 3. Shot 4 ("Landing") has
a computed accept list in the brief (heel stops at f192, no ground before f195, rings at
f195/201/207/213, 50 mm at 1.5 m and 0.45 m). Chosen because it's the real use and because the
source's predicted failure (a slower, token-heavier DCC route) had room to show.

**Arms:** two fresh seats on the same model, one brief, 107 frames at 360x640, outputs depth, ground
mask and clay preview, and a phase-2 edit note by frame number (40 mm, 1.2 m, 0.35 m; ring 3 to f205,
ring 4 to f211, toe tap to f236). Arm A: Blender 5.2.2 headless, one Python script, Cycles on the CPU,
with R13's `block.py` as a pattern. Arm B: three.js 0.187 in headless Chromium (software), with r17's
`render.mjs` as a pattern. Graded by each seat's own computed checks, then again by one independent
grader over both arms' decoded ground and depth videos.

**Target and floor, declared before reading:** target, arm B at least 1.5x cheaper in wall time or tokens.
Floor, both arms pass every beat check.

| Measure | Blender (headless script) | three.js (headless Chromium) |
| --- | --- | --- |
| Phase 1 build | 444 s, 1 render round, 21/21 checks | 379 s, 2 rounds, 17/17 |
| Phase 2 edit | 77 s, 1 round, 23/23 | 120 s, 3 rounds, 18/18 |
| Seat total (harness) | 573 s, 117,055 tokens, 28 tool calls | 586 s, 109,148 tokens, 32 tool calls |
| One full render (3 videos x 107 f) | about 30-45 s | 13-16 s |
| Grader: first ground frame, v1 and v2 | f195, f195 | f195, f195 |
| Grader: ring onsets v1 / v2 | 195 201 207 213 / 195 201 205 211 | 195 201 207 213 / 195 201 205 211 (f205 by per-frame area, below) |
| Grader: depth change inside ground after f222 | 0 | 0 |

**Operator verdict, 2026-12-10: the stage tested cannot decide this. Verdict `unmeasurable`.** The
operator: "They look the same, leading more into our ability to create fitting example/scenario. We cut
the experiment phase in stage both techniques cannot find real use, ability to go further and convert in
our stack into high quality movie/video clip is where one or another variant can be more helpful to
provide control over content or final visual quality." So the tie below is a fact about a scenario that
gave the two tools nothing to differ on (static proxies, keyed slabs, one locked camera), not evidence
that they are equal. The cost numbers stand as measured. They don't decide which tool to use, because a
grey box is never the deliverable. **Instrument that would measure it:** both plates carried through the
H3 depth-control route to a generated clip and judged by the operator for control over the content
(beats on frame) and final picture quality. The scenario has to be one where the tools can differ: a
performed character, a paint-over reference rendered from the blockout, a physical effect.

The pre-verdict reading, kept for the record: the floor held in both arms. The target did not move: wall time 1.04x and
tokens 1.07x, inside noise for n=1. Blender needed fewer render rounds, while three.js renders a pass
2-3x faster. Both seats converged on the same lens convention (36 mm gauge on the long side of 9:16,
so 50 mm is 39.6 degrees vertical). Neither tool supplies a 9:16 convention, so each seat had to
choose one.

**The discriminator the source did not state.** The source's Blender route kept the application open
("never needed Blender open" is said of three.js [00:00:00]-[00:00:31] and in the description), which
points at an agent driving a running DCC turn by turn through a bridge. Our arm A wrote one script and
rendered it headless, which costs about what a code-native scene costs. So the gap the source measured
belongs to *how the agent reaches the scene*, not to *which 3D tool* it is. That reading is an
inference from one sentence. It is a lead (L1), not a finding.

**Instrument limits, said plainly.** n=1 per arm, one shot of proxies with no character rig. Both seats
had a precedent harness to copy, which the source's runs may not have had. The grader's onset rule (a
growth run separated by more than 2 frames) merged three.js's f205 onset into ring 2, because that seat
staggers slabs by 0-2 frames inside a ring. Per-frame mask area shows the jump at f205 (37,783 to
45,657 px), so the onset is read by hand there. Unchecked by any instrument: Blender's v1 kerb reads as
a wall at the frame bottom (its seat said so), and three.js dropped "puddle water jumps" as not part of
a blockout.

**What it means for the held row (not edited here).** Shot 4 reached spec in 6-8 minutes of agent time
with either tool, against the brief's 1.5-2.5 h estimate for shots 3 and 4. The row's Stage 1 can stay
on Blender, as planned, at no measured cost. The saved `blender/block.py` and `scene-v2.blend` are a
head start if the operator reopens previs (B1). The row's own blockers are unchanged.

Review page with both arms side by side (scratch, deleted on sign-off):
`<scratch>/intake-a23gfI0mVqw/report/index.html`.

## Candidates

Rule column: "Phase 5" for scored upper-layer rows, "corroboration table" for currency and leads,
"catch" for rows the corpus already holds.

| # | Candidate | Anchor | Outcome | G/R/C | Rule | Prior art and reason |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | An agent's blockout is cheaper in a code-native scene than in a DCC tool | [00:00:31]-[00:01:02], [00:11:15]-[00:12:16] | Tested at the blockout stage: tie, then unmeasurable by operator verdict; L1, L3 | 2/2/2 before the test | Phase 5, then experiment | `motion-plate-library` (built previz) names no tool. Above: 1.04x time, 1.07x tokens, floor held both arms |
| 2 | The blockout is where creative steering is cheapest; do not move on until the shots and flow are right | [00:05:07]-[00:06:39] | Already covered | - | catch | `motion-plate-library` ("with a language model driving the 3D tool, the blockout costs a prompt, not a modeling session"), `verify-cheapest-artifact-first`. Our 6-8 min per arm supports the standing sentence |
| 3 | Five steps, each adding fidelity: shot list, grey box, references, prompt, render and fix | [00:01:02]-[00:01:33] | Already covered | - | catch | `production-pipeline-phasing`, `verify-cheapest-artifact-first` rungs |
| 4 | Shot list with time, action and camera per beat, from a dictated brain-dump | [00:03:36]-[00:04:37] | Already covered | - | catch | `timing-plan-first`; 11-20 board-first verdict |
| 5 | Character sheets plus empty location plates as references | [00:06:39]-[00:07:40] | Already covered | - | catch | `reference-role-map` (subject reference and a location plate, the common heterogeneous call) |
| 6 | Tag each reference by slot (@video1, @image1) and state what it is in a dense prompt (his: 11,000 chars) | [00:08:41]-[00:09:11] | Already covered | - | catch | `reference-role-map`; prompt length is a dated fact, note only |
| 7 | Check a 480p render before paying for 1080p | [00:09:42] | Already covered | - | catch | `verify-cheapest-artifact-first`; `motion-plate-library` "lowest render tier" |
| 8 | Fix one bad beat by regenerating only that scene and splicing it in | [00:10:13]-[00:10:43] | Already covered | - | catch | `generated-shot-sourcing` (acceptance per clip), `edit-plan-over-regeneration` |
| 9 | Grain, grade and letterbox in the edit, not by regenerating | [00:10:43] | Already covered | - | catch | `edit-plan-over-regeneration` |
| 10 | 47M against 3M tokens at a similar bill: cache reads | [00:11:45] | Already covered | - | catch | 2026-11-20 row S3 (read-dominated tokens), `cache-continuity` |
| 11 | A new video model on the sponsor's platform is first on its blind arena, under Seedance 2.5's price, 1080p cap, 50 image and 10 video references | [00:02:35]-[00:03:05], [00:08:11] | Currency, note only | - | corroboration table | The sponsor's own leaderboard, relayed. No fleet route uses it |
| 12 | A new image model "just came out"; the previous one is "perfectly adequate" | [00:07:10] | Currency, note only | - | corroboration table | Codex image_gen stays main (memory). Nothing to change |
| 13 | 11-20 return condition: a second channel times an agent scene build | [00:06:08], [00:11:15] | Untriaged | 1/2/1 | Phase 5 | Fires by its letter (a different channel, a timer). The line it allows in `agent-run-budgeting` scores -1 as on 11-20: dated, self-reported, no fleet ceiling moves. Our own figure for scale: one shot, 6-10 min and about 110k tokens per seat |
| 14 | The source names two generators for one comparison | [00:00:00] vs [00:02:35], description | Lead (source reliability), recorded above | - | corroboration table | Recorded so a later run doesn't cite the side-by-side as one engine's output |

`auto=0/2/0`: rows 1 and 13 scored below +3. Row 1 was then run anyway, because its only missing piece
was a run the machine could do. **fp=0.**

## Leads

- **L3 (operator, 2026-12-10). Compare the tools at the clip, not at the grey box.** Return condition:
  the Halvorn row (or another kept production) reaches its H3 stage. Run its blockout once per tool, on a
  shot where the tools can differ (a performed character, paint-over references rendered from the clay,
  a simulated effect). Carry both through paint-over and the depth-control render, then judge content
  control and final quality on one page.

- **L1. The blockout's cost follows how the agent reaches the scene, not which tool.** Our arms tied
  when Blender was driven as one headless script. The source's 1.7x time and 15x tokens fit an agent
  driving an open DCC turn by turn. Return condition: a source logs both routes with the bridge named,
  or a fleet run drives a 3D tool through an interactive bridge and logs it beside a scripted run of the
  same shot. Altitude if it converges: doctrine in `motion-plate-library` § sources (built previz).
- **L2 (row 14). Which engine made the side-by-side.** Return when the creator's promised blog post
  with prompts is public; its prompt syntax names the engine.

## Not landed

Rows 2-10 as catches. Row 1's corpus home would need no change on this evidence: the technique names no
tool and its "costs a prompt" sentence is supported by the measurement. Writing "the tool does not
matter" from n=1 would be a dated fact presented as doctrine.

## L3 run: shot 6 carried to the clip (run `intake-a23gf-l3`, operator go-ahead 2026-12-10)

**Scenario chosen so the tools can differ:** Halvorn shot 6 "The living room". Two rigged performers from
the CC0 animation library (her sprint, his seated idle with a slipper lift), a room assembling itself,
35 mm at 4.2 m. Two fresh seats on one brief. Each arm's clay stills at locals 0/18/40 were painted by
Codex image_gen with identical prompts and pinned as H3 guides, with the arm's depth plate as control at
1.0 (ref2va int8, 4-step LoRA 0.6, er_sde/beta, 704x1280, 73 frames, seeds 7700/7701). 2,166 GPU s
under the gravitone lease (`shift-proof/intake-a23gf-l3`), released clean.

| | Blender (headless script) | three.js (headless browser) |
| --- | --- | --- |
| Seat | 27 min, 188k tokens, 34 tool calls, 2 rounds, 16/16 checks | 24 min, 234k tokens, 64 tool calls, 3 rounds, 15/15 checks |
| Her stride | natural 1.55 m: enters ~f326, frame 0 empty, trailing foot cut at f336 | compressed to 0.79 m: whole in frame, a crouched slow-motion run |
| Rig tooling | built-in IK, bone-riding props; retiming means sample-and-bake | IK, root motion and stride control hand-written; the mixer only rewrites changed bones, which caused drift on repeat poses |
| Paint-over silhouette overlap 0 / 18 / 40 | - / 0.50 / 0.37 | 0.42 / 0.50 / 0.37 |
| H3 takes | 551 s, 551 s; 16 and 15 held frames; change spikes at locals 21-36 | 521 s, 541 s; 5 and 10 held; spikes none and 29-32 |

**What the clip stage showed that the grey box couldn't.** The tools now differ, upstream of the
picture, in a content decision: whether to keep a natural stride or keep her whole in frame. The
three.js seat solved it by hand and the Blender seat accepted the cut. The cost difference was on the
token side this time (234k vs 188k, 64 vs 34 tool calls), from hand-written rig tooling.

**A fault both arms share, and it outweighs the tool choice.** At f358 the blockout has her covering his
raised slippers (camera-side pass at 1.0 m camera height). Both seats reported it, and Codex "fixed"
it in both paint-overs by moving her clear of him (overlap 0.37). In every take, that pinned frame wins
over the plate from local 40 on. In the Blender takes it also shows as a size jump, because her plate
scale and the paint-over scale differ. A painted guide that departs from its plate is a known risk in
the brief (Stage 2's outline check, unrunnable here without OpenCV). This run measured it: about 0.5
overlap at best, even on a frame the blockout makes paintable.

**Operator verdict, 2026-12-10: "Blender is slight winner".** Graded on the clips (two seeds per arm,
side by side). The Halvorn row keeps its planned Blender blockout, and the winning shot 6 blockout
(script, .blend, depth plate, painted frames, both takes) is saved beside the row, locally, under
`intake-a23gf-shot6-blender/`. The win is slight, and it came despite three.js holding her scale
better in the director's read, so the natural stride and the built-in rig tooling are the likelier
reasons. That is an inference, not something the operator said. Director's read before the verdict,
opinion only: three.js holds her scale and her presence across the take, while Blender
shows the size jump. In both, the room arrives as a morph, not flipping boards. The applied row is
`render`, `better` for Blender, graded by the operator.

**Leads from this run.**
- **L4. A painted guide must be checked against its own plate before it is pinned.** Measured overlap of
  0.37-0.50 across 5 paint-overs, and the f358 departure visibly overrode the depth plate in 4 of 4
  takes. Return condition: an outline or silhouette gate on paint-overs at a stated floor, run on the
  Halvorn row's Stage 2.
- **L5. Shot 6's blocking needs a change before it can be painted faithfully:** camera higher, or her
  passing on the far side of him. That's the brief's call, recorded for the held row.
