---
source: "github:OpenMontageInc/OpenMontage @ 816c0f8"
kind: vendor repository (open engine, agent as control plane), second visit, deep sweep
url: https://github.com/OpenMontageInc/OpenMontage
title: "OpenMontage: review and checkpoint gates, four pipelines, the agent guide and the provider catalogue (deep sweep)"
author: "OpenMontageInc (formerly calesthio)"
licence: AGPL-3.0 (design only, in our words; no code copied)
commit: 816c0f8aa4ab23ca1b0363282592a6441a1efd28
words: 63000
extracted: 436
accepted: 0
declined: 0
leads: 20
already_covered: 262
untriaged: 0
currency: 1
dispatched: 0
applied: 1
shipped: 0
held: 1
fetches: 0
run_id: openmontage-agentic-production-gates
siblings: 2
rescan_when: "the operator's seven-cut verdict lands and the trim replica runs (rows A.E02-E04); a second production system's after-render check is found inert by a planted defect, or gravitone's cut door gains the planted-defect test (held amendment); the source fixes the three inert gates in its final review"
---

# OpenMontage, deep sweep of its gates and pipelines, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `openmontage-agentic-production-gates`: four scoped rows over one repository at
`816c0f8` (2026-12-11), so **one voice**. This is the repository the 2026-08-31 run mined as `calesthio/OpenMontage`
at `cd9f3c1` ([2026-08-31-openmontage](2026-08-31-openmontage.md)); it has since moved to an organisation account. A
new commit of the same repository is not a second voice. The 08-31 landings (`delivery-promise-lock`,
`critique-carries-its-fix`, `capability-coverage-contract`) and the 11-11 `plan-checks-predict-the-expensive-failure`
are not re-proposed.

The four scopes, read whole by four miner seats: the meta skills (reviewer, checkpoint protocol, video-reference
analyst, voice performance, taste direction) with the character-animation QA skill and the gate code they name (1,279
lines); the cinematic and character-animation pipeline skills (1,959 lines); the animation and documentary-montage
pipeline skills (4,031 lines); `AGENT_GUIDE.md` and `docs/PROVIDERS.md` (2,433 lines). About 63,000 words. The
vendored `.agents/` and `.claude/` skill folders were skipped except the named QA skill. No web fetch was spent by any
seat.

**Class and practice.** An agentic production system whose policy is Markdown executed by an agent, over Python
tools. No rule in scope is tied to a shipped generated-clip film: the animation proposal stage marks only image
crossfade, data visualisation and diagram stills as proven and AI clip video as "not yet proven", and the provider
catalogue says no live paid generation on its newest route was validated. So nothing here carries practice evidence,
and every number in the pipeline skills is an authored default.

**Outcome.** Nothing new reaches knowledge at +3 after the lander's re-score. What lands is an application: the
technique `silent-defects-get-a-code-or-an-error` applied to our own after-render checks, run on planted defects in a
real finished film (mode `experiment`, verdict `better`). One CPU replica is banked behind the seven-cut verdict for
the render-bound trim rule. A currency fact is recorded against the source evidence of `delivery-promise-lock`. The
rest is a merged catalogue of 436 rows, 20 leads and 16 gravitone builder specs.

## The boundary finding: three of the source's after-render gates cannot fire

The reviewer skill requires a final self-review of every render, and the compose tool writes one. Read against the
code, three of its gates cannot report the defect they name:

- **The black-frame test** calls a sampled still black when its PNG is under 2,000 bytes
  (`tools/video/video_compose.py:2510-2513`); the code's own comment puts a black 1080p frame near 5 KB. Recomputed
  here with our own encoder, outside the clone: 8,651 B at 1920x1080, 4,349 B at 1280x720, 4,255 B at 1280x704, 2,327
  B at 832x480, 29,478 B at 3840x2160. It passes every black frame at every size we render.
- **The silent-downgrade test** reads a `type` key (`video_compose.py:2670`), while the proposal schema requires
  `promise_type` (`schemas/artifacts/proposal_packet.schema.json:134-136`) and the promise class writes
  `promise_type` (`lib/delivery_promise.py:95, 101`). Nothing in the tree writes `type`.
- **The overall status** becomes "revise" only when an issue's text contains one of six phrases
  (`video_compose.py:2742-2756`). The promise validator's violations (`delivery_promise.py:170-183`), the black-frame
  issue and the clipping issue contain none of them, so a cut that breaks a motion-led promise or carries black frames
  reads "pass, present to user".

**Currency, `delivery-promise-lock`.** The technique stands on its argument and needs no change. But the tree it was
drawn from does not enforce the halt at compose at `816c0f8`: the validator runs, and its result never moves the
status. Nobody should cite this tree as a working halt. The 08-31 note's "validates the assembled cut against it"
remains literally true.

### Held: a check that has never fired guards nothing (+2)

The meta miner proposed this as an amendment to `silent-defects-get-a-code-or-an-error` at +3: before a check guards
anything, plant the defect it names and confirm it reports it; keep the planted cases as the check's own test; decide
status on codes, never on wording. Re-scored here:

- **Shape.** It extends the technique's class (the render succeeded, the output is wrong, nothing records it) one
  layer up, to the checks themselves: a lane the technique did not reach, so a boundary amendment, GAIN 1.
- **Convergence +1.** Earlier runs on other sources reached the same rule without seeing this one: "can the threshold
  fire at all" in game-production balance validation, "a fresh rule matches nothing on first run" in software
  codebase scanning, and "zero trips and no proof the tripwire fires" in prompt safety. They are other bundles, so the
  discriminator is stated in prose, never linked. In this bundle the golden path of `production-pipeline-phasing`
  already says a plan gate is "back-tested on past plans before it is trusted" (from this same repository's 11-11
  row, so not a voice here).
- **Refutes nothing the corpus asserts.** The miner's +3 counted a gain for gates "about to be written". That is a
  seam, not a gain.
- **RISK 0.** Every line was opened and the first gate recomputed.

**+2, held in this note.** Return condition: a second production system outside this repository whose after-render
check is shown inert by a planted defect, or gravitone's cut door gaining the planted-defect test (spec B1) and
catching a drift with it. The application below is our own stack's evidence for the rule and counts in RISK, not as
a voice. The QA cluster landing tonight writes `join-measured-against-its-parts` in the same subject (a join measured
against its parts); this held row does not touch it, and the two should be read together when it returns.

## Applied: our own after-render checks, given the defects they name

The seam hunt was a second source. Gravitone's music-video procedure names a freeze scan at cuts
(`.claude/skills/music-clip/SKILL.md:324`, `freezedetect=n=0.001:d=0.1`, written after a held last frame of 0.1-0.27 s
came back as "lag") and a black scan of the assembled file (`:413`, named with no parameters). The trailer procedure
repeats the freeze scan (`.claude/skills/trailer-clip/SKILL.md:99`). The production door that lands a cut on the
Board probes its duration only (`lib/producers/productionCutActs.ts:258, 336-346`).

**Instrument.** A real finished film: the Front Row Job dialogue replica (closed positive), 12 H3 clips, 46.3 s, 11
cuts, rebuilt exactly as its own mix script builds the picture (each clip from frame 0 for its cut length, joined, one
grade pass with temporal noise), so a hold planted before the grade carries fresh noise like a real one. Defects
planted at known places; the same film unplanted is the control. Scripts and outputs stayed outside the clone and the
registry. The checks were run verbatim.

| Check as written | Planted | Reported | On the approved control |
| --- | --- | --- | --- |
| freeze scan at cuts (0.001, 0.1 s) | held last frame of 2, 3, 4 and 6 frames at two cuts inside motion (8), and 6 frames at a third | 9 of 9 | 0 at those cuts |
| the same | held last frame of 3 frames at the cut out of a near-still shot | 0 of 1 | already reports there: the shot's own still tail, 0.46 s ending on the cut |
| black scan with the tool's defaults | black 1.0 s and 0.5 s | 0 of 2 | 0 |
| black scan with a 0.1 s minimum | the same | 2 of 2 | 0 |
| duration probe at the cut door | any of the above | 0 | n/a |

- **A named filter is not a check.** The black scan with no parameters inherits a minimum duration of 2 s, longer than
  any black insert it was written to catch.
- **A check whose control already fires cannot carry its defect.** At a cut out of a calm shot the freeze scan reports
  on the approved film (2 of 11 cuts, 16 freezes across the film), so a real hold there is indistinguishable from the
  shot's stillness.
- Target: planted defects reported, as written 9 of 12; with the black minimum at 0.1 s, 11 of 12. Floor: reports on
  the approved control unchanged (2 cuts, 0 black). **`better`**, mode `experiment`. The change is gravitone's, as
  spec B1; it is not shipped from here. Recorded in the gravitone application of the technique.

## Held: trim inside the motion (+3, render-bound)

The documentary edit stage writes the rule our generated joins break: take the moment inside a clip, cut before the
action completes, leave a handle at both ends (`skills/pipelines/documentary-montage/edit-director.md:103-109`).

- **Measured on our own clips** (animation miner, script outside the clone; re-run here on 15 of them with the same
  numbers): 88 generated clips with a measurable middle move at a median 0.69 of their mid-clip motion in the first
  half second and 0.44 in the last; 61 of 88 tails under 0.7. The seven-cut arm A clips, conditioned on an end board,
  end at 0.01-0.09, and that cut drew "visible ease-in seams" (replica `RESULT.md:34`). The proxy is luma difference
  at 64x36, so camera travel and grain count as motion; no frame was checked by eye.
- **Voices.** The source; qingshan's peak in-point and continuing-cut rows (qingshan deep sweep rows 46 and 76, a
  separate source and seat); our own music-clip lesson that a short scene trimmed from 0 s shows LTX's dead first
  second (`.claude/skills/music-clip/SKILL.md:318-320`). G 2 (new technique) + 1 convergence, R 0: **+3**.
- **Where the voices disagree.** Qingshan's shot guard moves an out-point that falls inside motion to before the
  motion (row 75); the source cuts before the action completes, which is inside it. Both avoid the settle tail. They
  differ on whether a cut may land mid-move, and the replica's arm is chosen so it can say which reads better.
- **Render-bound** (`video-assembly`, it changes how a clip is prepared for the cut), so it does not land on
  corroboration. Held as `shift-replica-omtm-trim-inside-the-motion`, CPU only, after the seven-cut verdict: arm A
  as cut (the head dropped, the tail kept to the end board) against the same cut times with each window placed where
  its edges move most, inside the spare frames the clips already have (8, 8, 13, 13, 3, 15 and 6). S7 keeps its end
  board, which is the composition the cut lands on. The miner's draft technique is kept in the run report for the
  landing.
- **The GPU handle re-render (about 9 min, each shot one 17-frame step longer) is a lead**, not a row. Return when the
  CPU arm reads better and a shot's spare frames were too few to move its window (S5 has 3).

## The music line: a lead, and a correction

Three statements in this repository make the music plan mandatory at proposal (guide G.G31, cinematic C.AS7,
documentary A.A01). They are one voice. Both miners tied it to our jump-coverage verdict "There is no background
music". That replica's plan did name its music: music cue A was planned and left owed when the budget ran out
(`plan.md:188`, the sealed flags), and the review page listed "Music cue A: not made" below the video. So the verdict
followed an owed part shown after the clip, not a bed nobody chose. The golden path's phase order is untouched by the
proposal: choosing the source early is a boundary case (GAIN 1), one voice, no outcome behind it. **+1, lead.** The
live half is the cinematic miner's second line: a part still owed is stated above the clip. That is registry skill
text, so it is proposed as spec R1, not edited.

## Cross-references to tonight's notes

- **Qingshan deep sweep.** Row 5 of its triage scored the dialogue sound lead at G 2 on "no J- or L-cut in
  `knowledge/`". That basis is wrong: the video-assembly golden path's "Sound leads, picture confirms" holds the J and
  L cut (half a second to two seconds for speech). The row stays a lead on its numbers. Its catalogue is not edited
  here.
- Cinematic **W7** (each beat states what changes across emotion, gaze, pose, prop, camera and environment) is a
  partial voice for qingshan row 20's dimension list only. The route is a rigged puppet and says nothing about a start
  frame being an entry state, so `shift-replica-fpte-start-frame-before` gains no voice.
- Cinematic **E9** (compare frame deltas to show motion exists) is a partial voice for qingshan row 21: a yes/no on rig
  previews with no threshold. Row 21 stays a lead.
- Cinematic **AS5** (record prompt, seed, provider and model per asset) meets qingshan's runbook-2 R94 (a request
  fingerprint per take), which the qingshan note's catalogue does not carry; that note's row 56 is the caption-burn
  row the miner cited by mistake. Two voices on a process record; spec B8.
- **Every cut names its reason** (A.E14) meets qingshan row 81, and **no clip wins two slots** (A.R10) meets row 82:
  each now has two voices, prose only, scored +1 (G 2 + 1, R 2). Leads.

## Triage

Rule per row: upper-layer rows scored (veto, then G - R >= 3 and G >= C); currency and leads under the corroboration
table. Read per row in its own column.

| # | Row | Read | Shape | G/R/C | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | A check that has never fired guards nothing (M C1) | real gap | amendment | 2/0/1 | held (+2), return condition above |
| 2 | Source's halt inert at compose (M C2) | real | currency | n/a | recorded here |
| 3 | Our after-render checks on planted defects (M C3) | real gap | application | n/a | **landed**, experiment, better |
| 4 | Trim inside the motion, with handles (A row 1) | real gap | technique | 3/0/2 | held (+3, render-bound): CPU replica |
| 5 | Back-time a fixed track to a fixed cut (A row 2) | partial | technique | 2/0/2 | lead (+2), spec B10 |
| 6 | Music source settled at proposal (G row 1, C 7) | thin | golden-path addition | 1/0/1 | lead (+1); jump-coverage tie struck |
| 7 | Reference breakdown form for replica briefs (M C4) | partial | skill text | 1/1/1 | lead (0), spec R2 |
| 8 | Riskiest beat as the default hero sample (M C5) | partial | application | 2/0/1 | lead (+2), spec B6 |
| 9 | Signature device is scarce (M C6) | thin | technique | 1/1/1 | lead (0) |
| 10 | Transcribe each line against its script (M C7) | partial | application | 1/1/1 | lead, spec held for an STT seam |
| 11 | Post-render motion floor (C row 1, qingshan 21) | partial | amendment | 3/1/1 | lead (+2), spec B12 |
| 12 | Every cut names its reason; no clip wins two slots | partial | technique | 3/2/1 | leads (+1) |
| 13 | End card over picture; hero holds; slow-to-fill floor; gate tolerance ordering | thin | - | - | leads |
| 14 | Confusable camera terms; distinctness review; duplicate frame 0 at a chained seam; one image, one role; face selection; vendor identity claim; mocap-only puppets | thin | - | - | leads |
| 15 | Approval-gate design (per gate, end the turn, awaiting state, history kept) | catch | - | - | covered: gravitone's production machine is stricter |
| 16 | Pass with warnings after two or three rounds; peak-energy music window; still crossfade as animation; burned subtitles | - | - | - | not ours (recorded negatives) |

Auto: 0 accepted, 13 scored rows below the bar, 0 escalated. fp: the meta miner's +3 (row 1) and the guide miner's +3 (row 6) died
at the read.

## Builder specs, gravitone (read at `19c89737`; not edited)

Grouped by defect class, top-8 blockers first. Every file:line was opened by the lander or a miner and the load-bearing
ones by the lander.

**B1, J and K (blocker 7) with C (blocker 4): measure the cut before the Board.** `lib/producers/productionCutActs.ts`
probes duration only at `:258` and lands the cut at `:336-346`. Smallest change: one `measureCut(out, cutTimes)` before
the blob is stored, its facts first in the note: black segments with a 0.1 s minimum and `pix_th=0.10`; freezes within
0.15 s of a cut time, each with the outgoing clip's own tail stillness beside it so a calm shot is told from a held
frame; an audio stream present; integrated loudness and true peak through the existing acceptance judge
(`lib/cutExport.ts:323-341`); the bed stem's level before the mix when a bed is laid. Nothing refuses; unmeasured is
written as unmeasured. Plant three defects in its unit test (a 1 s black, a 3-frame held frame at a moving cut, a
silent track) and assert each appears. The same three lines go into `pipeline/trailer/cut.mts:95-96` after the encode,
and `.claude/skills/music-clip/SKILL.md:413` gains the black scan's parameters. Before and after on a real full video:
this note's experiment, 9 of 12 against 11 of 12, re-run on the next production cut, and the count of the operator's
cut notes of kinds K and J the facts already name (today 0, because the door measures nothing).

**B2, C (blocker 4): trim window defaults**, only after the trim replica's verdict. `pipeline/music-clip/assemble.mts:60`
(`in` defaults to 0), `pipeline/trailer/cut.mts:64` (0 to the clip's end), `lib/adRender.ts:393` (trim from 0). The
default window moves to where the edges move; an explicit `in`/`out` still wins.

**B3, C and J (blocker 4): sound carried across the hardest joins.** `pipeline/trailer/cut.mts:75-86` cuts every lane on
the same frame. An optional `carry` per scene extends that scene's audio under the next picture, faded. Measure: the
loudness step at each carried join, and the operator's listen on the next native-sound trailer.

**B4, K (blocker 7): no two neighbours with the same set and camera.** `lib/music-clip/shotlist.ts:142-148`: one refusal
in `checkList`, exempting one-take shots. Measure: same (set, camera) neighbours in existing shot lists.

**B5, cost of every retake: resume, never resubmit.** `lib/imaging/video/comfyLtx.ts:310` mints the client id inside
the POST, so a prompt queued behind a timed-out POST cannot be found; `:330-334` withdraws a running prompt at the cap;
`:338-341` loses a finished render on a fetch error. Mint the id first and read the queue once on timeout; at the cap
interrupt only a pending prompt and carry `{promptId, saveNode}` for a fetch-only retry. Measure: takes lost at the cap
or after a fetch error, and the GPU minutes re-spent. Unverified: that queue rows carry the client id.

**B6, C and L: the hero frame default.** `app/(studio)/scout/productions/_productions/Takes.tsx:143` preselects the
first panel. Preselect nothing and hint at the beat most likely to fail. Measure: rough cuts failing on a beat the hero
take did not cover.

**B7, A (blocker 1): cast labels as data.** `pipeline/trailer/keys.mts:52-56`, `pipeline/trailer.mts:49, 78` and
`pipeline/trailer/board.mts:30` name one trailer's lead and crew size in code. Take the labels from the plan. Measure:
`keys --dry` prints the plan's names.

**B8, N and C: record what was sent.** `pipeline/music-clip/clips-h3.py:166` logs no seed and no prompt, and `:123`
derives the seed from a sorted position, so adding a frame reseeds later shots. Log both; derive the seed from the shot
id. Measure: one logged shot re-rendered matches its frames.

**B9, J: a silent ad is a recorded choice.** `lib/cut/ads/finish.ts:157-161` reads a missing bed as unmeasured. Add an
opt-out with a reason; without one, the row fails. Measure: the silent-ad fixture flips to fail.

**B10, K and J: fit a fixed track to a fixed ad by its structure** (test). `lib/adRender.ts:437-441` and `:372-374`
start music at 0 and fade over at most 1 s wherever the ad ends. Choose an offset from the section map so a phrase end
lands on the last frame. Measure: distance from the last frame to the nearest phrase end on the r20-r23 tracks, and the
operator's verdict on start and end. The end card laid over the last shot (`:398-408`) is a second arm.

**B11, F (blocker 4): every shot states its camera.** `pipeline/trailer/keys.mts:40-41` checks sound and music lines but
not camera. Refuse a frame whose motion names no camera state. Measure: framing held across the next trailer's clips.

**B12, G and H: a motion floor and a complexity warning** (test). `pipeline/trailer/rushes.mts:46-51` parses every
frame's scene score and keeps only the largest jump; keep the mean and the longest still run too. Replay on the frozen
RTAI clips and check whether the shots the notes call static rank lowest. A warning in `keys.mts` for one frame with
more than one acting character plus a camera move.

**B13, J and H: a planned silence before contact** (test). `pipeline/trailer/cut.mts:33`: an optional silence span before
a scene's out, verified after render by B1.

**B14, G and I: a floor on slow-to-fill.** `pipeline/music-clip/assemble.mts:60-61` has none. Refuse below 0.75 on sung
or dialogue shots.

**B15, N and L: one grade over a mixed-engine cut** (low). `pipeline/music-clip/assemble.mts:66-69`; the Front Row Job
mix did one grade after the join.

**B16, J: the music source chosen early** (lead only). `packages/domain/src/production.machine.ts:26-35` puts `audio`
after `casting`, and `packages/kernel/src/productions/audio.ts:79` refuses the decision before it. Accepting the music
half from `accepted` would let the rough plan size clips to the track map. Not proposed for building: the evidence
offered for it was struck above.

## Registry proposals (skill text; proposed, not edited)

- **R1, `.claude/skills/shift/references/replication.md`.** In section 4, one bullet: the row names its sound bed and
  its source, or "none" with the reason. In section 5, one line: a part still owed is stated at the top of the verdict
  page, above the clip. Measure: on the next batch page, whether any verdict note names a part the page listed as
  owed. Evidence: the jump-coverage page listed music cue A as not made below the video.
- **R2, the same file, sections 1-2.** A per-shot breakdown for replica briefs (who and how many, their motion in
  order, setting with overlays apart, framing and how it changes, camera; N/A said out loud; the route class read
  from the shot). Lead at 0: the source's five-aspect form was never checked against the paper it cites.

## Verification

- **Mechanical.** A resolver kept outside the clone parsed all four catalogues: 432 rows by its count, 637 clone
  citations, **637 resolved** at an existing file and line range.
- **Read by hand.** Every 8th row, 53 rows (12 %), at its first cited line: all match. Plus the load-bearing lines read
  whole: the three inert gates and their schema and validator, the documentary trim, L-cut and music rules, the
  cinematic music plan, the character-animation beat, motion and asset lines, and the guide's music plan.
- **Recomputed.** The black PNG sizes at five resolutions; the motion-edge ratios on 15 of the 88 clips, identical.
- **Gravitone at `19c89737`.** Re-read at the seams of B1, B2, B5, B6 and B16 and at the procedure lines the experiment
  ran.
- **Miner errors corrected:** the music plan's tie to the jump-coverage verdict (the bed was planned and owed); the
  qingshan row cited for seed records (56 is the caption-burn row; the sibling is runbook-2 R94); W7 counted as a voice
  for the start-frame replica (partial, a puppet route); the meta and guide +3 scores; qingshan row 5's basis.
- **Unverified:** the source's "50 % more coherent" for the L-cut and "40-50 % of download time" (no method in
  scope); the five-aspect form against its paper; whether gravitone's three.js shoot collects page errors (M.Q04); the
  queue fields B5 depends on.

## Not ours

Two-round or three-round pass with warnings (against the operator's bugless bar); the burned-subtitle route and its
caption checks; image crossfade as the proven "animation" path (the slideshow look our operator rejects); the
peak-energy music window and per-loop fades (a restart at every loop); cloud TTS defaults and cost gates; retrieval
mechanics; the web animation runtime; rig mechanics; the provider menu and onboarding for an end user.

## Catalogue

Merged from the four scoped catalogues, ids prefixed by scope (M meta, C cinematic and character animation, A
animation and documentary montage, G guide and providers). In our words. Evidence is clone `file:line`; path keys are
given under each scope. Defect classes are the 12-11 ledger's letters (A identity, B small faces, C seams, D strays and
ghosts, E handled objects, F camera, G static or deforming motion, H action beats, I dialogue and voice, J sound, K
edit, L visibly AI, M story, N technical, O burned text). `gv:` is gravitone at `19c89737`, `ar:` this registry.
Verdicts are the miners'; where the lander changed one, the row says so after **Lander:**.

Path keys. M: `rv` reviewer, `cp` checkpoint protocol, `va` video-reference analyst, `vp` voice performance, `td` taste
direction (all `skills/meta/`), `qa` `.agents/skills/character-animation-qa/SKILL.md`, `vc`
`tools/video/video_compose.py`, `dp` `lib/delivery_promise.py`. C: `cin/` `skills/pipelines/cinematic/`, `ca/`
`skills/pipelines/character-animation/`, `yaml-cin` and `yaml-ca` the pipeline definitions. A: `AN/`
`skills/pipelines/animation/`, `DM/` `skills/pipelines/documentary-montage/`. G: `AG` `AGENT_GUIDE.md`, `PV`
`docs/PROVIDERS.md`.

### M: Review, checkpoint, reference analyst, voice, taste and character QA skills (`skills/meta/*`, `.agents/skills/character-animation-qa`), with the gate code they name

#### Reviewer (`rv`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.R01 | Every stage is reviewed before its checkpoint, no exceptions | rv:5-7 | — | gv music-clip stops at every board (`.claude/skills/music-clip/SKILL.md:11`); shift proofs wait for the operator | covered |
| M.R02 | A finding must point at a field, a line or a visible frame. A finding with no location is a guess | rv:13 | — | `critique-carries-its-fix` (precision) | covered |
| M.R03 | After one critical finding, look for the rest of its class before returning | rv:15 | — | `critique-carries-its-fix` (recall) | covered |
| M.R04 | A critical finding without a concrete fix drops to "investigation", which does not block | rv:17, 42 | — | `critique-carries-its-fix` | covered |
| M.R05 | The rule is credited to a named study under axis names and institutions the paper does not use | rv:11; va:97 repeats it | — | 08-31 lead "a cited paper drifted" | covered. va:97 is the same tree, so not the independent second sighting that lead waits for |
| M.R06 | Before reviewing, load the stage's focus items, success criteria, playbook rules and the artifact | rv:25-29 | — | gv CRAFT.md iteration per set (music-clip SKILL:185-187) | covered |
| M.R07 | Schema validation comes first. A failure is critical and is fixed before anything else | rv:33-35 | — | gv zod schemas at every door | covered |
| M.R08 | Four severities, and a suggestion must carry a proposed change | rv:42-45 | — | `critique-carries-its-fix` | covered |
| M.R09 | A good finding is numeric, e.g. narration words against the window's seconds | rv:48 | K, J | gv names a dub line that runs past the picture (`lib/producers/productionCutActs.ts:303-306`) | covered |
| M.R10 | Playbook cross-check: palette, allowed transition set, min/max shot durations, style cues. Each violation is a suggestion | rv:53-60 | L, K | gv one style sentence verbatim (music-clip SKILL ~268); operator's "no shot over 3 s" (:167) | covered |
| M.R11 | Taste review: the design read is not adjectives, the dials show in the plan, a reference strategy exists, anti-patterns are avoided, gates are concrete | rv:64-69 | L | `default-look-attractor`; 08-31 untriaged #5 | covered |
| M.R12 | A missing taste profile is critical for hero work and a suggestion for preset work | rv:71 | L | no preset tier | not ours: we have one tier, the operator's bar |
| M.R13 | A success criterion that is not met is critical | rv:75-77 | — | gv refusal sentences | covered |
| M.R14 | At most two revise rounds, then pass with warnings: never block indefinitely | rv:83-87, 124 | — | the operator's verdict decides. Bounded loops are covered (`regeneration-vs-repair-economics`) | not ours: shipping known defects with warnings contradicts our production bar (memory `shift-standalone-evidence-per-video`). The bound itself is covered |
| M.R15 | Review record: decision, findings with action and status (pending, fixed, accepted, deferred), tallies | rv:93-116 | — | shift review page; gv cut note | covered |
| M.R16 | Do not inflate severity | rv:122 | — | — | covered |
| M.R17 | Review the artifact, not the process | rv:126 | — | `self-reported-gate-inputs` | covered |
| M.R18 | The playbook is law | rv:128 | L | gv style sentence | covered |
| M.R19 | What matters per stage, from research to publish; edit checks subtitle presence | rv:134-142 | M, K, J | gv boards A/T/B, proof cuts | covered. The subtitle line is not ours |
| M.R20 | Grounding: whatever a stage says about the reference must match the analysis. A contradiction is critical | rv:150-153 | M | replication.md copies prompts word for word but has no structured breakdown | lead (with V03-V12, L1) |
| M.R21 | Differentiation: a carbon copy of the reference is critical. At least one element must differ | rv:155-159 | — | replicas remake the source on purpose (replication.md:3-9) | not ours: we remake to test a method |
| M.R22 | Promise preservation: what the user said they loved about the reference must survive | rv:161-164 | M | gv note rounds turn each note into a fix (music-clip SKILL:198-202) | covered |
| M.R23 | Spend more than 30 % over the estimate without re-approval is critical | rv:166-168 | — | local $0; GPU time is estimated (`estGpuMin`) | not ours: money |
| M.R24 | Slideshow risk at the scene plan: mean ≥ 4.0 fails (critical), ≥ 3.0 revises; flag dimensions ≥ 3.5 | rv:179-185; `lib/slideshow_risk.py:14-18` | G, L, M | `plan-checks-predict-the-expensive-failure` (11-11; bands tied) | covered |
| M.R25 | Score again at the edit and flag it if the edit made the plan worse | rv:187-189 | G | — | covered (same technique) |
| M.R26 | Six phrasings per risk dimension, e.g. camera movement without a narrative reason | rv:192-199 | G, F | `movement-motivation` | covered |
| M.R27 | A decision log must exist after the proposal. Still missing at the edit is critical | rv:206, 221 | — | gv append-only event log | covered |
| M.R28 | Log provider, style, music, voice, renderer and any downgrade | rv:207-213 | — | gv take records engine, seed, frames (`packages/kernel/src/productions/store.ts:283-299`) | covered |
| M.R29 | Each decision lists at least two options and a real reason, and confidence is not 1.0 everywhere | rv:214-223 | — | `hitl-approval/decision-records` | covered |
| M.R30 | Mark user-visible decisions only where the user would care | rv:218 | — | — | not ours |
| M.R31 | Scene variation: "poor" is critical, "fair" is a suggestion | rv:230-232 | K, L | `scene-grammar-progression` (08-31 untriaged #3) | covered |
| M.R32 | Flag a playbook that does not suit the content | rv:234-236 | L | — | not ours (no playbooks) |
| M.R33 | Every scene has a shot size and a shot intent. Hero moments fill all six shot-language fields | rv:238-241 | M, F | memory `film-craft-before-keyframes` (job, camera, light, beats, cuts per shot) | converges |
| M.R34-R36 | A change of renderer or runtime without a logged reason is critical. Both runtimes are presented, and an unavailable one is listed with its reason | rv:243-257 | — | one runtime per format in gv | not ours. The "no silent swap; escalate" half is covered by `delivery-promise-lock` and `non-silent-elimination` |

#### Delivery promise (`rv`, with `dp`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.R37 | At the edit, validate the cut list against the promise. Invalid is critical | rv:263-266; dp:113-193 | G | `delivery-promise-lock` | covered |
| M.R38 | A motion-led promise with under 50 % motion cuts is flagged even when valid | rv:267 | G | — | covered |
| M.R39 | At compose, check that pre-compose validation was not bypassed | rv:270-272 | — | — | covered |
| M.R40 | Floors per promise kind: motion-led 0.7, presenter 0.3, source-led 0.3, hybrid 0.2, others 0. More than half non-motion needs an approved still-led fallback | dp:30-79, 176-184 | G | — | covered (`delivery-promise-lock`) |
| M.R41 | The compose-time "silent downgrade" check never fires on schema data. It reads a `type` key, while the proposal schema and the class write `promise_type` | vc:2670 against `schemas/artifacts/proposal_packet.schema.json:134-136`, dp:95, 101 | — | — | **currency** (C2): the source's own enforcement of the halt is inert **Lander:** confirmed; `type` is read at vc:2670 and written nowhere in the tree. |
| M.R42 | A cut list that breaks the promise never moves the render to "revise". Status escalates only on issue text containing fixed phrases, and the violation text the validator writes contains none of them | vc:2742-2756 against dp:170-183 | — | `defect-code-taxonomy-not-prose` names this exact failure ("consumers regex-matching verdict text") | **currency** (C1, C2) **Lander:** confirmed; violation text (dp:170-183) and the black-frame and clipping issues contain none of the phrases at vc:2744-2747. |

#### Source understanding (`rv`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.R43-R47 | Probe user media before planning. A "reviewed" flag without probe data is critical. The plan reflects quality risks. A plan that assumes content the media lacks is critical. Never infer content from filenames | rv:279-293 | — | law `unmeasured-is-not-pass`; `self-reported-gate-inputs`; 08-31 untriaged #7 | covered (5 lines) |

#### Final self-review (`rv`, enforced in `vc`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.R48 | Compose must leave a final review beside the render report: the agent looks at the output before presenting it | rv:300-301; vc:2375-2390 | all | gv music-clip stops with the ffprobe line and a contact sheet (SKILL:195), as skill prose. The production final-cut door lands a cut on the Board with only its duration probed (`lib/producers/productionCutActs.ts:258, 336-346`) | **adopt** (A1) **Lander:** builder spec B1. |
| M.R49 | A "revise" review presented anyway is critical. A "fail" must not proceed | rv:302-305 | — | gv: only the operator judges a cut (`packages/kernel/src/productions/audio.ts:146-157`) | covered |
| M.R50 | Five checks must carry data: probe, at least 4 frames, audio presence, promise honoured, subtitle presence | rv:306-312 | — | partial, see R53-R62 | adopt the probe, frames and audio subset (A1) |
| M.R51 | A silent downgrade is critical | rv:313 | G | — | covered (but see R41) |
| M.R52 | Publish only on "pass". Issues found must be resolved first | rv:315-318 | — | gv: only an operator-approved cut reaches `done` | covered |
| M.R53 | Output under 1 s is suspicious and escalates | vc:2441 | — | gv refuses a non-positive duration (`productionCutActs.ts:139`) | covered |
| M.R54 | Duration more than 25 % off the target is an issue that does not block | vc:2455 | K | gv names a line that runs past the picture; no check against the plan's length | lead (L5) |
| M.R55 | Resolution under 320x240 | vc:2462 | — | fixed 1280x704 / 1080p | not ours |
| M.R56 | No audio stream is an issue | vc:2467 | J | not checked on the production cut | **adopt** (A1) |
| M.R57 | Four frames at 10/35/65/90 % of the duration | vc:2495 | D, C | ours is denser: sheets at 0/20/40/60/80/100 % per clip (music-clip SKILL:260), and frames either side of every join (:413) | not ours for blocker 8: our script gives 4 instants a P = 4d/T chance of touching a d-second defect, so 0.067 for a 1 s ghost in a 60 s cut and 0.017 at 240 s **Lander:** our own black scan has the same class of fault: music-clip names `blackdetect` with no parameters, whose default minimum is 2 s; it reported 0 of 2 planted black inserts (1.0 s, 0.5 s). See the applied experiment. |
| M.R58 | Black frame = an extracted PNG under 2,000 bytes. **Inert**: here a pure-black PNG is 8,651 B at 1920x1080, 4,349 B at 1280x720, 4,255 B at 1280x704 and 29,478 B at 3840x2160 (near-black 0x101010 within 0.2 %). The code's own comment puts a black 1080p frame at about 5 KB, above its threshold | vc:2510-2513 | — | gv: `blackdetect` named in music-clip SKILL:413, prose only | **currency** (C1) + **adopt** a real `blackdetect` (A1) **Lander:** recomputed with our own encoder outside the clone: a black PNG is 8,651 B at 1920x1080, 4,349 B at 1280x720, 4,255 B at 1280x704, 2,327 B at 832x480, 29,478 B at 3840x2160. Inert at every size we render. |
| M.R59 | Mean volume under -60 dB = silent (escalates) | vc:2567 | J | gv ebur128 floor (`lib/music/voiceLevel.ts:13-27`) | covered; part of A1 |
| M.R60 | "Narration present" if the whole-mix mean is above -40 dB; "music present" above -50 dB | vc:2571-2576 | J | none per stem | not ours as written: a whole-mix mean cannot tell voice from music. **adopt** the stem form from qingshan row 78 (music stem mean ≥ -35 dB) in A1 |
| M.R61 | Clipping = max volume above -0.5 dB | vc:2579 | J | ours is stronger: ebur128 true peak judged by `judgeAcceptance` (`lib/cutExport.ts:323-341`), a -1.5 dBTP limiter (`lib/cut/narrationMix.ts:61`) | covered |
| M.R62 | Subtitle check, where burned-in subtitles count as present if a source file exists | vc:2689-2735 | O | our cuts carry no burned subtitles (ledger O) | not ours. The default route burns in captions, against our rule, and "file exists" is a claim, not a measure |
| M.R63 | Transcribe the narration and compare it with the script: spoken punctuation words ("dot") escalate, and word accuracy under 0.9 is a suggestion | vc:2268-2290, 2365 | I, J | gv warns that non-v3 models speak `[whispers]` aloud (`lib/music/voiceDesign.ts:21`). No transcription runs on a cut | **test** (A3) |
| M.R64 | Overall status: only keyword-matched issues make "revise". Black frames, clipping, no audio, duration drift and promise violations all still read "pass, present to user" | vc:2742-2756 | — | the operator judges | **currency** (C1) |
| M.R65 | An invalid container fails | vc:2761 | — | gv probe throws | covered |

#### Composition authoring (`rv`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.R66-R70 | Composition mode presented both ways. Hero work defaults to hand-authored, which needs an art direction (palette, type, motion, signature device). Stock component types are forbidden in hand-authored pieces, and stock imports are detected | rv:325-340 | L | gv Board T treatments name characters, plot and a signature device (music-clip SKILL:6) | the art-direction-first half is covered; the rest is not ours (no stock component registry) |
| M.R71 | Scene distinctness inventory: one frame per scene. Two scenes sharing their primary subject are a "spine" and critical | rv:341-342 | K, L, M | gv: the outro cycle ran twice (`music-clip/LESSONS.md:22`); "a PowerPoint presentation" (:4) | lead (L2) |
| M.R72 | The signature device appears in at least one beat and not in most: it is scarce, not scaffolding | rv:343-344 | L, M | none | lead (L2) |
| M.R73 | A missing inventory is itself critical | rv:345 | — | `unmeasured-is-not-pass` | covered |
| M.R74 | A caption that repeats the on-screen text is critical | rv:346-347 | O | no captions | not ours |
| M.R75 | Human distinctness questions: could this be any other product's video? Does it reuse a look from a prior piece? Unanswered is critical | rv:348-351 | L | `default-look-attractor` | covered |
| M.R76 | Publish only when all hand-authored checks are resolved | rv:354 | — | — | not ours |

#### Checkpoint protocol (`cp`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.C01 | Each stage declares two flags (checkpoint required, human approval), and the pair sets the action | cp:15-25 | — | gv stage table as data, operator-only `proven` (`packages/domain/src/production.machine.ts:26-46`) | converges |
| M.C02 | A checkpoint holds the stage, status, artifacts, findings, cost and timing | cp:29-34 | — | gv take record | covered |
| M.C03 | The writer validates the schema, refuses to complete a gated stage without approval (raises "GATE VIOLATION"), and copies a superseded checkpoint to history, never deleting it | cp:50-55; `lib/checkpoint.py:370-404, 492-513` | — | gv refuses by machine (`production.machine.ts:43-46`); takes appended, never replaced (`lib/producers/production.ts:37-38`) | converges (both enforce in code) |
| M.C04 | Initialise a project marker so the board shows it at once. The board observes and never blocks | cp:62-72 | — | gv board | covered |
| M.C05 | Write "in progress" on entering a stage, for liveness | cp:76-78 | — | gv take state `rendering`; `worst-news-first-progress` | covered |
| M.C06 | Write partial progress per finished item with completed ids, and keep a non-schema draft apart from artifacts | cp:80-99 | C (retake cost) | gv keyframes skip frames on disk (music-clip SKILL:229); shift resumes from files | covered |
| M.C07 | On every start, look for an in-progress checkpoint and resume from it | cp:100, 179-200 | — | — | covered |
| M.C08 | The manifest is binding: no "this case is different" | cp:104-108 | — | shift "never decline on the operator's behalf"; gv refusals | covered |
| M.C09 | A gated stage is written "awaiting human", never "completed" | cp:112 | — | gv cut state `on-board` | covered |
| M.C10 | The approval summary gives the artifact, review findings, cost so far and the action asked | cp:114-130 | — | shift page: decision first, numbers last (`ar:.claude/skills/shift/references/gpu-bank.md:110-116`) | converges. Ours puts the decision before the numbers |
| M.C11 | End the turn at a gate. Presenting and continuing is a violation, and the next action must come from the user's reply | cp:132-135 | — | shift sends no message in the operator's name (`ar:.claude/skills/shift/SKILL.md:52-53`); gv final cut is operator-launched (`lib/producers/productionCut.ts:194`) | covered |
| M.C12 | Approve, revise (back to the director with notes, re-review, re-checkpoint) or abort | cp:137-143 | — | gv `judgeCutIn` approved/returned (`audio.ts:146-157`) | covered |
| M.C13 | Approval is per gate. A broad "go ahead" never covers a later gate unless recorded at once as a scoped grant | cp:145-149 | — | `decision-records` (scoped grant); memory `shift-replicas-run-on-defaults` is that grant, recorded | covered |
| M.C14 | The assets gate reviews per-scene stills on a filmstrip before any draft render. Never render a draft to earn the review | cp:151-167 | M | board-first (operator 11-20); `approval-reads-forward` | covered, converges |
| M.C15 | The assets gate shows spend so far and the projected compose cost | cp:152-154 | — | gv receipts (`Takes.tsx` receipt flow); `estGpuMin` | covered |
| M.C16 | The next stage is read from the checkpoints, never guessed | cp:169-177 | — | gv "a stage is read from this record, never inferred" (`production.machine.ts:6-7`) | covered |
| M.C17 | On resume, tell the human, and present any stage still awaiting approval again | cp:187-200 | — | `/shift decisions` | covered |
| M.C18 | Reference-driven work adds a sample sub-gate: 10-15 s (hook plus one middle scene), its cost against the projected full cost, then approve, revise or abort | cp:204-234 | C, L | gv hero first: a rough cut is refused until a hero take lands (`store.ts:254-259`). The hero picker defaults to the first panel (`app/(studio)/scout/productions/_productions/Takes.tsx:143`) | converges; **test** the default (A4) **Lander:** builder spec B6 (test). |
| M.C19-C22 | Checkpoint costly work even when optional; never skip approval on idea or script; show cost before expensive stages; be open about concerns | cp:238-246 | M | gv: operator picks at every board | covered |

#### Video reference analyst (`va`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.V01 | Send "make one like this" to the reference flow and "edit this footage" to the footage flows | va:5-24 | — | replication.md (remake shown work) | covered |
| M.V02 | Analyse at standard depth with up to 20 keyframes | va:30-37 | — | video rows use transcripts, with no analyser | not ours |
| M.V03 | Present content, style, structure and motion, then the 5-aspect breakdown, then what makes it work | va:40-64 | M | replication.md §1-2 has no breakdown form | lead (L1) |
| M.V04 | The 5-aspect block is canonical: keep its labels for downstream stages, never fold it back into prose | va:66, 97 | — | none | lead (L1) |
| M.V05 | Classify each reference scene as generated motion, animated still or static, from a measure (flow variance), never by guess. A wrong guess picks the wrong pipeline | va:68-79 | G | none in replica briefs | lead (L1) |
| M.V06 | Enrich with vision: per-frame description, continuity, genre, palette, typography, transitions | va:81-93 | A, L | none | lead (L1) |
| M.V07 | Subject: type, count, attributes, and how subjects change between shots (reveal, disappear, switch, alternate) | va:101 | A, D | none | lead (L1): writing down how many and who each shot holds is the raw form of the qingshan entity count |
| M.V08 | Subject motion in time order; group patterns (parallel, sequential, reactive); locomotion vs gesture vs face | va:102 | H, G | memory `film-craft-before-keyframes` (beats per shot) | converges |
| M.V09 | Overlays are their own layer, apart from the setting; a POV vocabulary | va:103 | O, F | ledger O: text lives in the edit layer | converges |
| M.V10 | Framing, including how it changes inside the shot | va:104 | B, F | face floor about 80 px (ledger B) | converges |
| M.V11 | Camera: speed, lens, height, angle, focus, steadiness, movement | va:105 | F | `cinematic-language` | covered |
| M.V12 | Mark an aspect N/A out loud. Silent omission is named as the most common analyst failure | va:107 | — | none | lead (L1) |
| M.V13 | Capability audit and a gap table, honest about what is missing | va:113-157 | — | replication.md §2 "say what is missing" | covered |
| M.V14-V16 | Do not pre-lock the runtime; ffmpeg only for standalone work, subtitle burn included; never hardcode provider names | va:134-157 | O | — | not ours |
| M.V17 | Settle the audio architecture before proposals: one narrator, character dialogue, or both | va:161-178 | I, M | gv casts after a proven take (`production.machine.ts:22-23`) | not ours: the operator's stage order is casting after proof |
| M.V18 | Light research is mandatory: 3-5 similar videos, what is overdone, technique notes, 3-5 facts, 2-3 minutes | va:182-213 | M | memory `ideas-must-earn-the-watch` | converges |
| M.V19 | 2-3 variants, each with a clear twist, never a carbon copy; recommend one | va:217-226, 294 | M | gv Boards A/T | covered |
| M.V20 | Use the longest clips the provider allows and merge neighbouring scenes into one clip: fewer calls, fewer cuts, smoother motion | va:233-236 | C, K | ours: independent 1-2 bar shots (`music-clip/LESSONS.md:65`); H3 at 5.2 s picked (SKILL:359); seven-cut one-generation arm hit 5-6 of 6 cuts, verdict owed | not ours as a default: it is a cost rule, and the seven-cut verdict decides one-generation multi-shot |
| M.V21 | Default narration provider is a cloud TTS, with ElevenLabs only for cloning | va:241-246 | I | ElevenLabs voice design (memory `casting-dialogue-route-1111`) | not ours |
| M.V22-V23 | Provider cost table; do not choose for the user; give an honest assessment | va:251-268 | — | boards | covered |
| M.V24 | Read the provider-prompting skills before writing any prompt | va:270-275, 297-326 | L | AGENTS.md: query the registry first | covered |
| M.V25 | Never read tool source to learn how to use it | va:306 | — | — | not ours |
| M.V26-V27 | Differentiation patterns; cost per concept | va:278-292 | — | we remake; $0 local | not ours |
| M.V28 | A sample comes first and is mandatory (hook plus one middle scene, real voice, real visuals, a music snippet, the subtitle style), with gentle push-back when the user wants everything | va:328-357 | C, L | gv hero first | converges (A4). The subtitle preview is not ours |
| M.V29 | Iterate the sample and keep every version | va:359-364 | — | gv `take-N` | covered |
| M.V30 | Go stage by stage, read each stage's director skill, never collapse stages | va:366-384 | — | gv machine refuses illegal moves | covered |
| M.V31 | Carry the brief, the pick, the sample notes and the decisions into the pipeline | va:386-392 | — | — | covered |
| M.V32 | With several references, analyse each, compare them, and attribute each borrowed element | va:397-405 | — | — | lead (folded into L1) |
| M.V33 | No captions means local transcription. Failed scene detection means uniform sampling | va:409-414 | — | shift: no local transcription in v1 (SKILL.md:306) | not ours (operator's v1 choice) |
| M.V34 | Never skip an analysis step quietly; say what it costs the analysis | va:416-417 | — | `unmeasured-is-not-pass` | covered |

#### Voice performance (`vp`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.P01 | A narration-led script carries a voice performance plan (intent, pacing, energy curve, pause policy, provider notes) | vp:11-28, 87 | I | gv voice design registers (`lib/producers/productionSlateActs.ts:105`) | converges |
| M.P02 | Delivery cues per section: pace, energy, emphasis words, pause before and after in seconds, a note, provider text | vp:30-42 | I, J | `spoken-delivery-direction`; gv per-direction dialogue levels (`lib/cut/dialogueMix.ts`) | covered |
| M.P03 | Write for speech: short sentences and clear punctuation | vp:46-47 | I | `punctuation-as-direction` | covered |
| M.P04 | Silence is structure: pause before reversals, after surprises and before the takeaway | vp:48-49 | J, H | ledger J "designed silences"; seven-cut: no silence before contact | converges |
| M.P05-P06 | Few pause tags; never "natural" or "expressive" without a concrete cue | vp:50-52, 88-89 | I | `spoken-delivery-direction` | covered |
| M.P07 | One delivery idea per section. Three emotional turns means splitting it | vp:53-54 | I | `line-addressed-re-render` (lines as units) | converges |
| M.P08 | Provider ranges: instructions only on the model that accepts them; SSML rate 0.25-2.0, pitch -20..20; ElevenLabs low stability, moderate style, speed 0.7-1.2, high similarity | vp:58-70 | I | gv ElevenLabs v3 tags | not ours for the other providers. The ElevenLabs ranges are vendor documentation |
| M.P09 | Sample the **most performance-sensitive** section, not the first; adjust the plan before the batch; record the approved sample and settings | vp:74-81 | I, C | gv voice slate rounds preview a line | converges (A4) |
| M.P10 | A change of provider, voice, speed or model after approval needs a new sample | vp:90-91 | I | gv: a re-cast marks takes stale, and stale takes are refused (`store.ts:339-340`) | covered |
| M.P11 | Rendering from raw text while structured provider text exists is a failure | vp:92-93 | I | gv `voiceDesign.ts:21` | converges |

#### Taste direction (`td`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.T01-T02 | A taste profile: a design read, three 1-10 dials (variance, motion, information density), palette discipline, layout variation, reference strategy, anti-patterns, gates | td:10-33 | G, L | 08-31 untriaged #5 | covered (on record) |
| M.T03 | The design read ties to audience, promise and platform; adjectives alone are weak | td:37-52 | L | `default-look-attractor` | covered |
| M.T04 | Dial consequences: high variance needs anchors (recurring type, palette, framing, sound motif) | td:54-59 | K, A | gv "every cut carries something across it" (music-clip SKILL ~273) | converges |
| M.T05 | A preset's availability never overrides the design read | td:61-71 | L | — | not ours |
| M.T06 | One reference still per scene family or beat, never one mood board for everything; inspect the real product or UI | td:73-80 | A, L | gv character sheets and room plates; board-first keyframes | covered (`visual-style-locking`) |
| M.T07 | Carry the profile through every stage; reference stills before full batches | td:82-104 | L | gv round-1 approval frames (music-clip SKILL:285) | covered |
| M.T08 | Anti-defaults: AI-purple gradients, the same transition on every cut, motion that fights narration, dense callouts, text-only slides, mood boards with no scene families, brand pieces that never show the product | td:106-116 | L, K | `default-look-attractor` | covered (the slide items are not ours) |
| M.T09 | Could this video belong to any topic once the title is swapped? | td:126 | L, M | — | covered |

#### Character animation QA (`qa`)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| M.Q01 | Run before showing any preview or final | qa:8 | — | — | covered |
| M.Q02 | Validate the schemas of character, rig, poses and timeline | qa:12 | — | our film engine has sets, not rigs | not ours |
| M.Q03 | Every referenced part and background exists | qa:13 | — | `silent-defects-get-a-code-or-an-error` | covered |
| M.Q04 | Load the browser preview, take a screenshot and collect console errors | qa:14, 20-27 | L | gv three.js film is shot in a browser (`pipeline/music-clip/shoot.mts`). I did not read its library to see whether page errors are collected | lead, unverified |
| M.Q05 | Motion check: sampled frames must differ by more than a trivial amount | qa:15 | G | gv `freezedetect` at cuts (music-clip SKILL:324); LTX's dead first second (:319) | converges; the freeze half is in A1 |
| M.Q06 | Final MP4: ffprobe metadata, duration, resolution, audio, frame samples | qa:16 | — | music-clip stop line (SKILL:195) | covered; A1 for the production door |
| M.Q07 | The agent looks at sampled frames for detached limbs, bad layers, off-frame characters, unreadable expressions, broken text | qa:17-18 | D, E, A | ledger: agents read "alive" wrongly from strips (`music-clip/LESSONS.md:66`); a face-count detector missed a transparent ghost (ledger D) | not ours as a gate (known insufficient); the qingshan row 1 count is the instrument |
| M.Q08 | pass / revise / fail, where fail = missing assets, blank render, runtime failure or wrong runtime | qa:29-33 | — | gv take `ready`/`failed` | converges (`refusal-as-valid-outcome`) |
| M.Q09 | The QA report holds booleans the producer sets itself ("motion detected", "frames checked") | `schemas/artifacts/character_qa_report.schema.json` | — | `self-reported-gate-inputs` names this anti-pattern | covered (as an anti-pattern) |
| Verdict | Lines |
|---|---|
| covered or converges | 107 |
| not ours (each with its reason) | 34 |
| lead | 13 |
| currency | 4 (R41, R42, R58, R64) |
| adopt | 3 (R48, R50, R56, plus the adopt halves of R58 and R60) |
| test | 2 (R63, C18) |

### C: Cinematic and character-animation pipeline skills

#### Stage order and gate topology

| id | Rule (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.S1 | Cinematic stage order: research, proposal (with a conditional sample), script, scene plan, assets, edit, compose, publish. Each stage is prepare, then direct, then review, then pass / revise / send back. | cin/executive-producer.md:52-54; yaml-cin stage list | M, K | gv trailer-clip: Board C, sound test, keyframes, clips, rushes, cut (`gv:.claude/skills/trailer-clip/SKILL.md:40-103`) | covered |
| C.S2 | Character-animation order adds `character_design` and `rig_plan` between script and scene plan. | ca/executive-producer.md:19-30 | A, G | Our stack is not rig-based. The cast sheet comes before keyframes (`gv:pipeline/trailer.mts:78`). | not ours (rig pipeline); the ordering idea is covered |
| C.S3 | Human-gated stages are proposal, sample, script, scene plan, assets and publish. Research, edit and compose run without a person, so the first time a person sees the cut is the publish gate. | yaml-cin:68, 90, 108, 128, 152, 199, 222, 260, 284 | K, M | Our trailer stops after rushes and after the cut (`trailer-clip/SKILL.md:88, 101`). | covered (ours is stricter) |
| C.S4 | Approval is per gate. An earlier "go" does not cover a later gate. The agent checkpoints `awaiting_human` and ends its turn. | cin/proposal-director.md:304-309 (repeated in 7 cin and 7 ca files) | M | `trailer-clip/SKILL.md:113` "A stop is a stop". Shift runs approved plans on defaults (operator memory). | covered; not relitigated |
| C.S5 | The source contradicts itself. `idea-director.md` carries a binding gate for a stage that is not in the yaml stage list, and the EP says "all 9 director skills" while 8 stages run. | cin/idea-director.md:132-137; cin/executive-producer.md:14 vs :52 | — | n/a | not ours (source hygiene; recorded) |
| C.S6 | The sample sub-stage runs only when a reference video brief exists. Yet `asset-director` 1b asks for one sample per expensive type before any batch, and the character pipeline always samples. Three different rules. | yaml-cin:105-108; cin/asset-director.md:66-75; ca/proposal-director.md:41-51; yaml-ca:98-101 | C, L | The trailer sound test runs 3-4 clips before the plan (`trailer-clip/SKILL.md:58-65`). Music-clip proves motion by clips, "never by stills alone" (`music-clip/SKILL.md:47`). | covered |
| C.S7 | Gates G0-G7 plus FINAL, with fail actions revise or send back. | cin/executive-producer.md:160-172 | — | Stop-and-resume gates in each skill | covered |
| C.S8 | Limits: 3 revisions per stage, 1 send-back per stage pair, 3 send-backs in total, $2 default budget, 12-min wall time. | cin/executive-producer.md:174-182; yaml-cin:27-30 | cost multiplier | `review-iteration-loops` round cap (critique-carries-its-fix); `day-run.ps1` retries a failed clip once (`gv:pipeline/trailer/day-run.ps1:192`) | covered; the numbers are not ours (cloud dollars, not GPU minutes) |
| C.S9 | Budget gate: warn at 90 % of budget after assets. | cin/executive-producer.md:131 | — | GPU-minute estimates are printed before the run (`gv:pipeline/music-clip/clips-h3.py:86`) | not ours (local GPU, no dollar budget) |

#### Delivery promise, runtime lock, no silent downgrade (blocker b2 context)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.P1 | Classify the brief as motion-required or not, and store it as a boolean at intake. | cin/idea-director.md:26-34 | L | Music-clip forbids slideshow treatments (`music-clip/SKILL.md:23, 135`) | covered (`delivery-promise-lock`) |
| C.P2 | Delivery promise fields: promise type, motion_required, source_required, tone, quality floor, approved_fallback (null by default). | cin/proposal-director.md:157-167 | L | — | covered (`delivery-promise-lock`, same repo 08-31) |
| C.P3 | A motion-led promise forbids a still-led fallback unless a person approves an animatic. | cin/proposal-director.md:167; cin/asset-director.md:60-64 | L, G | `clips-h3.py` fails rather than substitutes (`:169-175`) | covered |
| C.P4 | The renderer family and runtime are locked at proposal. Compose may change them only with a logged decision shown to the user. | cin/proposal-director.md:9-38, 178-188 | — | One route per skill (H3 fl2v turbo, fixed in `clips-h3.py:30, 122`) | covered |
| C.P5 | Give the swap check to the tool that renders, not only to the reviewer. Without the plan passed in, "only the reviewer catches the drift". | cin/compose-director.md:39 | K | `rushes.mts:62-63` asserts the frame count against the plan. `cut.mts` asserts nothing after render (`gv:pipeline/trailer/cut.mts:96` only prints the duration). | **adopt** (apply A3) **Lander:** builder spec B1 (trailer half). |
| C.P6 | When the approved path is blocked: stop, then give the attempted path, the failure, its class (auth, access, tool bug, creative mismatch), the options and a recommendation. Never switch provider or model without approval. | cin/executive-producer.md:68-76; cin/asset-director.md:77-85, 159 | — | `gpu-bank.md` lease rules; failed rows become leads | covered (`non-silent-elimination`, `gap-and-refusal-honesty`) |
| C.P7 | State the tool, provider, model, mode and why before every expensive step, and say whether it is a sample or a batch. | cin/executive-producer.md:58-66 | — | `--dry` prints every prompt before `--yes` (`trailer-clip/SKILL.md:46, 75`) | covered |
| C.P8 | FFmpeg as packager must not invent camera motion or fill missing frames with a pan or zoom. | cin/compose-director.md:15-17 | K | `assemble.mts` slows to fill instead of holding (`LESSONS.md:34` fix). `tpad` clone is left only for frame rounding (`assemble.mts:68`, `cut.mts:71`). | covered |
| C.P9 | Check that the render engine exists before every render that needs it. | cin/compose-director.md:61-73 | — | GPU queue and lease checks before `clips-h3` | covered |
| C.P10 | A blocked render with motion required escalates. Swapping in a still export is "CRITICAL". | cin/compose-director.md:37, 52-59, 111 | L | — | covered |

#### Research and proposal (blocker b6, story)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.R1 | Classify the brief: subject, what source material exists, motion requirement, mood words, platform, duration band (15-30 / 30-90 / 90+ s). | cin/research-director.md:55-64 | M | `brief.md` holds the operator's words (`trailer-clip/SKILL.md:42`) | covered |
| C.R2 | Five batches of search templates (visual refs, audio, subject depth, camera and editing technique, audience); 8-20 searches, 3-5 min, at least 5 sources, no paid tools. | cin/research-director.md:66-155, 192-199 | — | `/research` skill; this registry's query | not ours (web research method, no measured gain) |
| C.R3 | Turn mood words into visual causes: name the lighting, lens and reference instead of "dark and moody". | cin/research-director.md:203-205; cin/asset-director.md:127 | L | `motion-intent-authoring` rule 1; `cinematic-language:63` | covered |
| C.R4 | Find at least 3 directions: one with a different arc, one about texture rather than spectacle, no shared primary camera approach, different references for each. | cin/research-director.md:157-177 | M | Board A, up to 10 directions (`music-clip/SKILL.md:6`); Board C, six concepts (`trailer-clip/SKILL.md:40-50`) | covered |
| C.R5 | When there is a reference video, keep one element, change one, and say why the change alters the feeling ("no carbon copies"). | cin/proposal-director.md:58-72; cin/research-director.md:21-53 | — | Replication remakes on purpose (`.claude/skills/shift/references/replication.md`) | not ours (opposite policy, deliberate) |
| C.R6 | Show a mood board (3-5 film stills, 2-3 palettes, tone references, 1-2 music moods) before building concepts. | cin/proposal-director.md:109-120 | M, L | Board A comes before Board T (`music-clip/SKILL.md:121`) | covered |
| C.R7 | Hook patterns: sensory, scale shift, intimate, provocation, contrast. | cin/proposal-director.md:128-138 | M | `short-form-narrative-structure` (hook written with the close, :125) | covered |
| C.R8 | Six named emotional arcs (tension to reveal, wonder to scale, ...). | cin/proposal-director.md:140-151; cin/idea-director.md:38-48 | M | trailer-structure, short-form-narrative-structure | covered |
| C.R9 | Concept diversity: no shared arc or treatment, at least one risk, each concept achievable or saying what is missing. | cin/proposal-director.md:208-215 | M | Board C varies form device, voices, motif and sound (`trailer-clip/SKILL.md:44-45`) | covered |
| C.R10 | Reveal progressively (summary, mood, concepts, mixing, plan) and invite mixing across concepts. | cin/proposal-director.md:190-224 | M | "fuse or pick" (`trailer-clip/SKILL.md:69-70`) | covered |
| C.R11 | The visual treatment names hex palette, lighting key, shot sizes and moves, texture, and type restraint. | cin/proposal-director.md:169-176 | L | `look` sentence plus bible plates (`gv:pipeline/trailer/keys.mts:4-9`) | covered |
| C.R12 | Report cost item by item, honestly. | cin/proposal-director.md:257-259; cin/executive-producer.md:98 | — | GPU-hour estimate printed (`clips-h3.py:86`) | covered |
| C.R13 | For a reference, say whether it is hand-drawn, frame-by-frame, video-generated or rigged, and do not promise a quality the route cannot reach. | ca/research-director.md:11-16, 41-45 | L | `replication.md` §2 asks for the stack translation and what is missing | covered |
| C.R14 | Character-animation proposals carry characters, action complexity, rig reuse, sample plan, audio architecture, runtime and an honest limitation note. | ca/proposal-director.md:8-21 | — | — | not ours (rig specifics); the honesty note is covered |
| C.R15 | When unsure of a model's prompting: search, write a project-scoped skill, log it as a capability extension. | cin/proposal-director.md:284-300; cin/asset-director.md:162-178 | — | LESSONS.md per skill | covered |

#### Script (b6, b7)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.W1 | Beat map before writing: hook, escalation, reveal, landing, plus one midpoint turn if long. | cin/script-director.md:17-26 | M | trailer beats and withholding budget (`trailer-clip/SKILL.md:52-56`) | covered |
| C.W2 | Gate: escalates cleanly; dialogue and title cards never explain the same thing twice; the reveal lands distinctly; the landing leaves a feeling or an action. | cin/script-director.md:58-63; cin/executive-producer.md:102-111 | M | `promise-ledger`, `withholding-budget` | covered. For b6 the source has **no blind-read or animatic test**; ours (clay animatic, blind critic) is stronger. |
| C.W3 | Cinematic narration runs at about 120 WPM, slower than an explainer. | cin/executive-producer.md:109-110 | I, J | `delivery-rate-budgeting` (advises below 100 wpm) | not ours (unmeasured authored default) |
| C.W4 | Store the beat truth as fields: `beat_map`, `dialogue_selects`, `title_card_copy`, `music_turns`, `silence_windows`. | cin/script-director.md:48-56 | J, K | Black spans are true silence in `edit.json` (`cut.mts:52-60`). Silence before a hit inside a clip is not planned. Seven-cut had "no audible silence before contact". | knowledge covered (`trailer-punctuation-grammar:39-42`, `dynamic-reset`); **test** in gravitone (apply A4) |
| C.W5 | Title cards are few, short and timed. | cin/script-director.md:39-46; cin/executive-producer.md:143 | O, K | Text lives in the edit layer (rule O) | covered |
| C.W6 | Every factual claim traces to research. Verify what a real place or object looks like before generating it. | cin/script-director.md:65-74; cin/asset-director.md:142-151 | — | `evidence-bound-visuals` | not ours for fiction; covered for documentary |
| C.W7 | Character scripts: lock the audio setup (music only, narrator, dialogue, mixed). Each beat states what changes visually across emotion, gaze, pose, prop, camera and environment. | ca/script-director.md:9-21 | G, H, I | The Qingshan deep sweep, row 20: a start still is the entry state, with six state-change dimensions (held). Gravitone motion lines (`music-clip/SKILL.md:315`). | **converges** with qingshan row 20 (a second voice, independent of it) **Lander:** a partial voice for qingshan row 20's dimension list only. The route is a rigged puppet, and nothing here says a start frame is the entry state, so it is not added to `shift-replica-fpte-start-frame-before`. |
| C.W8 | Short visual beats with readable holds. Avoid actions that need many unique poses. Dialogue short enough to approximate mouth shapes. Silent or music-led scenes need stronger physical acting notes. | ca/script-director.md:23-28 | G, I | `LESSONS.md:34` (motion lines that said what stays still made static closeups) | covered. "Stronger acting in silent scenes" converges with `LESSONS.md:34`. The mouth-shape rule is not ours (H3 lip-syncs generatively). |

#### Scene plan, shot spec and identity (b1, b2, b4)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.SC1 | Name the hero frames (opening, reveal, final, title moments) and check them again at compose. | cin/scene-director.md:18-25; cin/compose-director.md:88-95 | M, L | Frames at 0.1, 2.6 and 5.0 s of every clip (`trailer-clip/SKILL.md:82-83`). No film-level check of opening, reveal and landing. | covered (per clip); film level is a lead |
| C.SC2 | Five aspects per beat, and **all five for hero frames**: subject, subject motion, scene, spatial framing (and how it changes across the beat), camera (speed, lens, height, angle, focus, steadiness, movement). N/A is allowed when stated; leaving an aspect out is forbidden. | cin/scene-director.md:52-62 | F, G, L | `motion-intent-authoring` ("an empty field invites a downstream default"); the RTAI 1202 bible has a `framing` field. `keys.mts` checks `scene`, "Sound:" and "No music" (`:36-41`), **not camera**. | knowledge covered; **adopt** in gravitone (apply A1) |
| C.SC3 | Anchor identity verbatim across shots. When several subjects share a frame, say how to tell them apart. | cin/scene-director.md:56; cin/asset-director.md:128 | A, D | `who` fixed phrase per character (`keys.mts:4, 71`); one hero phrase in every prompt (`trailer-clip/SKILL.md:43`) | covered |
| C.SC4 | Overlays (titles, HUD, lower-thirds) are listed apart from the depth description and never called "foreground". | cin/scene-director.md:64, 71 | O | `TAIL` "no on-screen text" (`keys.mts:67`) | covered |
| C.SC5 | Keep transitions to a small set: hard cut, fade to black, slow dissolve, restrained push. | cin/scene-director.md:31-40; cin/edit-director.md:55 | C, K | `edit.json` hard cuts plus black (`cut.mts:5-7`) | covered |
| C.SC6 | Source footage carries the piece and generated inserts support it. | cin/scene-director.md:27-29; cin/executive-producer.md:117, 187 | — | We are all-generated | not ours |
| C.SC7 | Character scene fields: ids, emotional beat, action sequence, camera, background, props, effects, required assets, transitions. | ca/scene-director.md:8-25 | A, E | keys.mts Frame type (`:23`) | covered |
| C.SC8 | **Complexity budget:** prefer fewer, stronger shots (establish, action, reaction, resolution). Avoid many views or complex physical contact unless approved. | ca/scene-director.md:27-37 | G, H, E | `motion-intent-authoring` rule 2 (one move per frame). RTAI S04: three characters, three actions and a track in one wide came back "nearly static", lesson "one action in a closer frame" (`ar:.ai/shift/replicas/rtai-trailer-1202/notes.json` S04). No plan check enforces it. | knowledge covered; **test** in gravitone (apply A2) |
| C.SC9 | One or two characters is the sweet spot. More views multiply what must be drawn. Keep MVPs to one or two views. | ca/character-design-director.md:18-23 | A | `approved-reference-sheet:85-87` (the sheet shows the angles the shots need) | covered. Our need is 3-5 casts, so the source's cap is not an answer for b1. |
| C.SC10 | Character design: list the minimum emotions and actions the story needs, the required views, and the **props attached to each character**. | ca/character-design-director.md:10-16, 31-34 | A, E | Qingshan row 16, wardrobe itemised per character (covered); outfit sentence (`LESSONS.md:41`) | covered |
| C.SC11 | Character differences are **data**, never one-off code paths. | ca/executive-producer.md:38; ca/rig-plan-director.md:24-28 | A | The trailer tool hardcodes its first lead: `keys.mts:53` labels the `cast` ref as showing "who Rivet is", `:54` "the four coworkers", `trailer.mts:49, 78` requires a field named `rivet`, `board.mts:30`. Any new trailer would tell Codex the sheet shows Rivet. | **adopt** (apply A5) **Lander:** builder spec B7. |
| C.SC12 | Rig: pivots for every moving part, layer order, limb constraints, named poses, cycles only when reused twice. | ca/rig-plan-director.md:9-35 | G, E | — | not ours (SVG rig) |
| C.SC13 | Ink-puppet route: the agent chooses named moves from a mocap catalogue and never hand-tunes motion. | ca/character-design-director.md:8 | G | `motion-plate-library`; depth-capsule control kept whole arms (`LESSONS.md:50`) | covered (as a principle); the route is not ours |

#### Assets and samples (b2, b3, b8)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.AS1 | Sample before batch: one of each expensive type. With motion required the sample must be a video clip. Up to 3 retries, then no batch until approved. | cin/asset-director.md:66-85 | C, L | Sound test (`trailer-clip/SKILL.md:58-65`); "never by stills alone" (`music-clip/SKILL.md:47`) | covered |
| C.AS2 | The character sample holds exactly one main character, one expression change, one body action, one camera or background treatment and one audio cue: each risk once. | ca/proposal-director.md:41-51 | G, H, I | `falsifier-must-carry-risk`, `tests-need-content-with-a-goal` (operator memory); `plan-checks-predict-the-expensive-failure` | covered |
| C.AS3 | Prompt self-review in three steps (draft, critique against the five aspects, rewrite) with the triplet logged. Cited to the CHAI paper. | cin/asset-director.md:118-132 | L | The 12-10 blind A/B: templates had no edge over native prompts. The 08-31 run found this repo renamed the same paper's axes. | not ours (decision on record; the paper is about captioning, not prompting; no gain measured) |
| C.AS4 | Confusable camera terms named for disambiguation: dolly/zoom, pan/truck, bird's-eye/aerial, fisheye/barrel, full shot/close-up. | cin/asset-director.md:126 | F | Not explicit in the corpus (`movement-motivation:51` names the dolly-zoom only) | lead (model-specific; untested on H3 or LTX; no proof proposed, since no decision changes) |
| C.AS5 | Record prompts, **seeds**, providers and model names for every generated asset. | ca/asset-director.md:51 | N, C (retake cost) | `clips-h3.py:166` records engine, end, frames, size, wall time and prompt id, but **no seed and no prompt**. The seed is `SEED + sorted index` (`:123`), so it moves when a frame is added. | **converges** with qingshan row 56; **adopt** (apply A6) **Lander:** the qingshan sibling is runbook-2 R94 (request fingerprint, prompt and reference hashes per take), which the qingshan note's catalogue does not carry; that note's row 56 is the caption-burn row. Builder spec B8. |
| C.AS6 | Every part the plan references must exist before compose; a missing part blocks unless its action is dropped. | ca/asset-director.md:56-57; cin/asset-director.md:139 | — | `keys.mts:38` (unknown ref), `cut.mts:63` (no clip) | covered |
| C.AS7 | Music is decided before approval: library, then free search, then generation, then bring your own. Free before paid. "No cinematic piece should have silence as a surprise." | cin/idea-director.md:84-112; cin/proposal-director.md:226-255; cin/asset-director.md:30, 71 | J | The jump-coverage replica was shown with "music cue A ... not made" (`sealed.json:15`), verdict "There is no background music". `replication.md` §4 has no audio-bed line. | knowledge covered (`gap-and-refusal-honesty`); **adopt** (apply A7) **Lander:** see G.G31. The owed-part half is the live one: builder spec R1 (registry, proposal only). |
| C.AS8 | The audio plan stores the music, ambience layers, impact and transition sounds, and subtitles. | cin/asset-director.md:98-105 | J | `audio.jsonl` in replicas; trailer native sound | covered |
| C.AS9 | 3D world: blockout is for layout and camera approval only. Production rejects dominant primitives, flat ground, low density and visible repetition. | cin/asset-director.md:35-47 | L | Blender blockout decision; `compare-at-the-final-clip` (operator memory) | covered |
| C.AS10 | Animation tooling table for titles and overlays (GSAP, spring, particles). | cin/asset-director.md:7-22 | — | — | not ours (web runtime) |
| C.AS11 | Character asset layout: `parts/`, `poses/`, `previews/`, transparent parts. | ca/asset-director.md:24-50 | — | — | not ours |

#### Edit, compose, QA and publish (b7, b8, b2)

| id | Rule | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C.E1 | Cut by emotion, reveal timing, musical turns and contrast, not by information density. | cin/edit-director.md:17-26 | K | beat-grid plans; `cue-first-assembly` | covered |
| C.E2 | Protect strong moments: no extra inserts over a look or a line that works. No speed ramps by default. | cin/edit-director.md:28-30, 53-56; cin/executive-producer.md:189 | K | — | covered (`cinematic-language`) |
| C.E3 | Sound pushes the edit: ambience, impacts, dropouts and music changes. | cin/edit-director.md:32-34 | J | `dynamic-reset`, `trailer-punctuation-grammar` | covered |
| C.E4 | Edit gate: full runtime covered, no gaps, every asset reference valid. | cin/executive-producer.md:145-147; yaml-cin:228-229 | K | `cut.mts:63-66` refuses a missing clip or an empty window | covered |
| C.E5 | Acting timing is anticipation, action, hold or reaction, settle. Do not animate everything continuously; holds are acting. | ca/edit-director.md:15-23 | H, G | film-craft-before-keyframes (operator memory: wind-up, contact keyframe, freeze, held reaction); `motion-quality-gating` | covered. **Contrast:** on generated video, hold words in the motion line make clips static (qingshan row 19; `LESSONS.md:34`), so the hold belongs in the edit or the end keyframe, never in the prompt. |
| C.E6 | Compose output check: ffprobe duration, resolution and codec; grade consistent; audio intelligible and balanced; letterbox only if it helps; the motion promise held. | cin/executive-producer.md:150-158; yaml-cin:261-269 | K, J | `cut.mts` measures nothing after render (`:96`). Freezedetect and black-as-silence checks are manual steps (`trailer-clip/SKILL.md:99-100`). | **adopt** (apply A3) **Lander:** builder spec B1 (trailer half). |
| C.E7 | Keep the audio's dynamics: quiet moments, impacts, clear dialogue, controlled swells. Do not flatten. | cin/compose-director.md:79-86, 108; cin/executive-producer.md:188 | J | `alimiter 0.89` only (`cut.mts:86`); "no dynamic loudness normaliser" (operator memory) | covered |
| C.E8 | Grading or sharpening must not damage faces or text. | cin/compose-director.md:110; cin/executive-producer.md:186 | L, B | The x2 upscale is the default; the two-stage refine was under its pixel-gain floor (12-11) | lead (no evidence in source) |
| C.E9 | Character compose: preview frames at open, middle and end; console errors; characters visible; **compare frame-to-frame change to prove motion exists**. Without the browser tool, fall back to sampled frames and report lower confidence. | ca/compose-director.md:33-44 | G | `rushes.mts:46-51` reads every frame's `scene_score` and keeps only the largest jump (to catch an internal cut). No floor on motion. | **converges** with qingshan row 21 (static hold, thresholds there); **test** (apply A8) **Lander:** a partial voice for qingshan row 21: a yes/no on rig previews with no threshold. Row 21 stays a lead. |
| C.E10 | Never present the output as complete while QA says revise or fail. | ca/compose-director.md:46-49 | — | `unmeasured-is-not-pass` law | covered |
| C.E11 | Fast beat montage from one track and chosen clips; the render report checks streams, dimensions, duration and a **full decode**. | cin/compose-director.md:19-35 | K | `rushes.mts:62-63` counts frames; no full-decode pass | covered (frame count is stronger for us); the tool is out of scope |
| C.E12 | Publish: separate the hero output from labelled derivatives; label a sample as a sample; describe inspiration without claiming a copy; the poster frame shows the lead's emotion readably. | cin/publish-director.md:17-56; ca/publish-director.md:8-26 | — | `deliver.mts`; review pages | not ours (publishing) / covered |
| C.E13 | Final pitfall list: over-grading, overused inserts, a rushed reveal, a silent downgrade, invisible decisions. | cin/executive-producer.md:184-191 | L, M | — | covered (items above) |

### A: Animation and documentary-montage pipeline skills

#### Gates, approvals and stage control (blocker 7 delivery, general)

| id | rule (our words) | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.G01 | Each stage ends at a human checkpoint and the agent stops its turn; an earlier "go ahead" never covers a later gate | AN/idea-director.md:76-81 (same block in every director except AN edit); DM/scene-director.md:353-358 | process | gv:.claude/skills/music-clip/SKILL.md:115,136,151,195 STOP at every board; shift runs on defaults by operator choice (mem:shift-replicas-run-on-defaults) | covered (music-clip); not ours for /shift (operator chose defaults) |
| A.G02 | Nothing downstream runs without proposal approval `approved` / `approved_with_changes`; changes applied before proceeding | AN/proposal-director.md:7, :410-427; AN/executive-producer.md:105, :222-226 | process | music-clip picks per board (SKILL.md:115-151) | covered |
| A.G03 | The executive producer reviews every director's artifact (schema, review focus, success criteria, playbook, cross-stage checks) before passing it on | AN/executive-producer.md:117-156 | process | finishLine rows per step (gv:lib/cut/finishLine.ts:68-156) | covered |
| A.G04 | Max 3 revisions per stage, then **pass with warnings**; max 1 send-back per stage pair, 3 in total; 15 min wall time; "never block forever" | AN/executive-producer.md:142-155, :400-410 | K, L | our bar is the operator's watch; agents' "pass" was wrong before (our-bugs.md cost note) | **not ours**: passing with warnings ships the known defect, against the operator's bugless goal; recorded negative |
| A.G05 | A send-back invalidates every artifact after the target stage | AN/executive-producer.md:152-155 | process | `approval-reads-forward` (ar: production-pipeline-phasing) | covered |
| A.G06 | Final QA routes each issue class to the stage that can fix it (text → compose/asset, motion → edit/scene, duration → script) | AN/executive-producer.md:195-202 | process | `owner` field "the step that clears it" (gv:lib/cut/finishLine.ts:23-24, ads/finish.ts:101-102) | covered |
| A.G07 | Feedback to a director names reason, keep, change, expected and actual | AN/executive-producer.md:344-384 | process | `critique-carries-its-fix` (ar) | covered |
| A.G08 | Budget: default $2; at 90 % spent, switch the remaining stages to free paths | AN/executive-producer.md:95, :297-300 | cost | local GPU, lease budgets in replica runners | not ours (no per-call spend; the GPU budget is set per run) |
| A.G09 | Lock the render runtime at proposal; any swap must be surfaced and logged; compose compares runtime used vs locked, and a `skipped` check means the proposal was not passed in | AN/compose-director.md:7-21; DM/compose-director.md:12-18; DM/idea-director.md:12-14 | delivery promise | `delivery-promise-lock` landed 08-31 from this repo; three-verdict finishLine (unmeasured ≠ pass) gv:lib/cut/finishLine.ts:4-7 | covered |
| A.G10 | Present both runtimes with fit and trade-off; a decision record listing one option when two were available is a critical finding | AN/proposal-director.md:11-38 | process | operator's fixed routing (LTX default + x2, H3 for refs/dialogue/chains) | not ours (routing already decided by operator) |
| A.G11 | Never silently downgrade an approach, engine, music source or narration; a major change goes back to the user | AN/proposal-director.md:230, :453; DM/edit-director.md:43-57; DM/compose-director.md:63-67, :357-359; DM/asset-director.md:380-382 | J, delivery | `gap-and-refusal-honesty` ("automatic paper-over converts a provider failure into a silent edit nobody approved", ar: video-assembly techniques :84-86) | covered |
| A.G12 | Sample before batch: one voice sample (the section with the biggest pacing change) and one visual; max 3 iterations; no batch until approved | AN/asset-director.md:55-62; DM/asset-director.md:373-375 | L, I | `phase-order-and-graduation`; music-clip "show three or four takes at speed and get a verdict before coverage" (gv:.claude/skills/music-clip/LESSONS.md:66) | covered |
| A.G13 | Reference-driven brief: a mandatory 10-15 s style sample after concept approval | AN/proposal-director.md:75-76 | L | music-clip motion tests after Board A (SKILL.md:400) | covered |
| A.G14 | Preflight tool scan before concepts; never propose a mode whose tools are absent; costs read live, never typed from memory | AN/proposal-director.md:95-120, :128-174, :216-219 | process | not media-specific | not ours (tool-registry hygiene) |
| A.G15 | Mood board (3-5 references, palettes, tone lines) and progressive reveal before concepts | AN/proposal-director.md:232-257 | M, L | Board A up to 10 directions (gv:.claude/skills/music-clip/SKILL.md:6) | covered |
| A.G16 | Concept diversity: no two concepts share approach or narrative structure; at least one free/local; invite mixing | AN/proposal-director.md:259, :310-336 | M | Board T 3-4 treatments (SKILL.md:125) | covered |
| A.G17 | Reference-driven: no carbon copies; keep at least one element, change at least one, say why | AN/proposal-director.md:61-73 | M | our replicas copy on purpose | not ours (opposite purpose) |
| A.G18 | Research quotas: 12-25 searches, at least 3 data points, 2 technique references, 5 sources; no clarifying questions at that stage | AN/research-director.md:65, :263-282 | M | fiction productions | not ours |
| A.G19 | Accuracy: verify real places and objects on the web before generating them; do not trust model memory | AN/asset-director.md:134-143; AN/script-director.md:118-127 | L | fiction | not ours (ads with real products could use it; lead only) |
| A.G20 | "When you do not know how": search, check vendor skills, write a project-scoped skill, log it | AN/asset-director.md:155-171; AN/proposal-director.md:456-472 | process | registry intake | covered |

#### Pre-render plan checks

| id | rule | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.P01 | Mandatory pre-render validator: missing files, out ≤ in, audio longer than video | AN/compose-director.md:147-165 | K | gv:pipeline/trailer/cut.mts:63-66 (missing clip, empty window, rate range); assemble.mts:56 (missing clip) | covered |
| A.P02 | Scene plan must cover the script; gaps > 1 s or overlaps send it back | AN/executive-producer.md:265-269 | K | gv:lib/music-clip/shotlist.ts:131-148 (gap or overlap > 1 ms, start at 0, end at track end) | covered (ours is stricter) |
| A.P03 | More than 3 consecutive same-type scenes sends the plan back | AN/executive-producer.md:281-283 | K | prior intake banked the "longest run" variant (2026-08-31 note, untriaged row 3) | converges-with prior row 3; lead |
| A.P04 | Edit decisions cover 0..total with no gaps; every asset reference exists; ducking set for every narration segment | AN/executive-producer.md:313-317 | J | finishLine picture/voice/coverage rows gv:lib/cut/finishLine.ts:75-113 | covered |
| A.P05 | A/V pre-sync: narration starts within ±0.5 s of its visual; narration never longer than its visual | AN/executive-producer.md:324-326 | I, K | `audio-first-beat-pacing`; finishLine drift row :115-123 | covered |
| A.P06 | Narration feedback loop: probe every TTS file; over 115 % of plan → back to script, or stretch the scene if within 25 % | AN/executive-producer.md:288-295 | K | `audio-first-beat-pacing`, `shared-clock-across-phases` | covered |
| A.P07 | Word budget 2.5 words/s (150 WPM); script gate ±10 %; executive-producer gate +15 % / −30 % | AN/script-director.md:26, :112; AN/executive-producer.md:245-250 | K | explainer path | covered; **inconsistent in source** (two bands for one quantity; recompute.mjs) |
| A.P08 | Platform word table: TikTok/Shorts 30-60 s = 65-150 words | AN/proposal-director.md:299-306 | K | n/a | not ours; at its own 2.5 w/s, 30 s is 75 words, not 65 (recompute.mjs) |
| A.P09 | Every scene states 5 aspects (subject, subject motion, scene, spatial framing, camera); N/A must be explicit; silent omission is forbidden | AN/scene-director.md:85-95, :102 | M, F | film-craft rule (mem:film-craft-before-keyframes); `scene-grammar-progression` lint (ar application process--scene-grammar-progression.md) | covered |
| A.P10 | Overlays (titles, subtitles, HUD, lower thirds) are listed separately and never described as foreground depth, because that confuses tools and any video-understanding re-read | AN/scene-director.md:97, :103 | O | text lives in the edit layer, never in keyframes (our-bugs O "solved by rule") | covered |
| A.P11 | Reuse strategy: recurring motifs, layout system, transition family, typography; unique-to-template ratio ≤ 3:1 | AN/idea-director.md:41-48; AN/executive-producer.md:238-240, :276-279 | L, A | one set module per location (music-clip SKILL.md:6) | covered (practice) |
| A.P12 | Mode must be explicit and feasible; the brief is honest about missing tools | AN/idea-director.md:17-39, :61-66 | process | n/a | not ours |
| A.P13 | Documentary brief gate: thematic question is ONE sentence; tone is ONE of 5 registers; duration and shape are concrete | DM/idea-director.md:28-57, :194-197 | M (blocker 6) | Board B story per section (music-clip SKILL.md:6) | lead (one-question discipline; no seam) |
| A.P14 | Duration caps the beats: 30-45 s = 8-12 cuts, 60-90 s = 15-25, 2-3 min = 30-50; "45 s with 50 cuts is nausea, 3 min with 12 cuts is a slideshow" | DM/idea-director.md:63-67, :210-211 | K | operator ceiling: no shot over 3 s on music clips (shotlist.ts:4-5) | lead (cut-count band by duration; our music-clip ceiling is stricter) |
| A.P15 | Shapes and arc allocation: list = uniform; before/after = N/2 + pivot + N/2; three-act = 30/40/30 %; single-image expansion | DM/idea-director.md:69-78; DM/scene-director.md:52-59 | M | sections from the track map | lead (story M, no seam) |
| A.P16 | Tone sets the hold table: elegiac 4.0 s (2.5-7.0), reverent 3.5 (2.0-6.0), dreamlike 3.0 (1.5-5.5), wry 2.0 (1.0-4.0), urgent 1.2 (0.5-2.5) | DM/scene-director.md:44-50; DM/edit-director.md:64-70 | K | beat grid + section intensity (`cut-rate-follows-the-section`) | covered in shape (cut rate per section); numbers not ours (montage, not music video) |
| A.P17 | Slot count must match the beat math; holds sum within ±10 % of the brief | DM/scene-director.md:285, :290; DM/edit-director.md:75, :320-321 | K | shotlist checkList coverage :131-148 | covered |
| A.P18 | Hero slots: 2-3 (opening, turn, final image) get longer holds, bigger candidate pools (k 30 vs 10-12) and 3 queries instead of 2 | DM/scene-director.md:206-216; DM/asset-director.md:283; DM/edit-director.md:72 | M, K | no hero flag in shotlist.ts PlannedShot (:22-29) | lead (generative analog: more takes on hero shots; no measure yet) |
| A.P19 | Hero hold rule conflicts inside the source: "2-4 s instead of the tone's default" vs "hero slots get max hold" (elegiac max 7.0) | DM/scene-director.md:214 vs DM/edit-director.md:72 | — | — | source self-contradiction (recorded) |
| A.P20 | The scene plan echoes the brief's thematic question verbatim, as a drift check | DM/scene-director.md:293-294, :311-313 | M | none | lead (cheap anti-drift check; story) |
| A.P21 | Mode-specific writing: each section is ONE visual idea (statement, demonstration, transformation, comparison, conclusion) | AN/script-director.md:35-58, :108, :131 | M | one clip = one action (mem:film-craft-before-keyframes) | covered |
| A.P22 | Hold budget: 3-4 s of visual breathing per 10 s of narration (90 s ≈ 60-65 narration + 25-30 holds); entrance 0.5-1, reveal 1-2, hold 1-3, exit 0.5 s | AN/script-director.md:70-79 | K | explainer path (lib/cut/explainer.ts) | not ours for H3/LTX films; numbers roughly self-consistent (ratio 0.4 → 64.3 + 25.7 s, recompute.mjs) |
| A.P23 | On-screen text: titles ≤ 8 words, descriptions ≤ 15; captions are not on-screen text | AN/script-director.md:60-68, :132 | O | text in edit layer | not ours (motion graphics) |
| A.P24 | Hook ≤ 20 words, promises a VISUAL, grounded in a research finding; five hook patterns | AN/proposal-director.md:263-278 | M | `ideas-must-earn-the-watch` (operator memory) | covered in intent |
| A.P25 | Scene variety: no same camera move twice in a row; alternate warm/cool; mix close and wide | AN/scene-director.md:55-59 | K | none in shotlist checkList | see E09 (adjacent diversity) |
| A.P26 | Transition family limited to cut / fade / slide / transform, each with a meaning | AN/scene-director.md:26-33, :104, :110 | K | hard cuts + black (trailer/cut.mts) | covered (practice) |

#### Asset and retrieval rules (DM mostly not ours: we generate, we do not retrieve)

| id | rule | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.R01 | Slot descriptions are noun-and-adjective strings (subject, action, environment, light, era); no emotion words, no intent verbs; "if you can't imagine a specific photograph" | DM/scene-director.md:91-119, :298-303 | prompt | 12-10 blind A/B: templates no edge (mem:still-prompt-templates-no-edge) | not ours (operator decision) |
| A.R02 | 2-3 short queries per slot (literal, lateral, association), 2-5 words each | DM/scene-director.md:121-138 | — | — | not ours (retrieval) |
| A.R03 | Source routing by era; vintage → archive at ≥ 60 % of slots and picks | DM/scene-director.md:140-169, :291; DM/asset-director.md:448 | — | — | not ours |
| A.R04 | Children's content: AI-fantasy stock only; never mix real and fantasy; reject a real-looking clip even when it scores higher | DM/scene-director.md:171-204; DM/asset-director.md:78-116 | A, L | clip_check PALETTE vs source still (gv:pipeline/video/clip_check.py:43-51) | covered (one-style lock) |
| A.R05 | Build the corpus before picking; grow, never replace; corpus 8-12× the slot count; per_source 4-8 | DM/executive-producer.md:73-75; DM/asset-director.md:68-76, :239-242, :445 | — | — | not ours |
| A.R06 | Corpus stats before ranking: rows < 50 = grow; source skew; mean motion score < 1.0 = slideshow | DM/asset-director.md:251-271 | G | clip_check ENERGY floor + CONCENTRATION (gv:pipeline/video/clip_check.py:14-25) | covered |
| A.R07 | Rank on the rich description, not the queries; tag weight 0.3 (0.5 strong tags, 0.15 prose tags); motion_min 1.5 | DM/asset-director.md:273-301 | — | — | not ours |
| A.R08 | Score bands (CLIP cosine): ≥ 0.30 strong, 0.22-0.30 judge, < 0.22 grow the corpus; at most two growth passes, then drop or re-source the slot | DM/asset-director.md:321-343, :465-467 | process | retries change inputs (qingshan row 24, covered) | covered in shape (bounded retry, then change the slot) |
| A.R09 | Pick with judgement, not score: era, motion fit to the hold, how it sits next to its neighbours, register | DM/asset-director.md:303-319, :456-458 | K | operator picks | covered |
| A.R10 | No clip may win two slots (exclude_ids); diversify the timeline-ordered picks and re-rank any dropped twin | DM/asset-director.md:75-76, :300-301, :345-363, :442-444 | K | outro cycle ran twice (gv:.claude/skills/music-clip/LESSONS.md:22) | converges-with qingshan row 82 (aHash near-duplicates); lead |
| A.R11 | Log rejected high-score picks with reasons; the edit reaches for #2 from that log | DM/executive-producer.md:76-78; DM/asset-director.md:422-435 | K | verdict rows | covered (practice) |
| A.R12 | Provenance non-negotiable: provider, original URL, licence per clip; every cut's source is a manifest id | DM/asset-director.md:471-473; DM/edit-director.md:349-350 | — | generation ledgers | covered |
| A.R13 | Image animation: 2-3 stills per scene from nearby seeds, crossfaded under a camera move and particles; scenes 4-7 s | AN/scene-director.md:44-53; AN/asset-director.md:64-95 | G, L | rejected by our operator ("keyframes looking like pictures made in motion", mem:film-craft-before-keyframes; LESSONS.md:4 "a PowerPoint presentation") | **not ours**: the source's own "Proven" path is the slideshow look our blocker 2 names |
| A.R14 | Visual system: one reusable anchor sentence adapted per scene; consistency is not "same prompt every time" | AN/asset-director.md:70-79, :152 | A, L | ONE style sentence repeated verbatim (music-clip SKILL.md:269) | covered |
| A.R15 | Prefer deterministic assets (diagram, code, math) over generation | AN/asset-director.md:39-46 | — | — | not ours |
| A.R16 | Music source resolved at the brief, never switched at assets; generated music sampled first | DM/asset-director.md:365-382 | J | sound takes adopted in ads finish | covered |

#### Edit structure (blocker 7) and seams (blocker 4)

| id | rule | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.E01 | Arrange by narrative beat, never by score; reorder only to land a hero on a downbeat, to break two identical neighbours, or to strengthen the last image, and log the reason | DM/edit-director.md:79-96 | K, M | beat-grid shot plan order (shotlist.ts) | covered (plan order is the story) |
| A.E02 | **Find the best sub-window of each clip, not the whole clip**: one moment earns the hold; the rest is setup and settle | DM/edit-director.md:103-105 | **C, K (blocker 4)** | ads trim from 0 (gv:lib/adRender.ts:393); assemble default in = 0 (gv:pipeline/music-clip/assemble.mts:60); trailer default 0..len (gv:pipeline/trailer/cut.mts:64); Front Row Job "each clip from frame 0" (ar:.ai/shift/replicas/shift-replica-bbtc-front-row-job/mix.mjs:116) | **adopt (content P1 + seam)** **Lander:** held: `shift-replica-omtm-trim-inside-the-motion` (+3, render-bound). |
| A.E03 | **Cut before the action's natural end; end on a look, not a move-off** | DM/edit-director.md:106-107 | **C, H (blockers 4, 3)** | seven-cut arm A kept each clip to its end (ar:…/shift-replica-vpc-seven-cut-fight/cut.mjs:15); tails measured at 0.01-0.09 of mid-clip motion (ease.jsonl) | **adopt (P1)** **Lander:** held with E02. Disagrees with qingshan row 75 (an out-point inside motion moves to before the motion); the held replica's arm decides. |
| A.E04 | Leave 4-6 frames of handle at both ends so a fade does not eat the moment | DM/edit-director.md:108-109 | C | H3 renders exactly 124 frames (gv:lib/imaging/video/comfyH3.ts:28, :72); arm A shots rendered at exact length | **test (P1 GPU proof: one 17-frame grid step of handle)** **Lander:** the GPU handle re-render is a lead behind the held replica. |
| A.E05 | A clip too short for its hold: slow to 0.5-0.75 only on static-ish footage, never on sync motion or talking faces; else cut early and borrow from the next hold, or take the #2 candidate | DM/edit-director.md:111-117 | G, I | slow-to-fill with no floor (gv:pipeline/music-clip/assemble.mts:7-8, :60-61); our fix for held-frame lag was slow-to-fill (LESSONS.md:34) | test (rate floor for sung/dialogue shots) |
| A.E06 | Never hold a frozen last frame; a freeze reads as a technical mistake; end on fade-to-black | DM/edit-director.md:119-120, :345-346 | K, C | freezedetect at cuts (music-clip SKILL.md:324); `tpad=stop_mode=clone` pads only rounding (assemble.mts:68, trailer/cut.mts:71) | covered |
| A.E07 | Music is the timing grid you cut TO, not a sweetener; hero cuts on downbeats; without metadata, 4 s spacing for a 60 bpm bed | DM/edit-director.md:122-131, :340-341 | K | beat-grid snap (assemble.mts:42-48), `cut-rate-follows-the-section` | covered |
| A.E08 | **One held silence**, about 2 s, at the emotional centre; once, hard; the gate needs one per piece of 60 s or more and checks it in the waveform after render | DM/edit-director.md:132-133, :327; DM/compose-director.md:137-138, :287-288, :315 | J, H (blocker 7) | `dynamic-reset` (ar: trailer-structure); trailer cut supports black + true silence only (trailer/cut.mts:52-60); seven-cut: "None of the three has an audible silence before contact" (RESULT.md:34) | covered in knowledge; **test** as a plan check (seam A8) |
| A.E09 | Adjacent diversity: no two neighbours with the same subject AND scale; break a same-palette run at least every 4 cuts; two same-direction pans → flip or reorder | DM/edit-director.md:200-212, :324; AN/scene-director.md:55-58 | K | `scene-grammar-progression` "change enough between shots" / stutter cut (ar technique :49-50, :134; application lints it); **gv shotlist checkList has no adjacency rule** (gv:lib/music-clip/shotlist.ts:142-148) | covered in knowledge; **adopt seam A3** |
| A.E10 | Small transition vocabulary: at most 4 distinct values; hard cut default; dissolve 0.5-1.0 s; fade-to-black at act breaks; no wipes, push, zoom-blur, RGB split, light leaks, glitch; a dissolve on every cut "couldn't commit"; never three types in the first 15 s | DM/edit-director.md:153-179, :325, :338-339, :351-352 | K, C | RTAI "one long fight" joined by fades (our-bugs C) | lead (count gate: distinct transitions and dissolve share; no seam needed until fades return) |
| A.E11 | **L-cut**: carry the outgoing clip's ambience 0.5-1.5 s under the incoming picture on the 3-4 hardest joins ("50 % more coherent" is an unsourced number) | DM/edit-director.md:214-226 | **C, J (blocker 4)** | knowledge: video-assembly golden path "Sound leads, picture confirms" (0.5-2 s) (ar:knowledge/media-generation/production-ops/video-assembly/video-assembly.md:84-99); **gv trailer cut changes audio and picture on the same frame** (trailer/cut.mts:75-86); Breath of the Organ join "failed sound-restart twice" (our-bugs C) | covered in knowledge; **adopt seam A2**. Note: qingshan row 5 says "no J- or L-cut in knowledge/"; that is wrong (golden path :84) **Lander:** confirmed covered at video-assembly golden path `Sound leads, picture confirms`; the qingshan deep sweep's row 5 basis (no J/L-cut in knowledge) is wrong. |
| A.E12 | End-tag: a 3-9 word thesis line, 5-8 s, mandatory unless the user opts out with a reason; default overlay fades in over the last footage, and its fade-out aligns with the body's fade-out; concat card only on request or over busy footage | DM/idea-director.md:104-148; DM/edit-director.md:228-252; DM/compose-director.md:153-252 | K (ad endings), M | ads end card is a hard cut to a held PNG, holdS default 2 (gv:lib/adRender.ts:398-408; gv:lib/cut/ads/finish.ts:77); r21 "outro is still inconsistent" (our-bugs K) | **test** (seam A5: overlay end card over the last shot vs hard card) |
| A.E13 | The final image carries disproportionate weight; swap a weak one; last 5-10 s | DM/edit-director.md:91-93, :342-344 | K, M | `tailTake` operator call (shotlist.ts:36-40) | covered |
| A.E14 | Every cut carries a one-line reason; if you can't write one, the cut is arbitrary | DM/edit-director.md:328-329 | K, M | PlannedShot.note = "the subject and the event" (shotlist.ts:27-28), not why the cut happens | converges-with qingshan row 81 (closed-list cut reason); lead |
| A.E15 | Register continuity: one aspect, and one grade (LUT) over the whole timeline, never per clip; letterbox low-res, never upscale; 24 fps, drop frames evenly, never blend | DM/edit-director.md:181-198; DM/compose-director.md:111-128, :258-273, :345-356 | N, L | explicit range/matrix rule (LESSONS.md:77); Front Row Job did one GRADE pass over the concat (bbtc mix.mjs:116-119); **gv assemble.mts and trailer/cut.mts apply no common grade to mixed LTX/H3 cuts** | test, low (one grade over a mixed-engine cut; CPU only) |
| A.E16 | Edit gates: duration within ±10 %; renderer family unchanged; heroes longest; adjacency rule; ≤ 4 transitions; music config; silence window ≥ 60 s; reasons; total = sum | DM/edit-director.md:318-330 | K | finishLine runtime ± max(5 %, 1 s) (finishLine.ts:26-30, :125-135) | covered (runtime); others see E08-E14 |
| A.E17 | Hold time after a key reveal; stagger secondary elements after the primary; motion only for emphasis, transition, transformation, contrast | AN/edit-director.md:17-48 | K | motion graphics | not ours (motion-graphics timing) |
| A.E18 | Compose may not override edit decisions; go back to the edit, re-emit, re-render | DM/compose-director.md:360-363 | K | `cut-compiled-from-source` (ar) | covered |
| A.E19 | Mixed-mode transitions between animation modes must be planned | AN/executive-producer.md:274 | K | style change between worlds with handle-frame joins (music-clip SKILL.md:393, :417-418) | covered |

#### Audio (blocker 7, class J)

| id | rule | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.A01 | **Music is mandatory**; the only way out is an explicit user opt-out recorded with a reason; "silent-by-design" briefs end up looking like abandoned footage; compose refuses a silent render without the opt-out | DM/idea-director.md:82-100, :87-88, :197-198, :212-216; DM/compose-director.md:142-151, :335 | **J** | jump coverage verdict "There is no background music" (our-bugs J); **ads finish music row is `unmeasured` when silent and does not block** (gv:lib/cut/ads/finish.ts:157-161); the cut finishLine does fail uncovered music (finishLine.ts:104-113) | covered in knowledge (`gap-and-refusal-honesty`, law unmeasured-is-not-pass); **adopt seam A7** **Lander:** see G.G31. |
| A.A02 | **Music offset = the loudest N-second window** (skips quiet intros); loop if short, with the fade resetting per loop | AN/compose-director.md:105-145 | **K, J (blocker 7)** | our defects: r20 "Start still feels like we cut the ad from middle", r22 "cutting the clip in middle of refrain" (our-bugs K); gv ads take music from 0 and fade out over min(1 s, total/4) wherever the ad ends (gv:lib/adRender.ts:372-374, :437-441) | **not ours as written** (a peak-energy window starts and ends mid-phrase; a per-loop fade is an audible restart, class J "restarts at joins"); the gap it points at is real → lead P2 (back-time the ending) + test seam A4 |
| A.A03 | Tail fade: music fades under the last 3-5 s so the final image breathes; doc default fade in 1.0 / out 4.0 at volume 0.7; animation bed 0.15 under narration with fades 2 / 3 | DM/edit-director.md:134-147; AN/compose-director.md:85, :130-139 | K, J | ads fade out ≤ 1 s (adRender.ts:372-374) | test (part of A4) |
| A.A04 | Ducking off when there is no narration, on when there is | DM/edit-director.md:149-151 | J | side-chain duck (gv:lib/cut/narrationMix.ts:19-24; dialogueMix.ts:13-14) | covered |
| A.A05 | Silence window ducked to 0 with a 0.2 s hold-off ramp; L-cut layers at 0.5-0.7 under music; no ambience "to fill the gap" | DM/compose-director.md:135-141, :151, :256 | J | `dynamic-reset`; operator: no dynamic normaliser filling silences (our-bugs J) | covered |
| A.A06 | Narration optional but recorded as `"none"` explicitly, never a missing field | DM/idea-director.md:150-155 | J | supers `null` kept as a decision (gv:lib/cut/ads/finish.ts:84-88) | covered |
| A.A07 | Voice performance: delivery cues (pace, energy, emphasis, pauses) carried from script to TTS settings and recorded per asset | AN/script-director.md:45-48; AN/asset-director.md:106-113, :122, :150-151 | I | ElevenLabs designed voices, dialogue mix | not ours here (meta skill is the meta seat's) |

#### Post-render review (blocker 7 delivery and blocker 4 seams)

| id | rule | evidence | class | our stack today | verdict |
|---|---|---|---|---|---|
| A.V01 | ffprobe the output: duration (±5 % animation; doc ±0.5 s of planned sum, ±1 s of brief), resolution, codec, audio stream, valid container | AN/compose-director.md:206-213; AN/executive-producer.md:164-168, :331-335; DM/compose-director.md:277-283, :332-333 | K | music-clip "the ffprobe line" at the final STOP (SKILL.md:195); ads ebur128 loudness (adRender.ts:458-459, :571) | covered |
| A.V02 | Gate tolerances disagree in sequence: the edit admits ±10 % (81-99 s for 90 s) and compose then demands ±1 s (89-91 s) | DM/edit-director.md:320-321 vs DM/compose-director.md:332 | process | finishLine one tolerance | source self-contradiction; boundary lead: an upstream gate looser than a later one guarantees a late failure |
| A.V03 | Animation self-review pulls frames at fixed indices 75…825 (one per 150 frames) | AN/compose-director.md:189-196 | C | music-clip: frames FROM THE ENCODED FILE (SKILL.md:194) and a sheet of the frames either side of every join (:413-414) | covered, and ours is better. Their list lands mid-scene only for 5 s scenes at 30 fps (6.25 s at 24). Their own 4-7 s rule drifts it 165 frames off by scene 6 (recompute.mjs). Mid-scene sampling never looks at a cut, so this review cannot see a seam |
| A.V04 | Frame checklist: images visible (not black), particles render, camera motion evident, overlays timed and clean, palette consistent, vignette | AN/compose-director.md:198-204 | G, L | clip_check ENERGY / CONCENTRATION / PALETTE (gv:pipeline/video/clip_check.py) | covered |
| A.V05 | First frame is a fade-in; last frame is black or fading; the silence window shows in the waveform (example: music −60 dB) | DM/compose-director.md:284-288, :313-316 | K, J | blackdetect/freezedetect + join sheets (music-clip SKILL.md:413-414) | covered for picture; **silence-window check absent** → part of seam A8 |
| A.V06 | Render report: warnings list every substitution; verification notes; music_mixed and end_tag_rendered flags | DM/compose-director.md:290, :340-341 | delivery | gate-record-outlives-the-media (ar) | covered |
| A.V07 | End-tag gate: "rendered and concatenated… last frame must be the end-tag card". This contradicts the overlay default and step 6's "fading to black" | DM/compose-director.md:336 vs DM/idea-director.md:109 and DM/compose-director.md:284-286 | — | — | source self-contradiction (recorded) |
| A.V08 | Overlay alpha check: a frame at offset + 2 s must show text over footage, not over black | DM/compose-director.md:214-217 | O | n/a | covered by the general rule "measure the composited file" |
| A.V09 | Text and diagram sharpness at final resolution is the #1 animation defect; compression must not damage thin lines | AN/compose-director.md:171-173; AN/executive-producer.md:170-174, :337-341, :426 | L, O | VMAF ≥ 95 on delivery (gv:pipeline/music-clip/deliver.mts:122-155) | covered |
| A.V10 | Render failure ladder: classify (auth/provider/tool/plan); check path resolution; normalise exotic containers; split long renders; surface before any lower-fidelity path | DM/compose-director.md:368-383 | process | trailer/cut.mts error list | covered |
| A.V11 | Encoder: H.264 CRF 18, yuv420p, AAC 192k, 24 fps | DM/compose-director.md:258-269 | — | NVENC cq 19 archive + x265 10-bit upload (assemble.mts:74; deliver.mts) | covered |
| A.V12 | Tooling specifics: Remotion public/ staging is "the #1 cause of render failures"; GSAP driven by the current frame; composition name; the scene's `durationInFrames` trap | AN/asset-director.md:26, :90-95; AN/compose-director.md:37-55, :185, :227-233 | — | — | not ours (their renderer) |
| A.V13 | Publish: metadata and thumbnail from the actual final frames and mode; exports labelled by platform | AN/publish-director.md:17-45 | — | — | not ours (not a top-8 defect) |

### G: AGENT_GUIDE.md and docs/PROVIDERS.md

#### Entry, orchestration, contracts (AGENT_GUIDE)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| G.G01 | A vague first message gets onboarding (discovery, capability classes, starter prompts). A specific request skips it. | AG:7-15 | - | absent; operator-driven | not ours: there is no end user to onboard |
| G.G02 | A reference video is analysed first (content, pacing, structure, style, why it works) and then turned into 2-3 differentiated concepts, never a carbon copy | AG:17-40 | M | `ar:.claude/skills/shift/references/replication.md` §1-4 (remake same kind; original scene where IP) | covered (converges) |
| G.G03 | A reference to emulate and footage to edit are different workflows. Collapsing them falls back to search and guesswork | AG:42-47 | - | separate lanes (replication vs cut) | covered |
| G.G04 | Every production goes through a declared pipeline: read the manifest, run preflight, and read the stage's director skill before working that stage. No ad-hoc tool scripts | AG:49-68, 721-725 | M, L | gv `.claude/skills/music-clip/SKILL.md`, `trailer-clip/SKILL.md`; production machine `gv:packages/domain/src/production.machine.ts:26-35` | covered |
| G.G05 | Python holds tools and persistence only. Creative, review and checkpoint policy live in instructions | AG:72-80 | - | gv is code-first (kernel and producers) | not ours: an architecture choice. The 08-31 note #9 holds it |
| G.G06 | Before any paid or consequential call, announce the exact tool, provider, model variant, why it was chosen, and sample vs batch | AG:94-102 | cost | gv receipts name lane, provider, model and units before a token confirm (`gv:lib/producers/production.ts:187-196`, `:200-208`) | covered |
| G.G07 | Ask before a major change: provider, model family, video-led to still-led, composition engine, dropping narration or music, sample to batch | AG:104-115 | J, L | shift memory "shift replicas run on defaults" (operator 12-01: approved plan = run, never block rows on questions) | not ours for the shift (operator decision). gv is covered by operator-only stages |
| G.G08 | The decision log is append-only. A changed choice is a new entry under the same (category, subject) key, with the old option moved to considered/rejected. Editing only the downstream artifact leaves a stale decision showing | AG:117-121 | - | gv `decideAudioIn` replaces the row but appends an event each time (`gv:packages/kernel/src/productions/audio.ts:74-88`) | covered (events hold history); the board display is a lead |
| G.G09 | When two composition runtimes are installed, both must be shown with fit, trade-off and a recommendation. A log naming only one when both existed is a critical review finding. An unavailable one is still recorded as rejected for that reason | AG:123-137 | - | one runtime (ffmpeg) | not ours. The generic half, "the record lists every option that was available", is in the tail |
| G.G10 | Authoring mode is its own decision. Templated stock scenes make videos look alike. Hero work defaults to bespoke ("atelier"): reuse engine knowledge, never creative components, then close with a distinctness review (could this be anyone's video? does it repeat a look I already made?) | AG:139-146, 429 | L, M | board-first Codex keyframes are made per piece; there is no distinctness question in any gate | lead (L). The rule is unproven in scope and has no method or data |
| G.G11 | A blocker is reported in five parts: what was tried, what failed, the cause class (auth, provider access, tool bug, prompt/design quality), the options, and a recommendation. Nothing substitutes until approved | AG:148-158 | cost | shift "a row that fails at setup is a lead naming why" (`ar:.claude/skills/shift/references/replication.md:46-47`); gv keeps ComfyUI errors verbatim (`gv:lib/imaging/video/comfyLtx.ts:28-32`) | covered (converges) |
| G.G12 | A recommendation is a shortlist plus trade-offs plus one pick, then a wait for approval | AG:160-167 | - | verdict pages (single choice) | covered |
| G.G13 | No unilateral substitution: provider or model swaps, fallback tools, a prompt-only stand-in for reference-driven generation, still animatics in place of motion | AG:169-179 | A, L | `delivery-promise-lock`; `non-silent-elimination`; gv router keeps dropped preferences visible (`gv:lib/imaging/router.ts:207-210`, `:277`) | covered |
| G.G14 | The production state machine is research → proposal → script → scene_plan → assets → edit → compose, and it resumes from the last checkpoint | AG:181-201 | - | `gv:packages/domain/src/production.machine.ts:26-35` (accepted→hero→rough→proven→casting→audio→cutting) | covered |
| G.G15 | Every run writes into one project workspace with an explicit output path. Output written anywhere else is invisible to the review board | AG:203-229 | - | gv blob store + kernel records | covered |
| G.G16 | The board only observes. If it fails to open, production continues | AG:225 | - | `production-pipeline-phasing/long-run-as-background-job` | covered |
| G.G17 | The user's music library is checked before generating music | AG:231-242, 543 | J | gv `musicRef` = a Library track (`gv:packages/kernel/src/productions/audio.ts:84`) | covered |
| G.G18 | Beta pipelines are flagged as such when chosen | AG:244-263 | - | absent | not ours |
| G.G19 | Preflight checks capability coverage per stage, optional selectors included. A missing family is "degraded" if the treatment survives without it and "blocked" if the approved promise needs it (motion, voice, avatar, music). Report passed / degraded / blocked before starting | AG:265-307 | J, L | `delivery-promise-lock`; gv `comfyStats` refuses before sending (`gv:lib/imaging/video/comfyLtx.ts:5-7`, `:359-362`) | covered |
| G.G20 | Runtime warnings are surfaced verbatim, because they are silent-failure bugs | AG:283 | - | gv verbatim errors (`comfyLtx.ts:28-32`) | covered |
| G.G21 | The provider menu is shown as "X of Y configured" per capability, grouped by shared credential, can-do-now before could-unlock. No nagging | AG:309-358, 732-733 | - | - | not ours (no end user) |
| G.G22 | Setup offers are graded by effort: 1-minute env var, 5-minute install, or complex (GPU/model download: note it and move on) | AG:360-374 | - | - | not ours |
| G.G23 | The render runtime is locked at proposal and carried unchanged to compose. A runtime that is unavailable at compose is a blocker, never a silent swap | AG:376-397, 431-435 | L | gv graph files pinned per engine (`comfyLtx.ts:44`, `comfyH3Ref.ts:23-25`) | covered |
| G.G24 | For a motion-required deliverable the runtime is confirmed up front. Still-image, Ken Burns or slide fallback is forbidden, and no tokens are spent on a downgraded output unless it is approved as an animatic | AG:399-416 | L, G | `delivery-promise-lock` (landed 08-31) | covered |
| G.G25 | When the motion-graphics engine exists, still images are animated with spring motion, never pan-and-zoom | AG:418-421, PV:1309, 1344 | L | - | not ours (generative video route) |
| G.G26 | A CLI demo uses synthetic terminal rendering, not OS capture: deterministic and privacy-safe | AG:422 | - | `live-system-demo-film` lane | covered |
| G.G27 | Capability discovery goes through the registry at run time. No hardcoded tool lists, and no relying on memory or old docs | AG:437-491, 727 | - | `instruction-freshness`, `capability-coverage-contract` (08-31) | covered |
| G.G28 | Tool classes use PascalCase without a Tool suffix and are called through `.execute` | AG:493-508 | - | - | not ours |
| G.G29 | Selectors rank user preference, then availability, then discovery order, and adapt schemas between providers | AG:510-520 | - | gv router preference/avoid/PREFER_ONLY (`gv:lib/imaging/router.ts:61-70`, `:207-233`) | covered |
| G.G30 | Planning shows 4-5 concepts while the brief is open, then the pipeline, the tool path and real alternatives, cost and trade-offs, the music plan, a plan by stage, and an approval gate before any asset | AG:522-535 | M | scout concept pipeline (memory); gv receipts | covered |
| G.G31 | **The music plan is mandatory at proposal.** Library, royalty-free search, generator (with cost), user-supplied, or no music. It is an explicit choice recorded in the brief, so a missing bed never surfaces at the asset stage | AG:537-556 | **J, K (blocker 7)** | **gv decides music after casting: `audio` comes after `proven` and `casting` (`production.machine.ts:30-32`), and `decideAudioIn` refuses before stage `audio` (`audio.ts:79`). Replication rows carry no sound line (`replication.md:34-47`). Jump coverage verdict: "There is no background music" (`ar:.ai/shift/replicas/shift-replica-tdcs-jump-coverage/verdict.json`)** | **adopt (content amendment + 2 seams)** **Lander:** lead (+1), not adopt. One voice (G31, C.AS7 and A.A01 are one repository). The jump-coverage plan did name its music (cue A, owed: replica `plan.md:188`, `sealed.json` flags); the verdict followed an owed part listed below the video on the page, not an undecided bed. Builder spec R1. |
| G.G32 | Each stage produces one canonical artifact that validates against a schema and becomes the next stage's contract. Media files sit beside it | AG:562-580, 605-628 | - | gv zod `parseAt` at every door | covered |
| G.G33 | Tools record seeds and model versions for reproducibility | AG:580 | cost | `takeSeed` + engine on each take (`gv:lib/producers/production.ts:146-148`, `:222`) | covered |
| G.G34 | The reviewer is advisory, runs after every stage before checkpointing, loads the stage's review focus, and stops at two rounds (then passes with warnings). Severities are critical (fix and re-review), suggestion, nitpick. Playbook quality rules are constraints | AG:582-591 | M | `critique-carries-its-fix` (08-31); `concept-scene-parity/refine-or-pivot-with-every-round-kept` | covered. **Catch:** the guide lists three severities. The reviewer skill the 08-31 note mined has a fourth, `investigation`. The contract file lags its own skill |
| G.G35 | The manifest's per-stage approval flag binds and is never re-judged. The writer refuses `completed` on a gated stage without human approval | AG:597, 625 | - | `OPERATOR_ONLY_STAGES` (`production.machine.ts:38-48`); receipt token confirm (`production.ts:200-218`) | covered |
| G.G36 | Typical gates are idea, script, scene plan, assets (generated assets reviewed scene by scene before compose locks them in) and publish. Edit and compose usually auto-proceed | AG:598 | D, K | hero → proven is operator-only; rough is refused until a hero lands (`production.ts:35-37`) | covered |
| G.G37 | At a gate: write awaiting-human, present the summary, findings and cost, then **end the turn**. Further work in the same response is a violation | AG:599 | - | shift memory "no messages in the operator's name"; gv "nothing starts itself" (`production.ts:52`) | covered |
| G.G38 | Approval is per gate. An early "go ahead" does not cover later gates. Full-run pre-authorization counts only when it is recorded as its own decision | AG:600 | - | shift: an approved plan = run, on record (memory 12-01) | covered (converges) |
| G.G39 | A proposal completes only with an explicit approved status. The runtime stays unset until then | AG:626 | - | receipt token | covered |
| G.G40 | Superseded checkpoints are archived, so a re-run never destroys history | AG:627 | cost | takes appended, never replaced (`production.ts:37`) | covered |
| G.G41 | An in-progress checkpoint is written on stage entry and refreshed per finished unit | AG:623 | - | `worst-news-first-progress` | covered |
| G.G42 | Invalid checkpoints or artifacts fail fast | AG:628 | - | zod doors | covered |
| G.G43 | For custom or hero work, a taste profile (variance, motion intensity, density, anti-patterns) is carried from proposal onward | AG:655 | L | 08-31 untriaged #5 | covered as untriaged elsewhere |
| G.G44 | Product ads route through a product-video skill (references, shot controls, continuity, final-cut review) | AG:657 | A | - | tail (the skill file is out of scope) |
| G.G45 | Doodle characters move only by choosing named mocap clips, never by hand-tuning motion | AG:659-661 | G | depth-capsule control kept whole arms (ledger G) | lead: a 2D vector puppet, not diffusion |
| G.G46 | Three instruction layers (registry, project skills, vendor skills). The vendor skill is mandatory before any generation prompt | AG:663-708, 724 | L | operator 12-10 blind A/B: community templates gave no edge over native prompting | not ours (operator decision on record; not relitigated) |
| G.G47 | Prefer skills over source, except when debugging or auditing, where reading source is right. Fold the finding back into the skill | AG:680-682 | - | `instruction-freshness` | covered |
| G.G48 | A detailed or reference-grade environment never gets blockout primitives. Three.js is for blockout review; Blender does the reference-grade render | AG:486-488 | F, L | memory: blockout tool Blender (12-10); compare at the final clip | covered (converges) |
| G.G49 | 3D assets: announce provider, model and unit cost before the first paid call. Sample before batching | AG:487 | cost | hero-first rule (`production.ts:35-37`) | covered |
| G.G50 | A restricted shared install escalates a missing credential to an admin and never tells the user to add one | AG:728 | - | - | not ours |
| G.G51 | Before offering a new vendor credential, check for a wrapper through an already-configured gateway | AG:729 | - | - | not ours |
| G.G52 | Degraded paths are never hidden. Substitutions and blocked options are recorded | AG:731 | L | `non-silent-elimination` | covered |

#### Provider contracts and defaults (PROVIDERS)

| id | Rule | Evidence | Class | Ours today | Verdict |
|---|---|---|---|---|---|
| G.P01 | A configured key does not prove entitlement or price | PV:13-14, 53-54, 1698 | cost | `gv:lib/imaging/keyProbe.ts` | covered |
| G.P02 | Explicit tool, host and model constraints never fall back silently. A loose preference only ranks | PV:16-19 | A, L | gv router PREFER_ONLY/avoid (`router.ts:207-233`) | covered |
| G.P03 | **An async job that hits a polling timeout returns a resume handle. The caller keeps waiting on the same job instead of submitting (and paying for) another** | PV:21-23, 527 | **cost** | **gv withdraws or interrupts our prompt at the cap and throws, which loses a render that may be minutes from done (`gv:lib/imaging/video/comfyLtx.ts:330-334`). Converges with `software-engineering/job-coordination/step-position-and-resumability` ("resume needs a value that died with the old process")** | **test (seam)** **Lander:** builder spec B5 (test). |
| G.P04 | A call with no price returns cost null plus a status, never zero | PV:23-24, 304-305, 317 | cost | receipts mark `src: illustrative` vs `real` (`production.ts:106`, `productionCut.ts:44-55`) | covered |
| G.P05 | A free dry-run quote is taken before the paid call | PV:24, 526 | cost | receipt without a token = dry quote (`production.ts:206`) | covered |
| G.P06 | On one route, sending the start frame under the generic image field adds it a second time to the appearance-reference list. One image, one conditioning role | PV:44-46 | D, A | H3 fl2v sends `first_frame` only (`gv:lib/imaging/video/comfyH3.ts:72`); ref2va sends `ref_images` only (`comfyH3Ref.ts:57`) | lead: not present in our graphs today. Watch for it if a route ever combines a first frame with refs |
| G.P07 | Each endpoint's native controls are validated against its own published schema, never copied between routes | PV:47-51, 614-616, 628-630, 1134-1135 | - | gv refuses a drifted graph node (`comfyH3Ref.ts:49-50`) | covered |
| G.P08 | **A paid submission is never retried automatically. If the submit times out without a job id, do not resubmit until you have checked whether it was queued** | PV:55-57, 527, 593-597 | **cost** | **gv POST /prompt has a 30 s timeout and a fresh random `client_id` per call (`comfyLtx.ts:310`). After a timeout, nobody can find a prompt that ComfyUI did queue, so a re-run can queue a duplicate 20-63 min render on the shared queue** | **test (seam)** **Lander:** builder spec B5 (test). |
| G.P09 | "Schemas tested offline, no live generation validated" is said in the doc | PV:57-58, 63-64 | - | law `unmeasured-is-not-pass` | covered |
| G.P10 | Local LTX needs a supplied API-format workflow and its weights. Quality needs live validation in the target environment | PV:62-64, 1418-1426 | L | `gv:pipeline/video/ltx-i2v-api.json` + `.md` | covered |
| G.P11 | One vendor's frames must be exactly 121 or 241 at 24 fps, with a prompt cap, enforced by schema before a paid call | PV:245-248 | - | gv `checkRequest` refuses before sending (`comfyLtx.ts:354`) | covered / not ours (vendor) |
| G.P12 | A model with no stable public price requires an explicit custom price | PV:302-305, 317 | cost | - | not ours (local $0) |
| G.P13 | Local reference videos are rejected where the API does not document them. Result URLs are short-lived, so download promptly | PV:307, 315 | - | - | not ours (cloud) |
| G.P14 | ASR word timestamps are normalised from ms to s | PV:348 | I | - | not ours |
| G.P15 | H3 direct: 4-15 s 2K clips. **A reference audio requires a visual reference** | PV:452-457 | I | ref2va always pairs image and voice (`comfyH3Ref.ts:57`) | covered |
| G.P16 | Pika H3 Flex: requested duration rounds up to the frame grid and runs slightly long | PV:521 | K | cut refuses a take with no measured length (`gv:lib/producers/productionCut.ts:126`) | covered |
| G.P17 | Vendor prompt rewrite is on by default. Turn it off for exact prompt control | PV:522 | L, H | our LTX graph has no rewriter node (`pipeline/video/ltx-i2v-api.json` class list) | not ours today |
| G.P18 | An unsupported flag is rejected rather than ignored (audio cannot be turned off) | PV:523 | J | `non-silent-elimination` | covered |
| G.P19 | Iterate at low native resolution, then rerun the approved take at delivery resolution through one service-side upscale | PV:479-481, 506 | L | default LTX at 480x288 with x2 latent upscale (`comfyLtx.ts:60`); `production-pipeline-phasing` cheap-probe rule | covered |
| G.P20 | A multi-shot "cut to" shot list fits in one prompt and one generation | PV:505 | C, K | seven-cut arm B hit 5-6 of 6 cut times (ledger C) | covered by our own evidence; provider-tied lead |
| G.P21 | Pin approved stills as the first and/or last frame | PV:504 | C, H | hero take: first + optional last panel (`production.ts:166-170`) | covered |
| G.P22 | Approval is required above $0.50 per action | PV:546-547 | cost | receipt token for every launch | covered |
| G.P23 | 3D: the tool never resubmits on its own. A failed or timed-out run reports its task id and credits. Polling retries only rate limits, server errors and network faults; any other error stops at once | PV:593-597 | cost | `software-engineering/retry-backoff/error-classification-for-retry` | covered (SE); joins the P03/P08 seam |
| G.P24 | 3D generation is not seeded, so a rerun is a different mesh. Files expire, so download at once | PV:598-600 | - | TRELLIS local | not ours |
| G.P25 | An official TTS needs an explicit voice id. No guessed default voice | PV:670 | I | voice picked by the operator in casting rounds | covered |
| G.P26 | New avatar/lip-sync tools register but pipelines must opt in. Discovery alone never replaces the local tools | PV:671 | I | gv named-only providers (`router.ts:127`) | covered |
| G.P27 | Cloud lip-sync takes an explicit face selection for multi-person video | PV:659 | I (blocker 5) | anime two-voice speaker binding (ledger I) | lead: provider-tied, no method in scope |
| G.P28 | Capabilities with no stable pipeline slot are left unregistered | PV:672 | - | - | not ours |
| G.P29 | Model id is required with no default. A promotional free tier is not for production, and estimates fall back to the paid rate after the window | PV:720-735 | - | Fish key for comparison only (memory) | not ours |
| G.P30 | Mandarin TTS: start at natural rate. If runtime must shrink, compare short samples at faster rates before the full narration. **Never force a voice to match another provider's duration; the picture follows the voice** | PV:775-777 | I, J | gv lays the bought preview with no time-stretch (`productionCut.ts:37-40`; no `atempo` in `lib/cut`, `productionCutActs.ts`) | covered |
| G.P31 | The watermark is on by default; a short prompt cap | PV:833-836 | O | - | not ours |
| G.P32 | Cloud STT gives word timestamps and diarization. Local whisper stays the offline default | PV:858-895 | I | speech-to-text mix check (ledger J) | not ours |
| G.P33 | Fixed voice + SSML gives identical audio on re-render | PV:950 | I | the cut lays the exact audition audio (`productionCut.ts:37-40`) | covered (converges) |
| G.P34 | Gemini Omni: duration is only a hint. The model picks the length, and the billing fallback assumes the maximum | PV:1022 | K, cost | measured length (P16) | covered |
| G.P35 | A paid generation whose download failed carries a GET-only recovery payload. No second generation | PV:1024 | cost | gv `/view` failure after a finished render throws and frees (`comfyLtx.ts:338-341`, `:347-349`) | test (joins P03) |
| G.P36 | Each conversational edit turn bills a new clip | PV:1024 | cost | - | not ours |
| G.P37 | Retired models fail with migration guidance, never silently | PV:1089, 1137-1138, 1695-1696 | - | - | covered (non-silent) |
| G.P38 | One gateway claims character consistency across clips through an identity feature | PV:1146 | A (blocker 1) | per-character adapter "never trained" (ledger A) | lead: a vendor claim with no method or data in scope |
| G.P39 | Suno returns two tracks per generation | PV:1248 | - | Suno mirroring dropped (memory) | not ours |
| G.P40 | Stock media: rate limits, 1280 px standard cap | PV:1252-1299 | - | - | not ours |
| G.P41 | When no video generator exists, stills plus the motion-graphics engine is the default, and FFmpeg Ken Burns is the fallback | PV:1309, 1337-1344, 1666-1669 | L | - | not ours. **Catch:** this FAQ default is the slideshow path that AG:412-416 forbids for motion promises |
| G.P42 | The HyperFrames CLI name is a trap: only one package name is the runtime | PV:1366 | - | - | not ours |
| G.P43 | Offline TTS is for drafts. Client-facing work uses premium voices | PV:1406 | I | ElevenLabs designed voices | covered |
| G.P44 | H3 local = an official API-format workflow plus `output_node`. The stack is pruned INT8 diffusion, a Qwen3-VL text encoder, a video VAE and an audio VAE. Download URLs are exposed, never auto-downloaded | PV:1418-1426 | - | int8 checkpoint on the box, `SAVE_NODE` pinned (`comfyH3Ref.ts:11`, `:26`) | covered |
| G.P45 | Partner Nodes run inside ComfyUI but bill credits and need the network: they are not offline | PV:1428-1439, 164-166 | - | - | not ours (we run nothing hosted) |
| G.P46 | Pika H3 Flex open-weight LoRA adapters exist for a local H3 graph (community path, unverified) | PV:162 | L | Flex 6-step adopted 11-19 (memory verdicts-1119) | covered |
| G.P47 | Local VRAM table; "LTX-2 fastest, quick drafts" | PV:1466-1486 | - | LTX-2.5 distilled is our default | not ours |
| G.P48 | Wan op matrix includes first-last-frame interpolation. The tool refuses an op its checkpoint lacks | PV:1492-1501, 1547-1549 | C | H3 fl2v hero take | covered |
| G.P49 | Geometry is snapped to what the VAE encodes: frames on a 4k+1 grid, sides on multiples of 32 for that line (so 720p = 1280x704) | PV:1503-1505 | K | LTX `frames = seconds*fps+1`, 1280x704 / 960x576 (`comfyLtx.ts:60`, `:371`); H3 pinned to 124 frames (`comfyH3.ts:28`) | covered (engine-specific grid pinned per graph) |
| G.P50 | Wan is trained for about 5 s, and longer clips chain segments | PV:1507-1511 | C | chains dropped 11-19 | not ours (operator decision) |
| G.P51 | **A chained continuation regenerates the previous segment's last frame as its own frame 0, and that duplicate frame is dropped at the seam** | PV:1509-1511 | **C** | no duplicate-frame rule in `ar:knowledge/media-generation` (grep). Music-clip LESSONS:75 records "a one-frame blink" in a chain, cause unrecorded | lead: chains dropped 11-19, and a seam-hygiene detail is not a new carry mechanism. It is a candidate cause to test if the blink recurs at a join |
| G.P52 | Chaining drifts contrast and colour. Each segment is regraded to the **opening** segment's channel statistics (on by default) | PV:1524-1527 | N | `video-assembly/continuation-level-matching` (grades every frame on the non-subject region, which is stronger) | covered |
| G.P53 | A per-segment prompt list steers a chain through a shot list instead of repeating one prompt | PV:1527 | C, G | chains dropped; one prompt per shot already | not ours |
| G.P54 | Precision and offload are picked from visible VRAM. Sequential offload peaked at 1.97 GB at ~4 s/step | PV:1529-1538 | - | binding limit here is Windows commit charge (`comfyLtx.ts:18-21`) | not ours (converges in spirit: measure the binding resource) |
| G.P55 | A driver/userspace version mismatch turns a real OOM into an internal assert and breaks int8 loading. The tool detects it and says so | PV:1540-1544 | - | Windows-on-ARM, different stack | not ours |
| G.P56 | Local diffusion supports negatives and seeds | PV:1571 | - | - | not ours |
| G.P57 | Self-hosted LTX on a cloud GPU | PV:1575-1589 | - | nothing runs off-box | not ours |
| G.P58 | Local helpers: face restore, upscale, scene detect, frame sampler | PV:1593-1610 | B | tracked-crop face refine was tried (ledger B) | not ours (face restore is no fix for identity at 25-45 px; ledger B) |
| G.P59 | FAQ: "missing a provider? the selector falls through to the next one automatically" | PV:1681 | - | - | **catch, not ours:** this contradicts PV:16-18 and AG:169-179 |
| G.P60 | The capability table lists WhisperX as an analysis tool while PV:342 calls its slot broken | PV:342 vs PV:1657 | - | - | catch: stale doc inside one file |
| G.P61 | Seedance via Ark: estimate before submit, then reconcile against usage returned by the provider | PV:317 | cost | receipts estimate; actual wall time stored (`production.ts:106`) | covered |
| G.P62 | Doubao: a new-console key in the wrong header gives a misleading grant error | PV:766 | - | - | not ours |
