---
source: "github:ChrisChen667788/wind-comic @ 2de49e47"
kind: practitioner-codebase
url: https://github.com/ChrisChen667788/wind-comic
title: "wind-comic: the quality loop, audits, segment retake and health report, and a grep slice of its changelog for every retake, audit, consistency, identity, subtitle and lip-sync entry"
author: "ChrisChen667788"
licence: MIT
words: 10960
extracted: 174
accepted: 1
declined: 0
leads: 19
already_covered: 73
not_ours: 42
untriaged: 1480
currency: 13
dispatched: 0
applied: 1
shipped: 0
held: 1
fetches: 0
run_id: qa-audit-and-segment-retake
siblings: 1
rescan_when: "the owner publishes a film made by the pipeline with its seam or QC numbers, or runs the segment retake against a paid engine; arm A8 of shift-replica-jdmv-unlatched-storms-method gets its verdict; gravitone wires an automatic video retake; or 8 weeks elapse (2027-02-06)"
---

# ChrisChen667788/wind-comic, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `qa-audit-and-segment-retake`, two scoped rows of one repository, so **one
voice**: `gh-ChrisChen667788-wind-comic--quality` and `gh-ChrisChen667788-wind-comic--versions`. The repository is
a multi-agent text-to-short-drama web app over hosted engines. Its code comments are candid incident records: each
fix names the version, the symptom and how it was found.

- **Quality scope:** the README sections on the quality loop, audits, segment retake and health report, the docs on
  them, and about 4,600 lines of the code they cite, read whole.
- **Versions scope:** a 1.1 MB changelog (`VERSIONS.md`, 2,895 lines). 489 lines match the scope terms; they were
  read at clause level, and ten entries were read whole.

**No film made by this pipeline is published.** Its two recorded real runs of one brief both failed acceptance, and
both still showed "complete". In run A the pipeline fell back to a four-shot template of 16.7 s. In run B it
assembled 59.006 s of stock footage with no voice (`VERSIONS.md:238`). The segment retake was verified against a
mock engine only (`VERSIONS.md:253`). So no rule here carries practice evidence. The code, its tests and its
incident notes are the evidence. The sibling note [[2026-12-12-kewang0622-ai-film]] is the cluster's other voice.

**Boundary finding (both scopes).** Every automatic picture gate in the repository reads a still:
- The "finished-film QC" that feeds its publish gate scores the latest storyboard images, not frames of the film
  (`app/api/projects/[id]/vision-audit/run/route.ts:49-51`).
- The lip-sync self-heal loop re-renders video, then re-scores those images and an alignment computed from a
  planned viseme track. Its own panel calls that score "stable across re-renders"
  (`components/project/lipsync-batch-panel.tsx:40`, `VERSIONS.md:2766`), so the loop's score cannot move.
- The segment retake is checked to the frame for duration, pitch and the PSNR of the kept parts, and never at its
  joins.

The repository is careful about everything a script can count and blind to motion at speed and to seams. That
matches our own record: an agent judging "alive" from strips got it wrong (gravitone
`.claude/skills/music-clip/LESSONS.md:66`).

**Outcome.**
- **Landed (+3), as the second voice of the new technique `join-measured-against-its-parts`** in video-assembly.
  This repository's half has four parts:
  - the stream-copy join that declared the first segment's 48 kHz for a 44.1 kHz patch, so 880 Hz played at about
    960 Hz and the 8.000 s shot came out 8.086 s (`VERSIONS.md:278`, `services/segment-retake.service.ts:9-31`);
  - the frame-rate filter that pads a short patch with its last frame (`services/segment-retake-run.ts:190-199`);
  - the container length stretched by the audio track (`:117-118`, `:208-212`);
  - the 25 fps fallback after concatenation (`services/segment-retake.service.ts:199-205`).

  Applied as experiment, verdict better, on our own clips (see the sibling note's Applied section, shared).
- **Held:** arm A8 (appearance words restated beside an attached cast card, against none) is folded into
  `shift-replica-jdmv-unlatched-storms-method`.
- **Leads:**
  - the adjudication rule for automatic retakes (+2);
  - the span-retake route (+1, with proof P1 waiting on the seven-cut verdict);
  - the per-character identity minimum (+1);
  - a sync score that never reads the rendered mouth (+2);
  - and fourteen more below.

## Verification of the miner reports

- **Re-read in the clone:** 43 of 174 catalogue rows (24.7 %), all confirmed at the cited lines except as noted.
  - Quality scope: Q41, Q45, Q46, Q48, Q49, Q51, Q53, Q54 (`lib/segment-retake.ts:9-22`,
    `services/segment-retake-run.ts:110-127, 176-227`, `services/segment-retake.service.ts:9-31, 195-206`); Q13, Q14
    (`services/cameo-retry.ts:200-216`); Q09, Q12 (`:30-37`); Q23 (`lib/shot-quality-gate.ts:198-212`); Q37
    (`lib/lipsync-qc.ts:41-51`); Q28 (run route `:49-60`); Q31 (`lib/quality-gate.ts:50-69`); Q07
    (`lib/style-audit.ts:20-23`); Q38 (`lib/lipsync-align.ts:108-127`); Q61 (`lib/film-health.ts:95-98`, the
    ±25 % band); Q72 (`lib/drift-detect.ts:36-48`).
  - Versions scope: V01, V02, V04-V10 (same code lines); V13 (`VERSIONS.md:1484`); V19, V25, V26 (`:2247`); V27;
    V31 (`:317`); V32 (`:746`, a timed-out review scored 75 and passed); V33 (`:2609`, 15.8 s of 105 s reported
    health 100); V34 (`:303`); V36; V45 (`:2766`); V46; V59 (`:250`, exit 234 and a 0-byte final); V65
    (`services/hybrid-orchestrator.ts:3255-3262`); the shipped-evidence paragraph (`:238`, `:253`).
- **Recomputed outside the clone:** 880 × 48000 / 44100 = 957.8 Hz (reported 960). 8.086 − 8.000 = 86 ms. 8 s ×
  25 fps = 200 frames, less a frame lost at the trim = 199.
- **Corrected from the miners:**
  - **Container probe in the music-clip assembler (quality spec A3, versions spec S1).** Both miners proposed
    gravitone `pipeline/music-clip/assemble.mts:41` (container-length probe) together with `:68`
    (`tpad=stop_mode=clone`) as a plausible cause of the "lag at cuts" in music-clip LESSONS.md:34. A survey of
    535 clips on disk found none whose container outruns its picture by a frame, so that cause does not bite on
    today's clips. LESSONS.md:34 names the cause itself: 5.04 s clips in 5.2 s scenes. The spec stays as a guard
    only.
  - **The adjudication rule (quality C1).** The miner proposed it as content at G 4. Re-scored at +2: it is a
    boundary amendment with one convergent voice, and no refutation.
  - **The versions draft for `partial-regeneration-seams` (versions C1, +3).** Split in two. The join mechanics
    land in the new technique with a second voice. The span-retake specifics stay one voice, mock-only, and are
    held as a lead.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Miner | Lander score | Outcome |
|---|---|---|---|---|
| J | A stream-copy join of parts that differ exits cleanly and mislabels or loses picture and sound; measure the joined file against its parts (V05-V10, Q48-Q54) | +3 (versions C1, inside the span draft) | G 2 (new technique in video-assembly) +1 convergence (KeWang, independent) − R 0 (code and tests read; our clips measured) = **+3** | **landed** with KeWang; experiment, better |
| A | An automatic retake is adjudicated, not adopted: the instrument that condemned the take judges the retake and reads the retaken artifact; keep the original on a tie or an unscoreable retake; a later gate's fix is re-checked by earlier gates; a person watches at speed beside every still gate | +3 (quality C1) | G 1 (boundary to `review-iteration-loops`, which endorses "two drafts per shot, one retry, then fall back" without saying how a retry is judged) +1 convergence (`escalation-adjudication`, forged in another bundle; our LESSONS.md:66 on the media clause) − R 0; no refutation = **+2** | lead; return: gravitone wires an automatic video retake, or a second media pipeline with outcome data |
| S | Span retake: request at least the engine's minimum and keep the head; length invariant; first frame from the cut-in; the exit seam unanchored and unmeasured; the patch prompt re-performs the whole shot | +3 (versions C1) / lead (quality L2) | G 1 +0 − R 0; one voice, verified on a mock engine only, no seam measure = **+1** | lead; proof P1 (start only when the operator keeps seven-cut arm A developing) |
| W | Appearance words restated beside an identity reference fight it (vendor subject-reference model) | GPU G1 | G 1 +1 refutes (`identity-split-from-state` restates the constant half every call) − R 2 (vendor model, one voice) = **0** | held as arm A8 |
| L1 | Multi-character shot: score each character against their own reference, gate on the weakest | lead | G 1 +0 − R 1 = **0** | lead; spec W-A4 |
| C3 | A sync score from the planned mouth track never sees the render | lead | G 1 +1 (the source's own admission) − R 0 = **+2** | lead: any sync check we build reads the rendered mouth |
| C4 | Leave-one-out drift outliers with relative and absolute floors | lead | G 1 − R 1 (numbers unverifiable) = **0** | lead |
| C11 | Write rendered transitions back by shot number, not filtered index | lead | G 1 +0 − R 1 (our r21 "wrong clip is passed" has no known cause) = **0** | lead; return: the r21 cause is found |
| L4 | Alarm on a jump in retry rate as a sign of a silently ignored reference channel | lead | planned, unbuilt | lead |
| K1-K4, C5-C9, C12 | Stills-only film QC; no data = ready; splice mechanics; single-pass loudness default; repair routing; independent grader; one timeline clock; false passes; readiness by framing; keep-if-better identity retry | covered | the corpus already holds each (`unmeasured-is-not-pass`, `two-grader-disagreement-rule`, `multitrack-timeline-discipline`, `partial-regeneration-seams`, `silent-defects-get-a-code-or-an-error`) | covered (catches) |
| C8, C13 | False passes; vendor silent drops | currency | incidents | currency |

## Apply list (gravitone builder specs at 19c89737, top-8 blockers first; nothing edited)

**b1 identity (class A)**
- **W-A1, the one automatic retry gravitone has.**
  - Seam: `lib/producers/gameArt.ts:263-270`. It redraws once when the eye reads "drifts", and keeps the redraw
    only if it reads "holds". That is already keep-original-on-tie.
  - Change: record the losing redraw (its sha and the eye's reason) next to `redrawn`, so a run says how often the
    redraw wins.
  - Second change (W-A2): change one input on the redraw. The redraw re-sends the same prompt and refs (`:268`).
    Add the eye's reason as a correction line, or the role's best-held portrait as a second reference. Measure the
    redraw win rate against the unchanged re-roll.
  - This is a game-art seam, named because it is the only automatic retry wired today.
- **W-A4, per-person eye.** Seam: `lib/production/eye.ts:56-75`. Read each named person against their own sheet; a
  keyframe holds only if every person holds. Build it when a 3-5 character scene is staged.

**b4 and b8 seams and strays (classes C, D)**
- **W-A5, a span-retake route, only if P1 says the seam holds.**
  - Seam: `lib/imaging/video/comfyH3.ts:72`, which hard-codes 124 frames.
  - Change: take a frame count on the route's grid. A small CLI pulls the cut-in and cut-out frames with accurate
    seek, renders the patch, and splices with one graph (the source's audio kept, not silenced).
  - Refuse the splice unless the decoded frames equal the plan.

**b7 a cut measured (classes K, C)**
- **W-S1, a guard on the music-clip assembler.** Seam: `pipeline/music-clip/assemble.mts:41` probes container
  length, and `:68` pads with `tpad=stop_mode=clone`. Probe the video stream and print the cloned frames per clip;
  fail above one. Today: 0 of 535 clips would trip it.
- **W-S2, the review-reel join.** Seam: `pipeline/music-clip/WORLDS-PROMPT.md:17` joins comparison tests with a
  stream copy. Instruct a one-graph join with audio resampled to 48 kHz instead. Our routes mix 32 kHz and 48 kHz,
  and the measured copy join ran 4.6 s long.
- **W-S3, acceptance on the delivered file.** Seam: `lib/cutExport.ts:401` records the probed length only. Add a
  decoded-frame count and fail when it differs from the planned total by more than one.
- **W-S4, stale cut after a newer take (unverified seam).** Seam: `lib/producers/production.ts:221` (`appendTake`).
  Read its consumers first. If nothing marks a cut or a verdict stale when a newer take lands, mark them stale, and
  refuse a verdict page for a cut older than its newest take. This is the r21 symptom.

## Held GPU proof

- **Arm A8 in `shift-replica-jdmv-unlatched-storms-method`:** one non-sung medium shot on the reference route with
  the cast card attached, the prompt restating face, hair and outfit, against a prompt with no appearance words.
  `render.use`: whether gravitone's production-shots prompt restates appearance when a card is attached. One seed,
  judged at speed in the cut, with the identity ruler's distance to the card as a side number.
- **Not banked: P1, the span retake on the seven-cut fight.** Its `render.use` (a span-retake route for blocker 8)
  depends on the operator keeping arm A developing. The verdict is owed. Start only on that signal; otherwise no
  proof. Arms when it starts:
  - (a) this repository's route: first frame anchored, rendered at the grid floor, head kept;
  - (b) both ends anchored.

  Judged on the full A-cut at speed, with frame-difference p99 at each join as a side number.

## Leads (return conditions)

- Adjudication rule (A): return when gravitone wires an automatic video retake, or a second media pipeline shows
  outcome data. Draft in the quality miner report, kept in the run folder.
- Span retake (S): return on the seven-cut verdict (proof P1).
- Retake invalidates the shot's lip-sync verdict and forces a re-edit and re-review (V13, V14): return with W-S4.
- Drift outliers labelled with their method (Q72, V27, V28): return when we score drift across a whole cut.
- Continuity sheet and object ledger (V42, V43): return with the next prop-heavy production (ledger E).
- Cast voice persisted, ties broken by fit (V50): return with a 3-5 voice cast.
- Camera words normalised before the prompt (V74); background removed from references (V73); a name variant
  skipped the identity block (V69): return on an incident of ours.
- Rescues recorded as events (Q64), retry-rate alarm (Q77): return with W-A1's record.

## Not read

- About 1,477 changelog lines that match no scope term, bucketed by theme in the versions miner report. 283 of them
  carry gate, regenerate, retry or misjudgement words, and only 16 of those were read.
- Long matched entries were read at clause level, except ten.
- README sections on sponsors, the market, quick start and the licence.
- `lib/consistency-policy.ts`, `hook-audit.ts`, `voice-retake.ts`, `export-audit.ts`, `publish-preflight.ts`,
  `lipsync-plan.ts` beyond one block, `render-loop.ts`, `character-dna.ts` and `style-bible.ts`.
- 26 test files beyond two headers.

## Catalogue (174 lines over two scopes, our words)

Ids are prefixed by scope: `Q` for quality, `V` for versions. Each row gives: rule (our words) | evidence
(repo-relative at 2de49e47) | defect class | our stack today (`gv:` = gravitone at 19c89737) | the miner's
verdict. The triage table above supersedes content verdicts. Rows re-read by the lander are listed under
Verification; the rest are the miners' reading and unverified by the lander.

### Scope `quality` (README quality loop, audit, retake, health report; docs; code they cite)

Defect classes from `.ai/shift/runs/discovery-1211/our-bugs.md` (A-O); `ops` = pipeline hygiene, no picture class.
`gv:` = gravitone-gcloud at 19c89737, repo-relative. "Stills" = the rule runs on storyboard images, not video.

| id | rule (our words) | evidence (clone) | class | our stack today | verdict |
|---|---|---|---|---|---|
| Q01 | Score each storyboard still against the style-anchor frame on palette, lighting, colour temperature, texture (0-100 each); overall = the minimum | `lib/style-audit.ts:11-16, 149-155` | L, N | `gv:lib/production/eye.ts:45` judges identity/room/wardrobe as holds/drifts; no palette axis | converges-with michaelweber Q27/Q29 palette gate (measured, not LLM); LLM 0-100 not adopted |
| Q02 | Style regen below 70; warn band 70-84 with no regen; pass at 85 | `style-audit.ts:16, 106-107, 163-164`; README:528 | L | none | not ours: uncalibrated 0-100 LLM scale (`vision-model-grading-schema`: booleans over scales; a grader swap re-opens the threshold) |
| Q03 | A missing dimension in the grader's reply becomes 50 | `style-audit.ts:141-142` | ops | `eye.ts:34` rejects a reply missing any axis, records it failed | covered (an absent judgement that defaults is a lie); gv already right |
| Q04 | Audit returns null (no anchor, non-http image, no key, call fails); the caller treats null as "no data" and the still passes | `style-audit.ts:19-22, 96-104, 167-170`; `hybrid-orchestrator.ts:2742-2746` | ops | `eye.ts:102-103` records failures; `gv:pipeline/production.mts:178-181` exits 1 | covered (ungraded is a visible state); negative example |
| Q05 | The regen prompt gets one correction line naming the weakest dimension | `style-audit.ts:177-190`; orchestrator `:2752-2753` | L | none | covered (`critique-carries-its-fix`) |
| Q06 | One style regen; adopt the new still if its re-audit is ≥ the old score (a tie adopts the new); re-audit null keeps old | orchestrator `:2763-2770` | ops | `gv:lib/producers/gameArt.ts:269` | C1 evidence (tie should keep the original) |
| Q07 | The style regen runs after the identity retry and is never re-checked for identity ("not cascaded" by design) | `style-audit.ts:22`; orchestrator `:2737-2784` | A | none | C1 evidence: a later gate's fix can undo an earlier gate's pass (converges `auto-rollback`) |
| Q08 | Identity of a generated still vs the character reference: 0-100 with face/outfit/identity, anchors 90/75/60/40 | `lib/cameo-vision.ts:229-282` | A | `eye.ts:45` holds/drifts boolean | covered (`identity-ruler-calibration`; booleans) |
| Q09 | Identity retry threshold 75 | `services/cameo-retry.ts:31`; README:279, 529 | A | none | not ours as a number (uncalibrated; qingshan row 10 bands covered) |
| Q10 | No person in the shot scores 50; a reference that is not a face scores 70 ("not comparable") | `cameo-vision.ts:269-271` | A | — | not ours (fixed numbers for unscoreable) |
| Q11 | Multi-character shot: score each locked character separately and gate on the minimum ("the lead holds, the supporting cast collapses") | `cameo-retry.ts:63-69, 126-163` | A, D | `eye.ts:62-64` reads one cast sheet | lead L1 (seam A4) |
| Q12 | Up to 2 retries, each escalating inputs: reference weight +25 per attempt (cap 125), one more recent same-character shot as an extra reference per attempt | `cameo-retry.ts:30-37, 180-184` | A | `gameArt.ts:263-270`: one redraw with the same prompt and refs | test (A2): converges with "retries change inputs" (qingshan QC-142, covered) |
| Q13 | Keep-best: a retake replaces the original only when strictly higher; a tie keeps the original | `cameo-retry.ts:208-216` | ops | `gameArt.ts:269` keeps the original unless the redraw reads "holds" | covered (`escalation-adjudication`) |
| Q14 | First-pass grader failure skips the retry; a grader failure on the retake trusts the new image | `cameo-retry.ts:113-114, 201-205` | ops | — | C1 evidence (unscoreable retake should keep the original) |
| Q15 | Still below threshold after all retries: flag the shot for human review | `cameo-retry.ts:36, 220, 229-231` | A | eye advisory, operator reads | covered (exhausted ladder is its own outcome) |
| Q16 | Retries add the last 2 rendered same-character stills as extra references | orchestrator `:2649-2650` | A, C | board-first independent shots | not ours (a carry chain of prior renders; operator dropped chained carry 11-19) |
| Q17 | Retry prompt adds "IDENTICAL face structure to reference" | orchestrator `:2667` | A | — | not ours (words, not inputs) |
| Q18 | Embedding mode: cosine mapped to 0-100 with floor 0.5 / ceil 0.92 marked uncalibrated; own opt-in switch so turning on retrieval never changes the retry; mismatched dims fall back instead of scoring 0 | `cameo-vision.ts:370-446` | A | SFace judge (`gv:.vault/Spark/ideas/h3-forged-path.md:23`) | covered (recalibrate on instrument change); switch separation untriaged |
| Q19 | Reference preview: clarity, light, angle, size; face under 15 % too small, over 80 % cropped | `cameo-vision.ts:60-95` | A, B | `reference-shows-only-invariants` | covered |
| Q20 | Per still (ads only): photoreal 0-100, baked text yes/no, quality 0-100 for face/hand/limb breakage | `lib/shot-quality-gate.ts:14-29` | L, O, E | eye has no artefact axis | lead (count fields, converges michaelweber Q06/Q14) |
| Q21 | Defaults photoreal ≥ 70, quality ≥ 55, 1 retry (env, clamp 0-2), commercial photoreal ideas only | `shot-quality-gate.ts:57-76`; orchestrator `:2707` | L | — | not ours (uncalibrated) |
| Q22 | Fix hint per reason code: "real photography, NO cgi", "NO text", "anatomically correct hands" | `shot-quality-gate.ts:89-96` | O, E, L | text in the edit layer (operator memory) | not ours (words; negatives worked for props only, `gv LESSONS:61`) |
| Q23 | The retry adopts the regenerated still with no score comparison | `shot-quality-gate.ts:201-212` | ops | — | C1 evidence (third adjudication rule in one pipeline) |
| Q24 | Grader falls through a chain of models and gateways, skipping ones marked down; all fail = pass | `shot-quality-gate.ts:98-183` | ops | — | not ours (the grader changes mid-batch; a grader swap re-opens the threshold) |
| Q25 | A missing quality field reads 100 | `shot-quality-gate.ts:45` | ops | — | not ours |
| Q26 | Text inside a frame only through a glyph-capable engine with the exact text; otherwise overlay; never let a general model draw script ("the failure looks like success") | `lib/text-in-frame.ts:16-20, 42-101` | O | edit-layer text rule | covered |
| Q27 | Video baked-text screen: one frame at 1 s, then one I2V regen with a no-text line, else log or drop | `lib/broll.ts:162-174`; `editor-agent.ts:780-821` | O | — | not ours (one frame cannot clear a clip) |
| Q28 | "Finished-film QC": scene, action, mood, composition 0-100 against the script; pass ≥ 75, warn 50-74, fail < 50 | `lib/vision-audit.ts:79-125` | M, H, L | eye on keyframes, advisory | covered; **catch**: the run route scores storyboard stills (`vision-audit/run/route.ts:49-92`) |
| Q29 | The audit run never passes the action text, yet the grader scores actionMatch | `run/route.ts:83-91` vs `vision-audit.ts:35, 108` | H | — | not ours (a field graded without its brief) |
| Q30 | Film verdict: excellent = no fail and mean ≥ 85; good = fail ≤ 10 % and mean ≥ 70; needs-work ≤ 34 %; else poor; weakest 3 listed | `vision-audit.ts:147-172` | ops | — | not ours (means hide one bad shot) |
| Q31 | Publish gate: block if fail > 10 %, verdict poor or film overall < 50; warn if mean < 70, overall < 70 or any dim < 70; lip-sync only ever warns; **no data at all = warn but ready** | `lib/quality-gate.ts:50-69, 102-196` | ops | operator verdict pages | catch (contradicts `unmeasured-is-not-pass`) |
| Q32 | One-click loop: done when the gate is pass or warn; weak shots (< 75) re-made only when the gate blocks; 2 rounds max, then a human | `lib/oneclick-film.ts:48-49, 105-143` | ops | — | not ours (the warn band ships weak shots by design) |
| Q33 | Repair routing: score < 50 or weakest dim = scene → full regen; else an instruction edit of the still that keeps identity, wardrobe, style, light, composition; no dims → regen | `lib/repair-strategy.ts:14-89` | D, E, H | no masked repair route (our-bugs D) | covered (`defect-class-to-remedy-map`, `partial-regeneration-seams`); converges michaelweber R29 lead |
| Q34 | Grader independence is computed: grader differs from the author model, endpoint or key; else pick another provider; else say "self-grading" | `lib/grader-config.ts:1-80` | ops | eye (Fable) grades Codex-drawn keyframes | covered (a gate may not consume its producer's claim) |
| Q35 | An always-on false warning was removed: a gate that cries wolf trains people to ignore gates | `grader-config.ts:17-19` | ops | — | covered (`silent-defects-get-a-code-or-an-error`) |
| Q36 | Re-shoot plan: shots < 75, worst first, hint = weakest dim + first issue | `lib/rebirth-plan.ts:41-107` | ops | — | covered |
| Q37 | Lip-sync QC loop: weak if vision < 70 or alignment < 60; re-render weak shots; 2 rounds, then a human | `lib/lipsync-qc.ts:41-73`; `lipsync-batch-panel.tsx:84-104` | I | none automatic | **catch / C1 evidence**: neither score reads the re-rendered video |
| Q38 | "Measured" mouth-audio alignment: Pearson of a planned viseme envelope vs audio RMS (64 points, lag ±15 %); score = max(0, r)·100; good ≥ 75, fair ≥ 50 | `lib/lipsync-align.ts:108-127` | I | none | not ours (measures the plan, not the picture; michaelweber Q08/S42 are the measured kind) |
| Q39 | Auto-align: shift the viseme track by the measured lag | `lipsync-align.ts:150-167` | I | `gv LESSONS:62` slice cut 0.25 s early, measured on picture | covered |
| Q40 | Lip-sync engine limits: audio ≥ 2 s, public video URL; ja/ko/ru degrade to none and say so | README:289-290 | I | — | not ours (vendor) |
| Q41 | A span retake has two lengths: what the engine is asked for (≥ its floor, default 3 s) and the span kept; generate long, keep the head | `lib/segment-retake.ts:9-14, 97-117` | C, D | `gv:lib/imaging/video/comfyH3.ts:28, 72` fixes 124 frames; the seven-cut replica ran 39-90 frames on the same route (`.ai/shift/replicas/shift-replica-vpc-seven-cut-fight/RESULT.md:13`) | test → proof P1 |
| Q42 | Shot duration is invariant after a splice, so timeline, voice delays, subtitles and EDL need no recompute | `segment-retake.ts:16-19, 117`; `shot-segment-retake.ts:8-14` | K, J | `gv:pipeline/music-clip/assemble.mts:14, 52-61` frame-exact cuts | covered (`segment-on-the-master-clock`) |
| Q43 | One frame-snap function shared by the inspector and the cutter, so the frame picked is the frame cut | `segment-retake.ts:62-68`; `lib/frame-strip.ts:9-15` | C, K | `pinned-frame-notes` | covered |
| Q44 | A reversed selection fails with its own message (never swapped silently); < 1 frame fails; over the engine max fails ("split it") | `segment-retake.ts:92-104` | ops | — | covered (`refusal-is-a-state`) |
| Q45 | The patch's first frame is the source frame at the cut-in, taken with accurate seek (`-ss` after `-i`) | `services/segment-retake-run.ts:110-115, 164-174`; `frame-strip.ts:16-21` | C | `comfyH3.ts:72-77` takes first and last frames | test (P1) |
| Q46 | **No end anchor and no seam measure**: the patch's last kept frame is not conditioned on the source frame at the cut-out, and nothing measures either join | `segment-retake-run.ts:176-181`; tests check duration, pitch, PSNR of kept parts only (`v12-456 encode test:99-164`, `v12-459 chain test:95-275`) | C | — | lead → proof P1 (`partial-regeneration-seams`: gate at the seams) |
| Q47 | The patch prompt is the whole shot's storyboard text plus the user's note: the patch re-performs the shot from the cut-in point | `app/api/projects/[id]/segment-retake/route.ts:46-53` | H, C | — | not ours (a patch prompt must state the span's own action) |
| Q48 | Kept spans are re-encoded once (decode → trim → concat filter → one x264 crf 17 encode), never stream-copied: copy cuts only on keyframes; a smart cut mixed two encoders' GOPs and DTS ran backwards at the seam; AAC frames (1024 samples) do not land on video frames | `services/segment-retake.service.ts:9-31, 166-207` | K, C | `assemble.mts:66-75` filter concat + one encode; `gv:pipeline/music-clip/worlds.mts:135` demuxer, video only, after a per-clip frame check `:121-122` | covered; converges with the cluster's "concat filter, not demuxer" voice |
| Q49 | Audio of the whole spliced shot is re-encoded at the source's rate/layout/codec; a 44.1 kHz patch in a 48 kHz stream played 880 Hz as ~960 Hz | `segment-retake.service.ts:28-30, 106-130, 173-194`; encode test `:120-125` | J | `gv:pipeline/trailer/cut.mts:73` aresample=48000 per scene; assemble maps the master only | covered (recomputed: 957.8 Hz) |
| Q50 | A patch without audio gets silence of the same length; the replaced take's sound is never reused | `segment-retake.service.ts:70, 189-194` | J | — | not ours as a default: a silent hole inside a shot with native ambience is our class J (noted in P1) |
| Q51 | Pin the output frame rate after concat: some ffmpeg builds drop it and default to 25 fps | `segment-retake.service.ts:200-205` | K | `assemble.mts:74`, `trailer/cut.mts:91` pass `-r` | covered |
| Q52 | Patch: frame grid first (fps), then trim, then scale/pad to the source size | `segment-retake.service.ts:185-188` | C | `assemble.mts:67-68` | covered |
| Q53 | Check that the patch covers the span **before** splicing: the fps filter pads a short patch with its last frame, and container duration is the longest track, so a frozen tail passes duration checks | `segment-retake-run.ts:117-127, 190-199, 208-227` | K, C | `gv:pipeline/check-clips.mjs:130`, `worlds.mts:121` count decoded frames; `assemble.mts:41` probes container duration and `:68` pads with `tpad=stop_mode=clone` | test (A3; small, see measure in §1) |
| Q54 | After the splice: decoded video frames within 1 of plan and duration within 1 frame, else refuse | `segment-retake-run.ts:208-227` | K | `worlds.mts:121-122` exact | covered |
| Q55 | Refuse a still-image placeholder patch; a stitched take that still holds placeholder footage stays marked | `segment-retake-run.ts:182-185, 243-244`; `shot-segment-retake.ts:194-201` | L | — | covered (`gap-and-refusal-honesty`) |
| Q56 | Takes are versioned; the first adoption snapshots the original as its own take, copied locally so a rollback survives link expiry | `shot-segment-retake.ts:42-47, 90-112, 165-184` | ops | `check-clips.mjs:154-176` (check or waiver travels with the clip) | covered (`gate-record-outlives-the-media`) |
| Q57 | Adoption invalidates exactly the final film and that shot's lip-sync certificate | `shot-segment-retake.ts:210-240` | I, ops | — | covered ("stale certificates") |
| Q58 | One retake per shot at a time; budget check before spend; a free dry run shows generate/keep/total | segment-retake `route.ts:100-131`; `run.ts:264-271` | ops | — | covered |
| Q59 | Frame strip: accurate seek, at most 120 frames; when thinned it says so and keeps the last frame; failed decodes reported | `frame-strip.ts:51-92`; README:148 | ops | single-call strips (michaelweber Q20) | covered |
| Q60 | Selected frames → seconds: the end is the start of (last selected frame + 1) | `frame-strip.ts:101-110` | K | — | covered (detail) |
| Q61 | Film health (ffprobe): aspect off > 10 % fail; duration outside ± 25 % of the script warn; fps < 20 warn; bitrate < 800 kbps warn; no audio stream fail; missing shots warn; placeholder shots warn; probe failure = unknown | `lib/film-health.ts:70-140`; README:162 | K, J, L | `gv:.claude/skills/music-clip/SKILL.md:324, 413` freeze/black scans; `gv:pipeline/music-clip/deliver.mts:27-33` VMAF ≥ 95 | not ours (structural only; none sees a picture defect; ours are stronger) |
| Q62 | A shot with no script duration counts as 5 s in the expected length | `lib/film-health-io.ts:39-41` | ops | — | not ours |
| Q63 | Engine-capability notes added as info rows without changing the overall verdict | `film-health-io.ts:68-78` | ops | — | untriaged |
| Q64 | Quality ledger: every rescue (retry, regen, fallback) recorded per shot; health 100 − 5 per retry, − 12 per fallback, − 8 stock footage, − 15 missing, floor 20; ≥ 90 good, 70-89 warn, < 70 bad | `lib/quality-report.ts:20-89` | ops | `gv` production `state.failed`; replica RESULT tables | lead L3 (rescues as recorded events); the score is not ours |
| Q65 | Missing shots lead the summary after a 3-of-12 film once reported 100 "made in one pass" | `quality-report.ts:56-59` | K | — | covered |
| Q66 | The `video-retry` ledger kind is summarised but nothing writes it: same-engine retries never reach the score | `quality-report.ts:12, 64`; no writer (grep over services, lib, app) | ops | — | catch (a ledger category with no writer) |
| Q67 | Heal: re-render missing/baked-text/Ken Burns/stock shots by priority 4 > 3 > 2 > 1, only where a storyboard still exists (I2V from it), persist, optional recompose | `lib/heal-shots.ts:8-31`; heal-shots route `:80-148` | K, L | — | not ours (paid-supply recovery) |
| Q68 | Missing-shot fallback: stock footage (persona words for people shots), then Ken Burns on the still, labelled; never a still passed off as video | `editor-agent.ts:823-874`; README:160 | L | — | not ours (fills a hole with unrelated footage) |
| Q69 | Transient video error: same engine retried once after 3 s; auth, quota, rate, parameter, moderation errors go to the next engine | `lib/video-providers/registry.ts:175-246` | ops | local ComfyUI only | not ours |
| Q70 | Loudness: single-pass loudnorm −14 LUFS / −1.5 dBTP / LRA 11 by default; two-pass linear opt-in (single pass off by up to ± 2 LU) | `lib/audio-ducking.ts:50-97` | J | operator memory: "no dynamic loudness normaliser: it fills the silences" | converges-with our rule: their default is the dynamic mode we reject; their opt-in linear pass is the safe one; covered |
| Q71 | A final with no audio stream gets a silent track | `lib/audio-health.ts:45-62` | J | — | not ours |
| Q72 | Drift check: per-still embedding (or a local 8×8 RGB signature, labelled as blind to a face change in the same palette); outlier if > mean + 1.5σ and ≥ 0.15; top 3 | `lib/drift-detect.ts:36-74`; drift-check route `:31-111` | A, N | SFace judge vs sheet | covered (honest method label is the good part) |
| Q73 | Next script gets cues for weak dims < 70: restate hair, face, eyes, skin, outfit every scene; state key-light direction, softness, temperature; repeat the prop or action at scene joins | `lib/quality-scores.ts:171-224` | A, N, C | `identity-split-from-state` | covered |
| Q74 | Trend flat if the change is ≤ 2 | `lib/consistency-report.ts:57-58` | ops | — | not ours |
| Q75 | Gate and retry at the still ("the image is the lever, the video inherits"), where a retry costs an image | `shot-quality-gate.ts:6`; orchestrator `:2700-2701` | A, L | board-first (operator 11-20) | covered (`verify-cheapest-artifact-first`), with the at-speed check beside it |
| Q76 | A silent engine fallback hid a rejected reference parameter from v2.20 to v12.461: every reference call failed and quietly went to another engine; a live call found it | README:134 | A | local stack, no fallback | covered (`silent-defects-get-a-code-or-an-error`); incident = practice evidence |
| Q77 | Alarm when the identity-retry trigger rate jumps: it signals a reference channel silently ignored (planned, unbuilt) | `docs/ROADMAP-v12.171+.md:85` | A | — | lead L2 |
| Q78 | Self-assessment cannot replace an independent re-check (a self-graded "14 of 27 closed" became 11 on adversarial review) | `docs/HARDENING-RESULT-v12.231.md:12-24, 101-106` | ops | — | covered |
| Q79 | A guardrail is verified by seeing it block, not by its code existing (a budget cap was never wired) | `HARDENING-RESULT:105` | ops | — | covered (`unmeasured-is-not-pass`) |
| Q80 | Every built capability must have a caller (a CI gate), after the splice layer sat uncalled for versions | `docs/TODO-CARRYOVERS.md:134-149`; `scripts/preflight.mjs` | ops | — | not ours (dev hygiene) |
| Q81 | "Closed loop" (generate → per-shot QC → auto re-shoot weak shots → ship on gate) as the edge over one-click open-loop tools | `docs/kling-fusion-analysis.md:23, 58-70` | ops | — | not ours as built (its QC reads stills, Q28) |
| Q82 | Scores are labelled heuristics with a named upgrade path (alignment → forced aligner; vision → full multimodal) | `docs/algorithms.md:1-35` | ops | — | covered |
| Q83 | Continuity ledger: wardrobe per character, scenes, props; editing an entry marks only the shots that reference it stale | `algorithms.md:37-41` | A, E | `gv:lib/production/check.ts:60`, `draw.ts:264-282` stale/madeFrom graph | covered |
| Q84 | Beat snap: cut out-points move to the nearest beat within ± 150 ms, only shortening | `algorithms.md:19, 51-53` | K | `assemble.mts:42-48` nearest beat within half a beat | covered |
| Q85 | Hook audit: first 3 s and last shot scored by dictionary; music-sync rate = cuts within ± 150 ms of a beat; unmeasurable says so | `algorithms.md:42-57` | K, M | — | not ours (dictionary scores) |
| Q86 | Sketch lock: a B/W composition sketch first, the final still locked to it | README:156 | F, M | blockout + reprojection (`gv LESSONS`, Unlatched entry) | covered (ours is stronger) |
| Q87 | Camera from emotion: hook → push-in, chase → handheld, reveal → zoom-in, farewell → pull-out | README:158 | F | `gv LESSONS:60, 72`: moves invent rooms, zooms rejected | not ours (operator verdicts) |
| Q88 | Director console: shot size and angle derived from blocked geometry; a deterministic composition audit (out of frame, occlusion, camera inside an actor) before any spend | README:144 | F, M | roomdef + Blender blockout | covered; composition audit untriaged |
| Q89 | One key-art frame is the first style reference of every still | README:269-270 | L, N | `two-block-style-and-action` | covered |
| Q90 | Dialogue stripped from the video prompt; subtitles burned with an open-licence CJK font; refuse to render without one (ffmpeg exits 0 and draws boxes) | README:275-276; `HARDENING-RESULT:68` | O | edit-layer text | covered |
| Q91 | Multi-engine race: first good clip wins | README:103 | ops | single local engine | not ours |
| Q92 | Timeline snap to neighbours within 0.4 s, hard clamp on overlap | README:285 | K | — | not ours (UI) |

Counts: 92 lines. adopt 0 · test 4 (Q12, Q41, Q45, Q53) · lead/content candidates 6 (Q11, Q20, Q46, Q64, Q77, plus
C1 built from Q06/Q07/Q14/Q23/Q37) · covered 47 · converges-with 3 (Q01, Q48, Q70) · not ours 27 · catches
recorded 5 (Q28, Q31, Q37, Q66, Q76) · untriaged 3 (Q18 switch, Q63, Q88 audit).
Shipped evidence per rule: **none**. The repository shows no clip made by this pipeline; every rule here is code
plus incident comments, not corroboration from practice.

### Scope `versions` (VERSIONS.md, grep slice)

Defect classes from `.ai/shift/runs/discovery-1211/our-bugs.md`. `gv:` = gravitone-gcloud (read only, HEAD
19c89737). Verdict reasons are short; "not ours" always carries one.

#### Span retake and stitching (classes C, K, J; blockers 4, 7, 8)

| id | rule, our words | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| V01 | A span retake asks the engine for at least its minimum length (default 3 s) and trims the needed span from the start of the result; "how long to request" and "which part to keep" are two numbers | `lib/segment-retake.ts:9-14, 99-117` | C, H | absent: gravitone retakes whole shots | adopt (P1) |
| V02 | Invariant: the stitched shot is exactly as long as the original, all cut points snapped to the source frame grid, so dub offsets, subtitle starts and edit lists need no recompute | `lib/segment-retake.ts:16-22, 67, 117`; VERSIONS:1500-1502 | K, J | absent | adopt (P1) |
| V03 | A backwards selection is reported as backwards, never silently swapped | `lib/segment-retake.ts:92-95` | — | n/a | not ours (UI wording) |
| V04 | The patch starts from the source frame at the cut-in (decoded seek, `-ss` after `-i`); only the in-seam is anchored, the out-seam (patch end → kept tail) has no anchor at all | `services/segment-retake-run.ts:110-115, 164-181` | C | music-clip starts shots from own frames | adopt in-seam; flag the out-seam gap (P1) |
| V05 | Check the patch's picture length **before** stitching: an `fps` filter fills a short input by repeating its last frame, so the output has the right frame count and container length and a frozen stretch nobody sees | `segment-retake-run.ts:190-199` | C, K | `gv:pipeline/music-clip/assemble.mts:66` pads with `tpad=stop_mode=clone` on purpose | adopt (P1, seam S1) |
| V06 | Count decoded video frames (`-count_frames`, `nb_read_frames`); container duration is the longest stream and an audio track stretches it | `segment-retake-run.ts:117-124, 208-220` | K, C | `gv:pipeline/music-clip/assemble.mts:41` and `:77` probe `format=duration`; `gv:lib/cutExport.ts:401` the same | adopt (P1, seam S1) |
| V07 | Stitch as one filter graph (trim on decoded frames → concat), encode once (x264 crf 17), copy the source's resolution, rational frame rate, SAR, colour tags; audio takes the source's rate, layout and codec; a silent patch gets silence of equal length, never the replaced take's sound | `services/segment-retake.service.ts:25-29, 160-206` | C, J, N | `gv:lib/cutExport.ts:214` one graph with concat filter | covered for export; adopt for any splice (P1) |
| V08 | **Regression:** the v12.315 "kept segments are byte copies (concat demuxer, `-c copy`)" was never true: the head was re-encoded at crf 23 (2.50 → 0.73 Mbps, 0 of 72 packets identical); the demuxer declared the first segment's 48 kHz for the whole track, so a 44.1 kHz patch played 880 Hz as 960 Hz and the shot grew 86 ms; the test locked only the copy step | VERSIONS:278; VERSIONS:1481 (correction note); `tests/v12-456-segment-retake-encode.test.ts:7-14` | J, K | `gv:pipeline/music-clip/WORLDS-PROMPT.md:17` joins comparison tests with `ffmpeg -f concat ... -c copy` | adopt as a rule (P1); seam S2 |
| V09 | **Tried and rejected:** smart cut (copy whole GOPs, re-encode only the boundary): two encoders' GOPs in one track share the first SPS/PPS and DTS ran backwards at the seam | `segment-retake.service.ts:18-24` | K | none | record as a negative (P1) |
| V10 | **Regression:** concat's output carried no frame rate on some ffmpeg builds (CI Linux static), ffmpeg fell back to 25 fps: an 8 s 24 fps shot became 199 frames, kept parts PSNR 21.5 dB; pin `fps=<source>` after concat | `segment-retake.service.ts:199-205`; `tests/v12-456-1-stitch-output-fps.test.ts:6` | K | `gv:lib/cutExport.ts:209, 226` per-input `fps` and output `-r`; `gv:pipeline/music-clip/assemble.mts:66, 71` the same | covered |
| V11 | Store the original as a take before the first adoption; adopting it is the revert (else cleanup deletes the unreferenced original) | VERSIONS:273 ③ | K | `gv:lib/producers/production.ts:221` appends takes | covered (append-only takes), unverified for revert |
| V12 | A patch that came back as the all-engines-failed placeholder is refused, never stitched | `segment-retake-run.ts:182-185` | L | honesty laws | covered |
| V13 | A retake invalidates that shot's lip-sync verdict by shot number, else the publish gate passes on a stale score; same for a voice retake | VERSIONS:1484, :2735 | I | absent | adopt (P1) |
| V14 | After a review-requested retake, re-edit and let the second review watch the new cut; before the fix the second review judged the old film | VERSIONS:238 ④ | K, M | not verified in gravitone | adopt (P1) |
| V15 | The frame inspector and the retake share one `snapToFrame`, so the frame the user picked is the frame cut | VERSIONS:1259-1268; `lib/segment-retake.ts:62-67` | K | n/a | covered (seek-stable-composition-authoring) |
| V16 | Dry-run the plan and refuse with a reason ("under one frame", "engine minimum 3 s") before paying | VERSIONS:1236 | — | n/a | covered (refusal-as-valid-outcome) |
| V17 | Read frame rate from the source clip, not the export setting (60 vs 24 paid first, then rejected) | VERSIONS:253 ②; `segment-retake-run.ts:61-84` | K | assemble uses its own `fps` | covered by V02 |
| V18 | Every retake path must carry the full context: before fixes, regen, self-heal and segment retake sent only the front image (two identity anchor sets in one project), ignored blocking, and rendered 16:9 into 9:16 projects | VERSIONS:286, :296, :265 | A, F, K | n/a | adopt as one P1 rule |

#### Audit, retry and gates (classes L, D, H, M; blockers 2, 8)

| id | rule, our words | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| V19 | Vision audit scores **one still per shot** against the script on scene, action, mood, composition; pass ≥75, warn 50-74, fail <50 | `lib/vision-audit.ts:83-124`; VERSIONS:153 | L, H | operator watches at speed; agents misjudged "alive" from strips (`gv:.claude/skills/music-clip/LESSONS.md:66`) | not ours: a still cannot judge motion, our own evidence says so |
| V20 | Film verdict: excellent ≥85 with no fail; good ≤10 % fails and ≥70; needs-work ≤34 % | `lib/vision-audit.ts:163-168` | L | absent | not ours (uncalibrated thresholds) |
| V21 | Weak-shot plan: below 75, ascending, weakest dimension becomes the fix hint | `lib/rebirth-plan.ts:42-97` | L | — | covered (critique-carries-its-fix) |
| V22 | Repair routing: whole regen when score <50 or the weakest dimension is scene; a local edit for action/mood/composition warns, with "keep face, wardrobe, style, light and composition unchanged"; no dimension data → whole regen; a failed local edit falls back to whole | `lib/repair-strategy.ts:17-18, 45, 57-88`; VERSIONS:327-328 | D, E | absent (no masked repair; blocker 8) | covered (partial-regeneration-seams "defect extent chooses the operation"); converges |
| V23 | Per-shot still gate: VLM gives photoreal (min 70), face/hand quality (min 55), baked text; failure adds reason-targeted words and regenerates once (max 2) | `lib/shot-quality-gate.ts:52-95, 186-201`; VERSIONS:2639 | L, D, O | absent | test only with a human-at-speed check beside it (yield note; LESSONS:66) |
| V24 | The same gate passes when the VLM is down or rate-limited | VERSIONS:2639 | — | — | not ours (unmeasured-is-not-pass) |
| V25 | Identity retry: threshold 75, two attempts, raise the reference weight and add references, keep the new image only if it scores higher, else flag for a human | `services/cameo-retry.ts:31, 37, 163-233`; VERSIONS:2708 | A | `gv:pipeline/vlm-probe/identity.py` ruler, no retry loop | test (stills only; video identity is the open problem) |
| V26 | Identity score prefers embedding cosine over LLM vision; floor/ceil map; **bug found:** mismatched embedding sizes gave cosine 0 → score 0 → every shot regenerated; reversed floor/ceil silently mapped raw | VERSIONS:2247-2251 | A | identity ruler | covered (identity-ruler-calibration); currency |
| V27 | Drift outliers: each shot's mean distance to the others; flag above mean + 1.5σ and at least 0.15; under two vectors → "unavailable"; a missing vector is skipped, not zero | `lib/drift-detect.ts:38-65`; VERSIONS:1940, :2712 | A, L | absent | lead |
| V28 | No-API floor: 8×8 RGB (192 values) per image; the result names its method so "no alarm" is not read as "consistent"; measured on one film: 11 of 12 shots, mean 0.427, shot 3 at 0.65 (unverifiable) | `lib/image-signature.ts:8-21`; VERSIONS:495-499, :497 | A | — | lead (a palette/layout ruler, not identity) |
| V29 | Drift is detected, logged and shown; no automatic regeneration (cost and runaway risk) | VERSIONS:1942 | A | — | covered |
| V30 | The grader is never the generator; fall back to a different model on another host; the audit prompt never sees the generation prompt | `lib/grader-config.ts:26-75`; VERSIONS:324, :317 | L | — | covered (two-grader-disagreement-rule) |
| V31 | **Regression:** the independence warning they added was always true (compared against the wrong model) and printed on every run | VERSIONS:317 | — | — | currency ("a false-alarm gate trains people to ignore gates") |
| V32 | **Incident:** a director review that timed out returned score 75, passed=true; fixed to a third state (no score, no green) | VERSIONS:746-761 | M | — | covered (unmeasured-is-not-pass); currency |
| V33 | **Incident:** health score 100 ("one-pass") on a 15.8 s fragment of a 105 s film; completeness dimension added | VERSIONS:2609 | K | — | currency |
| V34 | **Incident:** pipeline marked a project with 0 videos "completed"; its own timeline QA wrote "0 valid clips", health 20, read by no screen | VERSIONS:303-304 | — | — | covered (silent-defects-get-a-code-or-an-error) |
| V35 | Health score: regen −5, fallback −12, floor 20; colours ≥90 / 70-89 / <70 | `lib/quality-report.ts:21, 84` | — | — | not ours (uncalibrated) |
| V36 | Film health: final exists, aspect matches, duration within ±25 % of script, fps <20 warn, bitrate <800 kbps warn, audio present, every shot present | `lib/film-health.ts:104-106`; VERSIONS:2547 | K, J | music-clip measures the assembled file (`gv:.claude/skills/music-clip/SKILL.md:413`) | covered |
| V37 | Acceptance is measured on the shipped file: length by ffprobe, speech counted as lines actually mixed, every shot number present, review passed; checks run before each paid stage and stop with the reason | `lib/creation-requirements.ts:62-81`; VERSIONS:238 ②③ | K, M | `gv:lib/cutExport.ts:401` measures length only | adopt (P1 rule) |
| V38 | Publish gate: Vision avg <70 warn; fail ratio >10 % block; overall <50 block; lip-sync only ever warns | `lib/quality-gate.ts:51-169` | L, I | — | not ours (thresholds without calibration) |
| V39 | Closed loop: audit → done / regenerate / blocked, ≤N rounds, then a human | `lib/oneclick-film.ts`; VERSIONS:2797 | L | — | covered (review-iteration-loops) |
| V40 | Self-heal priority: missing > baked text > still fallback > stock fallback | `lib/heal-shots.ts:8-21` | L, O | — | not ours (we keep no stock fallback) |
| V41 | Baked-text shot: regenerate once from the board with a no-text negative ("same model, same prompt reproduces it"), re-check, else drop | VERSIONS:2574 | O | text lives in the edit layer | covered |
| V42 | Continuity sheet per shot (scene, style pack, light, aspect, fps) checked before render; **incident:** it was computed and silently dropped for months | `lib/continuity-sheet.ts:4-31`; VERSIONS:1050, :2683 | N, C | — | lead |
| V43 | Object ledger: the same coat or prop across 30 shots; a changed description marks dependent shots stale | VERSIONS:2738 | A, E | — | lead |

#### Lip-sync, voice, subtitles, timing (classes I, J, K; blockers 5, 7)

| id | rule, our words | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| V44 | Line readiness before render: speaker off screen −50, framing too wide for the mouth −30 ("add an MCU/CU"), line longer than the shot −20 | `lib/lipsync-plan.ts:166-168` | I, B | face floor about 80 px (our-bugs B) | covered; converges |
| V45 | Sync score = Pearson of the **planned** viseme open-mouth envelope against the audio RMS at the best lag within ±15 %; ≥75 good, ≥50 fair; auto-correct shifts the viseme track when lag ≥0.05 s. Their own note: the score "does not change with re-rendering, so compute once" | `lib/lipsync-align.ts:79-165`; VERSIONS:2766, :2763, :2768 | I | absent | lead as a falsifier: a sync check that never reads the rendered mouth |
| V46 | Lip-sync QC loop: threshold 70, two rounds, then a human; weak = vision-weak ∪ sync <60 | `lib/lipsync-qc.ts:42-51`; VERSIONS:2766, :2769 | I | — | not ours (built on V45) |
| V47 | Wrong lip-sync is worse than none: gate by language × installed engine; a waveform-aligned engine is language-agnostic | VERSIONS:318, :2521 | I | English only | covered for us |
| V48 | **Incidents:** Kling lip-sync never worked (invalid `audio_type`, silent fallback to the original clip); `enable_audio` accepted, no audio in 4 real runs | VERSIONS:2488, :2485 | I, J | — | currency (vendor) |
| V49 | When a shot's speech came from a native audio-video engine, keep its own track and skip TTS and lip-sync | VERSIONS:2670 | I | H3 ref2va speech route | covered |
| V50 | Persist the cast (voice per character) so a retake reads the same voice; **bug:** ties picked the catalogue's first voice, an adult got a child's | VERSIONS:1086-1090, :1781, :1921 | I | ElevenLabs designed voices | lead (cast fit, blocker 5) |
| V51 | **Regression:** the re-compose voice path dropped prosody (speed, pitch), lines read flat | VERSIONS:336 | I | — | currency |
| V52 | Chained crossfades shorten the picture by the sum of transition overlaps while dub delays and subtitles summed raw durations: voice and captions 0.5-1 s late; one timeline function feeds picture, dub, captions and hit sounds | `lib/xfade-timeline.ts:22-28`; VERSIONS:2214-2216 | J, K | `gv:lib/cut/dialogueMix.ts:96` places voice by start time; `gv:lib/cutExport.ts:214` hard concat | covered (multitrack-timeline-discipline "one clock"); currency |
| V53 | **Regression in that fix:** the last cut's caption gap became 0 and fell to a 5 s default caption over the next line | VERSIONS:2207 | K | — | currency |
| V54 | Karaoke captions used design durations: 3 s early after one shot slowed to 0.5x | VERSIONS:2169 | K | — | currency |
| V55 | A slowed shot's picture was retimed but its dub only delayed: mouth and voice part | VERSIONS:2658 ③ | I | — | lead |
| V56 | Captions written before speed changes drift up to 30 % on slowed shots | VERSIONS:2505 | K | — | covered |
| V57 | Edit list said 0.5 s dissolves while the composer picked others (6 shots → 2.5 s off); write back the rendered transitions **by shot number, not list index**, since the list of valid clips is a filtered subset | VERSIONS:1747, :1880-1889 | K | not checked | lead ("wrong clip is passed", r21) |
| V58 | Cuts snap to the nearest beat within ±150 ms on the one shared duration list | VERSIONS:2724 | K | `gv:pipeline/music-clip/assemble.mts:43-48` half-beat snap | covered |
| V59 | **Incident:** a speed change after `fps=24` tagged the stream 1/0 fps, `xfade` refused (exit 234), the whole film silently fell back to a hard-cut concat that lost transitions, captions, music and loudness, leaving a 0-byte file | VERSIONS:250 ② | K, J | — | currency (silent-defects) |
| V60 | Subtitle font fallback burns boxes for CJK; build-time check that the font resolves; libass default PlayResY 288 made captions 37 % of the height | VERSIONS:315, :2463, :2504 | O | Latin captions | not ours (CJK fonts) |
| V61 | Strip bracketed sound cues from captions and TTS | VERSIONS:2658 ② | J | — | not ours (our scripts carry no bracket cues) |
| V62 | Emotion pacing: peak shots keep full length, tension ≥6 compress to 0.6, flat 0.82, dialogue never compressed; missing data is not "flat" | VERSIONS:2723 | K | — | not ours (our cuts are music-led) |

#### Identity carriers and prompts (class A, F; blocker 1)

| id | rule, our words | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| V63 | Turn the vendor's prompt optimiser off: it rewrote the identity and outfit anchor sentence | `services/minimax.service.ts:558-560`; VERSIONS:2693 ① | A | local H3 has no optimiser | not ours (hosted S2V-01) |
| V64 | Lock one subject per shot on S2V-01 ("one held beats two drifting") | `minimax.service.ts:530-531`; VERSIONS:2693 ② | A, I | two-voice route | not ours (model); converges with the qingshan note's one-speaker-in-frame rule |
| V65 | When a subject reference carries identity, **do not restate appearance in the prompt** (it fights the reference and drifts); keep the full description only on the no-reference fallback | `services/hybrid-orchestrator.ts:3257-3261, 3349`; `minimax.service.ts:256`; VERSIONS:2692 ①, :2023 | A | `gv:pipeline/production-shots.py:90` builds prompt = reference words + prompt | test (GPU proof G1); conflicts with `identity-split-from-state` |
| V66 | Append a fixed identity/outfit anchor sentence at the end of the prompt | `minimax.service.ts:550-551` | A | outfit-change sentence (`gv:.claude/skills/music-clip/LESSONS.md:41`) | covered |
| V67 | Never drop references silently: MiniMax image-01 accepted one (2013 on several); the registry declared 4 and sent 1; an earlier path dropped all and identity collapsed | VERSIONS:238 ⑥⑦, :2425 | A | — | currency (vendor) |
| V68 | `--cref` is ignored on Midjourney V7: identity lock off, images look fine | VERSIONS:332 | A | not our engine | currency |
| V69 | A name variant ("林小满" vs "小满") silently skipped the identity block | VERSIONS:2716 | A | — | lead |
| V70 | Sketches go through the sketch channel, not the reference slots (the model copies the sketch's style) | VERSIONS:1438 | F | blockout as a soft video reference (`gv:pipeline/production-shots.py:7, 21`) | covered |
| V71 | Last-frame chaining helps only same-scene continuous action; deferred | VERSIONS:2692 ③ | C | dropped 11-19 | covered (operator decision) |
| V72 | Many shots in one generation keep identity better than identity blocks plus retries; check the request locally because one rejection loses all six shots; a model without the feature silently returns one shot | VERSIONS:330 | C, A | seven-cut arm B | converges; lead |
| V73 | Remove backgrounds from product and character references before reuse | VERSIONS:2643 | A, E | — | lead |
| V74 | Camera words from the LLM normalised before they reach the video prompt | VERSIONS:2558 | F | — | lead |
| V75 | Aspect guard: more than 15 % off → centre crop | VERSIONS:2552 | F | — | not ours (fixed 1280×704) |
| V76 | First frame never sent to S2V as `first_frame_image`, only among references (max 3) | VERSIONS:2651 | A | — | not ours (API field) |
| V77 | Seed lock: one master seed, or per-shot prime steps | VERSIONS:2849 | A | — | not ours (`camera-position-not-focal-length` rejects fixed seeds as evidence) |

#### Operations and method (no defect class)

| id | rule, our words | evidence | verdict |
|---|---|---|---|
| V78 | Provider breaker: auth or quota 5 min, 429 1 min, timeouts never | VERSIONS:2695 | not ours (local models) |
| V79 | A health probe that costs money is not a health check; stale data must not look live | VERSIONS:308, :282 | not ours |
| V80 | **Incident:** the "add a silent track" self-heal never ran on Linux and returned the input path | VERSIONS:247 ② | currency |
| V81 | Wired-capability gate: every capability needs a consumer outside its producer (Kontext repair, Veo extension had none) | VERSIONS:327 | not ours (registry tooling has its own) |
| V82 | Release review: four read-only reviewers, each finding challenged by a second; mutation tests on every gate | VERSIONS:234 | not ours (process) |

