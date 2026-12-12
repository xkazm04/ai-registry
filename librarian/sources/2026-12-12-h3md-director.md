---
source: "github:1113800942/comfy-h3md-director @ dcea383"
kind: practitioner-codebase
url: https://github.com/1113800942/comfy-h3md-director
title: "comfy-h3md-director: the changelog in two halves (an incident log), the h3md-prompt and h3md-keyframe agent skills, the technical reference, plan format and README of a ComfyUI node pack that renders long multi-shot MiniMax H3 videos in one run"
author: "1113800942"
licence: AGPL-3.0-or-later with an attribution term (design in our words; no code copied)
words: 50607
extracted: 437
accepted: 0
declined: 0
leads: 15
already_covered: 68
not_ours: 156
untriaged: 0
currency: 6
dispatched: 0
applied: 0
shipped: 0
held: 4
fetches: 0
run_id: h3md-director-one-timeline-multishot
siblings: 0
rescan_when: "shift-proof-h3md-span-redraw gets its verdict; our ComfyUI reaches a core with a MiniMax H3 context-window node (0.44 or later per the source); the operator rules on the motion-intent-authoring rewrite (T1) or the grey-field conflict (T3); a multi-person board is drawn; or 8 weeks elapse (2027-02-06)"
---

# 1113800942/comfy-h3md-director, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `h3md-director-one-timeline-multishot`: four scoped rows of one repository,
so **one voice**.

- `--changelog-1`: CHANGELOG.md lines 635-1264 (0.5.0 back to the first release).
- `--changelog-2`: CHANGELOG.md lines 1-634 (0.7.0 down to 0.5.1). The split falls on the release boundary at 635.
- `--prompt`: `skills/h3md-prompt/` (SKILL.md, check_prompts.py, the zh-CN twin number-diffed) and
  `skills/h3md-keyframe/SKILL.md`.
- `--reference`: `docs/technical-reference.md`, `docs/plan_format.md` and README.md.

The repository is a ComfyUI node pack (AGPL-3.0-or-later plus an attribution term) by one builder. It renders
2-3 minute multi-shot MiniMax H3 videos in one run: continued shots sampled together on one timeline with chained
context windows, a low-res anchor against colour drift, a local redraw of a few seconds of a finished video, a
director plan format, and a multi-person swap on a third-party model. Nothing in the clone was executed, installed
or unpacked. Everything below is design in our own words, and identifiers are quoted only to locate them.

**Practice.** The builder shows capability demos: GIF excerpts, a 3:07 single take on YouTube, a 2:20 test video, a
28.5 s three-dancer swap plan and a 160 s music video named in the skills. There are no published episodes. Most
rules carry a date and the word "measured", but the measurements are prose results of single A/Bs on its own demo
films, and no raw data ships. Per the deep-sweep rule, practice counts in the strip test and in risk, and never as a
second voice.

**The cluster's question, answered.**

- **Blocker 4, seams:** one-timeline rendering stays a lead.
  - It needs a core MiniMax H3 context-window node. Ours, ComfyUI 0.42.1, has only the manual, Wan and LTXV window
    nodes (`comfy_extras/nodes_context_windows.py:6, 64, 101`), and `comfy/context_windows.py` has no
    nested-tensor (audio-video latent) handling (0 hits).
  - The source also switches depth and pose control off in window mode (TR:356, CL:862-864). Depth is our one proven
    frame-accurate beat control.
  - Its "no drift" headline is measured only on the chained segment route, not on window mode (RM:538-568).
- **Blocker 8, ghosts and strays:** the source's redraw is **temporal, not regional**. It re-renders typed seconds
  of the whole frame, with hard-edged known frames on both sides (`h3md_window.py:259-263`, CL:809-822).
  - Our core H3 model at 0.42.1 already pins per-row denoise masks on its audio-video latent, temporal and in
    principle spatial (`comfy/ldm/minimax/model.py:77-85, 686-705`).
  - Core `LTXVConcatAVLatent` builds the nested mask, and its own description names MiniMax H3 (`nodes_lt.py`,
    Concat/Separate AV Latent).
  - So a span redraw can be rebuilt from core nodes. It is banked as **one held GPU proof**,
    `shift-proof-h3md-span-redraw`, on the seven-cut fight's ghosted shot A-S1.

**Outcome.**

- **Nothing lands.** No row reaches +3 at the lander's read.
  - The miners' one +3 (speed words render as slow motion, an amendment to `motion-intent-authoring`) dies at the
    rewrite test. The standing sentence "relative speed ('slowly') ... survives a change of medium" would become false,
    and a rewrite tops out at +2. It is drafted below for the operator (T1).
  - Its calming-sentence half already landed tonight in `movement-motivation`, with our music-clip lab as the voice.
- **Held:** one new GPU row, `shift-proof-h3md-span-redraw`. It merges four proposals: changelog-1 P1, changelog-2's
  bracket proof, prompt P1, and reference arms d/e. It also folds in the wind-comic note's unbanked span-retake P1.
- **Voices on held rows:**
  - `shift-replica-icfs-shot-reference-subset`: a face close-up photo on a wide shot is copied as a shot of its own;
    windows carry only the pictures they name.
  - The 2026-12-10 face floor (qingshan note, section 2): a same-seed framing-only A/B took a face from 100 to 260 px,
    and no after-fix rescued the small face.
- **Contested, recorded, not landed:**
  - T3: a grey studio backdrop in a reference photo pulls H3 video grey. This is against `reference-shows-only-invariants`'
    mid-grey field, which our sheets follow.
  - T4: "no X does nothing on H3" is against our guitar lesson.
- **Builder specs H1-H9 for gravitone** (below). The three named in the brief come first in the apply list:
  - SaveLatent per take;
  - a job hash in the ledger;
  - the prompt-format and speed-word lint.

## Verification of the miner reports

- **Mechanical, every row:** `verify.mjs`, kept outside the clone, parsed every catalogue row of the four reports.
  - It resolved each `file:line` citation against the clone: 443 id rows (the 437 catalogue rows plus 6
    candidate-table rows whose ids match), 440 of them cited, **440 resolved**.
  - It checked every number in a row's rule against the cited span (±2 lines): **151 of 155 number-bearing rows
    confirmed**. The 4 misses were read by hand:
    - C2-061: the `[12s]` example is the miner's own; the rule is at `h3md_autosplit.py:54-55`.
    - K14 and P79: figures on our side or recomputed.
    - R11: line numbers inside the rule text.
- **The 10 % sample:** the number check above confirmed 151 rows (34.6 %). In addition, 36 rows were read by hand
  at the cited clone line (8.2 %), and every gravitone line the catalogue cites was read, which checks the "our stack
  today" cell of about 89 rows. The rows read by hand:
  - C24, C74, C2-013, C2-036, R28, P39, K47: `h3md_window.py:259-263`, CL:809-822, CL:98-104.
  - P83: PS:285-287, CP:29-30.
  - P88: PS:305-306, with PS:142-144 against it.
  - P64, R51 and C73: PS:227-229, RM:578-580, CL:1177-1185.
  - P79, P80 and P35: PS:272-278, WN:485-492.
  - R12, R13, C2-055 and K43: RM:283-288.
  - R25, R21 and C63: RM:538-557, CL:1119, RM:525.
  - R60, R61, R62, R39, C18, P27 and C2-R1/R2: our ComfyUI core, below.
  - C49, C2-047, R34, C2-028, P98 and R10: the seams on our side, below.
  - The gravitone lines read for the "our stack today" cells: `pipeline/production-shots.py` (lines 13, 18, 24, 28-30, 35,
    90-106, 123-125, 164-167), `.claude/skills/music-clip/LESSONS.md` (34, 51, 58, 59, 61, 62, 64, 65, 74, 75),
    music-clip `SKILL.md:383, 411` and `lib/foundry/scout/sheet.ts:62`, all at 19c89737.
- **Our ComfyUI core, read at 0.42.1 (no calls):**
  - `comfy/ldm/minimax/model.py:77-85` (`mask_row_values`: a `[T,H,W]` mask, 1 = generate, max-pooled to 2x2 patch
    rows) and `:686-705` (masked rows labelled at `1 - m*sigma`, clamped at the conditioning timestep).
  - `comfy/samplers.py:1297-1314` (nested masks unbound per stream, a missing stream all ones, then packed).
  - `comfy_extras/nodes_lt.py` `LTXVConcatAVLatent` / `LTXVSeparateAVLatent`: "any AV model, e.g. LTXV or MiniMax
    H3"; Concat builds a nested `noise_mask`, and Separate carries it back per stream.
  - `nodes.py:1567-1579` (`SetLatentNoiseMask` reshapes a MASK to `[N,1,H,W]`).
  - `comfy_extras/nodes_minimax_h3.py:184-186` (`frame_idx` negative counts from the end).
  - `comfy_extras/nodes_latent.py` (0 `is_nested` hits).
- **Recomputed** (`drift.mjs`, outside the clone), on the README's 3-minute drift table (RM:544-557):
  - saturation ends at +8.5 %, slope +0.75 %/segment;
  - sharpness minimum -14.9 %, end -12.3 %, fitted end -16.6 %;
  - **the "-18 %" (RM:525, CL:1119) is not in the source's own table.**
  - The miners' other recomputations (frame grid, token counts, cache sizes, offsets) were not repeated; they are
    marked as the miners'.
- **Seven-cut material read:**
  - `graphs/A-S1.graph.json`: `MiniMaxH3ImageToVideo` at 832x480, 56 frames, first and last boards S1a/S1b, the fl2va
    int8 model with the flex LoRA, lcm, six manual sigmas, seed 20261211.
  - `result.json` (58.4 s of GPU for A-S1), `opinion.json` ("S1 has a ghostly transparent block for a moment") and
    RESULT.md:34-40 ("Media (74 MB) stays until the verdict, then gets cleaned").
- **Miner errors struck:**
  1. changelog-2 C2-R2 and candidate K2 say no core node builds the nested audio-video mask. Core Concat AV Latent
     does. The helper the row names (`_pool_masks_to_token_grid` in `model_base.py`) does not exist at 0.42.1; the
     pooling is `mask_row_values` in `comfy/ldm/minimax/model.py`.
  2. reference R25 says saturation "stands at +7.4" in 10 of 14 segments. It does so in 2; 4 are at +7 or more.
  3. changelog-1 and changelog-2 put the proof on the ref2va turbo route. A-S1 was made on fl2va with both boards
     pinned. The prompt and reference miners had it right.
  4. reference arm e (an extra reference for the redrawn span) cannot attach on the A-S1 route, because
     `MiniMaxH3ImageToVideo` takes no reference pictures. It returns as a lead for a ref2va take with a wardrobe slip.
  5. prompt C6 at +3 dies at the rewrite test (T1).
  6. changelog-2 K1 and K2 as content (G4) are over-scored. K1 is a boundary resting on prose, K2 a dated fact (T2,
     T5).

  Three miner accepts died at the read: **fp=3**.
- **Web fetches:** 0 by the lander. changelog-1 used 1, the Viggle-Remake model card. It does not state the source's
  "keyframes held while sigma >= 0.9", so that figure stays the source's prose.

## Triage (lander re-score; bar +3, G/R/C)

| # | Row | Catalogue | Score | Outcome |
|---|---|---|---|---|
| T1 | On a video model a speed adverb on the subject's motion ("slowly", "unhurried", "slow waves") comes back as slow motion; write the action at real-time pace and let framing, cut and music carry calm | P83 (PS:285-287; CP:29-30 makes "without slow motion" a dance check) | G 2 (inverts `motion-intent-authoring`:27-28) +1 convergence (our music-clip LESSONS:59, a calming sentence made a film static, fixed 5 of 5; qingshan row 19, stillness words make shots static) − R 1 (the slow-motion symptom is this source's prose; ours measured "static") − R 2 (rewrite: the standing "relative speed ... survives a change of medium" becomes false) = **0** | **held for the operator**, draft below. A rewrite never auto-accepts. The calming half is already in `movement-motivation` (landed tonight). Builder spec H5 lints it |
| T2 | Redraw a defective span of a finished take with hard-edged known frames on both sides; a ramped edge double-exposes and a downscaled context washes the span out; a failed redraw restores the take | C24, C74, C37, C2-013, R28, R31, P39, P95, K47 | G 1 (boundary to `partial-regeneration-seams`, whose time table has excise, reverse and reframe) +1 convergence (wind-comic's span retake, a different one-end design, 2026-12-12 note row S) − R 2 (one 11-08 test in prose, no data) = **0** | **held GPU proof** `shift-proof-h3md-span-redraw` |
| T3 | A grey or plain studio backdrop in a reference photo pulls H3 video grey even with no video reference; put the figure on a blurred copy of the target location | P64, R51, C73 (PS:227-229; RM:578-580; CL:1177-1185, all one voice) | G 2 (would invert the mid-grey field) − R 2 (prose, "measured" with no data) − R 2 (rewrite) = **−2** | **contested, recorded**. Both sides below. Return: a production that uses sheets as references renders a sheet-on-grey against sheet-on-plate shot |
| T4 | "No X" does nothing on H3 (CFG-distilled), as a negative and in the positive prompt | P88, C61 (PS:305-306) | not scored | **contested, recorded**. Against: LESSONS:61 (the guitar removed twice), music-clip SKILL.md:383 (empty set). The source contradicts itself: PS:142-144 "say what the outfit does not have" |
| T5 | Our core H3 at 0.42.1 accepts a hard-edged temporal (and spatial) latent mask, and core Concat AV Latent builds it | R60, R61, R62, C2-R2 (our code) | G 1 (dated fact for `process--generated-shot-sourcing`) − R 0 (opened) = **+1** | lead; it is arm d's route and becomes the application's fact if arm d wins |
| T6 | Drift is corrected only on a clean trend against the group's origin; a hard cut or lighting step starts a new origin; never lower sharpness | C63, C64, C72, R20-R22 | G 1 +1 convergence (`continuation-level-matching`'s origin rule) − R 1 (self-contradiction: docstring 2 % against code 3 %; "-18 %" not in its table) = **+1** | lead; our chained route was dropped 11-19. Return: a continuation route returns |
| T7 | Frame interpolation never blends across a hard cut | C26, R74, P41 | G 1 − R 0 = **+1** | lead; nothing of ours interpolates an assembled timeline |
| T8 | One style preamble per multi-shot call; a repeated preamble or second `[Shot 1]` turns a continued shot into a cut | C39, P45 | G 1 − R 2 = **−1** | lead; checked by spec H8 |
| T9 | Hold painted anchors only through the composition steps, then release them | C05, R63 | G 1 − R 2 (the 0.9 sigma figure is unverified even by the source's code) = **−1** | lead. changelog-1 P2 not banked; return: an S7-type snap onto the end board in a board-first production |
| T10 | About 1.5 s per written move, moves land 0.3-0.5 s early; a worded move inside a reference-video stretch is copied, not performed | R12, R13, C2-055, K43 | G 1 − R 2 (one fight clip, one seed, low-res) = **−1** | lead + spec H6 |
| T11 | Speech or song in a wide shot inserts a close-up or a floating face | P75 | G 1 − R 2 = **−1** | lead (prompt P2 not banked). Return: the next sung production with wides |
| T12 | With a reference photo, describe no skin, light or colour: the words over-render (gloss) | P92 | G 1 − R 2 = **−1** | lead |
| T13 | People kept in an image edit are described fully, or the editor redraws them as copies of the new characters; partly visible people are written as partial with a count | K25, K29, K34, C2-091 | G 1 − R 2 = **−1** | lead. Return: a multi-person board |
| T14 | A face close-up photo goes only to medium and close shots; windows carry only the pictures they name | P79, P80, P35, C30 | voice | **voice on** `shift-replica-icfs-shot-reference-subset` |
| T15 | Frame a face that must read at about 1/5 of frame height; a same-seed framing-only A/B went 100 to 260 px, and no after-fix rescued the small face | P74-P78, K05 | voice | **voice for the held face floor** (2026-12-10 qingshan note section 2; not a backlog row) |
| T16 | One-timeline chained context windows | C20, C21, C23, R39-R48, P27-P34 | G 2 − R 2 (prose, no measurement of window mode) − R 1 (it costs our depth control) = **−1** | lead. Not buildable at 0.42.1 |
| T17 | Skip or resume a take only when a hash of the job, model and weights matches | C49, C2-047, C2-048, C2-088, R34 | covered (`stage-level-result-caching`) | spec H7 |
| T18 | A prompt format lint before a take | C2-028, P98, R10, C2-061 | tooling | spec H8 |

### T1 draft, for the operator (a rewrite of `motion-intent-authoring` :27-31; not applied)

> The ban is on *absolute* time, not on order. The order of events within the beat ("the right stack holds, then
> topples") is intent, and it survives a change of medium. Speed is intent too, but on a video model it has to be
> written as the action, not as an adverb. A speed word on the subject's motion ("slowly", "unhurried") is read as
> playback speed and comes back as slow motion, and a calming sentence carried into every prompt comes back as a
> static shot. Write what the body does at the speed it really does it, and let the framing, the cut and the music
> carry the calm. Keep speed words for the camera, and keep "almost still" for a stillness that was chosen and is
> stated as the motion.

Voices: this source (PS:285-287), gravitone music-clip LESSONS:59, qingshan (2026-12-12 note row 19). The
contradiction it resolves is already in the corpus. `motion-intent-authoring` says "slowly" survives a change of
medium, and `movement-motivation` (landed tonight) says never carry a calming sentence as boilerplate.

### T3 and T4, both sides

- **Grey field.**
  - **For grey:** `reference-shows-only-invariants` ("a field at mid tone") argues that a mid-grey field is the
    least-committed tonal centre for a reference. Our sheets follow it: `sheet.ts:62` "plain mid-grey background",
    and the seven-cut `sheets/mira-sheet.png`.
  - **Against:** this builder, on our exact model family, reports a grey-backdrop photo pulling the video grey with
    no video reference (RM:578-580). Its own silhouette case (a white-on-black depth video used as a reference) turned
    stretches studio grey (CL:1177-1185).
  - **What separates them:** the corpus rule is about stills and tone, the source's about a video model carrying a
    field's content into the scene. The `content` half (nothing behind the subject) and the `tone` half (mid grey) may
    separate. Nothing is settled without a render on a sheet-referenced production.
  - **The proof sketch, not banked:** two ref2va takes of one board-first shot, the same seed pair, sheet on mid grey
    against the same figure on a defocused copy of the shot's plate. Brightly lit, saturated location, medium-wide.
    Background chroma and luma against the board, plus the operator's look.
- **"No X".**
  - **The source:** a negative prompt does nothing on a CFG-distilled model, and "no shine, no oil, no gloss" in the
    positive prompt changed nothing (PS:305-306).
  - **Ours:** "mimes playing a guitar with empty hands, no instrument anywhere in the frame" drew no guitar where "plays
    an air guitar" drew one twice (LESSONS:61). The verb changed with the clause, so the clause alone is not isolated.
  - **A third reading** (javaderek note row 31): an exclusion clause naming a noun the scene does not invite
    manufactured it, and was inert where the scene already had it.
  - **Where they disagree:** against a noun the rest of the description keeps inviting, ours removed it and both
    sources saw nothing (the source's gloss came from its own skin words, PS:311-318). Recorded so neither "no X never
    works" nor "no X works" lands alone. A test has to hold the verb fixed and vary only the clause.

## Apply list (gravitone builder specs at 19c89737, top-8 blockers first; nothing edited)

**b8 / D: ghosts and strays, repaired without a full retake.**

- **H1, SaveLatent per take** (adopt-small; enables H3 and R62).
  - **Seam:** `pipeline/production-shots.py:125` (`g["sam"]`). Add a core `SaveLatent` on `["sam", 0]` and copy its
    file beside `<out>` the way `run()` copies the mp4.
  - **Ledger:** write its name into `rec` (`:167`).
  - **Cost:** the source prices latents at about 0.2 GB a minute (TR:386-394); our size is unmeasured.
  - **Before/after:** a later redraw or continuation reads the take's own latent instead of re-encoded pixels.
    Measure the guide-darkening handback (`:30`, "about 5.5 levels") on a continuation from a saved latent against
    one from the mp4.
- **H2, a `redraw` job: tailClip plus splice** (if the held proof's arm b or c wins).
  - **Seam:** `:104-106` (`guideClip` at frame 0). Add a `tailClip` key that is one more `MiniMaxH3AddGuide` at
    `frame_idx = -len(tail)`; core accepts negative indices.
  - **The job:** `redraw: {"take": ..., "spans": [[f0, f1]]}` builds the head clip from the kept take's frames before
    the span and the tail clip from those after it. Splice only the span, snapped to whole 4-frame latents, back into
    the original file with a hard cut and the original audio. Never a feather (K47).
  - **Before/after:** a kept take with a transient ghost has it removed, with the frame difference at each splice no
    larger than the take's own p99 and a level step under 1. The operator watches at speed. GPU minutes are compared
    with a full retake (about 25 min, LESSONS:51).
- **H3, a latent-mask redraw** (if arm d wins). The same `redraw` key, routed through core nodes:
  1. `LoadLatent` (from H1) or `VAEEncode` of the take;
  2. `LTXVSeparateAVLatent`, then `SetLatentNoiseMask`, with a mask video of 0 on kept latents and 1 on the span,
     snapped outwards, hard edges;
  3. `LTXVConcatAVLatent` with the job's audio latent;
  4. the same sampler and a new seed.

  Splice as H2.

**b2 / G: speed and stillness words.**

- **H5, speed-word lint.**
  - **Seam:** `:164`, after `json.load` and before `graph(j)`; also `pipeline/music-clip/clips-h3.py` `prompt_for`.
  - **Change:** extend qingshan spec S3 and KeWang spec K-A3 with `slowly | very slowly | unhurried | slow waves
    | slow-motion` in the subject's clauses. Hits go to `rec.promptWarnings`. Warn only: slow motion may be asked for
    (seven-cut B S5).
  - **Before/after:** count the warned shots in the next production against the operator's "static" and "slow"
    notes. A full video shows the fix as shots whose action plays at speed.

**b3 / H: action beats.**

- **H6, seconds per action, and blockout copying.**
  - **Seam:** the shot planner that writes `frames` (quest `preprod/plan.py:58` style). Warn when a shot holds more
    written actions than about 1.5 s each allows.
  - **Second seam:** `:94` (refVideos). Run `freezedetect` and a dissolve check on each blockout, and warn where a
    written move sits over a held or dissolving stretch (R13).
  - **Before/after:** seven-cut S7 ("no throw is shown") is the case to re-plan. It is judged at the final clip.

**b1 / A, B: identity and face size.** No new spec. The 12-10 face-floor spec (qingshan note, "face px before a take",
`lib/production/draw.ts` `clipsPlan`) gains this source's frame-fraction form as an information line: flag a
speaking or singing shot whose start still's largest face is under 0.2 of the frame height.

**Silent wrong take (outside the ledger classes; it costs whole takes).**

- **H7, a job hash in the ledger.**
  - **Seam:** `:166`, which skips any shot whose output exists whatever the job now says. The docstring says so at
    `:35`.
  - **Change:** hash the job JSON, the input files' bytes and the model, LoRA and strength names. Write the hash into
    `rec`. Skip only when the last ledger line for that take carries the same hash; otherwise warn and re-render.
  - **Before/after:** change a LoRA strength or a reference in a finished job. Today the shot is silently kept;
    after, it re-renders.

**K, C, M: prompt structure.**

- **H8, the prompt format lint.**
  - **Seam:** `:164`.
  - **Check, in our words:**
    - the vendor's six fields (three with no references) in order;
    - `[Shot 1]` untimed, later shots timed, cut times rising and all under `frames / 24`;
    - every `<Picture N>` / `<Subject N>` / `<Audio N>` defined and given a retention line;
    - a task-type prefix in the summary when references are present;
    - no style preamble repeated after a `[Shot N]`;
    - times written as prose are warned.

    Warn, never block. Findings go to `rec.promptWarnings`.
  - **Before/after:** run it over the seven-cut graphs (A-S1..A-S7, B-s1, B-s2). A finding on an accepted take is
    a false positive and sets the floor.
- **H9, a seed collision check.**
  - **Seam:** `:123` defaults every job to seed 7700, and the source makes equal-length segments take seed + k
    (CL:1200-1210).
  - **Change:** none until the ledgers show two shots of one production with equal seed and equal frames.
  - **Check:** a one-off read of the `ledger.jsonl` files.

**Not ours or no seam:**
- one-timeline windows (no core node at 0.42.1; they cost depth control);
- the multi-person swap (needs a model not on disk);
- two-pass engine options;
- strip tiling;
- the face redraw (no tracked face pass; its rules are listed at C2-040, C2-041, C2-109, C2-110 for the day one is
  built).

## Held GPU proof

`shift-proof-h3md-span-redraw` (backlog, `status: held`, `queue: media`, about 25 GPU min).

- **Material:** shot A-S1 of the seven-cut fight. Its ghost is "a ghostly transparent block for a moment". It is 56
  frames on fl2va at 832x480.
- **Arms:**
  - (a) a full retake, which is today's repair;
  - (b) head kept, regenerated from a head clip at frame 0 (the guideClip mechanism; wind-comic's one-end design);
  - (c) head and tail clips at frame 0 and at a negative index (this source's both-end lock, rebuilt from core
    AddGuide);
  - (d) the take's latent, re-encoded, under a hard-edged temporal noise mask through core Separate / SetLatentNoiseMask
    / Concat AV Latent.

  Each arm runs on 2 seeds. Arms b-d are spliced into the original file at hard edges.
- **Judging:** at the final clip, A-cut with S1 swapped per arm, at speed.
- **Media dependency:** the inputs live in `.ai/shift/replicas/shift-replica-vpc-seven-cut-fight/`, whose media
  "stays until the verdict, then gets cleaned". The row copies them at setup. If they are gone, it re-sources from a
  kept take with a transient ghost and never re-renders A-S1 to make one. A pointer was added to the seven-cut row's
  `checked`.

## Leads (return conditions)

- **T5, core mask fact.** It returns as an application fact if arm d wins.
- **T6, drift trend gate.** It returns if a continuation route returns.
- **T7, interpolation across cuts.** It returns if we interpolate an assembled timeline.
- **T8, one preamble per call.** H8 counts it.
- **T9, composition-only pin release** (changelog-1 P2). It returns on an S7-type snap in a board-first production.
- **T10, seconds per move.** It returns with H6's counts.
- **T11, speech in wides** (prompt P2). It returns on the next sung production with wide shots.
- **T12, skin words with a reference photo.** It returns if gloss is noted on a take.
- **T13, kept people in edits.** It returns with a multi-person board.
- **T16, one-timeline windows.** It returns on a ComfyUI with a core MiniMax H3 window node. Weigh the loss of depth
  control first.
- **R17, a continuity sentence on guideClip continuations.** It returns if a continuation route returns.
- **R29, a redraw conditioned with the missing reference** (reference arm e). It returns on a ref2va take with a
  wardrobe slip.
- **R61, a spatial (regional) redraw mask.** It returns after the held proof. No source has tested it.
- **R81, the third-party drift sources the README credits.** None was fetched. They are candidates for a later intake
  row.

## Not read

- The module bodies beyond the cited lines.
- The test bodies (names only).
- `web/js`.
- The example-plan zips (left packed).
- The zh-CN skill body outside the two sections the prompt miner read (its numbers were diffed in full).
- The tracking internals behind C2-081.
- The miners' speed and timing figures, which no raw log in the tree can check (4.4x, 260/189 s a step, 2 s a
  preview step).

## Catalogue (437 rows over four scopes, our words)

Columns: the miners' own, plus a lander column.

- **Evidence prefixes:** CL = CHANGELOG.md, TR = docs/technical-reference.md, PF = docs/plan_format.md,
  RM = README.md, PS = skills/h3md-prompt/SKILL.md, PZ = its zh-CN twin, CP = check_prompts.py,
  KS = skills/h3md-keyframe/SKILL.md, PC = h3md_prompt_check.py, WN = h3md_window.py, LA = h3md_lowres_anchor.py,
  LP = h3md_loop.py, DR = h3md_director.py, KF = h3md_keyframe.py.
- **"Our stack today":** gv = gravitone-gcloud at 19c89737, PS in the reference scope = `pipeline/production-shots.py`.
- **Classes** are from `.ai/shift/runs/discovery-1211/our-bugs.md`: A identity, B small faces, C seams, D ghosts and
  strays, E handled objects, F camera, G motion, H beats, I dialogue, J sound, K edit, L visibly AI, M story,
  N colour, O text, T tooling.
- **Lander column:** a blank means the row was resolved mechanically and left as the miner wrote it.

### Scope `changelog-1`: CHANGELOG.md, oldest half (lines 635-1264: 0.5.0 back to the first release) (89 rows)

| id | rule or fact (our words) | evidence (clone file:line) | class | our stack today | verdict | lander |
|---|---|---|---|---|---|---|
| C01 | Multi-person swap. The low-res pass runs a swap model on its 6 official sigmas, with painted keyframes held only while sigma >= 0.9. A part with no keyframe borrows the nearest one as an unpinned reference rather than stopping. Output 1664x960. 90-345 f per part. Window mode turned off. | CL:636-647; h3md_loop.py:1609-1617; h3md_remake_engine.py:53-64 | A, I | absent (Remake model not on disk) | lead (needs Viggle Remake) |  |
| C02 | Keyframe prep for swaps: track people, number them left to right at the start, pick keyframe moments at most ~5 s apart **where the people stand apart**, crop each recast person, redraw the crop with any image editor, colour-match, paste back (others keep source pixels). | CL:650-657 | A (blocker 1/5) | board-first Codex keyframes per shot; no rule for when to pin in multi-person shots | lead (the "pin where people stand apart, <= 5 s apart" rule is portable; untested) |  |
| C03 | Diagnostic report with a plan lint: 5+17n lengths, window handoffs, windows without a timed action, VRAM budget. Privacy by whitelist. | CL:659-665 | ops | gv production-shots.py:18 snaps 17k+5 | covered (length); not ours (rest) |  |
| C04 | Keyframe UI, kept per part. | CL:667-668 | - | - | not ours |  |
| C05 | **Painted target frame pinned at a moment** through core AddGuide, **steering the low-res pass only**. The composition and "who stands where" are fixed early, the high-res pass refines, and the painted picture is not pasted into the final frames. 11-13: three people crossing; without pins the second swap came out with the wrong people. | CL:671-680; h3md_director.py:1076-1085, 1143-1176; h3md_two_pass.py:122-125, 271-272 | A, H, E, D | gv production-shots.py:99-103: guides pinned for all 4 steps; comfyH3.ts:62-88: first/last pinned for all 6 Flex steps; music-clip LESSONS:75 "an amplifier in a painted guide frame was turned into a CD case" | **test -> P2** |  |
| C06 | refVideoHeight auto gets a second limit: reference media at most 45,000 tokens (scaled by VRAM), because references are fixed rows in every high-res strip. 11-13: 12 strips, ~5.5 min per window step. | CL:683-690; h3md_director.py:1413-1444 | ops | we have no tiled high-res; our refVideos run 2-15 s | not ours (numbers recomputed above) |  |
| C07 | Window mode: the strip planner counted the whole guide instead of each window's share (72 latents counted, 52 used). | CL:691-694 | ops | - | not ours |  |
| C08 | Face stitch: antialiased paste taking light and colour from the original frame and detail from the refined face; optional colour match; per-frame flow lock after each pasted chunk. | CL:697-704 | B | our tracked-crop face refine was "rejected as blurry on a walk" (our-bugs B) | lead (third-party MIT pack, not installed) |  |
| C09 | 1-minute 9-shot fight demo plan. | CL:705-706; example_plans/h3md_silver_warrior_1min_v3.zip | H, G | - | replica candidate, low: a plan with no finished clip in the repo; its combat LoRAs are not on disk |  |
| C10 | A guide up to 16 f shorter than its rounded-up shot holds its last frame (motion copy needs the same temporal grid). | CL:709-715; h3md_director.py:1310-1316, 1652-1656 | H | no TARA | not ours |  |
| C11 | The motion-copy style adds its trigger word itself. | CL:716-719 | - | - | not ours |  |
| C12 | High-motion style: one weapon LoRA per pass (low 0.85, high 0.5), others off; high-res 768 turbo stays 1.0; measured on a 1-min fight 11-12. | CL:720-722 | G | LoRA not in models/loras (5 H3 LoRAs listed) | not ours / lead |  |
| C13 | "Trial": render one timeline part. A part after a hard cut is the same take the full run makes and gets reused. A continuing part needs the part before it. A tried part becomes a new take inside the finished video. | CL:725-735 | C, K | board-first: each shot is already its own job (production-shots.py:1-2) | covered |  |
| C14 | delete-cache fix (the run's own run.json counted as a foreign file). | CL:738-741; h3md_stream_save.py:70, 922 | ops | - | not ours |  |
| C15 | **Motion-copy prompt follows the guide as it is.** Camera words match the guide (fixed -> locked-off, moving -> tracking shot). Keep the guide's surroundings (steadiest), or name a new place. Write the guide's cuts as `[Ns cut]` at the guide's times. Say "dance" only for dances. 11-09: a dance-only prompt on a tracking guide made window 2 jump back to the scene words; the matching prompt joined. | CL:742-748 | F, C | production-shots blockout refVideos (docstring:6-7); nothing checks that the prompt's camera words match the blockout camera | test (cheap, no GPU: lint prompt camera words against the blockout camera path); converges with qingshan "locked-off tripod" (our-bugs F) |  |
| C16 | LoRA dropdowns load lazily (76 ms per click). | CL:751-755 | - | - | not ours |  |
| C17 | Window mode leaves beta. | CL:758-760 | - | - | not ours |  |
| C18 | Seamless mode needs ComfyUI 0.44 or newer; a clear message replaces the import error. | CL:763-766; h3md_window.py:907-926 | - | **ours is 0.42.1** | fact: blocks a CCW proof | confirmed (0.42.1); lead |
| C19 | Registry description. | CL:767-768 | - | - | not ours |  |
| C20 | **CCW, chained context windows.** Low-res windows run in time order. The overlap rows a window shares with earlier windows are pinned to *their result of the same step*: the input is moved along that result's path to m x sigma, and the output is that result. Every latent gets one version per step and nothing is averaged. Averaging two different pictures was the ghosting and double layers of the 2:20 test. Same compute. Default overlap 22 (56 when averaged). Timed actions go to the window that draws them. 11-08: a 27 s piece and two turns (spin; back view to facing) showed no double images at the same speed. | CL:772-788; h3md_window.py:5-6, 40-54, 237-263, 672-695, 787-870 | C (blocker 4), D | absent. 12-04 default: few long ref2va generations up to 362 f; seven-cut arm B one-gen 362 f | **lead** (needs ComfyUI 0.44 or newer plus a handler of our own; not buildable from core nodes) | lead (needs 0.44+ and the pack's own handler) |
| C21 | Seamless switch: continued shots render together on one timeline, hard cuts stay cuts, long plans group only at hard cuts (default group length 1445 f). | CL:786-788; h3md_window.py:41 | C | absent | lead (with C20) |  |
| C22 | Semantic bridge off by default. Its author doesn't support reference-conditioned use (worse singing lip-sync), and an 11-08 A/B with and without it looked the same. | CL:790-798 | I | not installed | not ours (a negative A/B, noted) |  |
| C23 | Window defaults: low 243/22 chained, high 175/22. 243 filled a 32 GB card at 1088x1664; 175 is a third faster. H3 was trained on ~124-362 f clips. Window mode costs about +25 % time (low +11 %, high +34 % per frame). | CL:800-807, 843-844; h3md_window.py:51-55 | C | **our 362 f cap = their MAX_TRAINED 362** | converges |  |
| C24 | **Local redraw.** Re-render chosen seconds of a finished take with a new seed. The kept frames on both sides become known frames (mask 0) with **hard edges**. Only windows touching the span are computed; the rest stays frame-identical and the previous version is kept. Prompt, pictures and references may change for the span; size, length, cut positions and a locked song may not (a moved cut is refused). First full test (11-08, 2:20 video, s 20-24): a soft 3-latent ramp gave **double exposures at both edges**, and a downscaled final latent used as low-res context gave a **washed-out** span. Fixed with hard edges and the group's own low-res result as context. | CL:809-822, 857-861; h3md_window.py:266-306 (REDRAW_RAMP = 0 and its reason), 878-881; h3md_loop.py:722-750, 1310-1344 | **D (blocker 8)**, C | absent: a repair is a full retake (music-clip LESSONS:51 cost multiplier) | **test -> P1** | -> shift-proof-h3md-span-redraw |
| C25 | Clearing redraw keeps the redrawn take (before, the next run painted the original back over it). | CL:811-813; h3md_loop.py:1329-1333 | ops | gv production-shots.py:166 skips by output path | part of P1 design |  |
| C26 | **Interpolation never blends across a hard cut.** The in-between frame repeats the nearer original frame (before: one melted frame at every cut in every version). Same frame count and audio. | CL:823-826; h3md_stream_save.py:242-262 | K | no timeline interpolation; gv retime.py:119-123 runs minterpolate inside one clip only | not ours today; proposal row 4 (general rule, no seam) |  |
| C27 | 8-bit frame cache: at most 1/255 difference, 40.7 dB either way, half the disk. | CL:827-835 | - | - | not ours |  |
| C28 | Docs flow: preview -> full -> redraw -> rerun -> resume; cache size. | CL:837-840 | - | - | not ours |  |
| C29 | Each shot's prompt, pictures, reference video (cut to the window) and audio follow its own time range. Without the guide crop every window re-copied the first seconds and ran 2.5x slower (11-06/07). | CL:845-846; h3md_window.py:10-14, 574-598 | C | no windows | not ours |  |
| C30 | Per window: each timed action plays once; **identity pictures are left out of windows whose text shows no person** (all are kept if pronouns appear); summary sentences that tell an order of events ("then") are removed, because otherwise the windows after a cut replay the earlier part. | CL:847-850; h3md_window.py:379-392, 485-530 | D, A, C | gv production-shots.py:25 "a room plate ... give it only to the shot that IS the plate's angle" | converges (refs only where used); rest window-only |  |
| C31 | A window's action is restated with its time inside the window ("At about N s into this part"). 11-07: without it, the action landed about one window off; without per-window prompts, a gesture came back in every window. | h3md_window.py:15-20, 426-442 | H | AddGuide beats at frame indices (production-shots.py:99-103), a typed timing input | covered |  |
| C32 | The progress cache resumes at the last step. Low-res preview takes about half the time and is reused. | CL:851-853 | ops | - | not ours |  |
| C33 | Lyric and line time marks ("At 00:07.9 she sings") go to exactly one window. | CL:854-856; h3md_window.py:147 | I, H | no windows | not ours |  |
| C34 | **Depth and pose control are switched off in window mode** and in motion copy; RefMods are off in window mode. | CL:862-864 | G, H | our only proven beat control is depth (Halvorn heel strike) | limit on C20: one-timeline mode would cost us control |  |
| C35 | Chunked decode (~10 s chunks); 2K on 64 GB RAM. | CL:865-866 | - | - | not ours |  |
| C36 | A locked song gives each window only its own stretch (a 160 s song made low-res steps ~38 % slower). | CL:867-869 | - | - | not ours |  |
| C37 | Review fixes: a short group still uses windows when it carries 2 or more tagged conditionings (otherwise the prompts are averaged over the clip and cuts are lost); a new seed redoes the low-res pass; one sound track per group; **a failed redraw or rerun puts the previous version back**; a split guide stays on the timeline clock. | CL:870-874; h3md_window.py:744-752; h3md_director.py:2277-2308 | C, J | - | not ours; "restore on failure" goes into P1 |  |
| C38 | Autosplit places cuts at the quiet moments of the reference video (a 0.3.5 bug had stopped the motion profile reaching it). | CL:875-877; h3md_autosplit.py:52, 121-130, 247 | C | segment-on-the-master-clock cuts at phrase boundaries (technique:19) | converges (seams where motion is low); not ours |  |
| C39 | **A window that spans a continuation gets one prompt.** The first shot's text in full, then "with no cut, the same shot continues: <only its new sentences>"; no second `[Shot 1]` and no repeated style lines. 2:20 test: a continued shot came out as a **cut**. Skill rule added: time new actions; **write place and outfit in full in every shot**. | CL:878-884; h3md_window.py:544-571 | C, A | style-block-restated-every-call restates per call; inside one multi-shot call (seven-cut arm B) nothing forbids a repeated preamble | proposal row 5 (boundary); sibling prompt scope owns the skill text |  |
| C40 | With averaged windows, a big change inside one take (turn, back view to front) dissolves where windows overlap; chaining removes it. | CL:882-884 | D, C | - | part of C20 |  |
| C41 | Off = old behaviour, same cache keys. | CL:885-886 | - | - | not ours |  |
| C42 | Package flagged because the changelog quoted scan patterns. | CL:888-891 | - | - | not ours |  |
| C43 | Path sandbox, config file, `..` traversal fix, output and cache folder fallbacks, registry self-test. | CL:895-922 | - | - | not ours (node-pack security) |  |
| C44 | Face-refine options greyed out when linked. | CL:926-937 | - | - | not ours |  |
| C45 | Motion copy rounds the length **down** to 5+17n (at most 16 f lost); everything else rounds up. **Float noise** (12.041667 s x 24 = 289.000008) no longer rounds a length up by a whole 17-frame step (1e-3 epsilon). The prompt's `Duration:` line is rewritten to the real part length ("311 frames; the first 39 continue the previous shot"). | CL:941-962; h3md_director.py:85, 100-135 | H, K | production-shots takes integer frames from the job (docstring:17-18); seconds->frames upstream not checked | test (cheap, no GPU: grep job writers for ceil(seconds x 24)); Duration line = lead |  |
| C46 | Motion Control node (pose/depth); TARA nodes bypassed. | CL:967-973 | - | - | not ours |  |
| C47 | **Measured: ComfyUI keeps only the LAST bypass-type LoRA of a chain**, so earlier ones were silently replaced. One 768 turbo per pass: low 1.0, high by style (drama 0.5, high motion 1.0, motion copy 0.5). | CL:975-981 | L | one LoraLoaderModelOnly (production-shots.py:89) | not ours (gotcha lead if we ever stack bypass loaders) |  |
| C48 | Sage attention stops TARA; separate Sage for low and high. | CL:983-991 | - | - | not ours |  |
| C49 | LoRAs enter the segment cache key; before, changing one resumed the old result. | CL:992-994 | ops | **gv production-shots.py:166 skips any shot whose output file exists, whatever changed in the job** | adopt-small (ops, outside the ledger classes) | builder spec H7 |
| C50 | Rerun range clipped; size override logged; UI scale fix. | CL:995-1000 | - | - | not ours |  |
| C51 | Third-party semantic bridge accepted. | CL:1003-1006 | - | - | not ours |  |
| C52 | Plain SeedVR2 accepted for face refine. | CL:1007-1009 | B | - | lead (with C08) |  |
| C53 | segments_to_run box; a repair inside a finished video keeps the whole video. | CL:1010-1012, 1034-1038 | ops | - | covered (C13) |  |
| C54 | Example pruning. | CL:1015-1025 | - | - | not ours |  |
| C55 | Control panel: fps locked at 24 when interpolation is off; style buttons. | CL:1029-1033 | - | 24 fps (production-shots.py:127) | covered |  |
| C56 | Simple workflow; VOSR2 face refine; demo music video. | CL:1039-1047 | - | - | not ours |  |
| C57 | Shared-server hardening (zip bomb, per-run cache). | CL:1050-1057 | - | - | not ours |  |
| C58 | Path rules on --listen; RefMod fallback; a latent stuck on the GPU is now logged. | CL:1061-1073 | - | - | not ours |  |
| C59 | LoRA mix measured against **oily skin**: FL2V turbo v1.2 768p. Low: turbo 0.5, Motion Repair 0.75, speed 3, cinematic 0.5, VBVR 1, Enhancer 0.55. High: turbo 0.7, realism-people 0.6, Motion Repair 0.25, cinematic 0.2, lms 0.2, VBVR 0.5. | CL:1077-1082 | L | none of these LoRAs on disk | lead (L "visibly AI"; no method or raw data) |  |
| C60 | Plan export and import; agent-written plan json; problems listed, never fixed silently. | CL:1085-1097 | - | gv jobs are already JSON | not ours |  |
| C61 | Prompt skill 10c: instrumental segments; **"no X" does nothing**; don't retouch reference photos; fixed seeds only for A/B. | CL:1098-1099 | E | **conflicts with music-clip LESSONS:61** (negative wording "empty hands, no instrument" fixed the guitar); "seeds only for A/B" converges with production-shots.py:28 (render seeds, keep the smooth ones) | conflict recorded; sibling prompt scope owns it | contested (triage T4) |
| C62 | hires_anchor: the new high-res latent of each continued segment pulled to the shot's first segment. Colour shift 0.29 -> 0.13, sharpness -10.6 % -> -7.6 %, saturation unchanged. A small gain, so off by default. | CL:1103-1110; h3md_loop.py:585-600, 967-971 | N | single pass | not ours (a negative result) |  |
| C63 | **Trend-gated pixel drift correction.** Fingerprint per segment. A new reference starts at a hard cut or a lighting change (brightness > 5 %, contrast > 10 %, colour > 2.5). Saturation and sharpness are corrected only on a clean trend: >= 3 % by the group's end and residual <= max(1.5 %, 35 % of the trend). Values smoothed over 3 points. **Sharpness is never lowered.** Caps: saturation 15 %, sharpness 35 %. Colour gain is taken around each pixel's brightness and the segment's tint; sharpening is a luma-only unsharp mask. Changes ease over 2 s at continued seams. Decisions are written to JSON and the cache is untouched. Measured: 3-min take saturation +8.4 % -> <= 1.5 %, sharpness -18 % -> <= +3.1 %; an 11-shot hard-cut music video untouched; a 16-segment dance got only a 2-6 % colour pull; a synthetic day->night kept as a new scene. | CL:1111-1123; h3md_drift_correct.py:1-53, 108-210 | N, L | continuation-level-matching fixes level only; N "solved (rule)" | converges; proposal row 3 (boundary). Self-contradictions noted in 1 | "-18 %" is not in its own table: min -14.9 %, end -12.3 % (recomputed) |
| C64 | Latent channel statistics were locked and pixel saturation still rose 3.6 %, so the remaining drift is not a per-channel shift and has to be fixed in pixel space. | CL:1124-1126 | N | - | converges (with row 3) |  |
| C65 | Minimal workflow. | CL:1131-1133 | - | - | not ours |  |
| C66 | drift_report: per-segment brightness, contrast, saturation, sharpness and colour shift against segment 1, as a table and chart. | CL:1134-1136 | N, L | gv clip_check.py:34 compares last-frame sharpness to the first per clip; continuation-level-matching checks against the origin | converges |  |
| C67 | README hardware and time section. | CL:1137-1139 | - | - | not ours |  |
| C68 | Hard-cut example: shot 2 starts fresh from shot 1's last frame (no latent continuation). | CL:1140 | C | last-frame chains dropped 11-19 | covered (decision on record) |  |
| C69 | Prompt skill 10b: singing, framing and camera rules measured on a music video. | CL:1141-1143 | I, F | - | sibling scope |  |
| C70 | Registry clean-up. | CL:1149-1155 | - | - | not ours |  |
| C71 | README: text encoder 32B vs 4B + ClipProj; fast-motion ghosting; motion-copy trim. | CL:1159-1161 | D | 32B int8 (production-shots.py:45) | sibling (README) |  |
| C72 | **The drift anchor was removed** because it graded new frames to the previous segment's held frames, which had already drifted: no effect. Replaced by lowres_anchor: after each continued segment's low-res pass, the new steps' per-channel mean and std are pulled to the shot's **first** segment, **and the carry handed to the next segment is corrected too**. 16-segment cache analysis: the drift is born in the low-res pass (saturation 0.39 -> 0.58), and the pull brings it back to 0.40. | CL:1166-1174; h3md_lowres_anchor.py:1-84; h3md_sampler.py:451-460; h3md_loop.py:960-965 | N, C | continuation-level-matching: "check against the origin", "hand the next link graded frames" | **converges** (independent second voice); mechanism not ours (two-pass) |  |
| C73 | A depth video drives only the ControlNet and is never a `<Video N>`. A white-on-black silhouette used as a reference turned stretches black or studio grey. **Reference photos on a grey studio backdrop cause grey on their own**; describe one plain floor. Depth ticked without a control node is an error. | CL:1177-1185 | L, D | control via MiniMaxH3FunControlNetApply only (production-shots.py:117-120): covered; our sheets' backdrops not checked | covered (control); test (no GPU: inspect sheet backdrops) | contested half recorded at T3; control half covered |
| C74 | **Rerun a middle segment.** Its head continues the segment before it, and its last overlap frames (high-res latent, low-res, audio) are **locked to the head of the cached segment after it**, so nothing downstream is re-rendered and the output is still the whole video. Old files are moved aside; a new seed is the default. | CL:1188-1197; h3md_loop.py:547-563, 586-606, 837-840 | C, D; cost multiplier | absent: "a late retake also re-renders what follows it" (music-clip LESSONS:51) | **test -> P1** (same core graph) | -> shift-proof-h3md-span-redraw (tail lock) |
| C75 | Engine defaults: static_lock removed (drift only); high-res tiling on; **seed_mode = increment (segment k uses seed + k, so equal-length segments don't share noise)**; resume reuses the stored seed; size snaps to 64; seam tone measured at the kept/new boundary. | CL:1200-1210; h3md_loop.py:903-906 | C, G | gv production-shots.py:123 defaults every job to seed 7700 | test (no GPU: count ledger rows that share seed and frames) |  |
| C76 | High-res OOM ladder (more strips -> chunked feed-forward -> readable error) with per-machine calibration. 1088x1920, 243 f in ~11 min on an RTX 5090 (~16 min with 16 GB reserved). | CL:1211-1214 | ops | - | not ours |  |
| C77 | Autosplit: token formula; the fewest equal parts; overlap 39; 5+17n; cut points nudged by +-17 f to quiet frames; budget = VRAM - reserve - headroom, scaled from a 215k calibration x 0.85; depth videos at the lowest tier, detail videos at the top tier (more parts rather than a blurrier reference). The calibration gap was < 1 %, "not a measured limit". | CL:1217-1225; h3md_autosplit.py:1-52; h3md_director.py:1421-1431 | C | we don't split shots | not ours |  |
| C78 | Memory guard: unload idle models, reset buffers, empty the cache; more than 2 GB idle -> unload everything. **A step >= 4x the usual time and >= 120 s means VRAM spilled: stop and keep the cache.** | CL:1226-1229; h3md_vram.py:195-221; h3md_loop.py:955-958 | ops | production-shots polls with no step-time watch | lead (ops) |  |
| C79 | Drag performance. | CL:1231-1232 | - | - | not ours |  |
| C80 | Output renames. | CL:1238-1242 | - | - | not ours |  |
| C81 | The save streams from the disk cache; crf 19; the cache is deleted only after a complete save. **A continuation continues from the model's own low-res latent, not re-encoded pixels.** | CL:1245-1249 | N, C | our guideClip re-encodes decoded pixels (production-shots.py:104-106), and H3 hands them back about 5.5 levels darker (docstring:30) | lead (a latent carry needs custom code; AddGuide takes images) |  |
| C82 | No-sliver split for video-driven shots. | CL:1252 | - | - | not ours |  |
| C83 | Shots, automatic sub-segments, continuity_prompt. | CL:1253 | - | - | not ours |  |
| C84 | Continued tiling round 2; DC-match options removed. | CL:1254-1255 | - | - | not ours |  |
| C85 | **At a continuation join, keep the NEXT segment's decoded copy of the overlap**, because the VAE decodes a clip's last frames with no following context (credited to an Apache-2.0 document, idea only). Bounded, eased low-frequency tone match: 12 frames measured, 18-frame ease, max 0.04 at the seam, 0.015 global, ignored under 0.002. | CL:1256; h3md_seam.py:1-50, 264-265 | C, N | guideClip joins: which copy is kept is the assembler's choice, not written down | lead; test (no GPU: compare sharpness of take A's last 22 frames with the continuation's first 22) |  |
| C86 | Semantic bridge node. | CL:1257 | - | - | not ours |  |
| C87 | Phase 1-2 architecture: plan editor, segment encode, continue and join, per-segment disk cache with resume. | CL:1260-1261 | - | - | not ours |  |
| C88 | Shot tabs, @-mentions. | CL:1264 | - | - | not ours |  |
| C89 | Ghost check (code only): per step, measure how much neighbouring windows disagree on their shared latents; disagreement late in sampling is fused as a double exposure (11-07: two faces in one frame). | h3md_window.py:698-733 | D | a face-count detector missed a transparent ghost (music-clip LESSONS:58) | lead (window-only gate) |  |

### Scope `changelog-2`: CHANGELOG.md, newest half (lines 1-634: 0.7.0 down to 0.5.1) (115 rows)

| id | rule or fact (our words) | evidence (clone file:line) | class | our stack today | verdict | lander |
|---|---|---|---|---|---|---|
| C2-001 | When the high-res pass runs in spatial strips, give each strip only its own slice of a time-aligned reference video (plus a margin), keeping the whole grid's positions. Measured: high-res pass 4.4x faster (1449 to 333 s), no visible strip seam | CL:8-15; `h3md_tiled_hires.py:579-640` (`ref_crop_reason`, `ref_span`, `crop_refs_to_strip`) | - (speed) | absent: we never tile; ref2va runs whole-frame at 1280x704 (`production-shots.py:85-130`) | not ours: we have no strip pass |  |
| C2-002 | Only crop a reference when its latent length equals the strip's and its aspect is within 3 % | CL:14-15; `h3md_tiled_hires.py:586` (`REF_CROP_ASPECT_TOL = 0.03`), `:597-605` | - | absent | not ours (same reason) |  |
| C2-003 | Encode a reference picture through the VAE once and reuse it; skip a segment's encode when its inputs did not change | CL:21-23; `h3md_encode_cache.py:1`, `:54-86` (memo VAE), `:112` (segment key) | - (speed) | absent; every job re-encodes (`production-shots.py:93-112`) | not ours: per-job cost is small at our shot counts |  |
| C2-004 | A shot that follows a reference video is rounded UP to 17k+5. Its guide is padded with the reference's last frame, and the added frames are cut off after decode, with the audio cut too. Before this, the extra frames stayed in the film and a cut-up song drifted ahead of its source | CL:24-29; `h3md_director.py:124-137` (`fit_video_length`), `:667-674` (`_padTail`), `:754-765`; `h3md_loop.py:237-248` (`pad_tail`), `:1715`, `:1817` | K, J | covered differently: `assemble.mts:14,50` cuts frame-exact against the track from cumulative times, so generation length never sets the cut | covered |  |
| C2-005 | Log the text-encoder time per segment (move vs compute) | CL:30-31; `h3md_encode_cache.py:145-160` (`TimedClip`) | - | absent | not ours: telemetry only |  |
| C2-006 | Two-pass engine: low-res pass, learned latent upscaler, high-res pass, then audio hand-over. A swap of the engine was checked bit-for-bit in 27 cases and on a real 124-frame part before release | CL:36-48; `h3md_two_pass.py:1-20`; `h3md_sampler.py:3-14` | L | absent: single-pass 4-step turbo at full size (`production-shots.py:121-125`). Two-stage refine was a 12-11 verdict arm (ledger L) | not ours here: the two-pass engine is the reference seat's scope. Practice note: an engine swap was gated by bit-identical outputs |  |
| C2-007 | Chunked feed-forward lowers the VRAM peak with an identical picture | CL:49-53; `h3md_speed_patches.py:6`; `h3md_ffchunk.py` | - | absent | not ours: no VRAM pressure at our sizes |  |
| C2-008 | The upscaler is required: with none, stop at once instead of a nearest-neighbour lift ("visibly softer picture") | CL:54-56; `h3md_sampler.py:441-442` | L | n/a (no two-pass) | not ours, but the pattern (fail closed on a missing quality stage) matches our gate culture |  |
| C2-009 | The pixel-route blend (`rho`, `w_min`, `w_max`) is retired; the slots stay so old workflows load | CL:59-64; `h3md_sampler.py:324-330`, `:444` | - | n/a | not ours |  |
| C2-010 | Apple MPS: read the step ratio on the CPU; the cache fingerprint must hash tensor VALUES (it silently hashed only the shape) | CL:69-77; `h3md_cache.py:179-180`; test `test_mps_float64_0693.py` | - | n/a (NVIDIA box) | not ours: platform |  |
| C2-011 | Credit correction for the bundled engine | CL:80-84 | - | n/a | not ours |  |
| C2-012 | Approve parts at low-res, then the full run adds only the high-res pass on the approved low-res take, using that take's seed. Re-render low-res only when the part's own inputs, low-res LoRAs, base model, settings or predecessor changed; log why | CL:89-97; `h3md_loop.py:794-835`, `:1032`, `:1291-1307`; test `test_lowres_take_0692.py` | L (cost of retakes) | absent: one pass, and a retake re-rolls everything | test (lead): needs a two-pass graph we do not run |  |
| C2-013 | **Trial = rerun, one rule:** a re-rendered part whose next part exists is locked at BOTH ends: the head from the previous part and the tail equal to the next part's head. The parts after it stay untouched | CL:98-104; `h3md_loop.py:466-467`, `:837-849` (`lock_mode`), `:1481-1525`; `h3md_two_pass.py:155-169` (`write_low_tail`) | C | absent: production-shots continues only forward (`guideClip` at frame 0, `production-shots.py:104-106`); no tail anchor | **test**: core `MiniMaxH3AddGuide` takes a negative `frame_idx` (`nodes_minimax_h3.py:184-186`), so a tail clip anchor is buildable. Feeds the proof below | -> shift-proof-h3md-span-redraw (both-end arm) |
| C2-014 | When the next part is only low-res, lock the tail on the low-res pass and let the high-res tail refine freely. A low-res picture never becomes a high-res tail | CL:100-101; `h3md_two_pass.py:388-391` (`open_tail`) | C, L | n/a | not ours (two-pass only) |  |
| C2-015 | Low-res-only on an unchanged part draws a new seed; on a changed part it keeps the seed, so you see only your change | CL:102-103; `h3md_loop.py:1032` | review process | absent: seeds are set per job by hand (`production-shots.py:123`) | test: a one-variable retake rule, cheap to state in the shift-replica runner |  |
| C2-016 | Fix: a low-res retry in a finished video was re-rendered with the old seed, and the finished parts after it were re-rendered too. Now the chosen take is used and its tail is locked to the next part | CL:107-110; `h3md_loop.py:1408-1450` | C (a late retake re-renders what follows) | our ledger cost note: "a late retake also re-renders what follows it" (`music-clip/LESSONS.md:51`) | converges-with: the both-ends lock is the fix for our cost multiplier, but only in a chain; independent shots avoid it |  |
| C2-017 | A low-res trial keeps its predecessors at low-res (from the cache, or rendered low-res only). A full run never treats a low-res trial take as finished | CL:115-122; `h3md_loop.py:400-427`, `:1073`, `:1428-1450`, `:1738` | review process | absent | not ours (two-pass) |  |
| C2-018 | RunningHub LoRA pickers; plan zips downloaded in the browser | CL:123-132; `h3md_block_lora.py:411-436` | - | n/a | not ours: cloud platform |  |
| C2-019 | Ship ComfyUI's own Save Video after the custom save node (cloud platforms need it) | CL:135-138 | - | we use core SaveVideo (`production-shots.py:130`) | covered |  |
| C2-020 | Per-shot LoRA tables; an x removes a LoRA from one shot only | CL:143-147; `h3md_block_lora.py:52` | A, L | per job `lora`/`loraStrength` (`production-shots.py:89`) | covered |  |
| C2-021 | Plan zip import uploads each medium through ComfyUI's upload route; re-import reuses identical files | CL:152-159 | - | we upload per job (`production-shots.py:62-66`) | covered |  |
| C2-022 | Save nodes report the video the way core Save Video does | CL:160-163 | - | core node | covered |  |
| C2-023 | **A change of LoRA set ends a seamless window there: one sampling run uses one model, so different LoRAs force a group break, which is a seam if the shot continues.** The log says a hard cut there would avoid the seam | CL:168-174; `h3md_director.py:867-875` | C | n/a (no shared timeline) | converges-with ledger C: put a hard cut wherever the model or weights change; never continue across a weight change |  |
| C2-024 | The cache key includes the shot's LoRA set; only the changed group and the groups continuing from it rerun | CL:171-172; `h3md_cache.py:328`; `h3md_loop.py:783` | - | our `ledger.jsonl` records the take, but `production-shots.py` skips a shot whose file exists (`:35`), whatever the job changed | test: make the skip-if-exists check a job-hash check (see SEAM) |  |
| C2-025 | Initial-plan package for an AI: media, ticked LoRAs, strengths, hashes, trigger words, and no prompt text from earlier runs ("always clean") | CL:175-179; `h3md_block_lora.py:383` | M | our jobs are agent-written; no stale-prompt guard | not ours: our plans are fresh per run |  |
| C2-026 | Low-res-only trial checkbox, cached and reused by the full run | CL:180-183; `h3md_control_panel.py:430` | review process | absent | not ours (two-pass) |  |
| C2-027 | Resolution node: aspect presets, snapping to 8/16/32/64; import writes the plan's size | CL:184-188 | - | width/height per job, multiples of 32 enforced by core (`nodes_minimax_h3.py:264-265`) | covered |  |
| C2-028 | **Check prompts on import against the H3 format:** six fields (or the base fields) in order, a `[task type]` summary prefix, every `<Subject N>`/`<Audio N>` defined and listed in retention, shot numbers and times inside the shot, continuation wording, locked audio needing `fully_copy`/`partially_copy`. Report, don't block; one button builds a rewrite request for the AI | CL:189-194; `h3md_prompt_check.py:5`, `:16`, `:41-112` (`check_segment`), `:126` (`ai_message`); test `test_prompt_check_067.py` | M, I | absent: no structural lint of H3 prompts before submit; round 3 of the quest used the structured format by hand (`production-shots.py:24-26`) | **adopt**: a dependency-free lint before `production-shots.py` queues a job (SEAM 1) | builder spec H8 |
| C2-029 | A plan package is checked against three skill layers (official H3, H3MD, task) before handover, by script | CL:195-197; `skills/h3md-prompt/check_prompts.py` (the prompt seat's scope) | M | absent | converges-with C2-028 |  |
| C2-030 | Package names begin with their type (`INIT_`, `KF_`, `PLAN_`) and are never overwritten (next free number) | CL:200-202; `h3md_keyframe.py:1527` | - | our run folders are dated | covered |  |
| C2-031 | One language per UI text; logs English | CL:203-206 | - | n/a | not ours |  |
| C2-032 | Control Panel list cut off after tab switch | CL:211-214 | - | n/a | not ours: UI |  |
| C2-033 | Simple workflows need only the pack and core nodes | CL:219-222 | - | gravitone uses core nodes only (`production-shots.py:85-130`) | covered |  |
| C2-034 | Face refine tracking and paste-back ship inside the pack with its own small face detector | CL:223-228; `h3md_face_refine_save.py:77`, `:113` | A, B | face pass ran ad hoc (`music-clip/LESSONS.md:64`); no tracked gravitone code | not ours: packaging |  |
| C2-035 | A missing restore model never stops the save: save without that step and say why | CL:229-234; `h3md_face_refine_save.py:1616` | - | n/a | not ours, but the pattern holds: optional stages fail open with a reason |  |
| C2-036 | **Redraw from the Control Panel: type seconds ("4-8, 1:12-1:15"). Seamless (window) mode only; ignored in other modes** | CL:235-239; `h3md_control_panel.py:420`, `:434`; `h3md_window.py:1004-1030` (`parse_redraw`) | D, C | absent | lead: seconds-redraw needs the shared timeline; our core-only variant is the proof below | lead; the core rebuild is the held proof |
| C2-037 | Sigma Refiner, chunk feed-forward and Sage attention nodes; Sage passes through when its package is absent | CL:240-245 | - | n/a | not ours |  |
| C2-038 | Recommended LoRAs found by size + SHA256, not file name; a missing one is skipped with a note | CL:246-250; `h3md_control_panel.py:45`, `:258`, `:469` | - | LoRA by file name (`production-shots.py:48`) | not ours: one LoRA on one box |  |
| C2-039 | Drop the cinematic and paid speed-slider LoRAs from the recommended set | CL:253-254 | L | n/a | not ours: no reason is given, so nothing to learn |  |
| C2-040 | **Face redraw mask made solid and steady in time:** a pixel counts as head when at least a quarter of a 17-frame window says so; then close gaps and fill holes. Raw SAM3 head masks on a ~45 px face enlarged 7x broke up every frame (hair only, then face only, speckled), so the refined pixels changed every frame and the face flickered | CL:266-272; `h3md_face_redraw.py:8`, `:64-67` (`SOLID_WINDOW = 17`, `SOLID_SHARE = 0.25`, `MASK_VERSION = 2`), `:275-300` | A, B | our face pass: tracked crop, no mask stabilisation; "rejected as blurry on a walk" (ledger B) | **test**: any mask-limited face pass we run needs this temporal vote. Lead until we have a face-pass seam |  |
| C2-041 | **Face redraw denoise 0.5, not 0.8:** at 0.8 a profile was redrawn as a front face with a dark halo. 0.8 only for a large front face | CL:271-272; `h3md_face_redraw.py:51` (`DENOISE = 0.5`) | A, B | our face pass used "sigmas from 0.7" (`music-clip/LESSONS.md:64`) | **test**: our 0.7 start sits between their bad 0.8 and their 0.5 baseline. A profile/walk face is the risk case |  |
| C2-042 | Model list corrections (Motion Repair V2 location, lms LoRA file) | CL:276-280 | - | n/a | not ours |  |
| C2-043 | **Live preview:** from low-res step 3, decode the model's current clean estimate (x0, not the noisy state) of the whole segment each step with a tiny decoder, and play it at real speed. Cancel if motion or framing is wrong. Display only, never in a cache key. About 2 s per previewed step against a 78 s step; +0.1 GB VRAM | CL:285-296; `h3md_live_preview.py:1`, `:29-30` (`DEFAULT_FROM_STEP = 3`), `:254`; `h3md_sampler.py:214`, `:258`; test `test_live_preview_065.py` | G, L ("is it alive" judged late) | absent: we see a take only when it is finished (`production-shots.py:134-160`) | not ours at 4 steps: at our ~58 s per short take (seven-cut `result.json`) an abort saves little. Revisit for 362-frame takes |  |
| C2-044 | The redraw node only redraws; the old "low-res and stop" preview switch is gone, and old workflows load with a log line | CL:299-305; `h3md_window.py:1061-1095` | - | n/a | not ours |  |
| C2-045 | Window mode: drop the extra headroom strip on cards of 30 GiB+ when the plan uses at most 90 % of the measured-safe limit. 3 strips: 260 s/step; full frame: 189 s/step | CL:310-319; `h3md_tiled_hires.py:80-87` (`HEADROOM_CARD_GIB = 30.0`, `HEADROOM_COMFORT = 0.90`), `:901-907` | - | n/a | not ours: no strips |  |
| C2-046 | On out-of-memory: retry with more strips and keep the low-res result; per-machine calibration learns from one retry | CL:314-315; `h3md_tiled_hires.py:290-293`, `:833-841` | - | a failure logs and moves on (`production-shots.py:39`) | not ours |  |
| C2-047 | **The cache key includes weight patches from ANY loader (core LoRA nodes, other packs): patch keys, strengths, shapes, sampled values.** Before, a resumed run returned the old segment after a LoRA swap | CL:322-329; `h3md_cache.py:273-290`; `h3md_loop.py:321`, `:783`; test `test_cache_patch_sig_064.py` | L (silent wrong take) | `production-shots.py:35` skips a shot whose output exists, whatever changed in the job | **adopt** (as a pattern): skip only when a hash of the job (graph inputs plus input file hashes) matches the ledger line (SEAM 2) | builder spec H7 |
| C2-048 | **Every cached segment records its base-model file by content (rename-proof) and weight dtype; a segment made with another base model is re-rendered** | CL:331-343; `h3md_cache.py:223-262`; `h3md_loop.py:338-341`, `:438`, `:1134`, `:1233`, `:1319`; test `test_cache_base_model_064.py` | L | as C2-047 | adopt with C2-047 | builder spec H7 |
| C2-049 | RIFE built in; bit-identical frames against the previous pack's model | CL:348-357; `h3md_rife/__init__.py:1-8`; `h3md_stream_save.py:41`, `:295` | - | we deliver at 24 fps | not ours |  |
| C2-050 | **Shipped example workflows have optional switches OFF** (interpolate, face refine). A release-guard test fails if one is on | CL:360-366; `h3md_face_refine_save.py:1501`; test `test_example_workflows_063.py` | - | n/a | not ours, but the guard test pattern is sound |  |
| C2-051 | **Check save-time options BEFORE sampling** (a missing pack failed only after all the sampling) | CL:368-371; `h3md_control_panel.py:331-335`, `:435`; `h3md_stream_save.py:303-330` | - (wasted GPU) | `production-shots.py:82-83` checks inputs exist before queueing | covered |  |
| C2-052 | Registry display name mojibake | CL:372-373 | - | n/a | not ours |  |
| C2-053 | Ref Splice: cut moves from ONE reference video, reorder or repeat them with transitions, performed by your characters | CL:383-393; `h3md_ref_splice.py:1-50` | H, G | blockout refVideos (`production-shots.py:7`, `:94`) | not ours as a tool; the motion-copy route needs a source performance |  |
| C2-054 | **An empty transition becomes a short dissolve inside the shot, and the model links the two poses itself** | CL:394-395; `h3md_ref_splice.py:15` | C | n/a | lead: unmeasured here |  |
| C2-055 | **A transition WITH words becomes its own short shot WITHOUT the reference video, carried by 39 frames on each side. Inside the reference span the model copied the placeholder (a double exposure or a frozen pose) and ignored the words; on its own it performed the clap, the crouch and the shout, with swapped characters too.** Length: nearest 17k+5 | CL:394-398; `h3md_ref_splice.py:15`, `:50` (`CARRY = 39`) | H, D | our soft blockout refVideos span the whole shot (`production-shots.py:94`) | **test**: an action that is not in the reference video goes in a span with no reference video. Converges with ledger H ("cast/absorb/hit never perform the move") | lead + builder spec H6 |
| C2-056 | Stills, not a dissolve, sit before carried frames | CL:398 | C | n/a | lead |  |
| C2-057 | AI step: package `ai/edit.json` and stills around each transition, so the AI writes prompts from what is really on screen; import skips `ai/` | CL:399-403; `h3md_plan_io.py:460` | M | our boards are written before render | converges-with board-first |  |
| C2-058 | One switch for multi-person swap | CL:404 | - | n/a | not ours |  |
| C2-059 | **Auto-split splits the PROMPT too.** Each part gets only the actions of its own new frames, re-timed from the part's start ("At about 5.3 s into this part"), "No new action" when it has none, and a summary length that matches the part. Before, every part got the whole shot's prompt, so a time mark was read 6.4 s late in part 2 and actions past the part's end were lost. 21 of 48 local runs in two weeks were auto-split; it went unnoticed because the motion came from the reference video | CL:417-426; `h3md_autosplit.py:28`, `:347-360`, `:416-422`; `h3md_window.py` `timed_window_prompt`; test `test_autosplit_prompt_062.py` | H, K | we do not split; one job is one shot | converges-with: any prompt with time marks must be re-timed when a shot is cut into parts. Not ours today |  |
| C2-060 | **A cut point avoids the first 1.5 s (36 frames) after a timed action starts** | CL:422-423; `h3md_autosplit.py:54` (`ACTION_GUARD = 36`), `:218` | H, C | n/a | lead: an edit-side analogue (don't cut in an action's first 1.5 s) converges with our beat rules |  |
| C2-061 | Times written in words ("from 3.4 to 4.9 seconds") cannot be moved; warn and ask for `[12s]` or `At 00:12.0` | CL:424-425; `h3md_autosplit.py:55`, `:347` | H | our prompts use prose times | test with C2-028: lint for prose times | builder spec H8 (prose times) |
| C2-062 | Keyframe export failed on videos whose first frame starts late (MP4 edit list) | CL:429-431 | - | n/a | not ours |  |
| C2-063 | Upscaler file renamed by its author; same sha256 | CL:432-436 | - | n/a | not ours |  |
| C2-064 | README lists the Motion Repair V2 source | CL:437-438 | G | n/a | lead: a motion-continuity LoRA for H3, unmeasured. Name only |  |
| C2-065 | **Known limit: in a plain reference swap, in a wild move with the face hidden (low on the floor), the original person can come back for about a second, in the same place on another seed** | CL:441-444 | A, D | n/a (we don't swap from footage) | not ours; failure class noted for any motion-copy route |  |
| C2-066 | **Known limit: a half-body picture shows no trousers or shoes, so write them** | CL:443-444 | A | outfit-change sentence (`music-clip/LESSONS.md:41`); `identity-split-from-state` | covered |  |
| C2-067 | A long reference-video move (8-9 s) is slow in the high-res pass (a 209-frame shot took 30 of 40 min). Keep moves near 5 s | CL:445-450 | - | n/a | not ours |  |
| C2-068 | **Keyframes only where the picture needs one:** the start, after each shot cut (the clearest frame), a replaced person's first entrance or return by a side edge, after a place change, and one large clear frame per person still missing one. A stretch with nothing new keeps its keyframe, because the 39 carried frames hold people across parts. 38 s five-person clip: 19 keyframes to 10; 28.5 s three dancers: 14 to 5 | CL:455-467; `h3md_keyframe.py:957` (`ENTRY_GAP_S = 2.0`), `:975-1000`, `:1119`, `:1280`; `h3md_keyframe_nodes.py:855`; `h3md_autosplit.py:525` | A | `guides` anchors are hand-placed (`production-shots.py:9`, `:99-103`) | converges-with board-first: anchor by event, not by interval. Test as a rule for `guides` |  |
| C2-069 | With no clear frame, fall back to a lit frame that is not a double box | CL:468-469 | D | n/a | not ours |  |
| C2-070 | A part starting between keyframes is normal (it continues from carried frames) | CL:470-471; `h3md_autosplit.py:525` | C | n/a | not ours |  |
| C2-071 | **Read a keyframe in reverse first (which parts of each person show), then map to the new people. A person who shows only a little is written as that little, in the new person's own colours, never as a whole person** | CL:472 | A, D | absent in our keyframe prompts | test (prompt rule for edits of an existing frame) |  |
| C2-072 | Keyframe flow: export, AI writes one H3 Image prompt per keyframe, import, recast (int8, 4 MP, tuned 6-step sigmas, ~25 s each), redo by button, assemble | CL:477-482 | A | Codex image_gen boards (operator memory) | not ours: different image engine |  |
| C2-073 | Example plan: the three-dancer swap, 28.5 s, 14 recast keyframes | CL:483; `example_plans/H3MD_multiswap_3dancers_0.6.0_plan.zip` | - | n/a | not ours: needs Viggle Remake (cluster yield) |  |
| C2-074 | **README limits for swap: works with a fixed or steady camera; many people crossing near the lens, faces against the lens and frequent exits/entries are not perfect; edited-in morphs are not supported** | CL:485-486 | A, F | our camera rule: steady frames hold (ledger F) | converges-with ledger F |  |
| C2-075 | **Swap seams: cut a long shot ON its keyframes, so every part's new frames start with a keyframe within 0.7 s (17 frames).** Equal parts that started up to 3 s before the next keyframe let the source's gloves come back right after a seam | CL:489; `h3md_autosplit.py:263-270` (`SEAM_WINDOW = 17`), `:469` | C, A | n/a | converges-with ledger C: start each new generation on an anchor |  |
| C2-076 | Spare keyframes (`"backup": true`) only where a small GPU's part cannot reach | CL:489; `h3md_director.py:1117`; `h3md_autosplit.py:395` | - | n/a | not ours |  |
| C2-077 | **Remake parts capped at 345 frames** (a 48 GB plan of 379 failed) | CL:489; `h3md_autosplit.py:456` | - | our ceiling 362 f = core tooltip "trained range ~124-362" (`nodes_minimax_h3.py:266`) | converges-with our 362-frame ceiling (a different model) |  |
| C2-078 | One picture may take several tracker numbers (the tracker split one person) | CL:491-496 | A | n/a | not ours |  |
| C2-079 | **A frame whose people are too dark to read is never a keyframe: the 90th percentile of brightness inside their boxes below 40 % of the clip's own usual light. A clip that is dark all through loses nothing.** A keyframe had landed on a 0.2 s blackout | CL:497-502; `h3md_keyframe.py:892-925` (`DARK_REL = 0.4`, `mark_dark`) | A | our keyframes are drawn, not picked | not ours (picker); the relative-to-clip threshold pattern is noted |  |
| C2-080 | Descriptions optional: the AI describes each character from the picture and ASKS about what it does not show (half-body: trousers, shoes) | CL:503-504 | A | covered by C2-066 | covered |  |
| C2-081 | Who-is-who: cut tracks at shot cuts and look changes, then group by face, hair and clothes colour, each weighted by how well it separates THIS clip's people (learned from the clip). Pieces seen together are never one person; when it is unclear, don't guess | CL:505-512; `h3md_keyframe.py:353-364`, `:428` (`identify`) | A | n/a | not ours (tracking for swap) |  |
| C2-082 | Recast no longer reads keyframes with a local prompt enhancer (55-83 s each, sometimes empty); crop to the video's aspect before scaling | CL:513-514 | L | n/a | not ours |  |
| C2-083 | **Multi-person swap switches on only the LMS LoRA: high-res 0.2, nothing on low-res** | CL:515-516; `h3md_control_panel.py:145-165` | A | n/a | not ours (Remake) |  |
| C2-084 | Keyframe node names English; old flows removed | CL:517-518 | - | n/a | not ours |  |
| C2-085 | Fix: a grouped person was dropped whole when a small piece shared frames with someone (a crossing): the centre dancer stayed unswapped 3.0-8.7 s | CL:521-524 | A | n/a | not ours |  |
| C2-086 | Fix: a person who walked in after the part's keyframes were picked got another character's look | CL:525 | A | n/a | not ours |  |
| C2-087 | **A narrow edge sliver (under 8 % of the width) is not recast** (a 26 px strip got a character picture) | CL:526; `h3md_keyframe.py:25-26` (`SLIVER_W = 0.08`), `:689` | D | n/a | not ours |  |
| C2-088 | **Cache entries record the plan content they were made from; a take from another plan is never spliced in or used as a tail lock.** Before, a shared cache folder matched only on frame count | CL:527-528; `h3md_loop.py:391`, `:422-438` (`cache_usable`) | L, C | `production-shots.py:35` skip-if-exists | adopt with C2-047 (same SEAM 2) | builder spec H7 |
| C2-089 | Import keeps the existing global prompt when the plan has none | CL:529-530 | - | n/a | not ours |  |
| C2-090 | Import sets width/height from the plan; a portrait plan never runs landscape | CL:531-532; `h3md_director.py:415` | - | per-job size | covered |  |
| C2-091 | **Describe every KEPT person in an edit prompt. With only "stays as in Picture 1", H3 Image redrew two kept men as copies of the new characters** | CL:533-534; `h3md_keyframe.py:1501`; `h3md_keyframe_nodes.py:1117` | **D, A (look-alike strays)** | ledger D/A: Front Row Job "stray figures wearing the leads' coats"; no rule for non-lead figures in `FRAMES-SCENE-PROMPT.md` | **test**: describe every non-lead figure in its own look, in keyframe and video prompts (SEAM 3) |  |
| C2-092 | **Every replaced person needs at least one large, clear keyframe (at least 0.4 of the frame height, not at a side edge, not mostly hidden); without it the swap drew someone else in close-ups** | CL:535-536; `h3md_keyframe.py:1188` (`ID_MIN_H = 0.4`), `:1206` (`ensure_identity`) | A, B | converges with ledger B: a face-size floor (about 80 px) | converges-with ledger B |  |
| C2-093 | UTF-8 file names in a test | CL:537 | - | n/a | not ours |  |
| C2-094 | Plan editor width in the new frontend | CL:538-539 | - | n/a | not ours |  |
| C2-095 | Re-find a lost person after a blackout, cut, spin or exit, by elimination or by look (hair, then clothes); never join two tracks seen together | CL:540, 543 | A | n/a | not ours |  |
| C2-096 | **Don't use a keyframe where the person fills the whole frame height, or is cut off by the bottom AND a side edge: the editor drew a whole, smaller person and left the cut-off original beside her (a double)** | CL:541-542; `h3md_keyframe.py:864-890` (`CLOSE_EDGE = 0.03`, `cut_at_bottom`) | D | absent | test: a board/keyframe composition rule; a figure cut by two edges invites a double |  |
| C2-097 | **Every edit prompt says to keep a back or side view (a back view had been redrawn facing the camera); people cut by the bottom edge get "keep the same size"** | CL:541-542 | A, F | absent | test (prompt rule; pairs with C2-041 profile-to-front) |  |
| C2-098 | The 4-keyframes-per-part limit follows the real split, not a fixed 14.4 s window | CL:541 | - | n/a | not ours |  |
| C2-099 | Register the face-detector folders without another pack | CL:548-549; `__init__.py:12` | - | n/a | not ours |  |
| C2-100 | Missing face-refine parts never stop the save | CL:550-553; `h3md_face_refine_save.py:1406`, `:1616` | - | n/a | not ours |  |
| C2-101 | **Find the source's shot cuts and give every shot a keyframe. With no keyframe after a cut, Remake could not tell who was who and drew one person twice** (cut at 14.3 s) | CL:558-559; `h3md_keyframe_nodes.py:274`, `:784`; `h3md_keyframe.py:1076`; test `test_keyframe_cuts_058.py` | D, A | ours: one keyframe per shot (board-first) | covered by board-first |  |
| C2-102 | **Sequential recast: replace one person at a time, each crop cut from the frame where the earlier people are already replaced. Parallel crops from the source left bits of a bigger original (wig, ears, tail, skirt)** | CL:564-565 | D | n/a | not ours (superseded: `mask_grow` exists only in the changelog at dcea383) |  |
| C2-103 | `mask_grow` default 0.25 (0.25-0.35 for costume-sized originals); `protect_others` -0.05 | CL:564 | D | n/a | not ours (superseded, as C2-102) |  |
| C2-104 | **The edit prompt asks to remove every piece of the original that sticks out around the new person and fill it with background** | CL:570-571 | D | absent | lead (image-edit rule) |  |
| C2-105 | **Write shoes and legwear in every description, and what the character does NOT wear ("no socks, no boots, no apron"), or the editor copies the original's** | CL:573-574 | A, E | our negative wording fixed the air guitar (`music-clip/LESSONS.md:61`) | converges-with ledger E (negatives name what to omit) |  |
| C2-106 | `sourceTrim` records where a cut part sits in the original | CL:579-580; `h3md_keyframe_nodes.py:943` | - | n/a | not ours |  |
| C2-107 | **Drop the prompt enhancer: it rewrote prompts already written and took ~11 of 14 minutes on a 26 s clip. One plain line that matches the picture is enough; a line that contradicts it (gender, race, clothes) gives the wrong person** | CL:587-590 | A, L | 12-10 blind A/B: templates gave no edge (operator memory) | converges-with the 12-10 decision (a second voice that rewriting adds nothing) |  |
| C2-108 | Remake runs only at its trained sizes (1664x960, 960x1664, 2560x1472) whatever the panel says | CL:591-592; `h3md_director.py:411-420` | L | we run 1280x704 on ref2va | not ours (Remake); the pattern "run a model only at its trained sizes" is noted |  |
| C2-109 | **Fade the face-paste mask to zero toward every border of the crop: long hair running off the crop left a hard straight line on the chest** | CL:597-598; `h3md_face_refine_save.py:985-990` | A, L | our face pass: unknown paste edge (no tracked code) | test with C2-040 |  |
| C2-110 | **Face redraw = H3 redraws the head inside a SAM3 "head" mask ("face" left hair blurry), then a restorer, then paste through the mask. The clip's own sound is locked so lips keep their timing. 6 steps beta/euler with the 768 turbo LoRA, empty prompt, the face close-up from the identity photo. 15 s (362 f) per pass; longer clips chained, each unit starting from the previous unit's redrawn 17-frame overlap, locked (cross-fading 5 s units left a double face). Never across a hard cut. Tested on a ~90 px face** | CL:603-604; `h3md_face_redraw.py:1-53` (`UNIT_FRAMES = 362`, `OVERLAP_FRAMES = 17`, `MASK_TEXT = "head"`, `STEPS = 6`), `h3md_face_refine_save.py:1542-1720` | A, B | ad hoc tracked-crop face pass: 0.31-0.42 to 0.48-0.59 identity on 33-45 px faces; nothing at 30 px or less (`music-clip/LESSONS.md:64`) | **test / lead** for blocker 1: a mask-limited head redraw with audio locked is a different design from our crop pass. Needs SAM3 and a masked H3 sample, so no core-only proof. Their own floor is ~45 px |  |
| C2-111 | One speed LoRA only (768 turbo v1.2); others removed from the examples | CL:605 | L | one ref2v turbo LoRA (`production-shots.py:48`) | covered |  |
| C2-112 | **Audio after a striped high-res pass was a mid-schedule hand-over guess (muffled). Finish generated audio afterwards with the same recipe on the low grid, with the final video held (mask 0), at about a quarter of the cost; a locked song is never touched** | CL:608-618; `h3md_two_pass.py:255-282` (`finish_audio_on_low_grid`); `h3md_sampler.py:513`; `h3md_tiled_hires.py:14` | J | n/a (no strips; one pass keeps its audio) | not ours. Class note: generated audio must finish on the same final schedule as the picture |  |
| C2-113 | Diagnostic report: every node and setting by name, a key-switch table, and the diff against the closest shipped example workflow. Warn when high-res tiling is off under 40 GB | CL:621-633; `h3md_report.py:508`; `h3md_report_settings.py:2`, `:302-331` | review process | our `ledger.jsonl` line per take (`production-shots.py:35`) | converges-with: our ledger already records the job; a diff against a known-good job is a cheap add |  |
| C2-R1 | Core `MiniMaxH3AddGuide` anchors a still or a 17k+5 clip, with or without its soundtrack, at any frame; a negative `frame_idx` counts from the end | `ComfyUI core comfy_extras/nodes_minimax_h3.py:166-240` (`:184-186`, `:211-213`) | C, D | - | covered in `process--generated-shot-sourcing.md:106-108`; the tail-anchor USE is new |  |
| C2-R2 | **The core H3 model accepts a denoise mask on its audio-video latent and pools per-pixel video masks to its 2x2 token grid; kept regions are re-injected at the conditioning timestep.** No core NODE builds that nested mask: `SetLatentNoiseMask` takes a flat MASK (`nodes.py:1567-1579`) | `comfy/model_base.py:2251-2254`, `:2266-2279` (`_pool_masks_to_token_grid`), `:2296-2310` (`scale_latent_inpaint`) | D (blocker 8) | - | **new**: a regional and temporal redraw on our installed model needs only a small node that builds the nested mask. Lead (one own node is not "core"; nothing installed this shift) | corrected: core `LTXVConcatAVLatent` (Concat AV Latent) does build the nested noise mask (missing stream all ones); the helper named is not in `model_base.py` at 0.42.1, the pooling is `mask_row_values` in `comfy/ldm/minimax/model.py:77-85` |

### Scope `reference`: docs/technical-reference.md, docs/plan_format.md, README.md (81 rows)

| id | rule or fact (our words) | evidence (clone file:line) | class | our stack today | verdict | lander |
|---|---|---|---|---|---|---|
| R01 | Every shot length is 5+17n frames at a fixed 24 fps. Seconds convert by rounding **up** to the grid, with a 1e-3 guard against float noise. Lengths entered by hand snap to the **nearest** grid value. | TR:35, 81; PF:47; h3md_director.py:92-116 | H, K | PS:18 says frames snap to 17k+5, but PS:91 passes `j["frames"]` straight through and relies on core rounding up. quest `preprod/plan.py:58` rounds `round(sec*24)` then up | covered (= C45; the float guard is moot because plan.py rounds first) |  |
| R02 | A shot that follows a reference video takes its length from the clip (trimStart to end, the clip's own fps, re-probed) and rounds up to the grid. The length field then becomes read-only. | TR:50-55; h3md_director.py:153-195 | H, K | our blockout refVideos are rendered per shot at the shot's length | covered |  |
| R03 | Overlap choices for a continued shot are exactly 0 (hard cut), 22 or 39 frames. Other 5+17k values still load, with a warning. | TR:82-86; PF:25, 48; h3md_director.py:198-200 | C | our guideClip takes "5 / 22 / 39" frames (PS:13) | **converges** (same step set, found independently) |  |
| R04 | A continued shot that follows a video is generated as overlap + clip, so its new content is never shorter than the clip. If that passes the 396 max, the overlap shrinks from 39 to 22 (never below 22) before any split. | TR:56-70 | C, K | no continued shots that follow a video | not ours |  |
| R05 | **No sliver splits.** Split a shot only when the clip runs at least 48 f (2 s, the shortest reference window H3 accepts) past one capped shot, and give every piece at least 48 new frames. Otherwise cap the shot and drop the clip tail with a note. Reason: a split costs a whole generation plus a seam, which isn't worth under 2 s of motion. | TR:71-80 | C | we do not split shots | not ours (the "a seam costs more than 2 s of motion" economics converges with board-first) |  |
| R06 | Reference-video windows are clamped to 2-15 s and to the source length. | TR:94; h3md_director.py:79 | - | PS:7 "2-15 s" | covered |  |
| R07 | `startFrame` = previous start + length - overlapIn. The timeline counts only new frames. | TR:91-92, 56-59 | K | hard cuts only, so it doesn't arise | not ours |  |
| R08 | **Label order** follows the official encoder: pictures, then each video with its soundtrack `<Audio>` placed right before its `<Video>`, then standalone audios. The editor shows the exact tags the backend will produce. | TR:96-98; PF:50; h3md_director.py:47-48 | A, I | core MiniMaxH3ReferenceToVideo assigns the labels (PS:92-97) and the job's `words` name `<Picture N>` by hand | covered by core; a tag lint is R10 |  |
| R09 | A locked song's offset = the previous offset + (previous length - overlapIn) / 24. A video lock is recomputed from trimStart every time with no clamp at 0, so output frame k always hears source time start + (k - overlap)/24; negative time is silence inside the dropped overlap. | PF:49; h3md_director.py:264-284 | J, I | music-clip slices the track per shot on the master clock | **converges** (segment-on-the-master-clock) |  |
| R10 | **Plan lint** at import and in the editor; problems are listed and never fixed silently. It checks: a length off the grid; an overlap on the first shot; an overlap outside {0, 22, 39}; a `<Picture/Video/Audio N>` tag with no such reference; a media id that is missing; a file outside `input/`; hasAudio or duration disagreeing with the file; a reference window longer than the segment; **references never mentioned in the prompt** (info only). | TR:99-108; PF:25; RM:314-317, 474-475 | A, D | PS:82-84 checks only that the files exist. Nothing checks that every `<Picture N>` in the words or prompt has a reference, or that every reference is named | **test** (no GPU: a ~20-line lint in PS before `graph()`) | builder spec H8 |
| R11 | **Doc drift in the source itself.** TR:121-127 still documents `maxSegmentLength` auto-split and `subPrompts`, but the code says these legacy keys are "accepted and ignored". Every shot now runs as one segment, and splitting moved to the VRAM autosplit. | h3md_director.py:41-44, 506-507 against TR:121-127 | - | - | not ours (noted so the lander doesn't cite TR:121-127 as live behaviour) |  |
| R12 | Fixed seconds-per-move numbers for a generated "link": **an empty transition joins two poses in about 1 s; one simple written move (kneel, crouch, clap, shout) needs about 1.5 s; moves land 0.3-0.5 s early.** It is a link, not frame-exact choreography. | RM:283-288; h3md_ref_splice.py:8-19 (measured 11-22 and 11-23, one fight clip, same seed) | **H (blocker 3)** | film-craft memory: one clip = one action; AddGuide beats at frame indices (PS:99-103); no seconds-per-move floor is written down | **test** (cheap: a planning floor of 1.5 s per written move and an expected 0.3-0.5 s early landing, checked on the seven-cut S7 "no throw is shown" shot's duration). Single source, one clip | lead + builder spec H6 |
| R13 | **A written move placed inside a reference video is not performed.** The model copies the reference placeholder (a double exposure, a frozen pose) whatever the words or LoRAs say. The same move generated as its own text-only shot, carried by 39 frames on each side, is performed. A transition over 2 s is another shot. | RM:283-288; h3md_ref_splice.py:14-19, 44-50 | **H, D** | PS refVideos are soft blockouts. Nothing checks a blockout for held or dissolved stretches that the model would copy | **test** (no GPU: freezedetect and a scene-dissolve check on every blockout refVideo before submission) | lead + builder spec H6 |
| R14 | Draft cut points: the source's own camera cuts first, then the longest quiet stretches (frame difference averaged over 0.54 s, so a brief still such as the top of a jump does not win). **Never within 1 s after a camera cut.** Minimum clip 1.5 s. | h3md_ref_splice.py:622-660 | K | gv music-clip cuts on beats and phrases; nothing places cuts at motion pauses | converges with C38 (autosplit at quiet frames); lead for K (cut at motion pauses, never just after a cut) |  |
| R15 | A continued segment starts from the **last overlap frames of the previous segment's final latent** (held by noise mask 0), not from decoded and re-encoded pixels. Pixel round trips soften and shift colour at every join. | TR:12, 117-120, 153-154; RM:707-712 | **C (blocker 4), N** | PS:104-106 guideClip: decoded mp4 frames re-encoded through AddGuide; PS:30 "H3 returns a guide about 5.5 levels darker" | = C81. **New here: buildable from core at 0.42.1**, see R60 and seam S1 |  |
| R16 | H3MD drift: kept prefix tokens are lightly re-noised during sampling with weight `strength x (n-k)/n x sigma_next/sigma`, where n = prefix tokens - lock tokens. The 2 tokens nearest the seam stay locked, the prefix is restored exactly at the last step, and audio masks stay static. Defaults: strength 0.6, lock 2. | TR:402-407; h3md_loop.py:1012-1013 | C | absent (a guide is conditioning, not a masked prefix) | lead (needs a mask-scheduling sampler hook; not a core node) |  |
| R17 | **Continuity sentence** prepended to every continued segment (on by default): "the first X s are carried over unchanged ... keep the same people, appearance, positions, motion, lighting and camera framing, then follow the description below". Cuts and the first segment are untouched. | TR:128-129; h3md_director.py:216-222 | C, A | guideClip jobs carry no such sentence (PS:90 concatenates reference words and the prompt) | test (prompt only, on the guideClip route; small) |  |
| R18 | `merge_overlap_source = next`: keep the **later** segment's decoded copy of the overlap, because the VAE decodes a clip's last ~5 frames with no following context. | TR:262-269 | C | = C85 | = C85 |  |
| R19 | **seam_decode_context**: decode a continuation with 1-2 whole 17-frame clips of the previous latent placed before it as VAE warm-up, then drop them. Frame 0 of any separate decode is where the VAE "starts cold". Default 0, max 2. | h3md_loop.py:98-140; TR:144 | **C, N** | every PS take is decoded on its own from frame 0 (PS:126). Our "guide returned 5.5 levels darker **at once after a single frame**" (PS:30) could partly be decoder cold start, not the model | **lead with a cheap discriminator** inside P1 (decode the same latent with and without leading context; needs the saved latent, S1) |  |
| R20 | **Seam tone is measured where kept frames end and generated frames begin** (frame overlapIn), not between two copies of the overlap, which are identical. Compare the last 6 kept frames with the first 6 generated frames, as a per-cell median on a blurred 16x16 grid, minus the trend the kept window predicts. Correct up to +-0.04 per channel, easing out over 18 frames (raised cosine); optional global offset +-0.015. Pixels only; off by default. | TR:278-293 | **C, N** | PS:30 "grade the continuation to the kept take's room"; continuation-level-matching checks against the origin | **converges**. The concrete detail (measure at frame len(guideClip), median per cell, net of trend) is a boundary row for continuation-level-matching |  |
| R21 | Pixel drift correction at save: a hard cut or a clear lighting change starts a new reference; correct saturation and sharpness only on a steady trend; never blur; stretches of 1-2 segments untouched; decisions written to JSON. | RM:515-530 | N | = C63 | = C63 (numbers re-checked in 1: "-18 %" unsupported by its own table) | as C63 |
| R22 | `lowres_anchor`: pull each continued low-res pass's per-channel mean and spread to the shot's first segment, and correct the carry. **"The anchor must be a source that has not drifted"**; grading to the previous segment did nothing. Not for stories whose colours should change. | RM:502-511, 764-775 | N, A | = C72 | = C72 (converges with continuation-level-matching's origin rule) |  |
| R23 | `hires_anchor`: small gain, off by default. | RM:512-514 | N | = C62 | = C62 |  |
| R24 | **Drift hygiene without code:** give every segment the reference photos; avoid over-saturated or over-sharp reference photos; **avoid lighting adjectives (glowing, radiant) in prompts**; restart very long pieces from the reference photos at natural cuts. | RM:534-535 | N, L | board-first restarts every shot from its own keyframe (covered). No rule on lighting adjectives in gv prompts | test (no GPU: grep job prompts for glow/radiant/shimmering, then A/B inside a planned render); the restart rule is covered |  |
| R25 | Measured 3:07 locked-off single take (14 segments, 704x1280, lowres_anchor 1): brightness, contrast and colour hold, saturation +8.5 %, sharpness -12 to -15 %. **"It is not zero drift."** | RM:538-568 | N | our long takes are single generations up to 362 f; no 3-minute chains (dropped 11-19) | not ours (a measurement of a chained route we dropped). Recomputed in 1 | corrected: saturation is +7.4 in 2 of 14 segments (4 at +7 or more), not 10; sharpness min -14.9, end -12.3 (recomputed) |
| R26 | **Measure, don't feel:** per-segment saturation and Laplacian sharpness plus face crops. Analyse cached latents offline to find the guilty stage. Search the community before spending a GPU test. | RM:801-805 | ops, L | gv clip_check.py measures sharpness first against last (per clip) | converges (our "measure the mix before showing"; the operator's watch remains the judge) |  |
| R27 | **Rerun selected segments**: each block's head continues the segment before it, and its last 39 frames (high-res latent, low-res result and audio) are locked to the head of the cached segment after it, so nothing downstream re-renders. There is no tail lock before a hard cut or on the last segment. Select neighbouring bad segments together, because the locked end must be a good one. A new seed is the default. | RM:483-498, 731-736; TR:152-154 | **C, D**; the cost multiplier | absent: "a late retake also re-renders what follows it" (music-clip LESSONS:51) | = C74, P1 |  |
| R28 | **Local redraw**, the full rule set (all checked against the hard-edge / own-context code by C24): seconds on the whole video's timeline, several ranges allowed, merged and clipped; snapped **outwards to whole latents**; mask 1 inside and 0 elsewhere with **hard edges**; the kept rows use the take's **own** cached low-res latent; only windows touching the mask run; fresh random seed every run; "clear the box" keeps the latest take; previous take moved to `_replaced_<time>/`. | TR:363-385; RM:159-169, 794-799 | **D (blocker 8)**, C | absent | = C24 -> P1 | -> shift-proof-h3md-span-redraw |
| R29 | **The redraw may change that shot's prompt, pictures, reference video or audio** first, and only the redrawn seconds use the change. Their own example: **add a still of the outfit from a shot where it came out right.** Not allowed: another size or length, moving a hard cut, another locked song. | RM:165-168; TR:370-375 | **A (blocker 1)**, D | absent. A wardrobe slip today costs a full retake of the shot | **test** (an arm of P1: span redraw with the outfit still added as a reference) | lead (needs a ref2va take with a wardrobe slip; the A-S1 route has no reference input) |
| R30 | **A redraw that starts at a hard cut is the safest place for bigger changes**, because there is nothing to match on the left side. | RM:168-169 | D, A | every PS shot starts at a hard cut, so a defect in a shot's opening seconds needs only a right-side lock | **adopt** into the P1 design: prefer head-of-shot spans; one join to judge instead of two | design input of the held proof |
| R31 | **Frames outside a redraw are not bit-identical after decode**: the VAE re-decodes about 10 frames on each side with tiny differences, and only the changed ~10 s decode chunks are re-decoded. | TR:380-382 | C | - | adopt into the P1 splice: take the kept pixels from the original file, and judge the join at the span edge plus about 10 frames | design input of the held proof |
| R32 | Redraw preconditions: the group must be finished in the cache with the same length, size and cuts (the manifest records the cuts; a moved cut is refused); resume must be on; preview and redraw together is an error; nothing renders if the cache is missing. | TR:363-375 | ops | PS keeps no latent and no manifest | adopt-small (S1: keep each take's latent and job hash) | builder spec H1 (SaveLatent per take) |
| R33 | A failed redraw or rerun puts the previous version back. The cache is kept on any error, and deleted only after a complete save. | TR:222-224, 471; RM:189-190 | ops | PS:166 skips a shot whose output exists, whatever the job now says | = C37, C49 (job-hash adopt-small) |  |
| R34 | **The resume key leaves out models, LoRAs and the upscaler**: after changing them, turn resume off or clear the folder. Per-segment keys let continuation-only options A/B without re-rendering the first segment. | TR:225-237; RM:682-683 | ops | same blind spot in PS:166 (the existence check) | = C49 (adopt-small: hash the job JSON including model and LoRA names) | builder spec H7 |
| R35 | The progress cache keeps the sampler state at the start of the two newest steps; a crash resumes mid-group and the result is **frame-identical** to an uninterrupted run (11-07 test). | TR:357-362; RM:170-173 | ops | PS runs one shot per prompt; a crash re-runs the shot | not ours |  |
| R36 | **Trial first**: run segment 1 alone (or low-res only, "a couple of minutes") to check look and speed, and reuse it in the full run. | RM:100-104, 319-321, 33-34 | ops, L | our proof-first and seed rounds (PS:28 render seeds, keep the smooth ones) | converges |  |
| R37 | **Live preview** of the model's current guess from the 3rd low-res step (a tiny decoder, about 2 s per step); cancel if motion or framing goes wrong. | RM:41-42, 153-158 | ops, G | absent: we see a take only when it is finished (about 25 min a retake) | lead (needs a sampler callback and a preview decoder; core latent previews exist, not checked for H3 AV latents) |  |
| R38 | Cache sizes (fp16 12.5 MB a frame, uint8 6.3 MB; latent 0.2 GB/min; low-res 50 MB/min); `_replaced_` copies about 15 GB per 53 s group. uint8 is within 1/255, 40.7 dB either way. | TR:238-239, 386-394; RM:175-190 | ops | PS saves only the mp4 | not ours (numbers recomputed in 1). The latent figure prices S1: about 0.2 GB per minute of takes |  |
| R39 | One continuous take (continued shots up to the next hard cut) is sampled in **one run with overlapping context windows**. It needs **ComfyUI 0.44+** core H3 context windows. | TR:329-331; RM:63, 400 | **C (blocker 4)** | **ours is 0.42.1**. Core `comfy/context_windows.py` has no NestedTensor (AV latent) handling at all (0 hits), so the generic manual window node can't carry an H3 AV latent | lead (= C18/C20). Confirmed unbuildable here from a second angle | confirmed: no MiniMax window node, 0 nested hits in `comfy/context_windows.py`; lead |
| R40 | Window defaults: low-res 243/22 chained; high-res 175/22 averaged; `chain: false` is averaged with low-res overlap 56; lengths snap to 17n+5; windows over 362 log "outside H3's trained range"; `chainPin` 0; freenoise on; cropGuide on. | TR:332-340; h3md_window.py:40-55, 92-110 | C | our cap of one generation is 362 f, the same number as their MAX_TRAINED | converges (= C23) |  |
| R41 | Groups: long plans are split into timelines of at most ~60 s (1450 f) **only at hard cuts**, or ~30 s (719 f) below 40 GB RAM. If one take runs longer than a group, the Director says where to put a cut. | TR:338; RM:123-124; h3md_window.py:65-77 | C, K | - | not ours today |  |
| R42 | Chained low-res windows: overlap rows pinned to the earlier window's same-step result; one version per latent per step; nothing averaged. The high-res pass keeps averaged windows because the picture is already set (11-08: a 124 f high-res overlap showed no double image). | TR:341-349; RM:781-792 | **D, C** | absent | = C20 (lead) |  |
| R43 | **Per-window prompts**: timed marks (`[8s] ...`, `At 00:07.9 ...`) split automatically, each window getting only its own actions. A chained low-res window's span runs from the previous window's end to its own end, and it **picks its prompt by its last frame** ("an action goes to the window that really draws it"). High-res windows pick by the window centre. | TR:350-353; RM:127-129; h3md_window.py:139-149 | H | our clock format `At 00:02.000` (seven-cut B-s1 prompt) matches their CLOCK_MARK grammar exactly | converges (same timing grammar; window split = C31/C33) |  |
| R44 | **Write place, light and outfit in full in every shot, continued shots too, and give big changes a time**, because inside one take each window draws from its own shot text only. | RM:130-133 | A, C | board-first independent shots restate per call (style-block-restated-every-call). In the one-generation multi-cut (seven-cut B-s1) shots 2-7 restate positions but not place, light or outfit, and the model sees the whole prompt there | **not ours today**: the mechanism (a window sees only its slice) doesn't exist in a single generation. It becomes mandatory the day we window. Recorded as a boundary in row 5 |  |
| R45 | Big changes inside a take (a spin, a back view turning to the front, a run past changing scenery) **dissolve where averaged windows overlap**; chaining removes that (11-08 tests: spin, back-to-front turn, a 22 s take with two hand-overs, a 12 s seaside run). | RM:131-133, 783-785 | D | - | = C40 |  |
| R46 | **In window mode, depth/pose control and RefMods are switched off automatically**; a depth video becomes a plain reference video. | TR:356; RM:134-135 | **G, H (blockers 2, 3)** | our one proven beat control is depth (Halvorn heel strike); PS:116-120 FunControlNet | **limit on R39**: one-timeline rendering would cost us our only frame-accurate action control. Weigh it before any CCW adoption |  |
| R47 | Hard cuts are window boundaries and nothing is blended across them. A change of LoRA set ends a seamless window (a hard cut stays clean; a continued shot falls back to a 39-frame continuation). | TR:354-355; RM:118-119, 302-303 | C | - | not ours |  |
| R48 | References longer than ~15 s are sliced per window (`videoPerWindow: auto`); a timeline-aligned guide is cropped per window. Pictures follow the windows that mention them. | TR:338-340; RM:125-126, 790-791 | A, D | = C29/C30 | = C29/C30 |  |
| R49 | Cost: about +25 % time (low-res +11 %, high-res +34 % per frame); 2:20 at 1920x1088 in 2 h 18 min, compute VRAM peak 11.1 GB; 21 s at 2560x1408 in 41 min; decode in ~10 s chunks (14 clips + 2 context clips). | TR:395-398; RM:140-148; h3md_loop.py:143-149 | ops | - | not ours (single-machine claims, unverifiable here) |  |
| R50 | README headline: "no continuation seam, no drift, no double images". | RM:5-7, 38-39, 117-118 | C | - | **unverified**: the only drift measurement in scope (RM:538-568) is of the chained segment route, not of CCW. The double-image claim rests on "five spots gone" in one 2:20 test (RM:784-792) |  |
| R51 | **A grey or plain studio backdrop in a reference photo pulls the video grey, even with no video reference** (measured). Put the person on a blurred copy of the target location. | RM:578-580, 757-758; = C73 | **L, A, D** | **Our sheets are mid-grey:** `.ai/shift/replicas/shift-replica-vpc-seven-cut-fight/sheets/mira-sheet.png`, viewed: a full-body turnaround on flat mid-grey. Music-clip mints "one reference sheet of each lead" (gv SKILL.md:411). Our corpus *recommends* a mid-grey field (`reference-shows-only-invariants.md:94-107`) | **test; conflict with the corpus** (candidate row 1). Also a plausible link to "the character sheet ghosted over the picture" (gv LESSONS:75), which is unproven | contested (triage T3) |
| R52 | **A wide toothy grin in the photo gives a frozen grin in every frame.** Fix: "identity from the photo, not the expression". | RM:760-761 | **G (blocker 2), A** | covered in substance by `reference-shows-only-invariants.md:82-84` (expression at rest) | **converges** (an independent second voice, on H3) |  |
| R53 | **Patterned floors, tiles and mirrors in references come back as a different pattern in every segment.** Keep the floor out of full-body photos and describe one plain floor. | RM:579-580, 762 | **A, C** | not in gv rules; our sheet above shows no floor (good by accident) | test (no GPU: a sheet-minting rule plus a check). Boundary for reference-shows-only-invariants |  |
| R54 | **A half-body picture shows no trousers or shoes: say what they are**, or the source person's keep showing (in a swap) or the model invents them (identity). The keyframe AI is told to ask about whatever the picture doesn't show. | RM:207-208, 290; RM:277-279 | **A (blocker 1)** | gv sheets are full-body (good). Board keyframes cropped to waist-up give later wide shots nothing for the legs | test (prompt rule for shots whose only reference is cropped); boundary for identity-split-from-state |  |
| R55 | **Check what each `<Picture N>` really shows before writing its role.** Calling an empty scene picture "the person" makes the video jump to another background or outfit midway. | RM:593-595 | **A, F** | PS:24 "a room plate ... owns the view: give it only to the shot that IS the plate's angle" | **converges** (reference-role-map plus our plate rule; an independent voice) |  |
| R56 | **Fast-motion ghosting is structural:** 4 frames are packed into one latent step (frame-per-token 1,4,4,4,4) and few steps are sampled, so a fast arm swing can briefly show ghost hands. Fix: re-render that span with a new seed. | RM:693-694; h3md_window.py:140 | **D (blocker 8)** | gv LESSONS:58 (turbo LoRA 0.6 + er_sde/beta: 0 sheet ghosts in 100) fixes the *sheet* ghost, not motion ghosts | **test via P1**: a fast-swing ghost is the scenario where a span redraw is most likely needed and most likely to fail | the held proof is this scenario |
| R57 | Keep one text encoder for a whole piece; 32B follows prompts best; 4B + ClipProj saves 10+ GB with "slightly weaker prompt understanding" and encodes 29 s against 5 s. | RM:450-451, 686-692, 777-779 | L | PS:45 always 32B int8 | covered |  |
| R58 | A depth video drives only the ControlNet and is never a `<Video N>`; a silhouette used as `<Video N>` was copied into the picture as a black or grey studio. | RM:574-577, 752-755 | L | PS:116-120 control only | covered (= C73) |  |
| R59 | Swap in a wild move: with the replaced person low on the floor and face hidden, the original person can come back for about a second. Cut or shorten that move. | RM:290 | A | we don't run reference swaps | lead |  |
| R60 | **Core H3 at 0.42.1 already honours a per-row temporal denoise mask.** A `[T,H,W]` mask (1 = generate) becomes per-2x2-patch row values, and kept rows get the conditioning timestep: the same mechanism H3MD's redraw and continuation use. The sampler packs nested AV masks per stream. `Separate AV Latent` and `Concat AV Latent` are documented "for any AV model, e.g. LTXV or MiniMax H3", and Concat builds the nested noise mask (missing streams become all-ones). `SetLatentNoiseMask` reshapes a MASK batch to `[N,1,H,W]`, and `reshape_mask` maps N frames trilinearly onto T latent frames (identity when N = T). | `comfy/ldm/minimax/model.py:77-85, 638-641, 686-705`; `comfy/samplers.py:1297-1314`; `comfy_extras/nodes_lt.py:903, 944-967, 979`; `nodes.py:1576-1578`; `comfy/utils.py:1350-1369` | **D (blocker 8), C (blocker 4)** | **A span redraw with a hard-edged latent mask can be built from core nodes at our version.** Two details are unverified until a dry run: an all-ones audio mask regenerates the audio (harmless when the edit lays the track), and the effect of re-encoding the kept frames, since we never saved the latent | **test -> P1 arm d** | confirmed at 0.42.1 (model.py:77-85, 686-705; samplers.py:1297-1314; nodes_lt.py Concat/Separate AV; nodes.py:1567-1579) -> arm c of the held span-redraw proof |
| R61 | The same mask path gives a **spatial** mask (per-patch rows), which H3MD doesn't use: a ghost could in principle be redrawn only in its region of the span. | model.py:77-85 | D | untested by anyone; a spatial hard edge may seam | lead (no proof: no source evidence) |  |
| R62 | Core `LatentCut` / `LatentConcat` along t have no NestedTensor handling; they work on the video stream only after `Separate AV Latent`. | `comfy_extras/nodes_latent.py:140-250` (no `is_nested`) | C | a latent carry (R15) is buildable as Separate -> Cut/Concat on video -> SetLatentNoiseMask -> Concat AV | lead (after S1 exists) |  |
| R63 | Painted keyframes pinned at a second, steering the low-res pass only ("composition and who stands where"); not inside a continued shot's overlap; needs an fl2va or hybrid model; **one keyframe after each place change where people cross.** | PF:58-63 | A, H | - | = C05 (P2). The crossing rule = C02 (lead) |  |
| R64 | Keyframe moments are chosen only where needed: the start, each cut, a person entering or returning, place changes, one large clear frame per person. **Never a close-up the edit model can't redraw, never a frame where people are too dark to read**; a person lost after a blackout, cut or spin is found again. Picked in (prev + 0.7 x gap, prev + gap]. | RM:210-215; h3md_keyframe.py:18-29, 974-984 | A, I | - | lead (multi-person Remake route; the "never pin a dark or close-up frame" rule is portable to our board picks, untested) |  |
| R65 | Remake follows keyframes closely: nothing in a keyframe may differ visibly from the source; works best when the recast person and the character are close in hair length, build and gender; output 1664x960, 960x1664 or 2560x1472; 90-345 f per part; up to 4 keyframes per part; window mode off; 16 GB+. | RM:227-228, 238-259; h3md_keyframe.py:17-18 | A | - | lead (Viggle Remake is not on disk; = C01) |  |
| R66 | Source suitability for multi-person swap: a fixed or steady camera works; many close crossings are "not perfect"; edited-in morphs and blends are unsupported, because one frame holds two people. | RM:245-255 | A | - | lead (scoping rule for any future swap) |  |
| R67 | Ref Splice placeholder: HOLD 4 still frames, a cross-dissolve, then 4 frames; two still frames make the model stand still. | h3md_ref_splice.py:9-11, 44 | H | - | not ours (see R13 for the portable part) |  |
| R68 | Per-shot LoRA tables; style presets; the "high motion" style uses one weapon LoRA per pass. | RM:24-37, 294-312, 384 | G | - | = C12/C47 (not ours, no LoRAs on disk) |  |
| R69 | Recommended LoRA list (combat, weapon, fight flow, Motion Repair V2, VBVR, Enhancer, realism people, lms). | RM:418-433 | G, L | - | lead (none on disk; = C59) |  |
| R70 | Two-pass engine: 6 low-res steps at half size, a learned latent upscaler (required since 0.6.94), 3 high-res steps; audio is one trajectory across both passes; sizes snap to 64 so the low-res grid is exactly half. | RM:347-349, 372-374, 440, 590-591; TR:14; h3md_director.py:242-250 | L | - | not ours (single pass). Our 1280x704 happens to be on the 64 grid |  |
| R71 | High-res strip tiling, OOM ladder, calibration (need = 0.55 x the formula; cap at 0.65 after an OOM; 0.9 x the limit for unverified strips); feed-forward chunking 8192 rows; 0.7.0 per-strip reference slices, 4.4x faster. | TR:409-431; RM:24-26, 626-639 | ops | - | not ours |  |
| R72 | Slow-step guard: a step >= 4x the usual time means VRAM spilled; stop and keep the cache. | TR:593-594; RM:728-729 | ops | - | = C78 (lead) |  |
| R73 | Streamed save: RIFE interpolation chunked to the free VRAM (90 %, 8-240 frames, OOM halving, then CPU fallback); crf 19; BT.709 tags; `.part` then rename; **with interpolation off, a target fps other than 24 desyncs audio** (warned). | TR:433-579 | J, K | - | not ours (we write 24 fps; production-clips crf 14) |  |
| R74 | **No interpolation across a hard cut**: the in-between frame copies the nearer source frame, earlier at exactly halfway; cuts come from the Loop (segment cuts plus in-group window cuts). | TR:445-448, 516-523; RM:138-139 | K | - | = C26 |  |
| R75 | Semantic bridge: off by default; its author doesn't support reference-conditioned use or lip-sync; CPU fp32 only. | TR:295-327; RM:410 | I | - | = C22 (not ours) |  |
| R76 | Plan zip format: manifest (media list, models, refmods), plan.json, optional workflow.json and settings.json, a thumbnail; never videos, caches or weights; import to `input/H3MD_plans/<name>` and never overwrite. | PF:1-26, 71-78; RM:461-480 | ops | - | not ours (our jobs are JSON already) |  |
| R77 | Diagnostic report by whitelist (no names, paths cut to file names, prompts optional). | RM:327-336 | ops | - | not ours (= C03) |  |
| R78 | Path sandbox: media only from the input, output and temp folders; cache in `<drive>/H3MD_cache`; shared servers keep caches per run in temp. | RM:90-97; TR:200-208 | ops | - | not ours (= C43/C57) |  |
| R79 | Motion copy (TARA) rounds the length **down** at the clip end and rewrites the Duration line; a guide up to 16 f shorter holds its last frame. | RM:739-750, 695-696 | H | - | = C10/C45 |  |
| R80 | Disk cache per segment, decoded right after sampling, one segment in RAM; `images` is a placeholder; external whole-latent decodes can differ at seams. | TR:160-239; RM:674-677 | ops | - | not ours |  |
| R81 | Thanks list: prior community work on drift ("contrast rises at every extension", "reference images carry colour in", periodic clean anchors, a 10-link chaining measurement of aging faces). | RM:822-828 | N | - | lead list for the lander (third-party sources, not fetched) |  |

### Scope `prompt`: skills/h3md-prompt/ and skills/h3md-keyframe/ (with the code they name) (152 rows)

| id | rule or fact (our words) | evidence (clone file:line) | class | our stack today | verdict | lander |
|---|---|---|---|---|---|---|
| P01 | Two prompt dialects: the node-pack rules apply only to its own pipeline. Plain H3 single clips use the vendor's prompt-writing skill. Do not carry pipeline-only rules (autosplit, tag numbering, global prompt) to plain H3. | PS:10-23 | T | gravitone writes plain-H3 jobs (`production-shots.py`) | covered (we are the plain-H3 case; only the per-shot rules below can transfer) |  |
| P02 | Every shot is one independent H3 generation, so every shot prompt must be a complete, valid vendor-format prompt. | PS:20-23 | C | `production-shots.py:4-17`, one job = one prompt | covered |  |
| P03 | Total length and shot count follow the scene. Do not split evenly. | PS:26 | K | cut-rate-follows-the-section | covered |  |
| P04 | Inventory each shot's attached media first: pictures (≤9), videos (≤3), audio (≤3), which video has depth, which audio is locked. | PS:27-28 | T | refs ≤3 (`draw.ts:39`, `production-shots.py:6`) | not ours (limits of their UI) |  |
| P05 | Look at every reference photo first: plain or grey background, expression, visible floor. The model copies all three. | PS:29-30 | A, L | not done for sheets | test (see P59-P61) |  |
| P06 | Decide each seam before writing: a hard cut (overlap 0) or a continuation (22 or 39 frames). | PS:31 | C | independent shots with hard cuts (LESSONS:65) | covered |  |
| P07 | A simple set is a steady set. No mirrors, glass reflections, wooden floors, tiles, stripes, grids or water reflections: they come out different per segment. One solid, untextured floor, named. | PS:32-34 | C, L | none | lead (a per-segment or long-take failure; our shots are independent and ≤ 362 f) |  |
| P08 | With any reference media, use the vendor's six fields in this fixed order: subject_definitions, summary, retention_analysis, detailed_description, overall_soundscape, non_diegetic_music. | PS:37-45; PC:16-17 | T | used in quest round 3 (`production-shots.py:25-27`) and the seven-cut graphs | covered (practice); format not in `knowledge/` (grep: 0 files) |  |
| P09 | subject_definitions holds identity only: no timing, no camera. A picture that only defines a person, outfit or place goes inside that subject's line. A picture gets its own line only as a first, last or keyframe anchor or a composition anchor. | PS:46-50 | A | sheet refs carry free "words" (`production-shots.py:6`, :90) | lead (format lint, spec S-F) |  |
| P10 | `<Video N>` means the source of the whole structure (motion, camera, cuts). People reused from it are still `<Subject N>`. | PS:48-49 | F | blockout as soft `<Video 1>` (`production-shots.py:7`) | lead |  |
| P11 | The summary opens with the task type in square brackets (combinable with +). A video that gives only motion or camera is "reference generation", not "video continuation". | PS:51-53; PC:24-26, :63-65 | T | seven-cut prompt has no bracket prefix (fl2va base format) | lead (lint) |  |
| P12 | retention_analysis has one line per tag, from a fixed vocabulary: visual fully / partially preserved, attribute_transfer, weak_reference; audio fully / partially copy, reference, weak. | PS:54-56; PC:66-72 | A, I | not linted | lead (lint) |  |
| P13 | detailed_description: style first in one or two sentences, then `[Shot N]` with composition, look, positions, place, light, action, camera, sound and where each reference applies. Guide: 350-500 words (a note, not an error). | PS:57-59; CP:35-37 | L, M | seven-cut B ≈ 560 words | covered (our prompts are full); 350-500 is a guide |  |
| P14 | Soundscape and music fields never repeat dialogue or lyrics. Music is "N/A" when there is none. | PS:60-61 | J | seven-cut: "silence; only the fight's own sounds" | covered |  |
| P15 | Base format with no reference media: three fields. The image-to-video variant opens with the alignment sentence ("at 0.00 s, Picture 1 is fully referenced"). | PS:63-67 | T | seven-cut B uses the fl2va alignment sentence | covered |  |
| P16 | Body in English. Dialogue, lyrics and on-screen text stay in their own language inside `<d>[Lang] ...</d>`. Inaudible speech is `[unclear]`. | PS:70-71 | I, O | landed (michaelweber `<d>` format) | currency (michaelweber) |  |
| P17 | Speakers get stable labels (S1), (S2) in order of first speech. A reference subject who speaks is `<Subject N> (S1)`. | PS:72 | I, b5 | two-voice route binds speakers (mem replica-verdicts-1202) | covered |  |
| P18 | Concrete visual and sound detail. No empty words such as "cinematic" or "beautiful". | PS:73 | L | prompt-dialect-matching | covered |  |
| P19 | Few lighting adjectives (glowing, radiant, shimmering) and no "the light grows brighter": a long video amplifies them segment by segment. Write the light as a fixed state ("stays the same from start to end"). | PS:74-75 | L, N | gv music-clip SKILL.md:337-340: a light change is drawn as volumetric beams or fog (LTX) | lead; converges with our LTX lesson (one voice on H3, no counts) |  |
| P20 | Lengths are 5+17n frames at 24 fps. Pick the nearest one to the scene. | PS:78-79; DR:97-116 | T | `production-shots.py:18` "17k+5 grid" | covered |  |
| P21 | `[Shot 1]` has no time. Later shots open with `At MM:SS.mmm` in the shot's own time, never source time. The last time must fall inside the shot. | PS:80-81; PC:80-101 | K, C | seven-cut B follows it; no lint | lead (lint; spec S-F) |  |
| P22 | A continued shot's length includes its overlap, so new content = length - overlap (22 f = 0.92 s, 39 f = 1.63 s). Plan the total on new content. | PS:82-83 | K | guideClip continuation (`production-shots.py:13`, :104) not on the default path | not ours (chained route dropped 11-19) |  |
| P23 | With a reference video, the shot follows it from trimStart. The storyboard total may not exceed the reference's frames: extra frames have no motion to follow. | PS:84-86 | G | blockout refs 2-15 s (`production-shots.py:7`) | lead (cheap check when a blockout is shorter than the take) |  |
| P24 | Few shots, no choppy cutting. | PS:87 | K | LESSONS:65: 1-2 bar shots, about 12 cuts a minute, operator-approved for music clips | not ours (form choice; our cut rate is section-driven) |  |
| P25 | Autosplit: a shot over the VRAM budget splits into equal continued parts (39-frame overlaps), with cuts moved to quiet moments of the reference. | PS:89-91 | C | none | not ours (no autosplit) |  |
| P26 | Every autosplit part gets the whole shot prompt. A long shot without a reference video must be a steady, loopable state. Ordered events make later parts replay the start; for a story order, use several shots. | PS:92-99 | H, C | none | lead (the replay mechanism: see P31) |  |
| P27 | Window mode joins continued shots into one timeline sampled in one run (no seams). Hard cuts stay clean. Plan key: windowMode 243 / 22 low, 175 / 22 high. | PS:101-106; WN:1-58 | C, b4 | **core node absent:** our ComfyUI `63be2f9` has `ContextWindowsManualNode`, Wan and LTXV windows only, no `MiniMaxH3ContextWindowsNode` (WN:218, `h3md_report.py:220`) | lead (needs a ComfyUI update = an install; the changelog and reference siblings own the mechanism) | confirmed; lead |
| P28 | A group runs up to about 60 s (about 30 s below 40 GB RAM) and ends at the last hard cut that fits. Longer takes get a note to add a hard cut. | PS:104-106; WN:65-78 (1450 / 719 f) | T | n/a | not ours (not installed) |  |
| P29 | Chained low-res windows: each window continues the one before (overlap pinned, not averaged). A spin, a back-to-front turn or running past scenery no longer dissolves at overlaps. Still give every big change a time. | PS:107-109; WN:40-48 | C, D | n/a | lead (with P27) |  |
| P30 | Window mode turns off autosplit, depth / pose control and RefMods. Identity then comes from reference pictures only. | PS:110-111 | A, G | our depth control would be lost on this route | lead (a cost of the route for b2: our depth-capsule control, LESSONS:50) |  |
| P31 | Time every action or line inside a long take. Each timed item goes to exactly one window (about 8-10 s), which is told when it happens. Only the sentence right after the time belongs to it. Windows with no item get a "no new action, keep moving the same way" sentence. Space actions about 8 s apart. | PS:112-117; WN:337-377, :426-443, :155-156 | H, C, b3 | n/a | lead (P27); the wording rule is in P43 |  |
| P32 | A continued shot opens "The same ... continues without a cut" and restates the previous end state. Every new action and camera change gets a time and is described as gradual. **Measured 11-08:** an untimed change came out as a hard cut, and the next window replayed it (a double image). | PS:118-121 | C, D | n/a | lead (P27) |  |
| P33 | Write place and light in full, in the same words, in every shot of a take. Each window knows only its own shot. "The same boardwalk" got a different pier that dissolved in over about 1 s (11-08). | PS:122-124 | C, L | style-block-restated-every-call; javaderek row 38 | covered (one more voice) |  |
| P34 | Summary sentences with then / after / finally are dropped from window prompts; better to write the summary as what stays the same. Code is broader than the doc: it also drops first, next, before, later, eventually and followed by. | PS:125-126; WN:325, :379-392 | H, C | n/a | lead; doc-code drift noted |  |
| P35 | Reference pictures follow the windows: a window carries only the pictures its text names. With person pronouns and no named subject it keeps all of them. | PS:127; WN:485-530 | A, b1 | none | converges with the held reference-subset row (qingshan row 2) | voice on shift-replica-icfs-shot-reference-subset |
| P36 | Dialogue and lyrics always go in `<d>`. Plain text gave unintelligible speech. | PS:128 | I | landed (michaelweber) | currency |  |
| P37 | An outfit no picture shows is written in full (cut, neckline, sleeves, length, fabric, colour, "opaque, not see-through") in the same words in every shot. **Measured:** "a flowing light-blue summer dress" became strappy with a sheer lace waist before the cut and puff sleeves after it. For a strict outfit, add a picture. | PS:129-132 | A, b1 | identity-split-from-state (verbatim, persistent state promoted to a reference); `draw.ts:116` "dressed" | covered (+ voice). New nuggets: "opaque" and "what it lacks" (P40) |  |
| P38 | The `Duration:` line is rewritten per window. | PS:133 | T | n/a | not ours |  |
| P39 | Redraw seconds a-b of a finished run with a new seed. Everything else stays identical. Before a redraw you may edit the prompt or add a picture (for example an outfit still from a good shot: "only the dress, not the pose or background"), and only those seconds use it. A redraw cannot change size, length, hard-cut positions or the locked song. | PS:134-141; WN:266-306 | D, b8 | none: a defect means a full retake (about 25 min, LESSONS:51) | **test**: proof P1 rebuilt from core `MiniMaxH3AddGuide` | -> shift-proof-h3md-span-redraw |
| P40 | An outfit only in text is re-imagined after every hard cut. Say what it does not have ("no buttons, no zipper"). Keep another person's clothing words out of sentences about her. | PS:142-144 | A | `draw.ts:43` GUARDS "not the clothes in image 2" (wardrobe 18/18) | covered (except the leak rule: lead). Contradicts P69 in the same file (see C4) |  |
| P41 | With interpolation on (48 / 60 fps), hard cuts stay clean: no blended frame. | PS:145 | K | no interpolation in our cut | not ours |  |
| P42 | A hard cut inside one shot (`[7s cut]`) works, but a separate shot with overlap 0 is simpler. | PS:146; WN:395-401 | K | seven-cut B: one generation, six timed cuts, 5-6 of 6 hit | covered by our arm B result |  |
| P43 | The no-action filler sentence avoids the word "subject": in an empty landscape window, "subject" invited a person. | WN:155-156 | D, b8 | gv music-clip SKILL.md:383: "H3 fills an empty set" (a woman and a dog) | lead; converges with our empty-set lesson (wording nugget) |  |
| P44 | A window that straddles two continued shots gets one prompt telling both in order ("at about N s, with no cut, the same shot continues: ..."). Before this fix, each window took one shot's prompt and the overlap mixed two actions into a double image (11-07). | WN:552-571 | D, C | n/a | lead (P27) |  |
| P45 | When joining shot texts, drop repeated sentences and the `[Shot N]` tag. A second `[Shot 1]` after a repeated style preamble reads to H3 as a new shot: a continued shot came out as a cut on the 2:20 MV. | WN:544-549 | K, C | in one generation we write one preamble, then `[Shot N]` tags | lead (a check for our one-generation multi-cut prompts: repeated style lines mid-description) | builder spec H8 (repeated preamble) |
| P46 | A timed action is told its time inside the window ("at about N s into this part"). Without it, H3 placed it about one window off (11-07). | WN:433-436 | H, b3 | n/a | lead (P27) |  |
| P47 | Clock times `At 00:12.7` (minutes:seconds with a decimal) count as marks. A story clock "at 10:30" never does. | WN:142-148 | T | n/a | not ours |  |
| P48 | Window defaults: chained overlap 22; averaged overlap 56 (removed the 11-07 ghosting); high-res 175 (243 filled a 32 GB card at 1088x1664); a warning past 362 f (the trained range is about 124-362). | WN:40-56, :100-101 | C, D | our longest take is 362 f (seven-cut B) | lead (P27); "362 = trained ceiling" converges with our 362 f use |  |
| P49 | Hard cut when the scene or background changes; continuation when one take or action continues. | PS:149-151 | C, K | cuts only on the default path | covered |  |
| P50 | The pipeline prepends a fixed continuity sentence to continued shots. Never write "continuing from the previous shot" and never point at the previous part as `<Video N>`: it is not a reference. | PS:152-154; DR:216-218; PC:19-20, :103-108 | C | n/a | not ours (chained route dropped 11-19) |  |
| P51 | A manually continued shot describes the exact end state of the previous one in plain words: position, pose, facing, outfit, light, camera, ongoing action. New action starts after the overlap. | PS:155-157 | C, b4 | n/a | lead (returns if a continuation route returns) |  |
| P52 | No visual crossfade; crossfade audio only. | PS:158 | C, K | RTAI's "one long fight" was four clips joined by fades (ledger C) | converges with our ledger (fades read as joins); lead |  |
| P53 | Tags are numbered by the shot's media order: pictures, then videos (a video with sound gets its `<Audio j>` first), then audio files. Video and audio numbering are separate. | PS:161-163 | T | `production-shots.py:90-96`: picture order = refs order | covered |  |
| P54 | A depth-on video takes no `<Video N>` number. Its white-on-black silhouette, used as a reference, made the model copy a black or grey studio. | PS:164, :196-199 | L, F | our depth goes as `control` (Fun ControlNet), never as a ref (`production-shots.py:114-117`) | covered (we already do this) |  |
| P55 | Check what each `<Picture N>` really shows before writing its role. No fixed template ("Picture 1 is the person"). A location picture is the set of the whole shot, unchanged first to last. | PS:167-170 | A, F | `draw.ts:43` ROLES template "Image 1 is the set. Image 2 is a reference sheet" | covered (our template matches our fixed refs order) |  |
| P56 | Motion copy: the prompt must match the guide. A dance-only, locked-off template on a guide with a moving camera made the second window jump back to the scene words (0.4.4, 11-09). | PS:172-174 | F, b4 | blockout `<Video 1>` "words" written per job | lead (write the blockout's real camera into the prompt) |  |
| P57 | Motion-copy sentences: (a) a locked or tracking camera "exactly like the camera of `<Video 1>`"; (b) keep the guide's surroundings "in the same order and at the same moments" (steadiest) or name one new place; (c) the guide's cuts as `[Ns cut]`; (d) "moves exactly like the person in `<Video 1>` ... at matching times". | PS:175-185 | F, G | none | lead |  |
| P58 | RefMod tag mechanics. | PS:187-193 | T | n/a | not ours (their UI) |  |
| P59 | Depth / SAM3: describe location, floor and light fully, and add "the background never turns black, grey or plain". ControlNet gives the motion, so describe only its character. The SAM3 word never goes into the H3 prompt. | PS:200-207 | L, G | `production-shots.py` control prompts | lead ("background never turns plain" sentence; untested by us) |  |
| P60 | Audio modes: reference, locked or none, at most one locked per shot. A locked file keeps its tag with fully or partially copy. A locked video sound gets no tag, so describe it in words. | PS:209-216; PC:109-112 | J, I | `production-shots.py:9`, :16 slice and refAudios | covered |  |
| P61 | Unknown lyrics or no lip sync wanted: write "she does not sing; her lips stay softly closed". Never invent lyrics. | PS:217-218 | I | landed: the prompt alone does not close the mouth (music-video-production :86-98) | covered |  |
| P62 | A timbre-only reference: do not bring the source audio's lines in. | PS:219 | I, b5 | voice refs in the two-voice route | lead |  |
| P63 | The global prompt is prepended to every shot and lands above subject_definitions. Keep it empty or for trigger words. Style is steadier at the start of each detailed_description. | PS:221-224 | L | no global prompt; style restated per prompt | covered (style-block-restated-every-call) |  |
| P64 | **A plain or grey studio background in a reference photo pulls the video into a grey studio, even without depth.** Use photos in a real location, or cut the person onto a blurred version of the target location at the photo's pixel size. | PS:227-229 | L, F | **ours mints sheets on plain mid-grey or plain ground** (`lib/foundry/scout/sheet.ts:62`; `draw.ts:133`, :138) and passes them as H3 refs (`production-shots.py:6`) | **contested** with reference-shows-only-invariants (its "plain mid-grey field" advice for references, :91-107) for the video-reference case. Test (lead, see C3) | contested (triage T3) |
| P65 | Full-body photos without a visible floor. Describe the floor in text, one kind. | PS:230 | L | sheets show full body (sheet.ts) | lead |  |
| P66 | A toothy grin in the photo becomes a frozen grin. Use a softer photo or say "identity from the photo, expression not" (three sentences given). | PS:231-235 | A, L | reference-shows-only-invariants | covered |  |
| P67 | Saturated, over-sharp photos get more saturated over a long video. Prefer slightly muted photos. | PS:236 | N, L | none | lead (long-take only) |  |
| P68 | Re-rendering segments with a new photo: same pixel size and same storyboard total, or the cache breaks. | PS:237-238 | T | n/a | not ours |  |
| P69 | Few turns and spins for real people. With many turns, identity drifts after about a minute. | PS:241-242 | A | none | lead (long-take only; our shots ≤ 15 s) |  |
| P70 | A scenic location, not an empty studio; simple, bright, one floor. | PS:243 | L | rooms from plates | covered |  |
| P71 | Attach her photo to every shot and describe her fully in every shot. Do not rely on the previous shot. | PS:244-245 | A, b1 | sheet on every job | covered |  |
| P72 | Low-res anchor: for one continuous scene, pull each new segment's low-res latent (per-channel mean and std of 24 channels, gain clamped 0.5-2, only new rows, the carry corrected too) back to the shot's first segment. Off for stories whose colours change; a hard cut resets it. Measured on 16 segments: saturation 0.39 to 0.58, pulled back to 0.40. | PS:246-249; LA:1-84; LP:960-965 | N, C | continuation-level-matching (landed 12-10, pixel-level grade) | currency (a latent-space variant of a landed technique; numbers not recomputable) |  |
| P73 | High-res anchor: the same pull on the high-res latent. With the low-res anchor alone, a 3-minute take still gained saturation +8 % and lost sharpness -15 %. | LP:967-971, :585-600 | N, L | as P72 | currency |  |
| P74 | A 1080p medium close-up (face about 1/5 of frame height) is sharp straight out, with no face refine. Small distant faces are not rescued by face refine: fix them with framing. | PS:250-251 | B, b1 | face floor held at +3 (12-10 row 2: about 80 px); LESSONS:64, :74 | **converges with the held face-floor row** (C1) | voice for the held face floor (2026-12-10 qingshan note section 2) |
| P75 | **Sing only in medium and close shots.** In a wide shot H3 inserts a front close-up of her singing: a hard cut, or a translucent double exposure of a big face over the scene. "One continuous shot, no cuts" does not stop it. In wide shots write "does not sing; lips softly closed" and let the song play as voice-over. | PS:254-257 | D, I, B (b8, b5) | no rule; sung slices assigned by lyric time (LESSONS:62) | **test** (proof P2, optional); lead at +2 (C2) |  |
| P76 | Face size decides sharpness. At 1920x1088 a knees-up shot gives a face of about 110 px (soft, blotchy, refine cannot rescue it). Waist-up or a portrait frame gives 200+ px. Where the face would be small, show her from behind, far in profile, or in details. | PS:258-260 | B, b1 | as P74 | converges (C1) | voice for the held face floor |
| P77 | **Same shot, seed and references, only the framing changed** (medium-wide to MCU): face 100 px to 260 px, clear with refine off, at the same render time. Every after-fix (standard refine, stitching, enlarge-and-redraw, VOSR2 / SeedVR2) only moved "very soft" to "just watchable". Doubled eyes and soft hair stayed. | PS:261-266 | B, D, b1 | LESSONS:64 refine +0.17 identity at 33-45 px, none ≤30 px; :74 refine rejected as blurry on a walk | **converges** (C1); the strongest single A/B in scope | voice for the held face floor |
| P78 | Where the face must read, write the framing out: "Medium close-up locked-off, chest up, head and shoulders fill the frame, face about one fifth of the frame height". Wides only where the face need not read, kept short, between MCUs or joined by a push or pull. A music video is mostly MCUs: plan framing first. | PS:267-271 | B, K | landed: set size in the still (camera-position-semantics :99-118) | covered for the still route; the "1/5" bar → C1 |  |
| P79 | Give the character one face close-up plus one half-body outfit photo, each with its role stated. Never say the subject is in the location picture. Better references raised sharpness only about 17 %. More pictures are slower: a 15 s segment went from 9.5 to 14-15 min (x1.47-1.58, recomputed). | PS:272-276 | A, B | one multi-view sheet + plate (≤3 refs) | converges with the held reference-subset row (C5); lead for the two-photo split | voice on shift-replica-icfs-shot-reference-subset |
| P80 | **The face close-up photo goes only to medium and close shots.** On a wide shot, the model may copy the photo as a shot of its own, with its framing and background. | PS:277-278 | D, K, b8 | `production-shots.py:24`: "a room plate among the picture references owns the view: give it only to the shot that IS the plate's angle" | **converges** with the held reference-subset row (C5) | voice on shift-replica-icfs-shot-reference-subset |
| P81 | Timed lyrics need one segment per shot (≤ about 500 f). Autosplit would replay the timings from 0 in every part. | PS:279-281 | I | our shots ≤ 362 f | not ours |  |
| P82 | **Lock the camera when a large foreground ground is in view.** A moving camera over a meadow makes grass ripple like waves. One locked-off sentence is given. Keep camera moves for sky and distant shots. | PS:282-284 | F, L | qingshan locked-off tripod sentence (our-bugs F) held drift 0.01-0.02 px/frame | lead; converges with the camera-hold rows (a texture-specific case) |  |
| P83 | **No "slowly" words for motion.** slowly, very slowly, unhurried and slow waves turn into slow motion. Write "at a natural, relaxed pace in real time" and add "All motion plays at natural real-time speed, not slow motion." Calm comes from the music and the framing. | PS:285-287 | G, b2 | LESSONS:59: the "slow and small amplitude" boilerplate made a film static, fixed 5/5; qingshan row 11 lead and spec S3 | **adopt** (C6, content at +3) | held for the operator: a rewrite of motion-intent-authoring (triage T1, 0); builder spec H5 |
| P84 | Reference images must match the output orientation. A landscape location picture in a portrait run came back letterboxed. Make a portrait version. | PS:288-289 | L | our sheet is square (sheet.ts:62) into 1280x704; `ref_image_size: match` (`production-shots.py:91`) | lead (check a square sheet's effect; no symptom recorded) |  |
| P85 | Stock-watermark ghosts: on large snowfields a faint yellow blocky patch appears, seed-dependent. Re-render that segment with a new seed. | PS:290-291 | D, O | render seeds, keep smooth (`production-shots.py:28`) | covered |  |
| P86 | **Intro, interlude and outro each get their own segment whose prompt never mentions singing.** "She does not sing from 0 to 12.7 s" inside a singing segment fails. As separate segments a 12 s intro and 14 s outro kept the mouth closed. Sentences are given: the audio is "an instrumental passage, no singing voice"; give her something concrete (closed-mouth smile, breathing, eyes closing). | PS:294-301 | I, J | landed: the prompt does not settle it; quiet the slice's spectrum (music-video-production :86-98) | currency (the same failure, a structural fix with a clean slice) |  |
| P87 | A few instrumental seconds before the first sung line, inside a singing segment: state the range as purely instrumental, together with P86. | PS:302-304 | I | LESSONS:62 cut the slice 0.25 s before the slot | lead |  |
| P88 | **"No X" does nothing:** H3 is CFG-distilled. A negative prompt has no effect, and "no shine, no oil, no gloss" in the positive prompt changed nothing either. Leave the thing out instead. | PS:305-306 | D, E, L | LESSONS:61 "no instrument anywhere in the frame" removed an invited guitar twice; music-clip SKILL.md:383 "no figures appear" for empty sets; negative-prompting covers distilled models | **contested** (C4): our measured positive on invited nouns vs their null on finish words | contested (triage T4); the source contradicts itself (PS:142-144) |
| P89 | Do not retouch the reference photo locally. A de-shined photo carried a yellow edge and an orange patch into the whole video. Re-generate the photo instead. | PS:307-308 | L, N | sheets are generated whole (draw.ts) | covered by practice; lead as a rule |  |
| P90 | Yellow patches or colour casts: check the reference image first, then the seed. | PS:309 | N, L | none | lead (a triage order) |  |
| P91 | Fix the seed only for A/B tests. Use random seeds for real runs. | PS:310 | T | seeds fixed per frame index (`clips-h3.py` header: 5000 + index) | lead (harmless either way) |  |
| P92 | **With a reference photo, do not describe the person, light, colour or skin.** Skin and texture words make the model render skin, which brought gloss and oily hands on a matte photo. The bare prompt ("the woman shown in `<Picture 1>`", the room "shown in `<Picture 1>`") came out matte. Write only what the picture cannot show: camera, framing, action, timing, sound. | PS:311-318 | L, b2 | `draw.ts:257` puts `p.cast.identity` text with the sheet; H3 job prompts carry identity text | lead (+2, C7): a one-seed A/B; the principle "a typed input owns its channel" is a law here |  |
| P93 | Skin shine also depends on the LoRA mix (turbo 4-step v1.2 768p, Enhancer 0.55, realism 0.6, cinematic). Test the mix on segment 1. | PS:319-321 | L | none of these LoRAs is on disk (models listed) | not ours |  |
| P94 | Run only segment 1 first, then the rest from the cache. | PS:324 | T | "show three or four takes at speed first" (LESSONS:66) | covered |  |
| P95 | Rerun bad segments only: their heads continue the segment before and **their tails lock to the next segment's old head**. | PS:325-327 | D, C, b8 | none | test (P1: the tail lock is the new piece) | -> shift-proof-h3md-span-redraw |
| P96 | One block per shot with a label line (length, overlap, new content, cut kind, tag map, audio offset), then the paste-ready prompt. End with shot count, frames and new-content total. | PS:330-335 | T | job JSON per shot | not ours (UI handover) |  |
| P97 | Importable plan JSON or zip. The importer lists problems and never fixes them. | PS:337-404; PC:10 | T | n/a | not ours (format); "list, never fix" is covered practice |  |
| P98 | The import check: six or three fields in order; a bracketed task type; each `<Subject>` / `<Audio>` with definition and retention lines; shots numbered 1..n; Shot 1 untimed; later shots timed; cut times rising; every time inside the shot length; continued shots without "previous shot" words; locked audio with fully or partially copy. | PC:41-113; tests `test_prompt_check_067.py` (10 tests) | T, K, C | **no prompt lint before a take** (`production-shots.py:161-163` loads and runs) | **adopt as spec S-F** (CPU lint, in our words). It catches a whole-take loss for 0 GPU | builder spec H8 |
| P99 | Task checks: a locked full song must say it is the only sound. Dance needs "without slow motion", a hit-stop freeze and BPM measured from the song. Under 350 words is a note. More than one `[Shot N]` gets a "check by reading" note. | CP:20-40; PS:604-609 | J, G, H | none | lead (the dance items when a dance shot returns) |  |
| P100 | A `[Shot N]` only where the camera really cuts to something new. Same framing = one shot with timed actions. | PS:606 | K, C | seven-cut B: 7 real cuts | covered |  |
| P101 | Camera in the vendor's words ("static shot", "arc shot with small amplitude at slow speed"). | PS:607 | F | our prompts use film words | lead |  |
| P102 | Write the framing so it cannot drift: shot size, where the frame cuts the body (feet in or out), face size. | PS:608 | B, F | landed camera-position-semantics (set size in the still) | covered (+ C1) |  |
| P103 | The hard gate: read the three skills item by item; run the script to exit 0; hand over with a skill → item → result table; an item not met is named, never left out. **A problem found after a run is a missed check: add it to the list and to the script.** | PS:593-618 | T | registry gate practice; gv LESSONS-per-version | covered |  |
| P104 | The importer's message back to the AI: rewrite only the flagged shots, return a new package with the next number, never overwrite. | PC:126-140 | T | n/a | covered (never overwrite) |  |
| K01 | Swap people in a real video: the agent paints keyframes, the Director (Remake engine) makes the video. A person moved, resized or swapped wrongly in a keyframe moves the video with it. | PS:408-412 | A, D | no Viggle Remake LoRA on disk (models listed) | not ours (lead: needs a download) |  |
| K02 | Works: fixed or steady camera, 1-5 people, ≥16 GB. Not perfect: crowded close-ups with crossings, faces at the lens, people walking in and out. Out of scope: edited-in effects. | PS:434-437 | A | n/a | not ours |  |
| K03 | Number the performers and keep the number for the whole video. **EN:** left to right at the first frame where all are visible. **zh and code:** order of first clear appearance, at least 1 s seen. | PS:454-456; PZ:281-284; KF:22-23, :698-742 | A | n/a | not ours; **source drift** (EN skill behind code 0.6.0) |  |
| K04 | One look line per performer. If two look alike or you are unsure who is who, stop and ask. | PS:457-458 | A | none | lead (a 3-5 cast) |  |
| K05 | Every replaced person needs at least one large, clear keyframe (mid shot, face visible, front or three-quarter). With only small pictures, the video drifts back to the original performer: David got a European face. Code: "large" ≥ 0.4 of frame height; at 0.25 the face was about 50 px and Remake drew someone else. | PS:465; KF:1188-1240 | A, B, b1 | face floor held row | converges with the face floor (C1, a third shape of it) | voice for the held face floor |
| K06 | One keyframe per shot, plus one at place changes, entries and back-to-front turns. EN: at most about 6 s apart. Code 0.6.1: "not by seconds", gap-fill off by default. | PS:466-467; KF:974-1060 | A | n/a | not ours; source drift |  |
| K07 | Each autosplit part (≤345 f, about 14 s) uses at most 4 keyframes of its own, so 2-3 per 14 s is enough. | PS:468; `h3md_remake_engine.py:63` | A | n/a | not ours |  |
| K08 | Pick frames where the people are clear: not blurred, not mostly cut by the edge, not mostly hidden. A dark frame (people lit below 0.4 of the clip's median 90th-percentile brightness; 4 clips: lit 0.56-0.77, blackout 0.10-0.17) is never a keyframe: take the nearest lit one. | PS:469-470; KF:892-936 | A, L | our start frames are drawn, not picked | lead (if we ever pick reference frames from footage) |  |
| K09 | No keyframe on a close-up (person thigh-up filling the frame): the editor shrinks or moves them. Paint the mid shot before it; a mid-shot keyframe carries identity into the following close-up. Code: a box touching top and bottom, or bottom and a side, within 0.03 is a close-up. A run cut at a side edge shrank all three and left a ghost of the original at the edge. | PS:471-473; KF:864-890 | D, A | Codex whole-frame keyframes | lead; ghost mechanism (edited crop clipped at the frame edge) noted for D |  |
| K10 | Route B (whole-frame chat edits): people under about 1/5 of the frame height are easily added, dropped or enlarged. Skip far shots or use a crop route. | PS:474-476 | D, b8 | our board-first keyframes are whole-frame Codex images (`draw.ts:257`) | lead; converges with ledger D strays ("stray figures in the leads' coats") |  |
| K11 | Record per keyframe: source time, frame number (= time × 24), each person's number and place, who is replaced. | PS:477-478 | T | n/a | not ours |  |
| K12 | Take the source frame itself (not a thumbnail). Centre-crop it to the output aspect, then scale: 960x1664 or 1664x960 (recomputed: 1080x1920 → cut 24 px top and bottom → 960x1664). A keyframe at another aspect gets stretched. | PS:480-485; KF:17, :1323-1332 | L | Codex 1672x941 frames into 1280x704 takes (LESSONS:42) | lead (aspect mismatch check: 1672/941 = 1.777 vs 1280/704 = 1.818, a 2.3 % stretch if not cropped) |  |
| K13 | **Route A crop-edit-paste.** Box the person and grow it (+45 % of width each side, +12 % top, +8 % bottom, not narrower than 1:2). Edit at about 1.6 MP (sides ×32). Scale back. Colour-match on the ring around the person (per-channel mean and std, before vs after). Paste with about 8 % feather on inner sides. Several people: one after another, each crop from the already pasted frame. Outside the crops, pixels stay identical. | PS:488-497 | D, A, b8, b1 | keyframes redrawn whole; qingshan row 15 (landmark-aligned plate blend) lead | lead (a keyframe repair route that cannot move the composition; seam `draw.ts:252-258`) |  |
| K14 | Route B: one person per edit when there are many, feeding each result back. Regenerate failures. | PS:499-503 | D | n/a | lead |  |
| K15 | The editor template: keep composition, camera, background, light, colour, sharpness and every person's position, size, pose, motion, facing and occlusion; only replace X (by position + look) with Y; what was hidden stays hidden; no beautifying, grading or filter. | PS:505-513 | A, L | `draw.ts:44` GUARDS (room, furniture, light, camera; "exactly one woman") | covered (our guard is the same family) |  |
| K16 | Self-check every keyframe against the source: size; same head count; same place and size (head, feet, edges line up); clothes entirely the character's (a kept jacket stays in the video); the right person replaced; kept people unchanged (the hat painted onto a neighbour is common); hands and faces intact; colour matches. | PS:515-527; KS:167-196 | D, A, E, b8 | none for keyframes; LESSONS:58 "look at frames" | lead (a keyframe checklist for multi-person boards) |  |
| K17 | Remake prompt: never bind a Subject to a Picture number (pictures are keyframes). Define Subjects by look and by the performer they replace. **Give every Subject an ethnicity, a rough age and a face**, not only hair and clothes ("short black hair, black T-shirt" came out European). | PS:529-537 | A, b1 | `p.cast.identity` text (`draw.ts:257`); contents not checked | lead (check our identity text for age, ethnicity and face) |  |
| K18 | Remake retention, description and sound lines (the source's motion, lips, timing, camera and grade kept; the recast look not; five fingers per hand; keep the soundtrack, invent no dialogue). | PS:538-549 | A, I | n/a | not ours |  |
| K19 | Hand-over: a plan zip with keyframes at source times minus trimStart. Run the first part low-res and look before the whole clip. | PS:551-562 | T | n/a | not ours; "look at part 1 first" covered |  |
| K20 | Real people: online editors refuse them. Use footage you have rights to; never pass someone off as a real person. | PS:446-448 | T | operator policy | not ours (policy, consistent) |  |
| K21 | H3 Image redraws the whole picture and draws what the text says. Pose, hands, legs, place, size and overlaps follow the original only when written. A keyframe that starts clearly wrong cannot be pulled back by the video; small differences can. | KS:13-16, :233-239 | A, D | board-first: keyframes decide (mem film-craft) | covered |  |
| K22 | Intake checklist: every file present, every keyframe has a sentence, people_in_frame matches what you count. On failure, stop and say exactly what is missing and how to fix it. | KS:30-44 | T | n/a | covered |  |
| K23 | Describe each character from the picture. **Ask, in one message for all characters, about what a keyframe needs and the picture does not show** (legs, shoes, back). Never invent, or the source person's own come back. Then fix one head-to-toe sentence per character, including what they do not have. | KS:46-61; PS:663-669 | A, E | `draw.ts:116`: when unset, "everything else plain and neutral" (invents neutral garments) | lead (b1: an ask-step before boards) |  |
| K24 | Count people from the left as they stand in this keyframe. Confirm every left / right, front / back and "peeks out on which side" with the box numbers. **Measured:** a man behind the singer was written on the wrong side. | KS:63-82 | A, D | none | lead |  |
| K25 | **Reverse-read first:** describe each person's visible parts as a captioner would, then write only those parts in the new look. A person who shows a little is written as a little; a full description draws a whole extra person (4 people + a head top became 5-6 whole people). State how many are seen whole. | KS:85-94 | D, b8 | none | lead (+2): a stray-figure cause in image edits, with a measured count |  |
| K26 | Never name anything in the background (walls, windows, vehicles, even "the hangar"). Say only that everything not replaced stays exactly as is. A named object is painted in where the original has none: a window wall appeared in open sky, then the video flickered there. Never reuse one scene sentence across keyframes. **Code drift:** the in-package AI readme omits this rule. | KS:105-110, :183-184; KF:1439-1527 | D, L | `draw.ts:44` GUARDS name categories (furniture, light, camera), not objects; javaderek row 30 "figures of speech draw objects" | converges (naming draws, from the edit side); lead |  |
| K27 | Do not mention body parts the frame cuts off: shoes for out-of-frame feet pull the camera back. Say where the frame cuts each person ("cut off at mid-thigh"). | KS:111-113 | F, B | landed: a crop with no room pulls back (camera-position-semantics :115-118) | lead (a new pull-back cause: naming off-frame garments) |  |
| K28 | A person mostly outside the frame or almost hidden: write only the visible part, using only the face and hair part of the sentence, never the full outfit with shoes. | KS:114-121, :126-127 | D | none | lead (with K25) |  |
| K29 | **Far shot with small people:** say how many people, that nobody is added, that everyone keeps the same small size and place, the camera does not move closer, nobody is enlarged or pushed together, and the empty floor or sky stays as large. Without this, H3 Image zoomed in, enlarged everyone and drew a sixth person (2026-11-22). | KS:122-125, :189-190 | D, F, b8 | none | lead (+2) |  |
| K30 | A different body or garment for the new person (a dress for a long coat): write their own clothes only as far as the frame shows. | KS:128-129 | A, E | none | lead |  |
| K31 | For each replaced person, write body turn and lean, head turn and tilt (a small clear tilt or lean gets straightened unless written plainly), each hand separately (where, shape, palm, arm), legs (knee bend, weight leg, stance, toes), face, place, size and relations. Never skip an item. | KS:130-153 | G, L | our state prompts are free text (`draw.ts:257`) | lead |  |
| K32 | **Never write a motion guessed from one frame** ("walking", "jumping"): a bent-knee bounce written as walking came out walking. | KS:147-148 | H, G | none | lead (+1; a keyframe-prompt rule) |  |
| K33 | Left and right always mean the image's sides, never the person's own. | KS:154-155 | F, A | seven-cut prompt uses "screen-left" throughout | covered |  |
| K34 | **People who are not replaced must be described fully and said to stay themselves**, or H3 Image redraws them as copies of the new characters. | KS:156-162 | D, A, b8 | ledger D: Front Row Job "stray figures wearing the leads' coats"; `draw.ts` has single-person guards only ("Exactly one woman") | **converges** with ledger D (C8); lead until a multi-person board |  |
| K35 | Similar people in one frame: name each person's shirt (and trousers when the legs show) in every "takes the place of" sentence, so outfits stay bound to places. | KS:185-188 | A, E | none | lead (b5 / 3-5 casts) |  |
| K36 | End each prompt: outfits come only from the pictures; the result is one natural photograph. | KS:163 | L | GUARDS end sentence | covered |  |
| K37 | Check every prompt against its keyframe item by item (typical misses listed). Afterwards check the compare sheet for the background too: anything new means a redo with the background unnamed. | KS:167-196 | D, L | none | lead (with K16) |  |
| K38 | Answer format (a prompts.json with package, characters and prompts); redo only the flagged numbers; a right prompt with a wrong picture needs only a new seed. | KS:200-229 | T | n/a | not ours; "new seed for a right prompt" covered |  |
| K39 | Acceptance: the right person in the right place, their own clothes, orientation, hands, legs, overlaps and crop matching. A slightly wider smile or a few % of size is fine. | KS:231-239 | A | n/a | covered |  |
| K40 | **Code supersedes the long agent prompt** for Recast (0.5.91): one plain sentence (who at which place becomes which picture) plus the vendor's H3 Image prompt enhancer. "Our own long prompt template ... (people added instead of replaced) ... gone." The user's test had all three swapped right with no extra people. | KF:1362-1378 | D, L | mem still-prompt-templates-no-edge (12-10 blind A/B) | currency (a second practitioner finding templates no better, and here worse, than a plain request plus the vendor enhancer) |  |
| K41 | Keyframe-picker thresholds: a person counts when seen clearly ≥ 1.0 s; height < 0.06 or top > 0.85 is not seen; slivers under 0.08 of width are not recast; boxes overlapping ≥ 0.7 are one detection; entry after 2.0 s away gets a keyframe within 2.5 s; keyframes ≥ 0.5 s apart; shot settle 0.3 s, look 2.5 s. | KF:16-30, :225-232, :957-961, :1078, :1279 | A, T | n/a | not ours (no footage-swap route) |  |
| K42 | Cut detector: a jump in both colour-histogram and pixel distance, well above the median of ±12 frames around it. Tested on 8 clips: the 3 cuts found, no false cut in 5 single-shot dances. | KF:1081-1099 | K | `trailer/rushes.mts:21` JUMP 0.3; javaderek spec G10 | lead (a two-signal cut detector; converges with javaderek row 37) |  |
| K43 | Ref Splice: a clip has no words (the move plays as in the source). Transitions: a bare `gap 1` (a short dissolve); one simple move about 1.5 s; two moves about 2.5-3 s; a dialogue beat sized to its lines. **A transition with words is always its own shot without the reference video** (inside it, the model copied the placeholder and ignored the words, 2026-11-23). One full English sentence with who, what and the end pose (the next move's first pose). Never "natural transition", "smooth" or "no pause". **Moves land 0.3-0.5 s early.** | PS:634-645 | H, C, b3 | mem film-craft: long takes share boundary keyframes; seven-cut "Mira is already at Osk" | lead (+2): transition sizing and the early landing are timing data for b3 | lead + builder spec H6 |
| K44 | Ref Splice rewrite: describe characters from pictures and ask for unseen parts. Bind by place, role and build, **not by the source person's clothes** (naming them invites them back). Everyone else in one sentence. A segment with carried frames states the carried state, not "continuing from". | PS:650-698 | A, E | `draw.ts:44` "not the clothes in image 2 and none of the garments her description names" (18/18) | covered (our wardrobe guard is the same finding) |  |
| K45 | Known limit: in a wild move with the face hidden, the source person comes back for about 1 s. Another seed rarely helps; cut the move shorter or use Remake. | PS:705-707 | A | n/a | lead (a "face hidden → identity reverts" note for b1) |  |
| K46 | Advance: per-block LoRAs and trigger words at the start of each shot. A LoRA change starts a new sampling run. A style-LoRA change needs a hard cut. No continuous take over about 30 s. Do not invent LoRAs or strengths. | PS:709-746 | L, C | one LoRA per job (`production-shots.py:11`) | not ours (no per-block LoRAs); "hard cut at a style change" converges with our mixed-worlds joins |  |
| K47 | The redraw edge is a hard boundary (ramp 0). A soft ramp of 3 latents showed double exposures, because a fractional mask mixes the new and the kept take at every step. | WN:259-263 | D, C | none | **design input for P1**: splice at hard frame boundaries; never feather two takes | design input of shift-proof-h3md-span-redraw (hard splice, no feather) |
| K48 | Window averaging of two different pictures is the ghosting of the 2:20 test. Chained windows pin the overlap instead. | WN:40-46 | D, C | ledger C velocity joins "pop" | lead (the cause of overlap ghosts; P27) |  |
