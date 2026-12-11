---
source: "github:rogerwu188/qingshan-short-drama-production-line @ 50cdefd3"
kind: first-party-practitioner-account
url: https://github.com/rogerwu188/qingshan-short-drama-production-line
title: "Qingshan Short Drama Engine: a short-drama production line with 180 numbered incident rules"
author: "rogerwu188 (line owner) and the line's agents"
licence: MIT
words: 2836
extracted: 21
accepted: 0
declined: 0
leads: 7
already_covered: 3
untriaged: 9
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 2
fetches: 2
run_id: short-drama-production-line
siblings: 0
rescan_when: "the owner publishes the lab data the knowledge base cites (the wobble calibration clips, the performance A/B, the burn bisect, the scene-chunk runs), or a measured effect of the micro-performance timeline; or 8 weeks elapse (2027-02-04)"
---

# Qingshan short-drama production line, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `short-drama-production-line` (one repository, one voice). A
production line for vertical short dramas (720x1280) on two cloud video models, one of them the H3
family we run locally. 180 numbered rules (K001-K180, counted), each with the episode that caused it,
the fix, the implementing file and a regression test. The README says 59. MIT, so code is reusable
with the notice; nothing was copied.

**Outcome.** Nothing clears +3 after the lander's re-score. Two rows are held because they are
render-bound and their verdict has to come from the operator's sheet on our own takes: the camera-hold
check and the face-size floor. Both have builder specs for gravitone below. The micro-expression GPU
proof failed screening and was held as a lead for the operator; **on 2026-12-11 the operator resumed
the micro-drama scene on the 4-clip proof in section 4**, banked as the held row
`shift-proof-microdrama-ladder`. The miner's two accepts both die at the
lander's read (fp=2): neither home is in `librarian-scan`'s top 15 (gain 2, not 3), and the camera
row's evidence is weaker than reported.

**Boundary finding.** The source's camera failure and ours have different shapes. Its locked shots
*wobble*: the set swings back and forth with the actor. Ours *slide*: on the six fixed-camera rushes
we checked, the three that failed drifted one way by 10-39 % of the frame width with no reversals,
and the reversals came from the two blast shots, where debris moved and the camera held. A
detector tuned for the source's wobble flags our effects shots and catches our slides only because
they are large. So whole-frame motion catches them too.

## Verification of the miner's report

### 1. Camera hold, re-measured

The miner's claim: its own background measure, run at the source's thresholds on six fixed-camera
rushes from a frozen gravitone production, flags the three that a lesson line records as having left
their angle (STRONG, over 3 % excursion) and holds the other three, 6 of 6.

The lander wrote a separate instrument from the source's docstring (not from the miner's script):
phase correlation on gravitone's fixed background bands (the outer 30 % left and right, the top
16 %), 12 fps, numpy and scipy only, kept outside the clone. Thresholds are the source's
(`tools/h3_camera_wobble.py:68-73`: excursion at least 0.8 % of width plus coupling at least 0.45,
reversals at least 0.6/s or jitter at least 0.25 %; MILD up to 3 %). The clips are 1280x704, 124
frames, 24 fps. They were used as data only.

| clip | lesson line | miner exc % | lander exc % (320 / 240 px) | narrower bands (20 % / 10 %) | whole frame | lander reversals/s | lander verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OR01 | left the angle | 16.88 | 15.21 / 14.25 | 15.36 | 16.03 | 0.00 | STRONG |
| OR02 | left the angle | 7.66 | 10.51 / 9.02 | 9.74 | 8.07 | 0.00 | STRONG |
| OR04 | left the angle | 40.16 | 39.20 / 38.68 | 37.33 | 39.85 | 0.00 | STRONG |
| OR03 | held | 0.00 | 0.24 / 0.23 | 0.24 | 0.50 | 0.00 | CLEAN |
| OR05 | held (blast) | 0.94 | 0.60 / 0.80 | 0.63 | 0.65 | 1.77 / 1.38 | CLEAN or MILD |
| OR06 | held (blast) | 2.97 | 3.97 / 3.51 | **7.74** | 4.06 | 4.92 | **STRONG** |

How strong the evidence is:

- **The 6-of-6 split does not reproduce.** On the lander's instrument the blast shot OR06 crosses
  the STRONG line at both work widths (3.5-4.0 %). With narrower bands it reaches 7.7 %, close to
  OR02's 9.0-10.5 %. The three slides are separated from the held shots by a number, but the 3 %
  line is not a reliable place to put the cut. OR06 was checked by eye on frames 0, 40, 80 and 123:
  the angle holds while debris crosses the bands.
- **The background mask is not tested by this set.** Whole-frame motion gives the same verdicts on
  all six clips. The three failures are gross drifts, not the 1-1.5 % coupled wobble the source
  says whole-frame fitting misses. On our clips the masking mechanism is neither confirmed nor
  refuted. Its only support is the source's prose: a synthetic sway of 18 px came out as 40 px of set
  motion, 8 of 11 stabilised copies were coupled (Pearson 0.65-0.94), and a reviewer at 2 fps did not
  see the wobble (`lines/nalu/docs/PIPELINE_RUNBOOK.md:1447-1452`, `:1477-1478`). The lab clips are
  not in the tree.
- **The labels are a lesson line, not a blind verdict.** The line was written on 2026-11-06, before
  either script existed, from a reviewer's look at the rushes. n=6, one production, one setting.
  This tests the instrument against an earlier judgement. It does not show that a camera number would
  change what lands.
- **Convergence with gravitone's lab `bg.py` is independent.** The lab file was last modified on
  2026-11-21 at 18:51 UTC. The source's `tools/h3_camera_wobble.py` first appears in its repository on
  2026-11-22 at 04:39 UTC (commit history, fetched), about 10 hours later, so neither copied the other.
  They are different instruments: the lab tracks corner features in fixed bands and reports drift and
  jitter, while the source masks detected people and adds coupling and reversals. They share the idea
  of measuring the camera on the set and not on the person. That counts as one voice each, two in all.
- **Where the sources disagree on the prompt.** The source's K164 says H3 ignores a locked camera
  even when the lock leads the prompt. Its dialogue units measured 0.28 locked share against a 0.70
  target (`docs/knowledge/ENGINEERING_KNOWLEDGE_BASE.md:1636`). Gravitone's lab found the opposite on
  reference-free long takes: a positive locked-off tripod sentence held the camera (drift 0.01-0.02
  px/frame), where "holds its position" glided at 2.0-2.2. It also found the camera stood still in 10
  of 12 unreferenced takes. Both agree on the failure case, a subject acting near the lens: the
  lab's long take where she walks up to the lens and the view slides, and the rushes where a character
  acts near a CCTV angle. The source's own prompt-format A/B (K177, `:1768`) also held the locked
  camera in all 12 renders with clean first frames. So `movement-motivation`'s "locked horizon ...
  suppresses drift" (lines 75-76) has a boundary, not a refutation.

### 2. Face size, two voices

- **The source** (one voice). K154 (`ENGINEERING_KNOWLEDGE_BASE.md:1533-1537`): a head at one third
  of frame height occupies 4-5 % of frame height. Two paid generations of that framing failed
  likeness. Cosine was 0.347 for a three-quarter face against a 0.375 boundary, and 0.548 face-on at
  the same scale. The rule: under about 8-10 % of frame height, carry identity on a closer shot of
  the same unit. K059 (`:516`) adds a 14-unit identity failure where the face was about 80 px in the
  720p keyframe that was sent. The source states the floor as a share of frame height. On its
  720x1280 frame, 8-10 % is about 100-128 px. The miner's "about 100 px" is that conversion; the
  source never writes it.
- **Gravitone's Unlatched lab and lessons** (one voice, independent: written 2026-11-21 to 11-30
  without this source). A dancing face held at 83 px and above and broke at 54-59
  (`pipeline/production-shots.py:33`, quest log round 2). A tracked face pass lifted identity on 33-45
  px faces and did nothing at 30 px or less (music-clip LESSONS). The operator's verdict on 11-30, at
  25-45 px faces in a steady wide frame: the character was lost "from start to end". The closing
  lesson: keep about 80 px of face or more, or cut to framings started from crops. The ruler's own
  measurement floor is `MIN_FACE_PX = 80` (`pipeline/vlm-probe/identity.py:184`).
- **Count: two voices.** They agree that the generator has a face-size floor, that a retake at the
  same framing is no remedy, and that the face belongs on a closer shot. In pixels they land near
  each other (80-85 held on our 704-high frame, about 100-128 implied on theirs). As a share of
  frame height they differ (about 12 % against 8-10 %). So the number to write is in pixels at the
  render size, and it is ours to measure. The quest log also cites a web search ("plan 150 px") whose
  sources were not opened, so it does not count.

### 3. Builder specs (gravitone; the supervisor seats a builder, nothing edited here)

**First: face px before a take** (`lib/production/draw.ts:299 clipsPlan`). It comes first for three
reasons. It acts before a 25-minute take is spent. Its instrument already exists: the ruler's backend
returns `faceSizePx` per image (`pipeline/vlm-probe/ruler/api.py:11`, `ruler/backend.py:45`). And the
operator's verdict on the failure is already on record.

- Smallest change: `ClipLine` gains `facePx: number | null`. `pipeline/production.mts` measures each
  start keyframe (`kf:<take>`) once through the ruler's backend and passes the value in. `clipsPlan`
  prints `face <n> px < 80: identity not committed on this take` and does not refuse. Use 80, the
  ruler's own floor; keep the constant beside `MIN_FACE_PX`.
- Measured on disk, before the change: run the same measurement over the six Unlatched production
  keyframes (`foundry-out/production-fixture/keyframes/unlatched/sofia/K00-K05.png`) and over frames
  0, middle and last of their takes. Record face px against the take's operator verdict. Target: the
  printed plan names every keyframe under 80 px. Floor: no keyframe at or above 80 px is flagged, and
  nothing is refused. Falsifier: a kept take whose keyframe face is under 80 px, or a dropped one well
  above it, moves the floor.

**Second: camera numbers in the take ledger** (`pipeline/production-shots.py:174`, the `rec` written
after `run()`).

- Smallest change: an optional job key `"camera": "locked"`. After the take lands, the lab measure
  (`foundry-out/.../quest-2026-11-21/round3/tools/bg.py`, promoted into `pipeline/`) runs on it, with
  excursion and reversals added beside drift and jitter. It also runs once on the whole frame. The
  result goes into `rec` as `camera: {bandExcursionPct, wholeExcursionPct, driftPx, jitterPx,
  reversalsPerS}`. It writes a number and no verdict.
- Measured on disk: the six Unlatched production takes, plus the six fixed-camera rushes as
  read-only data (the table above is the expected result on the lander's instrument). Target: every
  locked take carries the numbers. The one question the ledger can answer that this run could not: on
  a medium or close shot with the actor near the lens, do the band and whole-frame excursions
  disagree? If they never disagree on our takes, the people mask buys nothing here and stays out.
- Why second: it needs a new module and re-derived thresholds (OR06 shows the source's do not
  transfer). Our failure is a slide caught by any camera number, and the operator's sheet already
  sees slides at speed.

### 4. Micro-expression proof: resumed by the operator 2026-12-11, banked as `shift-proof-microdrama-ladder`

**2026-12-11:** the operator resumed the micro-drama scene (parked 11-20) on the 4-clip proof at the
end of this section. It is the held GPU row `shift-proof-microdrama-ladder` in
`librarian/harvest/backlog.jsonl`, with its scene written out in the row's brief. The screening
below still stands: the floor may not clear, so the operator's pick at the final clip decides, and
the face-crop discrimination is printed beside it, never hidden.

Checked in the clone. `lines/nalu/runtime/tools/performance_timeline.py:1-32` describes the
structure (entry state, a visible change triggered by one word, end frame), the protective ladder
(protective, justify, crack, break; never two stages at once), disfluency written as body and never
as words, and timing kept out of the H3 prompt because a time-coded cue made H3 burn the line as
text. The lexicon has 24 emotions, 4 stage names, 4 psychology rows (the miner said 5) and
`disfluency_max_per_scene` 2. No effect is measured: the module says "zero credits, no gate". The
source's one prompt A/B on acting found it "near-identical (the first frame dominates)"
(`ENGINEERING_KNOWLEDGE_BASE.md:1768`; `docs/knowledge/H3_SCRIPT_ADAPTATION_GUIDE.md:354`).

The operator parked the micro-drama scene on 11-20 until a new micro-expression intake arrives, and
this source is one. So the return condition is met in its own words. Whether to resume is the
operator's call (made 12-11, above). The proposed 16-clip proof does not pass gpu-bank screening:

- **Use:** named, but it hangs on a parked scene. The performance clauses would change only if the
  scene resumes.
- **Floor:** unlikely to clear. The same two close-ups were rendered today (2026-12-10, minimax-h3-studio
  note). Arm-to-seed discrimination came out at 0.94-1.44x against a 1.5x floor, and the operator's
  blind pick split 1 to 1. The source's own A/B and gravitone's music-clip lesson ("photoreal follows
  the start frame, 3 of 3, not the words") both say a prompt-only arm over a pinned first frame barely
  moves the acting.
- **Instrument:** a clip can show a micro-expression. A whole-frame distance cannot: it needs a
  face-crop measure.
- **Content:** two isolated close-ups are not content with a goal and a story. What makes this source
  differ from today's arm B is the ladder carried across lines and the untimed prompt (today's B was
  timed). Only a scene with consecutive lines can show either.

If the operator resumes the scene, here is the fewest renders that would decide the use. One
original two-person beat in one room, a single take of about 10 s holding two lines from the same
character (protective, then crack), with a shared first frame and a locked camera. Arm A uses
`performance-direction` as it stands. Arm B uses the source's structure, untimed, with no quoted
words. Two seeds each, 4 clips, about 20-25 GPU minutes. It would be judged at the final clip, with a
face-crop discrimination printed and the countable checks (one visible change per line, no smile on
the crack, the end state as written, no burned text).

### Verdict (operator, 2026-12-11)

The operator's blind picks on `shift-proof-microdrama-ladder` (`verdict.json`, key X=B, Y=A on both pairs):
**seed 1 tie, seed 2 X, revealed as arm B**, the source's protective-to-crack structure, untimed, with no
quoted words. Arm A was `performance-direction` as it stands.

- **Discrimination: below the floor.** This is the mean absolute 8-bit difference inside a fixed box on
  Marta's face, over all 243 frames at 832x480. Between the arms it was 22.527 at seed 1 and 24.063 at
  seed 2. Each arm against itself across seeds gave 22.479 (A) and 18.653 (B). That is 1.133x overall
  (1.095x and 1.17x per seed) against 1.5x. The screening above predicted it: the shared first frame
  holds the face.
- **Countable checks**, counted arm-blind from frames by the proof seat (`checks.json`):
  - A visible change on line 1 and on line 2: 4 of 4.
  - **No smile on the crack: 2 of 4** (A seed 2, B seed 1).
  - The written end state: 3 of 4 (B seed 2 missed it).
  - No burned text, Ilse's mouth closed, three voiced runs with the lines' pauses, and no cut: 4 of 4.
  - Intelligibility was not evaluated: there is no local speech recogniser.
  - The take the operator picked on seed 2 (B) failed two checks, a smile on line 2 and the end state.
- **GPU:** 1104.06 s for the four clips (269.83-292.23 s each).

**What the picks may land: nothing.** A tie on one seed and B on the other is a split. Here a split is not
a scoped amendment either way:

- The pair is below 1.5x, so under `/intake` Phase 6b it may not author a landing.
- A tie on a pair below the precheck is not a verdict (render-proof).
- The row's `use`, declared before the renders, sends a split or tie to "performance-direction stands".

So `performance-direction` is unchanged and nothing in `knowledge/` moved. Row 3 closes as not shown, and
the scene's next round directs faces as it does now. Neither arm failed every check, so the row's
driven-face branch does not fire. Row 18 (the first frame dominates acting) stays untriaged. The 1.13x is
consistent with it but does not measure it, because no arm varied the first frame. Rows 4 and 5 failed to
appear in 4 of 4 takes: no burned text in the frames read (12 per clip, not every frame), and Ilse's mouth
stayed closed. That is recorded against them without moving them, because their return condition is a
production, not this proof.

### 5. Release automation

Out of scope (K018, the uploaders). Not mined. No lead filed.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Miner | Lander | Outcome |
| --- | --- | --- | --- | --- |
| 1 | A locked shot's camera is measured on the set with people masked; whole-frame fits and a 2 fps reviewer read the actor as the camera | 5/1/2, accept | G 2 (home outside top 15) +1 convergence (lab `bg.py`, independent by date) = 3; refutation struck (lab: the positive lock sentence holds); R 2 (the mask mechanism rests on source prose; our clips do not test it) +1 contested home (generated-output-grading against video-assembly) = 3; **0** | **held**, render-bound (acceptance). Returns with builder spec 2's ledger numbers against the operator's sheet |
| 2 | Commit identity only where the face is large enough to render; below the floor carry identity on a closer shot | 3/0/2, accept | G 2 +1 convergence = 3; R 0 (both trees opened); +3 numerically | **held**, render-bound (what the generator is told). Returns with builder spec 1's face px against operator verdicts on takes on disk |
| 3 | Emotion as entry, one change on one word, exit; protective ladder; disfluency as body; untimed prompt | lead + proof | lead | **held** 2026-12-11: operator resumed the scene; 4-clip proof `shift-proof-microdrama-ladder`. **Closed as not shown** the same day: a tie and a B pick, below the floor (§ 4, Verdict) |
| 4 | H3 burns the spoken line as a subtitle (12 of 49 with a text-free clause, recounted); a subtitled first frame drives it | lead | lead | lead |
| 5 | H3 voices silent beats; write "no speech, mouth closed" per silent beat; ASR on non-dialogue units | lead | lead | lead |
| 6 | A whole-frame stabiliser pins the actor and moves the set | folded into 1 | lead | lead (gravitone runs no stabiliser) |
| 7 | Chained continuation re-sharpens: 1.15x per link, mid-band x2.1 over six links; normalise toward the chain root | lead | G 1 (boundary to `continuation-level-matching`, which holds level only) +1 convergence = 2; R 0; **+2** | lead. Miner correction: gravitone did measure the hardening (quest log round 6: locked chain edge strength x1.8 and fine grain x3.8 over three joins, 2026-11-23/24, before and apart from this source). Chained H3 was dropped by the operator on 11-19 and is not reopened |
| 8 | Scene chunk: 10-15 s calls of one room with internal cuts honoured to 0-0.5 s (n=3) | lead | lead | lead |
| 9 | One prop, one shape across units (`MIN_SHAPE_SIMILARITY = 0.62`, uncalibrated) | lead | lead | lead |
| 10 | Delivery words that describe the voice re-cast it | untriaged | untriaged | untriaged |
| 11 | Two speakers need at least 40 Hz median F0 separation | untriaged | untriaged | untriaged |
| 12 | Emotion lines at least 6 dB RMS over the calm baseline | untriaged | untriaged | untriaged |
| 13 | A remake whose cause is an ignored constraint never repeats the prompt | covered | covered | covered: `defect-class-to-remedy-map`, `refuse-the-fix-that-cannot-help` |
| 14 | True peak with 4x oversampling so the AAC stays at -1 dBTP or lower | covered | covered | covered: `loudness-and-peak-acceptance` |
| 15 | Blank only when luma is extreme and flat; freeze at difference near 0 for 1 s | untriaged | untriaged | untriaged |
| 16 | Episode-level shot-size, ASL and dialogue floors before generation | untriaged | untriaged | untriaged (sample data absent) |
| 17 | A reviewer question answered by measurement is a gate's job | covered | covered | covered: `generated-output-grading` "count what can be counted" |
| 18 | The first frame dominates acting | untriaged | untriaged | untriaged (likely catch; also used in the screening above) |
| 19 | An absent character's face card is pasted onto the speaker | untriaged | untriaged | untriaged (likely catch) |
| 20 | A simulated-audience pass before release | untriaged | untriaged | untriaged |
| 21 | Fight units: one cut per 4 s; scene-change 15 % (8 % fires on fire and sparks) | untriaged | untriaged | untriaged |

Escalated, not landed: the boundary on `movement-motivation.md:75-76` (a lock sentence holds the
camera until the subject acts near the lens). G 1 +1 convergence, R 0, so +2. It is render-bound, so
it returns with row 1.

Counts: 0 accepted, 2 held, 8 leads (rows 3-9 and the escalation), 3 covered, 9 untriaged; on
2026-12-11 row 3 moved from lead to held (3 held, 7 leads), then closed as not shown at its verdict
(2 held, 7 leads; not declined). Rows 1, 2
and 7 ran under the Phase 5 score; rows 3-6, 8 and 9 under the corroboration table.

## Leads (return conditions)

| # | Lead | Return when |
| --- | --- | --- |
| 1 | Micro-performance structure (row 3) | closed 2026-12-11 as not shown (§ 4, Verdict). Reopens with a new micro-expression or screen-acting intake, or a face-direction pair that can clear 1.5x on the face crop |
| 2 | Burned dialogue subtitles (row 4) | the first gravitone production with H3-voiced dialogue and `"sound": true` |
| 3 | Self-voiced silent beats (row 5) | same |
| 4 | Stabiliser that tracks the set and refuses an output whose set moves more (row 6) | a stabiliser enters gravitone's cut |
| 5 | Texture held to the chain root (row 7) | a continuation is used again in production (`guideClip`); written then as a boundary on `continuation-level-matching` |
| 6 | Scene chunk (row 8) | a one-room dialogue scene is planned |
| 7 | Prop shape lock (row 9) | a production with a handled prop across shots |
| 8 | Lock sentence boundary on `movement-motivation` | with row 1 |

## Untriaged

Rows 10, 11, 12, 15, 16, 18, 19, 20 and 21, plus speech rate on word spans (K061) and the
dialogue tail cut on the last 120 ms against the ambient floor (K037-K038). Anchors are in the
miner's row text. Nobody verified these.

## Not read

`agent_factory/`, `qingshan_engine/`, `workflow/`, `deploy/`, most of `tools/` (about 1,600 files),
the two other process documents in `codex_docs/`, and the release uploaders. The lab data the
knowledge base cites lives outside the tree, so none of the source's calibration numbers could be
recomputed. Quotes checked against the clone this run: the wobble docstring and thresholds, runbook
1440-1478, K154, K059, K164, K177, the performance timeline header, and the lexicon's
`micro_performance` counts. Fetches: 2 (the repository's metadata and the wobble file's commit
history, both for the dates in section 1).
