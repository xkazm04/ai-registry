---
source: "github:rogerwu188/qingshan-short-drama-production-line @ 68ca6b12"
kind: first-party-practitioner-account
url: https://github.com/rogerwu188/qingshan-short-drama-production-line
title: "Qingshan Short Drama Engine: deep sweep of the rule books, runbook, agent contract, procedures, writer contract and QA code"
author: "rogerwu188 (line owner) and the line's agents"
licence: MIT
words: 68134
extracted: 1642
accepted: 0
declined: 0
leads: 19
already_covered: 2
untriaged: 0
currency: 2
dispatched: 0
applied: 0
shipped: 0
held: 2
fetches: 0
run_id: qingshan-short-drama-deep-sweep
siblings: 1
rescan_when: "the operator's seven-cut route verdict lands (rows 9, 10); the jump-coverage comic round gets a verdict on funniness (row 1); the start-frame or shot-reference replica gets its pick (rows 2, 3); gravitone plans a 3-5 character dialogue scene (rows 14, 15); or the owner publishes the lab clips the gates were calibrated on"
---

# Qingshan short-drama production line, deep sweep, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `qingshan-short-drama-deep-sweep`: 11 scoped rows over one repository at
`68ca6b12` (2026-12-11), so **one voice**. The earlier note
[2026-12-10-qingshan-short-drama-production-line](2026-12-10-qingshan-short-drama-production-line.md) read `50cdefd3`
of the same voice. Its camera-hold re-measure, face-size floor, builder specs and closed micro-drama proof are not
repeated here, and a different commit of the same repository never counts as a second voice.

The sweep covered the whole engineering knowledge base (K001-K180), the nalu pipeline runbook and wiring notes, the
agent production contract and its skill, the craft standard and three adaptation guides, nine Chinese process
documents, the writer contract and screenplay format, both agent rule books, and 212 QA and compiler modules
(67,697 lines of code). In all, 10,748 lines of prose and 67,697 of code. Eleven miner seats wrote 1,642 catalogue
lines. They are merged below in our words.

**Outcome.** Nothing clears +3 after the lander's re-score, and nothing lands. Two rows add a voice to replicas
already held at +3 and awaiting the operator's pick, and change nothing else in them:

- **A start keyframe shows the entry state, never the completion.** The voice goes on
  `shift-replica-fpte-start-frame-before`, which now has three external voices.
- **A room picture owns the view, so its authority scales with shot size.** The voice goes on
  `shift-replica-icfs-shot-reference-subset`.

The strongest new row is **comedy played straight**, at +2. The operator's 11-17 direction is a second voice, but it is
a concept-stage pick, not an outcome. Our one finished comic cut written deadpan was judged "not funny" and short of
"forcing emotions over the edge". That supports the melodrama half of the rule and not deadpan alone.

The rest are instruments, written below as builder specs for gravitone and grouped by blocker:

- a face count against the declared cast;
- a dialogue sound lead with per-line levelling;
- a minimum-shot and motion-aware out-point guard;
- a push-in number per take;
- a people-only stillness window for fights.

No GPU row is banked. Every GPU proposal is folded into a held row or waits on the seven-cut verdict.

**Boundary findings.**

1. *The source's face count is a floor, not a ghost detector.* Our music-clip lesson records a face-count detector
   missing a translucent sheet ghost. The source's own sheet-leak detector looks for a layout copy. Neither covers our
   ghost's shape.
2. *The source's only in-tree calibration contradicts its own docstring.* The combat stillness docstring says passing
   fights run 0.12-0.25 s. Its regression table passes fights at 0.75 and 0.88 s and fails them at 1.38 and 1.50 s,
   which leaves a 0.12 s margin under the 1.0 s line on n = 7 from one episode.

## Verification of the miner reports

The reports are leads. The lander re-read the clone and gravitone at `19c89737`, nothing was executed in either, and
every script ran outside the clone.

- **Every catalogue row, mechanically:**
  - A script read each row's citation (file:line, or the report's key such as RB, HG or WC), pulled the numbers from
    the row's rule, and looked for them within the cited lines ±3.
  - Of 1,673 id rows (the catalogues plus the candidate tables):
    - 532 had at least one number confirmed at the cited place (32 %);
    - 1,078 carry no number, so only the line's existence was checked;
    - 38 had no resolvable citation;
    - 25 missed.
  - By hand, the 25 misses split three ways:
    - 9 were the script's own error (ccprod-2's S-rows cite the agent skill file, not the contract); all 9 numbers are
      at the cited lines there.
    - Most of the rest are derived numbers or line numbers of another file.
    - The runbook-2 line-length rule (row 7) is at RB:862-863 as "chars/cps + 1.0 + 0.5 s", the same 1.5 s in another
      form.
  - Unresolved: the post-production repetition shares cited at POST:763 (29.4 / 43.5 / 54.7 %) are not in that file,
    and are marked **unverified**.
- **Load-bearing rows, read whole by hand (all confirmed unless stated):**
  - WC:512-517, comedy played straight.
  - HG:186-188 (the 10-24 incident): an MCU keyframe asked for "all five fixed elements" came back as a wide shot with
    the lead small at the left. The rule that followed: close shots require none, a medium at most two, wides all.
  - `tools/keyframe_entry_state_gate.py:2` ("a still represents entry, never completion") and `:19-20`; EKB K169
    (1688-1691: "the tree falls" drew a fallen tree, 9 of 26 first frames rejected).
  - `lines/nalu/runtime/tools/video_q2_builder.py:138, 626, 675, 773-800` (9 frames, margin 0.05, pass 0.45, face
    count det 0.6, height 4 %, 2 frames over); `tools/push_in_compensation.py:41-46` (9 samples, ≥ 6 faces, growth
    0.50, cut step 0.40).
  - `tools/tests/test_combat_execution_check.py:18-27` against `tools/combat_execution_check.py:15-16, 32-34` (the
    contradiction above).
  - `tools/h3_scene_chunk.py:851-872`: 4 s exchange, motion in the first 2.5-3 s, frozen after the first contact,
    in-motion sentence, minimum beat 1.2 s.
  - `tools/fight_cut_plan_gate.py:8-20, 73-75, 427` (ASL ≤ 2.2 s, ≥ 15 % under 1 s, ≥ 3 rounds, ceil).
  - RB:1295-1321 (shot guard 1.2 s; E03 VU-003 12.8 → 14.08 s, VU-005 7.06 → 8.2 s); RB:1365-1387 (J-cut
    `line_start + 0.15 s` clamped 0.1-0.2; per-line levelling to the median; E27 range 8.9 → 1.3 LU, adjacent jump
    6.1 → 1.0 LU).
  - EKB K172-K173 (1720-1731).
- **Gravitone, read at `19c89737` (all confirmed):**
  - `pipeline/production-shots.py:24`: a room plate among the picture references owns the view, so give it only to
    the shot that is the plate's angle. `:161-174`: the take ledger records no picture measure.
  - `lib/production/draw.ts:43-45` (GUARDS "same camera" on every keyframe with a plate), `:197-202` (stored-prompt
    fallback), `:254-257`, `:287` (`inputsDigest`).
  - `pipeline/vlm-probe/identity.py:113-114` (MTCNN `keep_all=True`) and `:197-206` (it embeds `boxes[0]` only).
  - `pipeline/trailer/cut.mts:32, 63-80`: picture and sound are cut at the same in and out, gain is set by hand,
    nothing is levelled.
  - `pipeline/music-clip/assemble.mts:58-60`: an over-length clip keeps its head from `in` (default 0), and a short
    one is slowed to fill its slot.
  - `lib/producers/productionCast.ts:208` `pickCast`.
  - `.claude/skills/music-clip/LESSONS.md:34, 57-58, 66`.
- **Miner errors corrected:**
  - ekb-3 said gravitone has no speech recogniser. It has one: faster-whisper large-v3 in
    `pipeline/yue2/score.py:32`, as runbook-1 said.
  - craft scored the plate row as a new convergence. Gravitone's `:24` comment and its 11-21 night log are already
    counted on the held reference-subset replica, so the row adds the source as a voice there.
  - story scored comedy "+3 if the operator's picks count". They count as a direction, not an outcome, and our one
    outcome splits the rule (row 1).
- **Recomputed** (our scripts, outside the clone):
  - the combat calibration margins (lowest fail 1.38 s; highest pass 0.88 s; 0.12 s under the line);
  - E27's runtime estimate, 107.1 / 109 = 0.983, n = 1;
  - ekb-1's K052 20.57 %, K062 −12.92 LUFS and K065 3.1x, from the stated figures;
  - the fight cut plan's own docstring ASLs use summed seconds, while its counts use floor where the code uses ceil
    (procedures; confirmed at `:427`).
  - The runbook's E03 credit ledger (4,722 against 4,546) does not reconcile.
- **Not re-run:** story's onset measure on the six Unlatched takes (first 0.5 s motion at 0.70-1.98 times the next
  2.5 s; no pose-then-move dip). It is miner-measured and cited as such.
- **Fetches: 0.** No row needed a web source to move its score: the second voices that matter are ours.

## Catalogue

Merged from the 11 scoped catalogues; miner ids in brackets (K = knowledge-base rule, R/R1 = runbook, CC/P = agent
contract, CS/HG/T = craft, KV/PP = procedures, QC = QA code, ST = story, E2/E3 = knowledge-base later thirds).

- Defect classes are from the 12-11 defect ledger: A identity, B small faces, C seams, D strays and ghosts, E handled
  objects, F camera, G static or deforming motion, H action beats, I dialogue and voice, J sound, K edit, L visibly
  AI, M story, N technical, O burned text. b1-b8 are the top-8 blockers.
- "Ours" is gravitone at `19c89737` or the registry.
- The verdict is the lander's: **held** (a voice added to a held row), **lead**, **spec** (a gravitone builder spec
  below), **covered**, **currency**, **not ours**.
- Rows marked **v** were checked by hand at the cited place; the rest passed the mechanical check or carry no number
  (see above).

### b8 / D: strays, doubles, ghosts

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 1 | Count faces on 9 frames of the kept window against the declared cast (det ≥ 0.6, height ≥ 4 %); ≥ 2 frames over budget fails; crowds exempt; a reviewer pass cannot override [QC-001, ekb-1 S1, ccprod-2 P116] | `video_q2_builder.py:138, 773-822` **v** | D, A | no count on takes; ruler MTCNN `keep_all` can count | spec S1 (row 4) |
| 2 | A redo for an extra face changes the start frame; never the same request [QC-002/003, K039-K040] | `q2_auto_redo.py:59-116`; `post_generation_qa_runner.py:125-141` | D | `refuse-the-fix-that-cannot-help` | covered |
| 3 | Sheet-leak detector: template match of every identity sheet sent against frames at 2 fps, leak at ≥ 0.55 twice running; remedy, send the front-face panel crop [QC-004/005] | `h3_reference_sheet_guard.py:32-43, 177-205` | D | ghost removed by sampler (LoRA 0.6, er_sde) | lead (our ghost is translucent, theirs a layout copy) |
| 4 | An off-frame hand with no owner is an extra person, not a hand artefact [QC-006] | `gemini_review_passes.py:213-216` | D | operator sheet | spec S6 (row 17) |
| 5 | An absent character's face card is pasted onto the speaker; send only the faces in frame [ekb-2 row 2, K075, QC-017] | EKB K075; `nalu_prompt_rules.py:227-231` | A, D | one cast per production | lead (12-10 untriaged 19, now triaged) |
| 6 | Presence changes (exit, death, transformation) apply from the next shot; someone unpositioned needs an entrance action [ST-108, ST-119, K056] | SF:91, 96; AG:152 | D, M | no transformations; Front Row Job strays | lead (no multi-person seam) |
| 7 | Never two people in frame while one speaks on this model: it pans to the speaker and ghosts the listener [ST-156, P119/P121] | WC:454-456 | D, I | anime two-voice keeps listener lips closed | covered (sibling rule, two-voice route) |
| 8 | Entity counts reconciled before generation: declared count vs bound references vs prompt mentions [QC-007] | `entity_instance_count_gate.py:1-16` | D | none | lead |

### b1 / A, B: identity across cuts

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 9 | Identity is relative to the cast: wrong only when confidently closer to another cast member (margin ≥ 0.05, other ≥ 0.45, own < 0.45); lesser cases are a casting problem a redo cannot fix [QC-010, ekb-2 row 3 K084, ekb-1 C10] | `video_q2_builder.py:626, 661-719` **v** | A, b1 | ruler embeds `boxes[0]` against one card | spec S1 (row 4) |
| 10 | Identity admission bands 0.45 / 0.30 with a human between; unembeddable = fail [QC-011, K154] | `character_identity_admission_gate.py:132-215` | A | real-film scale | covered (`identity-ruler-calibration`) |
| 11 | Cast distinctness before shots: pairwise card cosine ≥ 0.38 (0.32 same sex and age) regenerates the minor card with a facial-structure contrast [QC-012, R148, P45] | `character_distinctness.py:50-61` | A, b5 | one cast core per production | lead (row 14) |
| 12 | Only the original or a lossless crop may be an identity reference; a generated derivative never [QC-014, K142] | `original_identity_authority.py:1-27` | A | styled sheets are derivatives used as refs | lead (slow-drift cause candidate, unmeasured) |
| 13 | Far-to-close re-anchor: after a wide, the next face shot re-declares identity (cosine 0.04/0.01 → 0.49/0.52) [runbook-2 C6, ST-168] | RB (runbook-2 C6); AG:78 | A, B | 12-10 held row 2 face floor | currency for 12-10 row 2 |
| 14 | Identity refresh of a locked image only if cos(new, old) ≥ 0.70 [runbook-2 C8, QC-016] | `identity_refresh.py:58-68` | A, L | no refresh path | lead |
| 15 | Keyframe face repair by landmark-aligned blend of the locked plate, inner oval only [QC-015] | `repair_keyframe_identity_by_plate.py:1-10` | A | boards redrawn whole | lead (CPU test on a drifted board) |
| 16 | Wardrobe itemised per named human; peers never one signature [QC-018, K-wardrobe] | `wardrobe_identity_contract.py:15-44` | A | outfit block held 18/18 | covered (practice) |
| 17 | Age lock with words and one turnaround image [ST-50] | WR:33 | A | siblings | covered |
| 18 | Skin-sheen drift +2 % specular or Laplacian 1.8x; skip when framing differs [QC-020] | `tail_frame_normalize.py:481-520` | L, A | none | lead (12-10 lead 5 family) |

### b2 / G, L: static or deforming motion

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 19 | Words that ask for stillness ("hold", "settle", "steady stance", "slow push") in motion text make the shot static [ekb-1 C2 K065c, ST-46, KV hold words] | EKB K065; WR:25 | G, b2 | gravitone LESSONS:34 (same finding, independent) | lead (row 11) |
| 20 | A start keyframe is the entry state, never the completion; ban keep/continue/hold in still text; six state-delta dimensions [runbook-1 C1, ekb-3 row 4 K169, ST-48, QC-158, KV-21] | `keyframe_entry_state_gate.py:2, 19-20` **v**; EKB 1688-1691 **v**; WR:29; RB:662, 701 | C, G, H | Unlatched director prompts mid-action (K01-K04) | **held** (row 3) |
| 21 | Static hold: motion < 1.5 for > 2.0 s rejected; freeze < 0.15 for ≥ 1.5 s [QC-031, runbook-1 C8] | `post_generation_qa_runner.py:413-415, 553-564` | G | freezedetect at cuts only | lead |
| 22 | Split a static cut over 4 s with a silent neighbour's unused frames or a punch-in, only at line boundaries [QC-032] | `final_fix_round.py:354-359` | G | retake or accept | lead |
| 23 | Acting monotony: one stock gesture across shots or speakers is a review class; business never repeats within 4 beats [QC-033, ST-166] | `gemini_review_passes.py` ~:318; WC:550-560 | G, L | none | spec S6 (row 17) |
| 24 | Ambient life graded A/B/C; the model moves only what the text names, so crowds froze while the lead moved [ST-49] | WR:31 | G, L, D | none | lead |
| 25 | Derived clips (stabilised, upscaled, pushed) whose fine detail falls under 0.85 of the raw are discarded; a crop-zoom repair goes waxy [runbook-2 C9, QC-035, ccprod-2] | `processing_artifact_check.py:36-51` | L | x2 upscale and 1-4 % retime unmeasured; defect ledger L | lead (row 12) |
| 26 | The source reversed its own motion quotas (LOCKED share caps); dialogue went locked by default [QC-038] | `static_design_gate.py:1-46` | G, F | n/a | not ours (recorded negative) |
| 27 | Post-generation scope: never remake for gesture or motion energy, only for integrity and plot [QC-030, K130] | `post_generation_qa_scope_gate.py:18-43` | G | our verdicts are about motion | not ours (cost stance) |

### b3 / H, E: action beats and handled objects

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 28 | The model settles after the first contact; motion sits in the first 2.5-3 s; an exchange is one 4 s call already moving on frame 0 [QC-050, ST-95] | `h3_scene_chunk.py:851-872` **v**; SF:69 | C, H, b3 | seven-cut arm A ease-in seams | lead (row 9) |
| 29 | One timed ≤ 15 s take of 2-4 beats beat a chain of 4 s exchanges and an 8 s hard-cut version [QC-051, ekb-3 row 2] | `h3_scene_chunk.py:1042-1080` (A/B data outside tree) | C, H | seven-cut arm B 5-6 of 6 cut times | lead (row 9) |
| 30 | A fight passes at ASL ≤ 2.2 s with ≥ 15 % under 1 s over ≥ 3 rounds; unreachable without declaring sub-cuts inside one generation; retime banned [procedures row 1, QC-054, KVD:741-757] | `fight_cut_plan_gate.py:8-20, 427` **v** | H, K | seven-cut arm A ASL 2.14, 0 % under 1 s | lead (row 9) |
| 31 | People-only stillness: every fighter < 0.12 body-heights/s for > 1.0 s fails; no pose backend = not measured [QC-040] | `combat_execution_check.py:32-34` **v**; test `:18-27` **v** | H, b3 | held spans on whole-frame MAE | lead (row 10) |
| 32 | Fight design at writing: no locked camera, no line inside a combat shot, combat ≥ 50 % of the scene, silent run ≥ 4 s, never both faces to the lens [K172-K173, QC-044/045] | EKB 1720-1731 **v** | H | film-craft memory | lead (with row 9) |
| 33 | Combat compiler: one move and one contact per shot, contact ≤ 0.4 s, segment ends in motion [QC-046/047/049] | `combat_unit_compiler.py:1-70` | H | `performance-direction` one action per cut | covered in part |
| 34 | Exchange beats carry attacker, authored answer, visible force and a new position; initiative changes hands [QC-055, ekb-3 row 1 K167-K176] | `combat_exchange_gate.py:1-55` | H | none | lead (fight ladder, row 9) |
| 35 | Hero prop card: a held object used in ≥ 2 shots gets one locked people-free product card as a reference [QC-043] | `hero_props.py:1-18` | E, b3 | handled objects in words; remedies "not tried" (LESSONS:52) | lead (row 22) |
| 36 | Naming a prop draws it; a prop named in a line must be staged and held by a stated hand [runbook-2 C3, ST-116] | RB (C3); SF:93 | E | gravitone LESSONS:61 (air guitar drew a guitar) | lead (two voices, boundary only) |
| 37 | Make the invisible visible: a force is drawn through the medium it disturbs [ST-47, ST-52] | WR:28, 35 | H | mage-water dropped 12-02 | lead (no use today) |
| 38 | Write around what the model cannot perform (fights become results) [ST-135] | WC:146-147 | H | conflicts with row 30 inside the source | contested in source |

### b4 / C, F: seams, camera, screen direction

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 39 | A room requirement in a close shot pulls the frame wide; close shots require no room elements, medium ≤ 2, wides all [craft T2] | HG:186-188 **v** | C, F, A | `draw.ts:44` GUARDS "same camera" on every plate keyframe; `production-shots.py:24` **v** | **held** (row 2) |
| 40 | A location reference never carries another character's face (that made one speaker morph into another) [QC-067] | `scene_location_lock.py:1-33` | C, A | plates are empty rooms by construction | covered (guard recorded in spec S2) |
| 41 | Scene-level keyframe read before video: same place, cast, props, axis; repair from the best frame [QC-066, K178-K179] | `storyboard_review.py:1-40, 77-88` | C, M | `eye.ts` per keyframe only | lead (row 20) |
| 42 | Push-in on a locked unit: largest-face width over 9 frames, > 50 % monotone growth fails; it rendered a big push as a dissolve with a translucent double [QC-062, CP-3, ccprod-2] | `push_in_compensation.py:41-46` **v**; `video_q2_builder.py:1085-1122` | F, D | LESSONS:72 "periodic zoom"; none measured | spec (row 8) |
| 43 | Camera wobble on the set with people masked; locked-off classification numbers [QC-060/061, R146] | `h3_camera_wobble.py:54-83` | F | 12-10 held row 1 | currency for 12-10 row 1 |
| 44 | Gaze words ("turns to the window", "eyes fixed on") make the model pan to reveal it and lose the speaker; eyeline written just off the lens [ccprod-2 :328, ST-157/158, HG-38, T1] | WC:474-481; CCP:328 | F, b4 | our-bugs F | lead (lint, spec S7) |
| 45 | Every adjacent pair names its join: sound bridge, action match, direction match, prop, spatial logic or cause-effect [ST-203] | AF:300-309 | C, K | `boundary-transition-class` covers parts | lead (row 21) |
| 46 | Cut on action: a continuing exchange opens a frame before the previous unit's freeze, on a second camera, same side of the line [QC-053, ST-106] | `h3_scene_chunk.py:737-760`; SF:89 | C, H | hard cuts between independent shots | lead |
| 47 | Internal cuts: scene-change score 10 (cuts scored 13-22, motion < 8); planned cut times come from the prompt because similar framings evade the detector [QC-069, ekb-3 row 7] | `h3_internal_cut_trim.py:1-49`; `combat_density_check.py:38-42` | C, K | seven-cut measure: 5 of 11 detected cuts were flashes | currency for our replica measure |
| 48 | Tail as next start frame, rejected on wrong cast [QC-068] | `tail_cast_check.py:1-15` | C | chained H3 dropped 11-19 | not ours (operator decision on record) |
| 49 | Master: a multi-person scene opens on a medium-wide with every positioned face, against "no establishing shots" elsewhere in the source [ST-118, ST-155] | SF:95; WC:450-453 | M, C | `scene-grammar-progression` establishing contract | contested in source |

### b5 / I: multi-character dialogue and voice

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 50 | Co-present speakers' reference F0 medians ≥ 40 Hz apart; emotion lines ≥ 6 dB over calm [QC-080, ekb-1 C6, ekb-3 row 5, K135] | `voice_cast_gate.py:1-58` | I, b5 | designed voices; no F0 check | lead (row 14; 12-10 untriaged 11-12, now triaged) |
| 51 | Voice-describing delivery words re-cast the voice; only the manner of speaking is written [ekb-2 row 1 K069, ST-181] | EKB K069; AG:218 | I | no caller passes direction (`comfyH3Ref.ts:37`) | lead (12-10 untriaged 10, now triaged) |
| 52 | The model numbers image, speaker and audio refs independently; never rely on ordinal coincidence; an off-screen speaker must be marked off-screen or it lip-syncs whoever is visible [QC-083/084] | `h3_crossmodal_speaker_gate.py:1-17`; `voice_speaker_consistency.py:1-27` | I, b5 | two-voice binding solved for 2 | lead (row 15) |
| 53 | Per-line chunk QA: ASR words split by planned line windows, each line's F0 against its speaker [QC-085] | `scene_chunk_qa.py:1-30, 93-102` | I, b5 | none | lead (row 15) |
| 54 | A speaking clip is sized to its line plus 0.5-1.0 s; surplus fills with gibberish; line length = speech + 1.5 s with room before the last frame [CP-2, runbook-2 C5] | CCP (CP-2); RB:862-863 **v**, 1458 **v** | I, K | fixed 124 frames (`comfyH3Ref.ts:58`) | lead (row 7) |
| 55 | Quoting line words or a speech rate in the prompt burns captions or gets spoken; all-caps labels and inner-state rows are spoken [CP-4 12/14 vs 3/8, CP-5, ST-128/129] | CCP (CP-4/5); SF:76-77 | O, I | H3 dialogue on a pre-timed track | currency for 12-10 leads 2-3 (row 13) |
| 56 | A caption-contaminated first frame makes the model burn text (about 16 renders against 0 after a clean re-render) [runbook-2 C1, QC-143] | RB (C1); `burn_clean_start_frame.py:1-36` | O | no burns on our cuts | currency (row 13) |
| 57 | ASR is not speech evidence when no_speech ≥ 0.5 or logprob ≤ −1.0; a whole-cut readback catches added or dropped lines [QC-087, ekb-3 row 6 K136/K141] | `post_generation_qa_runner.py:766-820` | I, J | faster-whisper large-v3 on disk (`yue2/score.py:32`) **v** | lead (row 16) |
| 58 | Silent units murmur (13 of about 150); VAD at 0.35, mute with ramps unless speech > 60 % [QC-088] | `silent_unit_stray_speech.py:129-144` | I, J | none | currency for 12-10 lead 3 |
| 59 | Voice gender from field, table, id, then F0; never recast on F0 alone [QC-082] | `voice_gender.py:30-66` | I | voices designed from images | lead |
| 60 | A reference read at full emotion, against our neutral design read [ccprod-2] | CCP 304-606 | I | `freeze-the-design-into-a-reference.md:64-70` | contested (recorded, not scored) |
| 61 | Cut to the listener at an information change; ≥ 1 in-frame listener reaction per exchange [CP-9, ST-120] | CCP; SF:98 | I, M | none | lead |

### b6 / M: story and staging that read

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 62 | Comedy played straight: nobody in frame knows it is funny; petty stakes with full melodrama; deadpan against hysteria; escalation by ever more specific evidence; the laugh lands on a listener's silent reaction [ST-161, HG-26/27] | WC:512-517 **v** | M, b6 | `creativity-template-mechanisms` register step; no "played straight" | lead (row 1) |
| 63 | A fiction beat counts only when the outside situation changes (irreversible act, power or relationship shift, new physical fact, gain or loss, forced choice); seeing, realising and explaining count through what they cause [ST-07/08/16/19/20, ST-67] | V2:40-57; V3:39-57; CAN:237-253 | M, b6 | `but-therefore-beat-linking` tests links, not beats | lead (row 18) |
| 64 | A self-counted density gate passed at 11 events/min and still read slow (Goodhart) [ST-02] | V2:15-17 | M | producer-facts-observed node | covered (incident is practice evidence) |
| 65 | Muted recount: a fresh viewer, picture only, says who is who, what each wants, what is at stake, what changed; stakes written as visible evidence per scene [ST-28/29/82/101, CC-114/115, CS-18] | AUD:14-26; SF:44, 84, 86 | M, b6 | the Halvorn blind read is this check at the clay stage | lead (row 19) |
| 66 | Silent procedure inserts nobody could read (4 of 9 opening units); silent units only for a glance-readable beat [ST-100, CC-110/112] | SF:83 | M, K | Halvorn misread | lead |
| 67 | Opening: who, where and stakes visible in ~10 s, with everyone named in frame; zero defects in the first 10 s and last 5 s [ST-101, QC-129, ekb-1 C5 K039] | SF:84; `defect_tolerance_gate.py:43-47` | M, K | intro/outro verdicts r20-r23 | spec S6 (row 17) |
| 68 | Simulated audience, three viewings and eight dimensions, back-tested on a known-bad cut [ST-27..36, QC-108] | AUD:3-52 | M | agents misjudged "is it alive" (LESSONS:66) | lead (row 23; 12-10 untriaged 20, now triaged) |
| 69 | Net new information: never prove again what the audience knows; one object > 15 % of runtime is a veto [ST-31, ST-41] | AUD:32; WR:18 | M, K | none | lead |
| 70 | Viewer symptom to directing fix: "dizzy" means back to 5-7 s shots and 2-3 shots per space; "can't follow" means evidence inserts [ST-184, ST-187] | AF:131-136, 159 | M, K | no channel metrics | lead (contradicts ASL ≤ 2.2 s for fights and DP2 inside the source) |
| 71 | The outside diagnosis "the ceiling is the picture, the weak board is the drama" [ST-209] | AF:583-596 | M, L | our operator's 11-17 "generic and blunt" with "cut timing and camera work solid" | lead (practice corroboration for ranking b6, not a rule) |
| 72 | Story, directing script and generation contract are three layers; directing adds no facts [ST-14, ST-76] | V3:15-23; CAN:421-435 | M | `engine-tone-separation` | covered |
| 73 | Scene card: goal, obstacle, cost, turn, result shot [ST-84, CC-94] | SF:46; WC:403-405 | M | none | lead (with row 18) |

### b7 / K, J: edit and sound bed

| id | Rule | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 74 | Dialogue sound leads its picture by 0.15 s (clamped 0.1-0.2) at speaker changes; each line window more than 1 LU from the median line is levelled to it (E27 8.9 → 1.3 LU) [runbook-2 C2, ccprod-2 L-cut, PP-22] | RB:1365-1387 **v** | J, K, b7 | `cut.mts` cuts sound with picture, gain by hand **v** | spec S4 (row 5) |
| 75 | Shot guard: an in/out point leaving a visible shot under 1.2 s is extended; an out point mid-motion moves to before the motion [runbook-2 C4] | RB:1295-1321 **v** | K, C | `cut.mts` none; `assemble.mts` keeps the head **v** | spec S5 (row 6) |
| 76 | Peak in-point: a silent reaction is cut 1.5-2.5 s around its motion peak (peak at 0.65 of the window, ≥ median + 1.0 and ≥ 1.8x) [craft T3, ST-164] | CS:426; `performance_cut.py:612-627` | K, G | `assemble.mts:60` in = 0 | spec S5 (row 6) |
| 77 | Dialogue tail: a line ending within 80 ms of the cut is likely clipped; < 250 ms is no pause [QC-120, K037-K038] | `nalu_qa_defect_checklist.py:178-179` | K, J | none | lead (spec S5 add-on) |
| 78 | Music runs under 8 s are stubs; an edge with < 0.3 s fade near a cut is abrupt; stem audible (mean ≥ −35 dB) [QC-121/122] | `nalu_qa_defect_checklist.py:184-187`; `bgm_authenticity_gate.py:128-130` | J | operator: "no background music" (jump) | lead |
| 79 | No retime: periodic duplicate frames are the fingerprint of slowing to fill [procedures row 3, QC-123] | POST:340-342 **v**; `frame_cadence_audit.py:93-130` | K, L | gravitone LESSONS:34 slow-to-fill; `assemble.mts` slows short clips **v** | contested (recorded; cadence check measures it) |
| 80 | One whole-episode music bed with continuity at −90 dB / 1 s / 12 dB [ccprod-2, procedures row 5] | POST; `pipeline` joins | J | `music-spotting-against-picture` spots cues | contested (recorded, not scored) |
| 81 | Every cut names its reason from a closed list; "for the ASL" is not a reason [procedures row 2, QC-127] | POST:332-334 **v**; `cut_motivation_gate.py:1-30` | K | beat-grid plans | lead |
| 82 | Near-duplicate shots across a cut (aHash, ≤ 15 %) [QC-130] | `cross_shot_ahash_gate.py:1-51` | K | outro cycle ran twice (LESSONS:23) | lead |
| 83 | Blank only when luma is extreme and flat; a luma-only rule flagged 80 s of textured night [QC-124] | `final_cut_shot_plan_parity.py:202, 322` | K, N | blackdetect `pix_th=0.06` (luma only) | currency (12-10 untriaged 15, now triaged) |
| 84 | Cut-vs-plan parity: scene-change cut count vs shot table drift > 20 %, stretched segments [ekb-1 C11, QC-125] | `final_cut_shot_plan_parity.py:166-202` | K, M | `plan.json` boundaries | lead |

### Process, cost and not ours (grouped)

| ids | What | Verdict |
|---|---|---|
| CC-01..CC-03, P03, R01, E2-02/03, E3-02, KV-02, QC-170..QC-177, ST-62, ST-183, ST-213 and kin | billing, credit reconciliation, unattended release, seat topology, provider plumbing, platform packaging | not ours (local GPU, no paid calls, operator verdicts) |
| QC-142..QC-149, CP-6, ccprod-2 bounded loops, ST-145, ST-61 | retries change inputs, never words; one paid retry per unit; bounded revise rounds; immutables on a retry | covered (`refuse-the-fix-that-cannot-help`, `defect-class-to-remedy-map`); "quality never asks the owner" is not ours |
| QC-109, ST-78, ST-150, P1/P2 | a gate may not consume the producer's own claim; "watched" was an exit code | covered (`unmeasured-is-not-pass`, `gate-record-outlives-the-media`) |
| K001-K067 ops rows, R1 ops, runbook-2 ops, AF ops, AG ops | deploy, locks, money, queues | not ours |
| ST-111, ST-110, ST-92, QC-152..QC-156 | the source's layout code, text parser, provider limits, period locks, 9:16 checks | not ours |
| 12-10 untriaged 16, 18, 21 | episode shot-size floors (sample data absent), first frame dominates acting, fight cut per 4 s | 16 lead (no data); 18 into row 3; 21 into row 9 |

Catalogue totals per scope (miner tallies): ekb-1 104, ekb-2 67, ekb-3 73, runbook-1 135, runbook-2 181, ccprod-1 135,
ccprod-2 199, craft 199, procedures 167, qa-code 169, story 213. That is 1,642 lines, of which roughly 470 are
covered, 560 not ours and the rest leads or cross-references. The rows above merge every lead, test and adopt line;
covered and not-ours lines are grouped.

## Triage (lander re-score; bar +3, G/R/C)

The score is gain minus risk; R 0 means the lander opened the cited lines. Scored under Phase 5 unless marked.

| # | Claim | Miner | Lander | Outcome |
|---|---|---|---|---|
| 1 | Comedy played straight (catalogue 62) | +2 (+3 if operator picks count) | G 2 (new register rule in `creativity-template-mechanisms`, outside the top 15) +1 convergence (operator 11-17: "comedy through over-seriousness and over-dramatization"; "over-seriousness about trivial stakes" among the patterns that work) − R 1 (prose, no outcome in the source; our one finished comic cut, jump coverage 12-02, was written with no comic voices and judged "not funny, lacks forcing emotions/story over the edge": the melodrama half is supported, deadpan alone is not) = **+2** | lead. The operator's picks are a direction at the concept stage, not a finished-cut outcome |
| 2 | A room picture owns the view, so room requirements scale with shot size (catalogue 39) | +2 | G 1 (boundary on the held draft "a reference cannot be granted less than it shows") +1 (gravitone `production-shots.py:24` and the 11-21 log, both already counted on the held row) − R 0 = **+2** as a row | **held**: voice added to `shift-replica-icfs-shot-reference-subset` (its K3 and K4 close shots already carry no plate). Builder spec S2 |
| 3 | Start keyframe = entry state, never completion (catalogue 20) | +1 (runbook-1), convergence (ekb-3) | voice on the held row; the row's +3 stands | **held**: voice added to `shift-replica-fpte-start-frame-before`, sealed, awaiting the pick; nothing re-run |
| 4 | Face count against the declared cast; identity relative to the cast (1, 9) | +2 / +1 | G 2 (b8, b1) +1 (our ledger: a count tried, missed a translucent ghost, a boundary) − R 1 (photoreal cosine bands, untested on our stylised casts) = **+2** | lead; spec S1 |
| 5 | Dialogue sound lead 0.15 s and line levelling to the median (74) | +1 | G 2 (no J- or L-cut in `knowledge/`) +0 − R 0 (E27 numbers read, not recomputable) = **+2** | lead; spec S4 |
| 6 | Minimum shot 1.2 s, no out-point mid-motion; peak in-point (75, 76) | +1 | G 1 − R 0 = **+1** | lead; spec S5 |
| 7 | Line-sized speaking clips; speech + 1.5 s with room before the last frame (54) | +1 / 0 | G 1 − R 0 = **+1** | lead; live only when the ref-audio route sizes clips |
| 8 | A push-in number per take (42) | +1 | G 1 − R 0 = **+1** | lead; third number in the 12-10 camera spec |
| 9 | The model settles after the first contact; a fight is one timed take cut into phased sub-cuts (28-30, 32, 34) | +1 / +2 | G 3 (b3 and b4) +1 (our seven-cut arm B) − R 2 (A/B data outside the tree; their cloud model at default steps, ours local turbo; route pick owed) = **+2** | lead, behind the seven-cut verdict. GPU proposals (ekb-3 P-1 and procedures step 1, about 17-20 min) fold into that route; procedures step 0 (CPU re-edit of B-s1 and B-s2 into sub-cuts) belongs with the composite take-mix arm after the verdict. No new row |
| 10 | People-only stillness window for fights (31) | +1 | G 2 +1 − R 2 (0.12 s margin; docstring contradicts table; pose weights not on disk) = **+1** | lead. A pose download is the operator's call; a box-centre fallback runs on disk |
| 11 | Stillness words in motion text make the shot static (19) | +2 | G 1 (boundary) +1 (gravitone LESSONS:34) − R 0 = **+2** | lead (lint spec S3) |
| 12 | A derived clip under 0.85 of the raw detail is discarded; crop-zoom repair goes waxy (25) | +2 | G 1 +1 (defect ledger L) − R 1 (our seam unlocated) = **+1** | lead |
| 13 | Quoted words, rate numbers, caption-contaminated start frames burn text (55, 56) | currency | currency | currency for 12-10 leads 2-3 |
| 14 | Cast distinctness: look-alike pairs, F0 ≥ 40 Hz, voice distance (11, 50) | +1 | G 1 − R 0 = **+1** | lead (no 3-5 cast production; seam `pickCast`) |
| 15 | Bind each line through the character id; mark an off-screen speaker off-screen (52, 53) | lead | G 1 − R 0 = **+1** | lead (with row 14) |
| 16 | Whole-cut speech readback with a confidence filter (57) | test | G 1 − R 0 = **+1** | lead; miner error struck (recogniser on disk) |
| 17 | Review classes and a zero-defect band (4, 23, 67) | adopt | G 1 − R 0 = **+1** | lead; spec S6 (page practice, not built here: nothing landed to apply) |
| 18 | A fiction beat is an outside change (63, 73) | +1 | G 2 − R 1 = **+1** | lead (no fiction home: a new subject would be a direction) |
| 19 | Muted four-question recount (65) | +1 | G 1 +1 (Halvorn blind read) − R 1 = **+1** | lead |
| 20 | Scene-level keyframe read before video (41) | +2 | G 2 − R 1 (different scope from our eye; no measure) = **+1** | lead |
| 21 | Every join names its connection (45) | 0 | 0 | lead |
| 22 | Hero prop card (35) | +1 | G 2 − R 1 = **+1** | lead; GPU only with a production that hands a prop |
| 23 | Model viewer score (68) | −1 | −1 | lead |
| 24 | Retries change inputs; a gate never consumes its producer's claim | covered | covered | covered |
| 25 | Contested: no retime against slow-to-fill (79); whole-episode bed against spotting (80); reference read at full emotion against neutral (60); master shot against no establishing (49) | recorded | not scored | recorded so neither half lands alone |

Counts: 0 accepted, 0 declined, 2 held (voices added to existing rows; no new row), 19 leads (rows 1, 4-12, 14-23),
2 currency (row 13 and the camera currency in catalogue 43), 2 covered (rows 24 and the grouped covered lines).
`fp=0`: no miner proposed an accept.

## Apply list (gravitone builder specs, top-8 blockers first; nothing edited here)

**S1, b8 / b1: faces per take in the take ledger.**
- **Where:** `pipeline/production-shots.py:161-174`, the `rec` written after `run()`. Optional job key `"cast"`, the
  declared on-screen ids.
- **Smallest change:**
  1. Sample 9 frames of the kept window.
  2. Run the ruler's MTCNN (`pipeline/vlm-probe/identity.py:113-114`, already `keep_all`) and keep every box with
     prob ≥ 0.9 and height ≥ 4 % of the frame, not only `boxes[0]` (`:201`).
  3. Embed each face against every cast core.
  4. Write `faces: {perFrame, overBudgetFrames, wrongFace: [{char, closest, medianMargin}]}`, using the ruler's own
     rungs, not the source's 0.45.
  5. It is a number, never a verdict.
- **Before:** nothing.
- **After, measured on the Front Row Job takes whose verdict names strays wearing the leads' coats:**
  - target: every named stray take has `overBudgetFrames ≥ 2` or a wrongFace row;
  - floor: no kept take flagged;
  - falsifier: a named stray at 0 frames over budget means the count misses our stray shape, and the seam stops at the
    number.

**S2, b1 / b4: close keyframes do not inherit the room's camera.**
- **Where:** `lib/production/draw.ts:43-45`. GUARDS asks for "same camera" whenever a plate is sent. The plate is
  chosen at `:255`.
- **Smallest change:** a `GUARDS_CLOSE` used when the shot size is MCU or tighter. It keeps the light and palette,
  names at most two room elements behind the face, and drops "same camera" (or sends no plate).
- **Before/after:** none until a production draws a close keyframe on a plate (Unlatched K00-K05 are all wide full
  body).
- **Decided by:** the held reference-subset replica's pick.

**S3, b2: stillness-word lint.**
- **Where:** `pipeline/production-shots.py` job load, and `pipeline/music-clip/clips-h3.py`.
- **Smallest change:** warn on hold, settle, steady, keep still and slow push in motion text.
- **Measure:** count the warned shots in the next production against the operator's "static" notes.

**S4, b7: dialogue lead and levelling.**
- **Where:** `pipeline/trailer/cut.mts:32` (Scene) and `:63-80`.
- **Smallest change:**
  - an optional `audioLead` per scene: the incoming line's audio starts that much before its picture cut, clamped
    0.1-0.2 s;
  - a `--level` pass that measures each line window (BS.1770) and gains any window more than 1 LU from the median line
    back to it.
- **Before/after:** on the dub-round cut, the range between the loudest and quietest line windows, and the largest
  adjacent jump, before and after.

**S5, b7 / b4: shot guard and peak in-point.**
- **Where:** `pipeline/trailer/cut.mts` `--dry` and `pipeline/music-clip/assemble.mts:58-60`, where `in` defaults to 0
  and the head is kept.
- **Smallest change:** in dry mode, print any shot under 1.2 s and any out-point inside a motion run (frame-difference
  above the clip's median). For silent reaction shots, offer the window of 1.5-2.5 s around the motion peak.
- **Measure:** flags on Count Us All and the seven-cut arm A edit, against the operator's lag and jump notes.

**S6, all: countable checks on our review pages.** A registry-side practice. It is not built here, because nothing
landed that it would apply.
- **Where:** `.claude/skills/shift/references/replication.md`, at the page section.
- **What:** define the off-frame hand, acting monotony, mouth with no line, stage directions read aloud and the opening
  and ending hooks. Show the first 10 s and the last 5 s first.
- **Measure:** the share of the next two pages' operator notes that fall into a named class.

**S7, b4: gaze-word lint.**
- **Where:** `lib/production/draw.ts:254-257` state text and the take prompt.
- **What:** flag "turns to look at", "eyes fixed on" and "looks at the window" inside speaking shots.

**Camera numbers (12-10 spec 2), push-in added.** In the same `rec`, add the largest-face width growth across 9
frames: monotone and > 50 % is a push. It reads the same frames as S1.

**b5:** no seam today. Rows 14 and 15 return with a 3-5 character scene. The cheapest piece then is to mark an
off-screen speaker off-screen in the prompt.

**b6:** story rows 1, 18 and 19 are craft for the writer seat (`replication.md` scene text, scout outlines). They are
leads until a verdict moves one.

## Leads (return conditions)

| # | Lead | Return when |
|---|---|---|
| 1 | Comedy played straight | the jump-coverage keep-developing round is written with the full-melodrama register and gets an operator verdict on funniness; or a second external voice with a finished comic cut |
| 4 | Face count and cast-relative identity | spec S1's numbers against the Front Row Job verdict |
| 5 | Dialogue lead and levelling | spec S4 on a dub-round cut; or a second voice with numbers |
| 6-8 | Shot guard, line-sized clips, push-in number | specs S5, camera numbers; line sizing when the ref-audio route sizes clips |
| 9-10 | Settle after contact, phased sub-cuts, people-still window | the operator's seven-cut route verdict |
| 11-12 | Stillness words, derived-clip detail | the next production's static notes (S3); an upscale or crop repair in a cut |
| 14-16 | Cast distinctness, binding by id, speech readback | a 3-5 character dialogue scene is planned |
| 17, 19, 21 | Review classes, muted recount, join names | the next two original-scene replica pages |
| 18, 20, 22, 23 | Fiction beat, scene keyframe read, prop card, model viewer | a fiction production with an operator story verdict; a handled prop; a model viewer checked against operator verdicts |

## Not read

- 1,105 per-episode scripts. Three were sampled by the qa-code seat; their pattern is a typed false-positive
  admission bound to the media hash, with the original fail kept.
- `agent_factory/` code, `qingshan_engine/`, `workflow/` and `deploy/`.
- The lab folders the docstrings cite, which sit outside the tree, so no calibration in them can be recomputed.
- Bodies of `h3_scene_chunk.py` past the constants and the coverage, exchange and long-take sections.
