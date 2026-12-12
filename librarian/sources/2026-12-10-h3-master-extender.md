---
source: "github:ganarajpr/comfyui-h3-master-extender @ 10022756"
kind: practitioner codebase (a builder's multi-clip node pack, first-party sign-offs in the changelog)
url: https://github.com/ganarajpr/comfyui-h3-master-extender
title: "comfyui-h3-master-extender"
author: "ganarajpr (builder)"
commit: 1002275601e3c9f7a28a90a4ef2fb33967ed9cfe
licence: GPL-3.0 (design only, no code copied)
words: about 5 MB tree, 278 files; about 1,300 lines of code read by the 12-10 lander; 12-12 deep sweep at aa9e36e: README, CHANGELOG, HYPERFLOW, DEPLOY-E4 whole (640 lines), prompts/ (12 files) and e4/planpath411 (55 files, every prompt line and rule constant), planpath410 by diff
fetches: 0 (lander and miner)
extracted: 187
accepted: 1
declined: 0
leads: 46
already_covered: 64
untriaged: 7
currency: 7
held: 0
dispatched: 0
applied: 1
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the repo ships render evidence for chain memory or its seam thresholds (a log, a test on real seams, sample clips with prompts); or a gravitone builder lands the continuation grade (re-read the applied row); or the repository ships render logs or clips for its E4 prompts; or the seven-cut route verdict keeps one-generation multi-shot (row 25); or 8 weeks elapse (2027-02-04)"
deep_sweep: "2026-12-12 at aa9e36e (shallow clone, so the diff from 10022756 cannot be listed), run h3-carry-repos-deep-resweep, plan-20261211-210542: docs and prompts/e4 scopes"
---

# comfyui-h3-master-extender, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. This note carries the cluster's one landed
technique and the gravitone builder specs. Sibling notes: [[2026-12-10-h3-long-videos-node]],
[[2026-12-10-minimax-h3-pro-nodes]], [[2026-12-10-hawk-h3-director]].

A two-pass multi-clip node pack for H3. Its motion carry is the known latent-tail mechanism, credited to its
author in its header. What is new is the repair layer around it: a seam-frame shift, a photometric seam
correction, an audio seam stage (pair decode, gain match, entry ramp, declick) and an insert-aware "chain memory".
"Clip validation" is a human approval with a chained cache key, not a check. No threshold in the repo has a test,
log or raw data behind it. Expected yield for the class: one or two repairs worth a rule. That is what it gave.

**Boundary finding.** The pack corrects level at the join, against the previous clip's last four frames, then
lifts every later frame by a fixed 3.5 % (`motion_context_disk.py:1937`, "the same +3.5% stable continuation
lift"): a constant standing in for the sink a clip anchor produces after the join. Its audio stage names the other
half: "the gain offset introduced by independent H3 pair decodes" (`:2365`). ComfyUI core `63be2f9`
`comfy_extras/nodes_audio.py:109-111` divides every audio decode by max(1, 5 x its own std), read by the lander.

## The merged technique (landed)

`continuation-level-matching` in `media-generation/production-ops/video-assembly`. Three of the four repositories
grade or claim to hold level across a continuation join, and they disagree:

| Voice | What it fits | Against | When | Handover |
| --- | --- | --- | --- | --- |
| this pack | luma mean, std, median of first 4 frames; ramp on frames 0-2; fixed +3.5 % after | previous clip's last 4 frames | at final decode | latent carry, so the grade never feeds forward |
| [[2026-12-10-h3-long-videos-node]] | per-channel mean and std over 12 sampled frames, half strength, clamped | shot 1, always | before the handoff frame is cut | the corrected frame is handed on (`render.py:1218-1229`, re-read) |
| [[2026-12-10-hawk-h3-director]] | nothing; claims "same people, place, light" (`docs/long-videos.md:29`) | - | - | raw tail, 60 ms audio crossfade |
| gravitone quest log 11-23/24 (our run) | per-channel offset per frame on the room, smoothed 1 s; plane at the join eased out over 2 s | the graded previous link | in the edit, and the next guide cut from the graded file (`round5/r5.py:114`, `round6/r6.py:200`) | pixel guide clip |

The two sources are independent voices (convergence +1). The miner's draft rule "fit against the origin, never
the previous link" did not survive the lander's read: gravitone's operator-confirmed cut path fits the graded
neighbour, and its 8.3-level sink by 2:14 came from a lossy RGB round trip compounding through neighbour fits
(LOG 306), not from fitting a neighbour as such. Landed instead: grade per frame, hand graded frames forward,
check every link against the origin, make conversions exact. The LongVideos miner's note that gravitone "ran only
one link" is also wrong: rounds 5 and 6 chained up to seven links from graded files.

**Score: 3/0/2, accepted** (new technique in a subject outside `librarian-scan`'s top 15: 2; convergence +1; no
refutation point taken; RISK 0: ComfyUI core, both clones and gravitone code and log opened; a new file plus one
list entry and one paragraph in the golden path, so an append). Mode recorded in `librarian/applied.md`.

**Verified in run (scripts in the lander's scratch, outside every clone):**
- Per-decode normalisation: equal material with decode std 0.25 against 0.30 steps 1.58 dB; 0.18 against 0.30
  steps 3.52 dB; anything under std 0.2 is left alone.
- The dropped 12-01 replica `shift-replica-lat-breath-of-the-organ` (verdict "drop, video and audio quality is not
  representative for any use", its 5.6 and 7.3 dB joins): all eight segment decodes on disk have std 0.009-0.167,
  so the normaliser never fired. The miner's confound is real in general and ruled out for that row.
- The handover bias on our own material, outside the cleaned quest: the 11-19 replica
  `shift-replica-mccc-continuity-r2` (ref2va int8, 4-step turbo, 832x448) returned frame 0 1.8-2.7 levels under
  the PNG it was handed on five handovers, and a sixth (in-graph decode) 2.7-3.4 under the source frame. Six of six
  darker; smaller than the quest's 5.5 at 1280x704. The PNG extraction itself lost 0.9-1.5 levels (default
  conversion), the pipeline loss the technique names.
- Chain arithmetic (supervisor's item 1): 5.5 per link, half-gap correction clamped at 12.75: fed forward -5.46
  at link 8, edit-only -25.75. Holds.

## Triage

Accept bar +3. Phase 7.7: gate=skipped.

| # | Candidate | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | Continuation level: grade per frame, hand graded frames forward, check against the origin; audio steps from per-decode normalisation | 3/0/2 | **landed**, merged with LongVideos row 1 (`continuation-level-matching`) |
| 2 | Insert-aware carry: picture context from before an insert, sound from the true end, a scoped state picture (`chain_memory.py`) | 1/2/1 | lead, render-bound |
| 3 | Seam-frame shift when the step exceeds 1.35x recent motion (`motion_context_ram.py:687-705`) | 1/2/1 | lead; a second implementation for `join-seam-continuity`'s open band question, thresholds unbacked |
| 4 | Fixed frame side per character, eyeline derived | - | covered: `scene-grammar-progression` |
| 5 | Chained cache key | - | covered: `chained-block-identity` |
| 6 | Render-one-pause-approve validation | - | covered: `approval-reads-forward` |
| 7 | Per-subject current-state line, aftermath ledger | - | covered: `identity-split-from-state` |
| 8 | Thinking off for per-clip decisions (1,937 questions, data not in the repo) | - | untriaged, off theme |
| 9 | Repair calls only for render-breaking findings (pilot data not in the repo) | - | untriaged |

## Builder specs (gravitone `pipeline/production-shots.py` at `19c89737`; nothing edited there)

Order: **(a) first, with (b) folded into the same change, then (d), then (c) only after a verdict.** (a) is the
only one the file's own docstring already promises, and every continuation the driver writes is off-level without
it. Use is low today: the operator closed the one-long-take quest on 2026-11-30 and steered H3 toward many-cut
clips, and production defaults to one long generation per shot. So these are correctness fixes for when a
continuation is next used, not a production blocker.

- **(a) Grade continuations (this note, row 1; LongVideos row 1).** Line 30 says "grade the continuation to the
  kept take's room"; line 35 writes "what H3 made, no grade"; the working grade lives only in the cleaned quest's
  `round4/r4.py` `grade()` (kept on disk, gitignored). Smallest change: a job field
  `"grade": {"against": "<previous take, graded>", "at": <its join frame>, "locked": true}` used with
  `guideClip`. After the save, keep `<out>` raw and write `<stem>-graded.mp4`: per frame and channel an offset to
  the reference's room percentiles (outer thirds and top band), 25-frame median, slope 1, fit-and-hold over the
  first 3 s when not locked; exact conversions both ways, BT.709 tags as in `grade()`; log the fitted offsets and
  `levelVsOrigin` in `ledger.jsonl`. Callers cut the next `guideClip` from the graded file. Port our own code, not
  the GPL pack's. **Measure, corrected:** the miner said the grade is CPU-measurable on takes already on disk. It
  is not: the quest's cleanup on 11-30 removed every .mp4, and 0 of the 113 `guideClip` jobs in gravitone have
  their output. CPU instrument available today: the 11-19 replica's E and H chains in the registry's local
  replica folder (single-frame handovers, 1.8-2.7 levels measured above), room level at join, +1 s and end against
  the chain's first clip, before and after the grade. The multi-frame sink needs one new continuation (GPU),
  which is the next real use, not a proof.
- **(b) Cut a clip join on frame 17** (see [[2026-12-10-minimax-h3-pro-nodes]]): one sentence at line 13 and the
  comment at line 104, and `cutAt` in `rec` when `guideClip` is set (17 for a 22-frame clip, 34 for 39).
- **(d) Stale continuation** (see [[2026-12-10-hawk-h3-director]]): line 166 skips any job whose file exists, so
  a continuation survives a re-rendered parent.
- **(c) Guide clip sound** (see the Hawk note): lines 104-106 wire only `GetVideoComponents` output 0.
  Render-bound, and it sits on the route the operator dropped twice (11-19, 12-01); wait for a verdict that keeps a
  native-sound carry.

## Leads

- Row 2, insert-aware carry. Return: a gravitone route continues a take after an insert, with a render judged at
  the final clip.
- Row 3, seam-frame shift. Return: graded seams for its 1.35x band, or `join-seam-continuity`'s band question
  reopened by a measurement.

## Licence and execution

GPL-3.0: design recorded in our words; no code copied into the corpus or the specs. Nothing in the clone was run.

## Deep sweep, 2026-12-12 (`aa9e36e`)

Plan `plan-20261211-210542`, cluster `h3-carry-repos-deep-resweep`, two scoped rows: `--docs` (README, CHANGELOG,
HYPERFLOW, DEPLOY-E4, 640 lines whole) and `--plans` (`prompts/`, 12 files, and `e4/planpath411`, 55 files: every
prompt line, rule constant, regex table and threshold; `planpath410` by diff). The clone is shallow at `aa9e36e`, so
what changed since `10022756` cannot be listed from git. Rows 1-9 and specs (a)-(d) above stand and are not
re-filed. GPL-3.0: design in our words, nothing copied. Sibling note: [[2026-12-10-hawk-h3-director]].

**What the scope is.** About seven in ten lines of the docs are ops for an LLM story planner, a model server and
deploys. The prompt scope is a writing harness for H3 reference prompts: planner, film bible, per-cut decisions, a
code state ledger, a clip writer, post-fixes and one repair call. It ships no clip and no render log. Its own freeze
notes say so ("No render was made", `E4.10-FROZEN.md` in `planpath410`; "Not yet run on a model at freeze time",
`E4.11-FROZEN.md`). Five claims say "measured" (`prompts/builder.md:240-285`, `vendor/prompts/shot_prose.md:5-8`
and `:70`, `location_plate_prompt.md:1`, `decide.mjs:6`), none with a count or files. Its value is a list of
claimed H3 reading mechanisms: speech from prose, the face that gets the line, sound nouns that become pictures, a
plate that holds a set only without room prose, a banned gesture vocabulary. Nothing reaches +3; no content lands.

### Verification (lander)

- **Mechanical, every row:** a script outside the clone resolved every cited line of both catalogues: `--docs` 94
  of 94 rows, 24 of 24 number-bearing rows confirmed at the line; `--plans` 80 of 80 rows with a line (four cite a
  module or prompt section without one), 13 of 14 confirmed, and the fourteenth (5.17 s) is 124 frames / 24.
- **Recomputed:** the long-story estimator (`planparallel.mjs:11`, 380 non-Latin characters a clip) gives 18.5
  clips for the 7,023-character Hindi story that `CHANGELOG.md:82` ran as "about 10 clips". It decides only
  splitting, so it is harmless, but it does not fit its own example.
- **Read by hand (22 rows):** X01, X07 (`checks.mjs:144-157`), X10, X11 (`writer.mjs:136`), X13, X19, X26, X27,
  X28 (`location_plate_prompt.md:1`), X48, X49, D08 and D09 (`README.md:188`), D19 (`CHANGELOG.md:92`), D22, E04
  (`CHANGELOG.md:21`), E05 and E06 (`CHANGELOG.md:38-41`), C02; the vendor guide's own soundscape examples (both use
  "a low ventilation hum": base guide line 191, reference guide line 287, as mirrored in gravitone); gravitone
  `19c89737` `music-clip/LESSONS.md:41, :61, :73`, `music-clip/SKILL.md:380-389`, `production-shots.py:24, :124,
  :160-170`, `lib/music-clip/shotlist.ts:22-29, :137-151`; registry `performance-direction.md:34`.
- **Miner proposals not taken:** the dialogue-framing proof (`--plans` P1) and the plate and gesture proofs (P2, P3)
  name no production that would use them ("the next kept production"), so they are not banked; each stays a lead
  with a return condition. No miner error in the citations.

### Triage (lander re-score; bar +3, G/R/C)

| # | Row | Catalogue | Score | Outcome |
| --- | --- | --- | --- | --- |
| 10 | A line spoken by a visible cast member is never framed wide or top-down; raise it to a medium | X07 (a code rule, no count) | G 1 +1 convergence (h3md P75, prose from its own demos) − R 2 (neither measured; h3md's lander scored it −1, T11) = **0** | lead, as h3md T11. Return: the next production with a line or a song in a wide shot. Flag in spec E1 |
| 11 | With a room plate attached, write no room prose; a named sound source invents its place | X28, X14 | G 2 +1 convergence (michaelweber a1.Q11, no room words on close-ups) − R 2 ("measured on this system", no count; the opposite rule in h3md P33 holds where there is no plate) = **+1** | lead; voice on `shift-replica-icfs-shot-reference-subset`. Return: a plate shot of ours gains objects that are not on the plate |
| 12 | Prose that says or implies speech outside the dialogue markup gives voice-shaped noise; a denial still asserts speech; voice words in the soundscape summon voices | X01, X02, X12, X15 | voice | **voice on** `shift-replica-mwsf-speech-fence-and-length` (its claim is that the whole prompt is candidate speech) |
| 13 | Word ceilings: 2 x (shot seconds − 1), 2.2 words a second for the planner, 2.6 for sizing; a word floor of max(350, 120 x cuts) | D09, X10, X63 | voice | voice on the mwsf row; the 1 s reserve matches michaelweber's lead |
| 14 | Gesture and mouth words (nod, blink, glance, shrug, jaw squeeze) are banned even negated | X48, X49 | not scored | **contested, recorded** below |
| 15 | "Never name what is not worn" when the outfit changes | D19 | not scored | **contested, recorded** below |
| 16 | Hum, drone, tone, swell and pulse in the soundscape are heard as a score | X11, D13 | not scored | **contested, recorded** below |
| 17 | A negated presence asks for the thing; never write "empty" for an action zone | X25, X26 | not scored | **contested, recorded** below; voice on the `jdmv` row's exclusion arms |
| 18 | A gaze negation toward a competing object already in frame steers attention; the object named most often wins the frame | X20 | G 1 +1 (JavaDerek 31's boundary) − R 1 = **+1** | lead; voice on the `jdmv` row's exclusion arms |
| 19 | Never name skin marks or colour; tears are "eyes glisten at the lower lid" | X27 | G 1 +1 (h3md P92) − R 2 (the repo's own `aftermath.mjs` carries tear and sweat traces) = **0** | lead |
| 20 | A screen in frame is a light; describing its content turns the device to the camera | X21 | G 1 − R 0 = **+1** | lead (one voice, "measured" 09-19 with no count) |
| 21 | The speaker is the last subject tag before the line; a same-gender pair speaks A then B, and A does not speak again in the clip | X03, X08 | G 1 − R 0 = **+1** | lead, in the blocker-5 test set for casts of 3-5 |
| 22 | Audit the plan's cuts for state contradictions (place, light, who, wardrobe, props, posture, condition) in code, then one reading pass, then one bounded repair | D01-D03 | G 2 − R 1 (shipped in the tool, no clips; our record has render-side drift, no plan contradicting itself) = **+1** | lead, spec E3. Return: a state jump at a cut that its own plan contained |
| 23 | Real CFG on pass 1, with a negative that carries the same references as the positive | E05, E06 | G 1 − R 2 (contradicted by h3md P88 and core's own H3 blueprint, `BasicGuider`) = **−1** | lead. Our "base at 20 steps no better than turbo" (`production-shots.py:32-33`) was at CFG 1, as core ships it |
| 24 | First-step diversity LoRA on the Flex 6-step grid | E04 | G 1 − R 1 (not on disk, unmeasured) = **0** | lead (the grid equals our Flex knots, recomputed by the miner) |
| 25 | One H3 generation holds about one shot per 3 s, none under 2 s | D08, X61 | G 2 − R 1 (one seed of ours missed its 2.0 s cut) = **+1** | lead, held with the seven-cut route verdict |
| 26 | The founder made chain memory the default (11-20) | C02 | currency | currency for lead 2; carry stays not ours |
| 27 | A draft conditioned at the final's size predicts the final | E09 | G 1 − R 0 = **+1** | lead |
| 28 | A ref2va Flex build and a DMAD refiner as a shipped default; refine starts at 0.25 and 0.8653 | E02, E03 | currency | currency for the 12-11 two-stage pick |
| 29 | A repair is kept only if the issue count does not grow and every untouched sentence stays byte-identical | X78 | - | untriaged, detail for row 9 |

### Contested, both sides recorded (nothing lands; for the operator)

- **Gesture words (row 14).** For the ban: the writer prompt (`prompts/shot_writer_shots.md:38-39`) says nod,
  blink, glance, shrug and mouth squeeze fail even negated, with strain moved to the brow, jaw hinge, throat and
  breath. No failure is described and nothing was measured. Against: `performance-direction.md:34` counts "two head
  nods" as a good observable beat, and JavaDerek row 8 found a settled glance keeps the face. A test would need a
  kept close-up with a line; none is named.
- **Naming what is not worn (row 15).** For: `CHANGELOG.md:92`, wardrobe from the story and identity from the
  picture, the old outfit never described. Against, measured: gravitone `music-clip/LESSONS.md:41`, where naming
  what she is not wearing fixed a redrawn hoodie (K32, K47). Ours stands.
- **Hum words (row 16).** For: `writer.mjs:136`, a hum or drone in the soundscape is heard as score. Against: the
  vendor's own examples write "a low ventilation hum". It matters only on takes that keep H3's sound.
- **Negated presence (row 17).** For: `hybrid46/negation.mjs`, `writer.mjs:137` and the plate template: "no one
  else" asks for someone, and an action zone is written as open ground, never "empty". Against, measured:
  `music-clip/SKILL.md:382-383`, "the hall stays empty; no figures appear" stopped H3 filling an empty set, and
  `LESSONS.md:61` removed an invited guitar by naming it. The extender's own measured line (row 18) narrows it: a
  negation toward something already in frame steers attention.

### Apply list (gravitone `19c89737`, read only; nothing edited there), by top-8 blocker

- **b5 dialogue and b1 identity: E1, report-only prompt lint.** Seam: `pipeline/production-shots.py` `main()`
  (`:164`, after `json.load`, before `graph(j)`). Extend h3md spec H8 (format lint) and H5 (speed words): findings
  go to `rec.promptWarnings`, never block. New flags, in our words: a speech verb or "speaks/says/answers" outside
  the dialogue markup on a job with `"sound": true`; voice words in the soundscape; a line inside a `[Shot N]`
  whose framing words say wide, establishing, top-down or overhead (row 10); a room plate among the references
  together with more than a handful of room nouns in the description (row 11, information only). Before/after: run
  it over the job files already on disk; a flag on an accepted take is a false positive and sets the floor. A full
  video shows the fix as fewer takes with stray syllables before a line, judged by listening.
- **b5: the speaking prompt** is michaelweber spec W1 (`comfyH3Ref.ts:37` writes `speaks, in the voice of <Audio 1>,
  saying:`, itself a speech description outside the markup, row 12). Held behind the mwsf row; nothing new.
- **b1 and b4: E3, the plan seam audit** (lead, built only when its return fires). `lib/music-clip/shotlist.ts:22-29`
  `PlannedShot` has set, cam, units and note and no state; `checkList` (`:137-151`) checks timing only. Smallest
  change: optional `opens` and `ends` (place, light, who, and per person position, wardrobe, props, condition), and
  one pass in `checkList` over consecutive shots that errors when an opening is ruled out by the previous ending or
  names someone absent from the cast. Code only. Before/after: run it over a kept shot plan and count flagged
  pairs; on the next full video, count wardrobe or prop jumps at cuts.
- **b1: no change for row 15.** `LESSONS.md:41` stands.
- **b2, b3, b7, b8:** no new spec. Gesture words wait for a named shot; screen-as-light (row 20) and stopping hands
  are motion-line guidance if a lead returns; hum words are in E1's flags at most.

### Catalogue (merged from both scoped reports; our words; Check = the lander's verification)

Defect classes A-O and blockers 1-8 are from `.ai/shift/runs/discovery-1211/our-bugs.md`. "gv" is gravitone at
`19c89737`; JD, MW, QS are tonight's JavaDerek, michaelweber and qingshan notes; h3md is
[[2026-12-12-h3md-director]]. Scores inside the Verdict column are the miner's; the triage table above is the lander's re-score and governs. A "v" in Check means the cited lines resolved in the clone.

#### Scope README, CHANGELOG, HYPERFLOW, DEPLOY-E4

Evidence prefixes: `R` = README.md, `CL` = CHANGELOG.md, `HF` = HYPERFLOW.md, `DE` = DEPLOY-E4.md (its own line
numbers). Defect classes A-O and blockers 1-8 are from `discovery-1211/our-bugs.md`. "ops" means the line has no
defect class.

#### Plan, story and prompt rules (the yield)

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| D01 | Before rendering, check every cut of the plan: read clip N-1's planned end state and last shots against clip N's planned start and first shots, plus every clip that changes wardrobe or props inside itself. Flag wardrobe, prop, posture/position and condition jumps, naming the clip that departs from the plan and a one-sentence fix. Rewrite only the flagged clips, once, with the complaint attached. There is no second check, and an unreadable answer changes nothing | CL:58 | A, C, M / 1, 4 | `gv:lib/music-clip/shotlist.ts:137-151` `checkList` checks timing only. `PlannedShot` (:22-29) has no state | **lead (+2)**, see 2 #1 | v |
| D02 | Cheap code checks at every seam before any model check: an opening in a place or with a person that the previous end state rules out, and a name in no cast sheet. These are warnings only. Only a wrong count or an unparseable reply triggers a retry | R:165 | A, M / 1 | absent | **lead**, folded into D01 | v |
| D03 | Each clip's end state names the location, the time and light, the exact last action, and every on-screen character's position, wardrobe, props and state. A plan reply missing it counts as a failed check | CL:91 | A, C, L / 1, 4 | MW a2.H4 (initial and final pose per beat) covers pose and aftermath | covered (MW a2.H4, 12-10 #7). **New detail: "time and light" as an end-state field**, folded into D01 | v |
| D04 | The end state is written twice: closing clip N ("at the end of this clip") and opening clip N+1 ("opens exactly where clip N ended"), but only when N+1 directly follows N in the plan | CL:91; R:185 (OPENS/ENDS blocks) | C / 4 | n/a | not ours (a carry form of D03; the 11-19 drop) | v |
| D05 | Write beats in parallel chunks. Each chunk gets the brief, the cast sheet, the whole outline with every beat's end state, its neighbours' beats and its first beat's opening state, and never another chunk's prose | R:165 | M / 6 | Codex/Claude plans in one pass | not ours (LLM throughput; our plans are short) | v |
| D06 | A beat is one filmable moment: who is where, what they physically do, what visibly changes. Every line is quoted with its speaker named in the same sentence. A character is described in full once, where they first appear. Physical state is stated and carried | R:164 | H, M / 3, 6 | mem film-craft-before-keyframes; MW a2.H4 | covered | v |
| D07 | Drama rules for shot plans: a cause for every clip, no replays or resets, enter and exit each scene on a visible action, fixed frame sides, locked cameras, stillness as acting | R:188 | C, F, M / 4, 6 | scene-grammar-progression (frame side), QS (locked-off), film-craft memory ("each join eases to rest") | covered. "No replays or resets" is our ease-to-rest defect stated as a plan rule | v |
| D08 | In a clip of s seconds, plan ceil(s/3) to ceil(s/3)+1 shots, each at least 2 s | R:184, R:188 | C, K / 4 | seven-cut arm B: 7 shots in 15 s. Seed 1 missed the one 2.0 s cut (a single-frame spike, `ar:.ai/shift/replicas/shift-replica-vpc-seven-cut-fight/RESULT.md:23`) | **lead (+2)**, held for the seven-cut route verdict | v |
| D09 | A spoken line in a shot has at most 2 x (shot seconds - 1) words: about 2 words a second with 1 s kept free. The Story Writer sizes a beat's speech at about 2 words a second | R:188; R:163 | I, K / 5 | `gv:lib/imaging/video/comfyH3Ref.ts:37` `speakingPrompt`, no length check. H3 clip length fixed | **currency**: a fourth figure beside Hawk PS-35 (2 wps), MW a1.S08 (1 s lead + words / 2.6) and QS 54. The 1 s reserve converges exactly with MW's lead. Feeds the held `shift-replica-mwsf-speech-fence-and-length` | v |
| D10 | Banned words in shot text (stock gestures, mouth squeeze, marks on skin, music words). A shot that uses one is asked again once | R:188 | I, D, J / 5 | absent | pointer only: the list lives in `prompts/shot_writer_*.md` (sibling `--plans`) | v |
| D11 | A speaker keeps one id for the whole film (`(S1)`, `(S2)`) | R:108 | I / 5 | two-voice route binds speakers | covered (vendor format, MW a1.S34) | v |
| D12 | A voice nobody sees is an off-screen voice and never a Subject. Its cut either shows no face, or says that the visible character's lips are pressed shut | R:108 | I / 5 | two-voice plan: listener lips closed by prompt | covered: converges with MW a1.S34, MW a2.I1 and QS 52 (a fourth voice, no new mechanism) | v |
| D13 | `non_diegetic_music` stays N/A unless a score is asked for. Hum, drone and resonance words are swept out of the soundscape text | R:108; R:116 | J / 7 | `gv:pipeline/production-shots.py:14` keeps H3 sound only on `"sound": true` | **lead (+1)**: no stated failure in scope. It matters only on takes that keep H3 sound | v |
| D14 | Every spoken word goes into the plan verbatim, counting and repeated calls included, and is checked across clips. Code checks the draft for verbatim lines, speakers, cut markers, durations, negations and spatial words, and repairs where a check fails | R:108 | I, M / 5 | two-voice route pre-times lines | covered (verbatim lines: MW). The **"negations" check** is a pointer to the sibling: it bears on the h3md P88 / LESSONS:61 conflict over negative wording | v |
| D15 | One film bible fixes who and what exists, with an acting profile per character. One small decision call per clip picks who is on screen, the staging and which references to attach | R:108; R:122 | A, M / 1 | refs 0-3 per shot by hand (`production-shots.py:6`) | covered (Hawk PS-08; MW held `icfs-shot-reference-subset`) | v |
| D16 | A ledger carries positions, wardrobe and props from clip to clip | R:108; CL:60 | A / 1 | state in shot prompts by hand | covered (12-10 #7) | v |
| D17 | A visible change the plan declares (a tear, a torn sleeve, an oil sheen) is carried into the subject line and the retention line of every later clip until the plan resets it | R:108 (E4.8); CL:84 | A, E / 1 | `identity-split-from-state` says to promote persistent state to a reference variant | covered (12-10 #7; identity-split-from-state, which prefers a picture to words) | v |
| D18 | Describe each subject in its opening state only. When a later value applies, drop that axis's opening wording from the base line, so "dry cheeks" never sits next to "now with wet tear trails". A trace value reads as a noun phrase after "now with". The planner is asked for the aftermath of every beat, and the check needs an axis of the cue's kind (crying needs tears, eyes or cheeks) | R:108; R:135; CL:81; R:144 | A, E / 1 | not stated as a rule in the corpus. MW a1.R39 and a2.C8 carry aftermath on guides | **lead (+1)**: a prompt-contradiction rule for text-described state. Our technique prefers a reference variant. Measured only as "0 contradictions" on 3 stories, with no before count | v |
| D19 | The reference picture supplies identity only. Take wardrobe from the clip's ask, then the previous end state, then the story, and the picture's own outfit only when all three are silent. Mark the subject `partially_preserved` (identity kept, clothing replaced). **Do not describe the old outfit or name what is not worn** | CL:92; CL:86 | A / 1 | `gv:.claude/skills/music-clip/LESSONS.md:41` (K32, K47): "names what she is NOT wearing" fixed the redrawn hoodie | **conflict, not adopted.** The order and `partially_preserved` are covered (`gv:lib/production/draw.ts:99-116`; `reference-shows-only-invariants`). The "never name what is not worn" half is unmeasured in scope and contradicts our measured lesson. h3md C2-105 sides with us. The lander records it as a dissenting voice | v |
| D20 | A writer that cannot see a reference must not guess what it shows: label it as attached and undescribed, and take wardrobe from the ask, the previous clip and the story | R:95 | A | our prompt writers see pictures | not ours | v |
| D21 | Picture binding: one call shows the model every picture with the entity list and asks which single entity each shows, or "unused". The reply is checked: every picture answered, every id real, one picture per entity, one retry with the complaint. Prompts cite global picture numbers. An entity with no picture is "described in words only". This call keeps thinking on (2048), because with thinking off it missed a character | R:127; R:117; CL:84 | A / 1 | refs bound by hand-written `words` (`production-shots.py:6`). We use three pictures of one character (LESSONS:39), against their one per entity | not ours (we bind by hand). The thinking detail is new beside 12-10 #8, filed under it | v, numbers 1/1 at the line |
| D22 | Every connected picture is attached to every clip's render, even when the prompt cites only some. The docs call this untested | R:150; DE:90 | D, A / 8, 1 | refs per shot | covered: converges with Hawk PS-08 and PS-10 (uncited references drift or add people). The source itself names it as a risk | v |
| D23 | The story planner works from the text and never sees the pictures, because it runs before the bible exists | R:152 | A | n/a | not ours | v |
| D24 | Re-planning never runs by itself on a story edit, because that would discard rendered takes. Typed clips are planned around as bridges, "Plan more" continues from the carried state, and only empty clips change (seed fixed), so cached renders stay valid | R:100; R:185; CL:94-95 | ops (retake cost) | board-first edits by hand | covered: same principle as h3md C2-013 (re-render only what changed, lock the rest) and 12-10 #5 | v |
| D25 | A fill run ends at the shot lists: read them, then rewrite, then render | R:186 | M / 6 | board-first review before GPU | covered (`approval-reads-forward`, 12-10 #6) | v |
| D26 | Plan from the raw asks of earlier clips, never from their model-rewritten prompts | R:183; R:98 | M | n/a | not ours (no rewriter chain) | v |
| D27 | Default rewrite system prompt: a Ref2VA builder (six sections) when references are present, the vendor guide for T2VA | R:97; CL:98 | — | round-3 format (`production-shots.py:25-27`) | covered (vendor format, Hawk PS-16) | v |
| D28 | E4 plans only 15 s clips. Other lengths were never measured | R:148 | K | 124 frames per take | not ours | v, numbers 1/1 at the line |
| D29 | A story over about 14 estimated clips is planned in parts of about 8, each told how the film so far ended and which entities and speakers exist. Estimate: 700 Latin or 380 other-script characters a clip | R:121; CL:82; DE:102 | M / 6 | n/a | not ours. **The estimator does not hold** for its own Hindi example (18.5 against about 10) | v, numbers 3/3 at the line |
| D30 | Write all characters as adults | R:164 | — | — | not ours (policy, no defect) | v |

#### Render engine, sampling and decode (model-generic H3 where marked)

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| E01 | Two-pass default: a 608x352 draft, a learned 3D latent upscale, then a 1280x720 refine | R:15; R:198 | L / 2 | the 3D upscaler is on disk (`models/latent_upscale_models/minimax_h3_latent_upscaler_3d_conv_v1_fp16`); 12-11 two-stage verdict arm c | covered (hearmeman rows 1+2; 12-11 verdict) | v |
| E02 | Default recipe: the Pika flex **ref2va** LoRA, 6 steps, euler/simple, then the DMAD refiner LoRA in replace mode on pass 2 (founder, 11-17). HyperFlow 8-step lost on both speed and quality | CL:49-50; R:204; HF:3 | L / 2 | our Ref2VA driver runs `minimax_h3_ref2v_turbo_4step_v0.1` (`gv:pipeline/production-shots.py:48`). Flex exists here only as the **fl2va** build (`gv:lib/imaging/video/comfyH3.ts:35`). Neither the Pika ref2va file nor DMAD is on disk | **currency**: a shipped pipeline's independent pick of the Flex family converges with our 11-19 Flex pick. A ref2va Flex build exists and is new to the corpus. Not proposed: the ref2v ghost fix (er_sde/beta at 0.6, LESSONS:58) is tied to the current LoRA | v, numbers 2/2 at the line |
| E03 | DMAD refine = one step at denoise 0.25 (`pass2_steps` 4). pi-H3 refine re-noises to about 0.8653 (2-step) or 0.6957/0.8993 (4-step tails) | HF:19; HF:74; HF:87-90; CL:23 | L / 2 | arm c refines from the Flex tail at 0.571 | **currency** for the refine-start question (hearmeman starts near 0.909): two more practitioner start points. Unmeasured in scope | v, numbers 4/4 at the line |
| E04 | First-step diversity LoRA: run the first step of the 6-step grid (1.0 to 0.973) with the turbo LoRA plus a "ReDiverse" LoRA, then the remaining steps plain, same seed, no added noise. It restores the diversity distillation removes. The founder's Standard preset turns it on at 1.0 for 1 step | CL:21 | G, L / 2 | same grid as `gv:comfyH3.ts:37` (recomputed: identical). The LoRA is not on disk | **lead (+1)**: new to the corpus, no measurement in scope, needs a download. No proof: no gravitone decision names diversity as the defect | v, numbers 3/3 at the line |
| E05 | Real CFG on pass 1 ("Base + CFG", default CFG 4.5, 24 steps; or 8 CFG steps then Pika). The founder's stated reason: a few-step distilled LoRA at CFG 1 has no negative and collapses outputs toward typical ones | CL:38-40; CL:43 | G, L / 2 | `gv:production-shots.py:124` always `BasicGuider`, including `"turbo": false` at 20 steps. Core's own blueprint does the same (`ComfyUI/blueprints/Image to Video (MiniMax H3).json`: BasicGuider, 20/6 steps) | **lead (+1), conflict**: h3md P88 says H3 is CFG-distilled, and core ships the base without CFG. The repo calls the mode "for tests" and reports no result. So gravitone's "base at 20 steps no better than turbo" (`production-shots.py:32`) was measured at CFG 1. That fits core's own setup and is not shown to be a confound. No proof (no use named) | v, numbers 2/2 at the line |
| E06 | When CFG is on for a reference model, the negative branch carries the same references, video and audio as the positive (same packed layout). CFG then amplifies only the text difference, not "references present against absent", which would push identity, wardrobe and the previous look to extremes. An empty negative means "unconditional on the references alone" | CL:41 | A, L / 1 | never used (CFG 1) | **lead (+1)**, model-generic H3. `negative-prompting` covers the absent channel at CFG 1, not the layout match. It returns with E05 | v |
| E07 | Expert hand-off on one schedule: one model takes the early high-noise steps (anatomy, pose, composition, prompt compliance) and another finishes the low-noise steps (materials, texture), with no added noise and no merged weights. A later hand-off means safer anatomy and less texture | HF:38-53; CL:46 | G / 2 | Flash is not on disk | not ours (no second model). The principle is generic but carries no data in scope | v |
| E08 | The latent upscaler was trained on clean latents. Upscaling a mid-schedule x0 estimate is experimental | CL:70 | L | we upscale the finished draft | covered (consistent with arm c) | v |
| E09 | A pass-1-only draft encodes its text at the final's 720p size, so the draft equals the pass 1 of a 720p render, and the draft cache survives pass-2 changes | R:214-215; CL:76 | L, K / 2 | arm c draft at 640x352 | **lead (+1)**: "a draft predicts the final only when conditioned identically". `resolution-as-stage-property` covers drafts, not this condition. No seam read deeper | v |
| E10 | x0 dump per pass-1 step: relative L2 on a low-passed x0 (structure), its residual (detail) and low-pass frame differences (motion), each against the last step. When structure and motion are near zero and detail is still large, the remaining steps only add detail. This picks the pass-1 to pass-2 hand-off | R:229-245 | L / 2 | arm c start chosen by verdict | **lead**: an instrument for the refine start. Converges in kind with h3md K12 (an x0 preview with a different use). No use while the 12-11 pick stands | v |
| E11 | Window pass 2 in time only above an 800 px short side. At 720p, refine the whole clip in one window: 30 s against 44 s, because 22-frame overlaps add about 40 % tokens | CL:62; R:225 | ops | arm c not windowed | not ours (speed only; not checkable) | v, numbers 5/5 at the line |
| E12 | Flash pass 1: euler, CFG 1, its own 4/6/8 grid, SigmaShift as the base. The base model and its LoRAs do not reach pass 1 | HF:17-18 | — | not on disk | not ours | v |
| E13 | pi-H3 adapters (trained on FL2VA) run on Ref2VA conditioning. pi-Flow schedule `max_raw_t` 0.93/0.96, final step scale 0.6, euler, CFG 1, SigmaShift 12/3 | CL:28; HF:57-63 | — | pi-H3 fl2va pruned rank-64 files on disk | covered (2026-11-30 pi-H3 note P-F2 ran 4-step on ref2va) | v, numbers 4/4 at the line |
| E14 | The DWD pixel head decodes frames at the last step. Dropping it leaves the latent unchanged (a source-read claim); whether the DWD-trained weights decode as well through the VAE "is judged on a render" | HF:65; HF:75 | — | DWD files not on disk | not ours | v |
| E15 | DWD pixels replace the VAE decode, with the same pair buffer, seam shift, crop and colour correction. Refused when the frame count is off the 17k+5 grid | HF:76-78; CL:26 | C, N | n/a | not ours (carry stitching) | v |
| E16 | Sparse attention recipe (start 0.20, dense blocks, sink). A pass-2-only keep rate. Not validated on Flash | CL:85; R:218; HF:28 | ops | not used | not ours | v, numbers 1/1 at the line |
| E17 | X2 detail VAE decodes at 2x, about +23 s per 15 s clip, final clips only, found by its header | R:217; R:23 | L | not on disk | not ours | v, numbers 2/2 at the line |
| E18 | Use prompts under 5,000 characters (dual-sampling example) | CL:68 | — | — | not ours (removed mode). A ceiling beside Hawk PS-44 | v, numbers 1/1 at the line |
| E19 | A Flash pikafold checkpoint needs its companion LoRA at 1.0 | HF:34; CL:48 | — | — | not ours | v, numbers 1/1 at the line |
| E20 | The Turbo SLA graph renders 15 s in about 85-90 s on a 5090. The Standard preset 65-71 s. Presets show measured times | R:68; R:198; CL:66 | ops | Lynx timings differ | not ours | v, numbers 6/6 at the line |
| E21 | `attention_backend` on the node controls both passes whatever the global flag. `--lowvram` has no effect with dynamic VRAM | R:297 | ops | — | not ours | v |

#### Continuity carry (chained H3, dropped 11-19)

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| C01 | Motion context runs in RAM, and continuation seams decode from the previous clip's tail | R:18 | C / 4 | `guideClip` | not ours (dropped 11-19); 12-10 #1, #3 | v |
| C02 | Chain memory is now on by default for new nodes (picture + context), by the founder on 11-20 after an off/on review. Cost 0-6 s per two-clip job | CL:30 | A, C / 1, 4 | n/a | not ours. **Currency for lead 12-10 #2**: its own builder adopted it. Still no render evidence in scope | v, numbers 2/2 at the line |
| C03 | Chain-memory picture: from each clip, keep the latest frame of the shot showing the most people (cuts from frame differences, 3 frames per shot through a face detector) as one extra "weak reference" picture | CL:32-33 | A / 1 | n/a | covered (12-10 #2) | v |
| C04 | Chain-memory context: cut the carried context back to before a trailing insert, in whole cycles, keeping the 17k+5 grid | CL:34 | C | n/a | covered (12-10 #2) | v |
| C05 | The tela backend chains clips through a lossless last-frame PNG plus references, with no chain memory | CL:6; CL:13; CL:15 | C, N | n/a | not ours (single-frame carry, dropped 11-19) | v |
| C06 | Store tela clips as H.264 yuv420p CRF 16 with a lossless PNG last frame and lossless pre-AAC PCM, so caching never re-encodes | CL:9 | N | `continuation-level-matching` (exact conversions) | covered | v, numbers 2/2 at the line |
| C07 | Cut a multi-shot render into frame- and sample-exact per-clip files, with no keyframe dependence | CL:15 | N, K | — | covered (exact conversions) | v |
| C08 | Per-clip refs number pictures 1..k locally, and the identity guide frame is appended as Picture k+1 | CL:74 | A | — | not ours (carry). The ref-subset half is covered (D15) | v |
| C09 | `final prompts` continuity: clip N is rewritten whenever clip N-1's final prompt changes | R:98 | C | — | covered (12-10 #5) | v |
| C10 | Through the scratch folder, chain memory and Final Decode still chain within a run when the cache is off | CL:19 | C | — | not ours | v |

#### Cache, validation, provenance

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| V01 | Clip caching is opt-in and off by default. With it off, nothing persists across runs, and the scratch folder is wiped at each start | CL:19; R:19 | C (stale take) | `gv:production-shots.py:166` skips a shot whose file exists | covered (12-10 spec (d)) | v |
| V02 | Pasted clips get new ids and lose validation, because references and engine settings are not in the fingerprint, so a validated paste would reuse another recipe's render | CL:56 | ops | — | covered (`chained-block-identity`, 12-10 #5) | v |
| V03 | Fingerprints gain a key only when a feature is on, so old caches keep their keys. A backend or attention switch re-renders | CL:16; CL:21; CL:42 | ops | ledger records job path | covered (12-10 #5) | v |
| V04 | Start with one clip, inspect, validate, then continue | R:75 | C | board-first | covered (12-10 #6) | v |
| V05 | A bad per-clip ref list fails before any clip renders | R:216; CL:74 | ops | — | covered (validate before GPU, generic) | v |
| V06 | The render embeds its prompt graph in the MP4/PNG, and a node reads the clip prompts back | R:24; R:221; CL:59 | ops | `ledger.jsonl` records job path and seed | covered (JD 56 seed and stack on the ledger) | v |
| V07 | The system prompt is left out of a clip's fingerprint on purpose, so changing it does not redo rewritten clips | R:97 | ops | — | not ours | v |

#### Ops: model server, VRAM, deploy, transport (no defect class)

| id | Rule, in our words | Evidence | Verdict | Check |
|---|---|---|---|---|
| O01 | Thinking budget is a 1024/2048/4096 dropdown, and odd values map to the nearest | R:96; CL:88 | not ours | v, numbers 3/3 at the line |
| O02 | Send pictures first and byte-identical in every call, with a fixed system prompt, so a prefix cache reads them once. 896 px long side, a multiple of 28 (recomputed: 1,024 / 768 / 9,216 tokens) | R:95; CL:86 | not ours (LLM cost) | v, numbers 5/5 at the line |
| O03 | E4 decision calls run with thinking off: 0.6 points below 2048 (p = 0.48), 4.7x faster (recomputed 4.76) | R:117; CL:84 | already 12-10 #8 (untriaged). Not re-filed | v, numbers 3/4 at the line |
| O04 | Thinking off must be sent explicitly (`thinking: disabled`, or `enable_thinking: false` in the template kwargs). Omitting it means the model thinks | R:125 | not ours (LLM wire) | v |
| O05 | Slot context 65,536. 32,768 cut a long Hindi plan | R:121; DE:100 | not ours | v, numbers 4/4 at the line |
| O06 | Per-call `max_tokens` = slot - estimated prompt (Latin 2.5 chars a token, other scripts 1, a picture 1,100) - 1,024, never below 4,096 | CL:82; DE:101 | not ours | v, numbers 4/4 at the line |
| O07 | A reply cut at `max_tokens` is resent once with a larger cap, never identically. A reply ending inside open brackets counts as cut. An unparseable retry keeps the first usable plan | R:121; CL:82 | not ours (LLM transport) | v |
| O08 | When E4 fails after starting, warn loudly with the cause and the run folder, and fall back to the builder planner. Setup errors still raise | R:121; DE:103 | not ours | v |
| O09 | Every request and reply is stored per run, pictures by hash. A failed run resumes from its stored plan and bible | R:155; DE:72 | not ours | v |
| O10 | The vendored frozen engine is verified by hash against its freeze record, with declared patches reversed. `.gitattributes -text` stops Windows line-ending rewrites | R:141; DE:25; DE:44 | not ours | v |
| O11 | Deploy only with the founder's yes and an empty queue. Restart ComfyUI only with nothing running or pending. Pin the rollback commit | DE:7-13; DE:58; DE:76 | covered: `production-shots.py` waits on the queue | v |
| O12 | An H3 render left about 6 GB reserved, so the in-process LLM server died. Fix: unload models, empty the CUDA cache, 512 MiB headroom, one retry with the headroom that fits | DE:94-96; CL:83; R:220 | not ours (no defect class). Relevant to Lynx (one GPU shared by the LLM and ComfyUI), but no failure is on record here | v, numbers 1/1 at the line |
| O13 | A resident render server gives its VRAM back before ComfyUI allocates, and frees itself after 600 s idle, never mid-render | CL:7 | not ours | v, numbers 1/1 at the line |
| O14 | The Story Writer's server started with 1 slot, so parallel chunks queued. It now starts with min(concurrency, 4) slots | CL:79; DE:114 | not ours | v |
| O15 | One model server per job, shared by the writer and the rewriter when model, context and thinking fit. A 300 s timer closes an unclaimed one | CL:59; R:166 | not ours | v, numbers 1/1 at the line |
| O16 | Call a local LLM directly on loopback, never through the gateway: its render guard refuses calls from inside a running job | CL:90 | not ours | v |
| O17 | Logging on a cp1252 console raised on an en dash or Devanagari. Pass every record through an ASCII-safe filter, and keep real Unicode in stored data | CL:96 | not ours (Windows ops, no defect) | v |
| O18 | Tests replay a stored real run through a mock server byte for byte, and prove builder mode unchanged against a pinned commit | R:157; DE:46-54; DE:88 | not ours | v |
| O19 | "Not tested" is listed honestly: the private server session, Windows paths, the panel, and rendering the produced prompts | DE:90 | currency (source honesty: no render evidence for E4 prompts) | v |
| O20 | tela serve: warm server, `/render` per clip, cancel, restart once, CLI fallback | CL:6; CL:15 | not ours | v |
| O21 | Install notes: versions, folder name, requirements in ComfyUI's own Python, no duplicate packs | R:29-75; R:87 | not ours | v |
| O22 | Launch flags (`--reserve-vram`, `--cache-none`, `--cpu-vae`) | R:268-299 | not ours | v |
| O23 | Troubleshooting: NVENC falls back to CPU; for memory errors reduce duration or resolution, or process clips singly | R:301-309 | not ours | v |
| O24 | Saved-widget migration: append new inputs last and repair shifted values | CL:21; CL:51; CL:87; R:110 | not ours | v |
| O25 | HyperFlow 8-step, PDD and dual sampling were removed. Old graphs run as Pika + DMAD | CL:49-52; CL:72; R:206 | not ours (history) | v |
| O26 | Panel: Copy all / Paste clips, presets, engine dropdown hides modes | CL:24; CL:56; CL:66; HF:96 | not ours | v |

**Catalogue totals: 98 lines** (Plan 30, Engine 21, Carry 10, Cache 7, Ops 26, plus the 4 lines folded into others
(D02, D03 detail, D10 pointer, D14 pointer) counted in place). Leads 11 (D01, D02 folded, D08, D13, D18, E04, E05,
E06, E09, E10, plus the D19 conflict as a dissent). Currency 5 (D09, E02, E03, C02, O19). Covered 30. Not ours 51.
Conflicts recorded 2 (D19 against LESSONS:41; E05 against h3md P88 and the core blueprint). No adopt, no content.


#### Scope `prompts/` and `e4/planpath411`

Evidence prefixes:

- Under `prompts/`: `PP` planner.md, `BU` builder.md, `WP` shot_writer_plan.md, `WC` shot_writer_continue_plan.md,
  `WS` shot_writer_seams.md, `WH` shot_writer_shots.md, `SO`/`SA`/`SWr` story_writer_{outline, acts, write}.md.
- Under `e4/planpath411/`: `SP` vendor/prompts/shot_prose.md, `LP` vendor/prompts/location_plate_prompt.md,
  `CS` character_sheet_prompt.md, `OA` object_anchor_prompt.md, `AM` acting_master.md, `PK` plate_skill_system.md.
  Modules are cited by file name.
- Gravitone (`gv:`) was read at `19c89737`, read only:
  - `PS3` `pipeline/production-shots.py`
  - `H3R` `lib/imaging/video/comfyH3Ref.ts`
  - `MC` `.claude/skills/music-clip/SKILL.md`
  - `ML` `.claude/skills/music-clip/LESSONS.md`
  - `SH` `lib/foundry/scout/sheet.ts`
- Defect classes and blockers (b1-b8) come from `discovery-1211/our-bugs.md`.

#### A. Dialogue and sound mechanisms (class I, J; blocker 5)

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X01 | H3 builds the audio from the prose. Any sentence that says or implies speech without a `<d>` line gives voice-shaped noise. A denial next to a speech verb ("does not speak") still asserts speech. Write the closed mouth as a state ("her lips stay closed") | SP:63-72 | I / b5 | H3R:37 puts the line in plain quotes with "speaks … saying"; no lint for speech verbs outside `<d>` | **test**: new mechanism (prose speech words → noise). Converges with Hawk PS-01/PS-30 (unscripted time is filled with speech) and h3md P36 (plain text gave unintelligible speech). Seam S-I1 | v |
| X02 | Never paraphrase or foreshadow a line ("she is about to answer", "he repeats the name"). Back-reference speech verbs also assert speech | SP:74-79, :96 (banned-string list) | I / b5 | absent | test (folded into X01's lint) | v |
| X03 | The speaker is the **last** `<Subject N>` token before `<d>`. Any other person in that sentence must be a pronoun ("meets his gaze and says") | SP:84-88 | I / b5 | two-voice route; H3R:37 single subject only | **lead**: new beyond vendor and Hawk PS-26 (which only says to carry both labels). Matters only in 2+ subject sentences | v |
| X04 | State the vocal identity (age, register, pace, accent) in words near every tag. Without it "H3 picks a voice at random and drifts" | SP:80 | I / b5 | H3R passes `<Audio 1>` as the voice reference | covered: vendor base :129 (first line), Hawk PS-27. The "every line" stress has no evidence. Not needed where an `<Audio>` voice reference binds the voice | v |
| X05 | `(Sx)` is numbered film-wide in first-speaking order, not per clip | clip.mjs:26-40; SP:84 | I | n/a (one shot = one job) | covered: vendor ref :278; h3md P17 | v |
| X06 | An off-screen line goes on a cut that shows no face. If a face must be visible, its lips are "pressed shut" in the same sentence, because "H3 gives a line to the face it sees" | writer.mjs:129-130; offscreen.mjs (LIPS regex) | I, D / b5 | absent for non-voice-over off-screen lines | **lead**: the no-face cut is the new half. The vendor covers voice-over only (base :136). Converges with WH:45 (a line plays only over its speaker's face or a faceless shot) | v |
| X07 | A spoken line by an on-screen cast member never goes in a wide establishing or top-down framing, because H3 loses the face. The lint raises such a cut to a medium | checks.mjs:144-157 | I, B / b5, b1 | PS3:33 (a dancing face under ~85 px deforms); no framing rule for lines | **test**: converges with h3md P75 (measured: in a wide shot H3 inserted a close-up of the singer or a double exposure) and P80. Extender gives no measurement. See C1 | v |
| X08 | Two speakers of the same gender in one clip: A speaks, then B, and A does not speak again in that clip | WH:46 | I / b5 | absent; our-bugs I: casts of 3-5 fail | **lead**: an unmeasured rule aimed at our open blocker. Converges with Hawk PG-19/PG-20 (same-kind people merge) | v |
| X09 | At most one line per shot. Cut at every speaker change. Put a faceless listener insert before a reply | WH:30, :50 | I, K / b5 | seven-cut arm B: one generation with timed cuts | lead (the insert before a reply serves X06) | v |
| X10 | Word ceiling: at most 2 × (shot seconds − 1) words, minimum 2 (about ¾ of that for non-Latin scripts), with about 1 s of quiet before and after the line. Planner ceiling 2.2 words/s, because "H3 dialogue tends to mangle past" it. Writer sizing 2.6 words/s + ~1 s per utterance + 0.35 s between lines | WH:30; planner.mjs:20, :293; SP:110-124 | I, K / b5 | `H3_FRAMES` fixed (MW S08) | **currency**: three more figures for the held `shift-replica-mwsf-speech-fence-and-length`, beside Hawk PS-35 (2.0 w/s) | v, numbers 3/3 at the line |
| X11 | Soundscape words that sound like music (hum, drone, resonance, tone, chord, sustained note, swell, pulse, thrum, throb) are heard as a score. Voice prompts have no music-like words either | writer.mjs:131-136; bible.mjs (voicePrompt ban); soundvocab.mjs (CORE vs SOUND) | J / b7 | `"sound": true` keeps H3's track on dialogue shots; no lint | **lead**: new. The vendor's own soundscape examples use "a low ventilation hum" (ref :287, base :191), so the source contradicts the vendor. Unmeasured | v |
| X12 | Vocal words (voice, whisper, murmur, shout, word) are banned in the soundscape, because they summon speech | SP:90-94; hybrid46 validate `SOUNDSCAPE_VOCAL_WORD` | I, J / b5 | absent | lead: converges with Hawk PS-01/PS-40 (filler speech). One lint with X01 | v |
| X13 | `non_diegetic_music` is exactly `N/A`. "No score plays" summons one | SP:176 | J | PS3:25-28 format | covered: vendor base :207; h3md P14, P88 | v |
| X14 | Every nameable sound source must already be in the location plate. "Distant hum from the street" invents a street | SP:177 | D, J / b8 | absent | **lead**: sound nouns become pictures. Converges with JD 30 (nouns read at face value) and JD 31 | v |
| X15 | Implied speech (counting, reciting, reading aloud, calling out) is written as the exact words. Counted sequences stay consistent across clips | planner.mjs:71 (UTTERANCE_RULE); utterance.mjs; sequence.mjs; SWr:28 | I / b5 | absent | lead (a source of X01's noise; the lint is X01's) | v |
| X16 | At most one "…" hesitation per line, at the pivot word. Keep a line only if no picture can carry it | WH:68-70 | I | n/a | not ours (screenwriting taste; no render tie) | v |
| X17 | Voice-over phrase and lips-closed sentence; `<scenetrans>`; `<cutoff>`; on-screen text verbatim in quotes | BU:177-206 | I, O | — | covered (vendor base :127-142, ref :221) | v |

#### B. Nouns, negation and strays (class D, E; blockers 8, 3)

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X18 | A mimed or pretended object: write only the motion of the hands and never name the object. "The renderer draws every noun it is given" | writer.mjs:138; hybrid46 validate (imagined rule) | E, D / b3, b8 | ML:61: "mimes playing a guitar with empty hands, no instrument anywhere" drew none | covered: ML:61 (ours, measured) plus JD 30. Our fix names the guitar and still held, so the extender's stricter form adds nothing | v |
| X19 | Write every absence as a substitution: name what IS there ("eyes stay on the ledger", not "does not turn"). Post-fix table: "do not move" → "stay still", and so on | writer.mjs:137; postfix.mjs:113-131 | D, G | MC:388-389 (prohibitions go in the positive line) | covered: `negative-prompting`, h3md P88. Our "the hall stays empty; no figures appear" (MC:382-383) works on a guidance-distilled model, so ours is the proven form | v |
| X20 | **Boundary:** a gaze negation toward a competing target that IS in frame works ("eyes on Rahul's face, not the phone"). The object named most often wins the frame, so count mentions | BU:240-260 (measured 09-19) | D, B / b8, b1 | absent | **lead**: refines JD 31 (an exclusion is inert where the scene already holds the noun). A mention-count lint is CPU only | v |
| X21 | A screen is a light source. Describing screen CONTENT turned the phone to the camera every time; describing screen LIGHT on the face kept it in hand | BU:268-284 (measured 09-19) | E, D / b3 | absent | **lead**: new to the registry (only `data-video-art-direction` mentions screen glow, as a look). n unstated; one voice | v |
| X22 | Never name an absent modality (no "silent", no "without music"). Keep on-screen text minimal | BU:224-229 | J, O | — | covered (X13, X19; vendor) | v |
| X23 | A reference sheet's props appear in every clip, so a sheet carries only objects held in EVERY clip, usually none | refslots.mjs:138; refchecks.mjs:89-104 (`prop_on_sheet`) | D, E / b8 | SH:62 "no props, no text" | covered (our sheet already shows no props) | v |
| X24 | A busy costume (≥90 words) adds "the figure has exactly two arms" to the sheet prompt | refslots.mjs:183-196 | D, A / b8 | absent | lead (+1): image-model guard, attributed to "character skill", no count. Our sheets are Codex image_gen | v, numbers 1/1 at the line |
| X25 | A plate prompt describes the empty action zone as open ground while its surroundings are dense. It never says "empty / barren / still". Materials reflect; they do not glow | PK (slot rules) | D, L / b8 | MC:382 "H3 fills an empty set" | **lead**: converges with MC:382-383 on the failure (an empty set gets filled) but offers the opposite remedy (avoid the word "empty"). Image-model prompt, not H3. The glow half converges with h3md P19 | no line cited |
| X26 | A negated-presence clause ("no one else is in the room") asks for the thing. "Off-screen" is allowed only with a speaker id | hybrid46/negation.mjs | D / b8 | MC:382 "no figures appear" (works for us) | converges with JD 31 and h3md P88. Our evidence says it held, so this needs a scenario test, not adoption | no line cited |
| X27 | Never name skin marks or skin colour (sweat, blood, flushed, pale, glowing). Tears are "eyes glisten at the lower lid"; dirt goes on clothes and the set | WH:40; WP:30 | A, L / b1 | absent | lead: an identity guard (skin words re-render the face). **Contradicts the repo's own `aftermath.mjs`** TRACE_TEMPLATE (tear or sweat traces carried), so the two generations disagree. Converges with h3md P92 (skin words made the model render skin) | v |

#### C. Framing, set and camera (class B, C, F, L; blockers 1, 4)

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X28 | **One clean wide plate, empty of people, holds the set across cuts with no room prose. Restating the room in each cut makes H3 invent furniture.** Everything the scene ever needs goes on the plate | LP:1, :21; SP:177 | F, C, D / b4, b8 | PS3:24 (the plate owns the view; give it only to the shot that is the plate's angle) | **test**: new half (no room prose). Converges with MW a1.Q11 (no room description on close-ups). **Conflicts** with h3md P33 (write the place in full in every window, but there with no plate). Condition: plate present → no room prose. See C2 | v |
| X29 | Every camera move has a cause; "a move with no cause is a move the render will smear" | BU:144-173 | F, G / b4, b2 | — | covered: `movement-motivation` | v |
| X30 | Each cut names its camera with an exact term from a closed list; a paraphrase is invisible to the lint. No two adjacent cuts use the same term | SP:178; decide.mjs (20 moves); checks.mjs:146-157; PP:10 | F, K | — | covered: h3md P101 (vendor camera words), `scene-grammar-progression` | v |
| X31 | Every described composition must be photographable from the stated camera | SP:175 | F, B | — | covered: `camera-position-semantics` | v |
| X32 | Restate each person's frame side and wardrobe in every shot; sides hold across cuts unless a crossing is shown | SP:174; WH:44 | A, C / b1 | bible strings verbatim | covered: 12-10 #4, Hawk PS-43 | v |
| X33 | A single framing states "frame left/right" plus an eyeline "off-frame" to the opposite side | writer.mjs:147-157 | C, B | — | covered: 12-10 #4 | v |
| X34 | Coverage: a dialogue or new scene opens wide or medium-wide, never on a close-up. A close-up or insert only for a turning point, key prop, stressed line, key reaction or held look. At least one non-close shot | WH:49-51 | K, B | — | covered: `scene-grammar-progression`. Note the tension with X07: open wide, but put no line in the wide | v |
| X35 | Default angle: side 45° at eye level. High angle only for a verdict, slightly low only for a pressing antagonist, at most one per clip | WH:52 | F | — | not ours (house taste; no render tie) | v, numbers 1/1 at the line |
| X36 | Despair plays wide; shock plays in a locked close-up. At a decision, show the result | WH:53-54 | M, K | — | not ours (taste) | v |
| X37 | "Locked", or one move with a start, a stop and a reason. No drifting, orbit or whip pan. Each shot has one job; one shot's end is the next one's start | WH:55-56 | F, G / b2 | QS locked-off tripod sentence | covered: `movement-motivation`; QS | v |
| X38 | No camera brands or lens numbers | WH:35 | L | — | covered: prompt-dialect matching | v |
| X39 | Fights: start mid-blow. The camera moves in every fight shot (arc under 90°). Medium or medium-wide, head to knee. Name the weapon hand, path, contact point and reaction. Both fighters act every 3 s; ≥2 s per exchange. A middle clip ends still moving. Damage on gear only | WH:73 | H, G / b3, b2 | seven-cut S7 "no throw is shown" | **lead**: "name hand, path, contact point" converges with Hawk PG-06 (the camera must see the contact point). The 3 s / 2 s figures are unmeasured | v, numbers 1/1 at the line |
| X40 | The scene's ordinal reference numbers are fixed by `references[]` order | SP:60 | T | PS3:90-96 picture order = refs order | covered | v |
| X41 | Reference choice per clip: force speakers, one location and one pictured character; order characters → objects → locations; over 9 refs, drop objects first | clip.mjs:97-114 | A / b1 | refs 0-3 per job | covered: Hawk PS-08, h3md P35. The drop order is a small lead | v |
| X42 | A recurring thing earns a reference image at character ≥2 clips, object ≥2, location ≥1 | refchecks.mjs:183 | A | board-first | covered: Hawk PS-52 | v |
| X43 | Character sheet: full body, front, neutral, plain background, no props, no second person. Relational detail (whose hair, which garment) | CS | A, L / b1 | SH:62 plain mid-grey, three-quarter, head and shoulders | converges with h3md P64 (a plain grey background pulls the video into a grey studio): the extender uses the practice h3md warns against. No evidence here | no line cited |
| X44 | Object anchor: the object alone, scale given against a hand, no text | OA | E / b3 | absent | lead (+1) | no line cited |
| X45 | Sheet prompts use mixed colour names, never base colours, no evaluative words, positive only ("Qwen runs at cfg 1.0 and ignores negative prompts") | refslots.mjs | L | Codex image_gen | covered: `negative-prompting`; templates showed no edge (12-10 A/B) | no line cited |
| X46 | Plate prompt: 400-550 words in 10 slots, six depth planes of 2-5 objects, ≥45 named objects | PK; refchecks.mjs (PLATE_WORDS, PLATE_OBJECTS_MIN 45, PLANE_RANGE) | L, F | Codex plates | not ours: the 12-10 blind A/B found no edge for still-prompt templates | no line cited |
| X47 | Refslot render sizes and seeds: character 2304×1312 four-panel, seeds [814952494, 21]; location 1664×928; object 1408×1408 | refslots.mjs:15-19 | T | — | not ours (their image model) | v, numbers 8/8 at the line |

#### D. Acting and motion (class G, H, A; blockers 2, 3, 1)

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X48 | **Banned even when negated:** nod, gesture, blink, eyelid, glance, palm, points at, shrug, wave, beckon, hand to chest ("does not nod" also fails) | WH:38; WC:42 | G, A / b2, b1 | absent | **test**: conflicts with registry `performance-direction` (its worked example counts "two head nods"), and JD 8 says a glance does not lose the face. Unmeasured here. See C3 | v |
| X49 | No mouth or jaw squeeze words. Strain goes in the brow, the jaw hinge, the throat or the breath | WH:39 | A, G / b1 | absent | **test** (with X48): mouth words deform the lower face where lip sync lives | v |
| X50 | One main signal per shot, chosen by framing: close = brow, jaw hinge, throat, breath; medium = shoulders, posture, a hand's task; wide = weight, distance, facing | WH:61 | G, B / b2 | absent | **lead**: new to `performance-direction` (which counts beats but not where they read). No render tie given | v |
| X51 | Write the state the frame holds, not a chain of steps. Every reaction names its cause. Stillness is an action; strong feeling, small display | WH:59-62 | G / b2 | — | covered: `performance-direction` (observable beats) | v |
| X52 | To stress a moment, a hand doing a real task STOPS. A hand never moves toward a person. Hands rest in a named place or work a named object | WH:42, :63 | H, G / b3 | absent | lead: converges with `performance-direction` step 3 (beats anchored to props) | v |
| X53 | Every character in frame gets an action or a hold. In a crowd, 1-2 react and one person does not react | WH:42 | D, G / b8 | MC:382 (empty set filled) | lead (+1): an unassigned body improvises | v |
| X54 | Eyes: one plain facing phrase per character per shot | WH:41 | B, G / b1 | — | lead: converges with JD 8 (a settled gaze keeps the face) | v |
| X55 | No music words for timing ("on the beat") | WH:40 | J, K | — | lead: one lint with X11 | v |
| X56 | Per present character, the clip gives a performance beat (subjectId, tactic, observable behaviour) | SP:161-167; decide.mjs (45 tactics, 8 Laban efforts) | G | — | covered: `performance-direction` | v |
| X57 | Acting master profile: 150-220 words, a tell and its trigger, a mask and its crack trigger, signature tics, eye life; a fixed voice prompt | AM | A, I | casting route (v3 Voice Design) | not ours (template; no render evidence) | no line cited |
| X58 | The power holder speaks quieter and slower | WH:65 | I | — | not ours (taste) | v |

#### E. Planning structure (class M, K, H; blockers 6, 3)

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X59 | Scene formula, in the writer's head only: desire, obstacle, geometry, gaze, rhythm. The obstacle is a physical on-screen thing. Each beat raises or turns the pressure; a swap test checks the order | BU:26-46 | M / b6 | film-craft memory (job, camera, light, beats, cuts) | **lead**: "the obstacle is a physical thing in frame" is new to our film-craft checklist. Unmeasured | v |
| X60 | A 15 s clip has 3-6 shots, 3-4 by default. Arc: setup → action → reaction → payoff. One action per shot | PP:7-11; planner.mjs:20 | K, H / b3 | seven-cut B | covered: `performance-direction` step 2; one-clip-one-action (memory) | v, numbers 1/1 at the line |
| X61 | Shot timing: whole-second starts; every shot ≥2 s (aim 2.5+, a line shot may be 2). With 4+ shots, ≥3 different lengths. Long holds only for silence, a verdict or a standoff | WH:28-29; planner.mjs:334-362 (MIN_SHOT 2 s, drift ≤3 s, half-second steps) | K / b7 | section-driven cut rate | lead (+1): "≥3 lengths" is a cheap rhythm lint. Our cut rate follows the music, so for music films it is not ours | v, numbers 1/1 at the line |
| X62 | Durations snap to the 17k+5 grid (least k ≥7, 5.17 s floor) | lib.mjs:121-126; SP:110-118 | T | PS3:18 | covered | v, numbers 0/1 at the line |
| X63 | Word floor max(350, 120 × cuts). "Measured outputs land near 200 and that is too thin". A 7-category checklist per cut. Two internal cuts by default for two-person dialogue; a single licensed line means the second cut is silent (~90-110 words) | SP:130-149 | H, K / b3 | no number | **currency**: converges with h3md P13 (vendor 350-500), Hawk PS-44 (scaled by length). The "120 per cut" figure is new | v, numbers 5/5 at the line |
| X64 | Summary prefix `[reference generation]` | SP:155 | T | PS3:25 | covered: vendor ref :135; h3md P11 | v |
| X65 | Data blocks: without the structured shot data, the writer model invented 10 shots for a 1-shot scene (09-02) | SP:5-8 | K, M / b6 | our writers get plans as prose | lead (LLM-writer behaviour, not H3): give the shot writer the plan as data | v, numbers 3/3 at the line |
| X66 | Story outline: exactly N beats of 25-50 words, one moment and one place each, with an end state per beat (place, present people, state) | SO:9-14 | M / b6 | BEATS-PROMPT (not re-read) | lead (+1): converges with Hawk PS-23 (an observable end state per shot) | v, numbers 2/2 at the line |
| X67 | Only what the camera and microphone get. Every line in full, in quotes, with its speaker. Never "she counts" without the words | SWr:27-28 | I, M | — | covered by X15 / X01 | v |
| X68 | A brief's range ("they argue for a while") becomes separate, escalating beats. Never invent lines the founder did not write | WP:12-16 | M, I | — | lead (+1) | v |

#### F. Carry, continuation and seams (class C; blocker 4): carry-only unless marked

| id | Rule, in our words | Evidence | Class / blocker | Gravitone today | Verdict | Check |
|---|---|---|---|---|---|---|
| X69 | State ledger: entities, axes, ordered options, progressive flags, opening values, per-clip changes only | PP:19-23; planner.mjs:74-77; state.mjs:159-197 (COVER_STATED 0.5, COVER_OTHER 0.6) | C, A | — | not ours (dropped 11-19); identity half covered by 12-10 #7 | v |
| X70 | End state per clip (location, light, end action, per-character position, wardrobe, props, state) carried forward. No off-screen changes. Wardrobe from the story, not the picture | planner.mjs:67; rawAskForClip :246-261 | C | — | not ours (carry). Board-first shared keyframes cover the generic part (film-craft memory) | v |
| X71 | Carried state in the prompt: ", now with X"; retention `partially_preserved` "identity … from its reference picture; X from the previous clip"; strip opening-state words | state.mjs:383-417 | A, C | — | not ours (carry); 12-10 #7 covered | v |
| X72 | Seams supervisor: compare the planned end with the written last shot, and the planned start with the written first shot, on wardrobe, props, posture and condition. Rules for which clip to fix. `ok:false` only for a jump a viewer would notice | WS:8-28 | C / b4 | board-first keyframes are drawn | not ours (carry). As a text QA for independent shots it is covered by board-first | v |
| X73 | Continue only the empty clips. Continue, never turn. A sequence reaches its outcome in ~5-6 clips through phases of 1-2 clips. Never a twist, reveal, flashback or cliffhanger | WC:1-52 | M, C | — | not ours (continuation planning) | v |
| X74 | Plan drift lint: location drift unless a jump word; light jaccard <0.15; wardrobe jaccard <0.5 without a change; >50 % of props dropped | checks.mjs (planContinuity) | A, C / b1 | absent | lead (+1): the wardrobe-jaccard half would lint our verbatim identity strings across independent shots (Hawk PS-43). CPU only | no line cited |
| X75 | Aftermath ledger: multilingual cue lexicons for tears, sweat, blood and so on; a cue in the last 1/n of the story is skipped | aftermath.mjs:102, :123 | A, C | — | not ours (carry); 12-10 #7; contradicts X27 | v |
| X76 | Staging ledger from landmarks: zones, holders, worn or shared props; a linear landmark has sides, never "near"; hold modes held / worn / lifted / passed / put down / shared; camera side and height | stage.mjs; stage-classes.mjs | E, M / b3, b6 | absent | lead: a prop is where its holder is. A handled-object ledger for our blocker 3. Unmeasured; mostly carry plumbing | no line cited |

#### G. Pipeline mechanics (tooling; off theme)

| id | Rule, in our words | Evidence | Class | Verdict | Check |
|---|---|---|---|---|---|
| X77 | Decisions run at temperature 0, reasoning 4096, thinking off, with strict JSON-schema enums and an unconstrained fallback; defaults on invalid answers; "0 overrides in 274 cuts" | lib.mjs; transport.mjs; decide.mjs:6 | T | detail for 12-10 #8 (untriaged) | v, numbers 1/2 at the line |
| X78 | A repair is accepted only if the issue count does not grow and every untouched sentence stays byte-identical. One repair call | refs.mjs; hybrid46/repair.mjs | T | detail for 12-10 #9: the byte-identical guard is the new half | no line cited |
| X79 | Post-fix severity: a strong contradiction is ≥2 hits and ≥75 %; warn-only codes; `isRepairWorthy` | postfix.mjs:188-191 | T | untriaged | v, numbers 1/1 at the line |
| X80 | Concurrency 6 (max 8); the staging chain at priority 0; on a max_tokens cut, retry once at up to 2× | lib.mjs | T | not ours | no line cited |
| X81 | Long stories (>14 clips) get a skeleton plus parallel parts (7 clips each, 700 Latin chars per clip) | planparallel.mjs | M | untriaged | no line cited |
| X82 | Local JSON repair, at most 40 fixes | jsonrepair | T | not ours | no line cited |
| X83 | Plan conformance: cut-time tolerance 0.75 s; dropped lines re-inserted by code | writer.mjs:205-236 | K, I | lead (+1): converges with h3md P98 (import checks) | v, numbers 1/1 at the line |
| X84 | The render script refuses unless GPU_FREE=1 and the queue is empty | refs.mjs | T | covered (our scripts wait for an empty queue: PS3 docstring) | no line cited |

**Counts (84 rows):**

| outcome | count | Check |
|---|---|---|
| test | 6 (X01, X07, X28, X48, X49, and X27's contradiction folded into C3) | no line cited |
| lead | 31 | no line cited |
| currency | 2 (X10, X63) | no line cited |
| covered | 30 | no line cited |
| not ours | 15 (6 of them carry, dropped 11-19) | no line cited |

Rows whose verdict text names another note are counted as converges-with inside those numbers: 24 rows.

