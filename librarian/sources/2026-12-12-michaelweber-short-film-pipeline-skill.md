---
source: "github:michaelweber/short-film-pipeline-skill @ 7bdc063"
kind: skill-kit
url: https://github.com/michaelweber/short-film-pipeline-skill
title: "short-film-pipeline-skill: deep sweep of SKILL, reference, qa, troubleshooting, models, art-animation, prompting, fizgig, README, templates and the tools that carry them"
author: "michaelweber"
licence: none (design recorded in our words only; no code or text copied beyond a few words)
words: 20111
extracted: 300
accepted: 0
declined: 0
leads: 11
already_covered: 6
untriaged: 0
currency: 1
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 0
run_id: local-h3-pipelines-markgill-michaelweber
siblings: 2
rescan_when: "the repository gains a licence, raw data for its A/Bs, or a watchable finished film; shift-replica-mwsf-speech-fence-and-length gets its verdict; or 8 weeks elapse (2027-02-06)"
---

# short-film-pipeline-skill, deep sweep, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `local-h3-pipelines-markgill-michaelweber`: two scoped rows over one repository
at `7bdc063` (2026-10-02), so **one voice**; the cluster's other repository has its own note,
[2026-12-12-markgill-ai-music-video-pipeline](2026-12-12-markgill-ai-music-video-pipeline.md). It is an agent skill
that drives a local H3 pipeline in ComfyUI from script to an edited short: stills, first-frame and reference shots,
recogniser-gated speech, a Blender grey-box, an editor cut. **It has no licence**, so everything here is the design
in our own words, with quotes of a few words at most. The films it names are not linked and no output is committed,
so its practice is unverified: rules marked as shipped are the author's account, never a watched cut.

Two miner seats read SKILL.md, reference.md, qa.md and troubleshooting.md (775 lines), and models.md,
art-animation.md, prompting.md, fizgig.md, README.md and the templates (796 lines), resolving thresholds against the
tools that implement them (about 3,300 of 9,144 code lines read line by line). They wrote 300 catalogue rows.

**Outcome.** Nothing reaches +3. The source's headline A/B, the vendor's dialogue markup against a quoted line on a
speaking take, is **banked as one held replica**, `shift-replica-mwsf-speech-fence-and-length`, on our production
speaking route, with a stop if our route does not show the failure. Its quality gates (a recogniser that tidies
babble into the expected sentence, word edges that clip consonants, a loudness target reached by clipping the
master, an edit that recolours the whole frame) are leads with gravitone builder specs. Voices go onto two held
replicas: a scene picture among the references is played as a scene, and a close-up carrying the room's description
dissolves into the room (`shift-replica-icfs-shot-reference-subset`); a muzzle flash in the still animates the wrong
way, so the still shows the aim (`shift-replica-fpte-start-frame-before`).

**Changed from the miners, and why.**

1. *Speech markup (all-1 C1, content G 4; all-2 I7) is +1 and a held replica, not a technique.* The 36-take A/B is
   prose with no data in the tree. The other pipelines that write the markup (JavaDerek, markgill, qingshan) all
   follow the same vendor guide, so they relay one primary rather than converge, and none compared it with free
   text; JavaDerek's structured arm never rendered upstream. Our own one free-text take on this route (11-10) began
   speaking at 0.385 s with no babble reported, but its 4.88 s line left no spare seconds, which is where the source
   says the failure lives. So the row puts short lines in a fixed 5.17 s take, where it can fail.
2. *Take sized to the line (all-2 V1, +3 narrow) rides in the same row.* It has a second voice (qingshan rows 54-55)
   and scores +2 alone, but the source changed format and length together, so they are tested together and the
   page says a win cannot be split. The source's three length formulas are resolved below.
3. *The tidying recogniser (all-2 V3, +3; all-1 C2, content) is 0.* `round-trip-intelligibility` says repeated
   phrases and invented tails "show as insertions"; under a default decode they do not, so landing it rewrites a
   standing sentence (R +2). The vendor prompting guide the all-2 miner fetched was not re-opened by the lander, so
   its point is not counted. Spec W2 builds the gate with both decodes.
4. *Turbo ignoring a blocking video (all-2 row 1, GPU proof P1) is a lead, no GPU.* The source measured placement
   (bbox IoU 0.917 base, 0 turbo) with no keyframe; our 11-21 quest log measured smoothness and level (jerk
   0.14-0.16, luma held) under turbo with a soft blockout and a frame-0 keyframe, never placement. The two measures
   do not meet, so neither refutes the other. Tonight's previz cluster chose blocking stills over video for dialogue,
   so no production renders `refVideos` now and a proof has no user.
5. *Palette drift before the generator (all-1 C3, content G 3) is +1.* One voice; our own H3 measure (guides come back
   about 5.5 levels darker) is the generator's half, not the edit's.
6. *Loudness (all-1 C6, all-2 J1) is covered.* `loudness-and-peak-acceptance` already reads true peak on the delivered
   encode. The lander re-measured the all-2 miner's four cuts of ours and got the same figures; spec W4 is the seam.
7. *Corrections to the reports.* The all-1 seat cited troubleshooting.md 84 lines too high (qa.md's length): every
   `T:` row is corrected in the catalogue. The plan's "0.92/0.85" similarity thresholds are qa.md:13's; the tool's
   own docstring gives rough bands of above 0.90 for one speaker and below 0.80 for two. Both are recorded; the
   registry's rule (calibrate per embedding) already covers it.

**Speech take length, resolved.** SKILL.md gives three formulas (:49 one second lead plus words / 2.6 with a 5 s
floor; :146 0.8 s plus words / 2.6 with no headroom; :202-203 0.8 + 1.0 + words / 2.6) and narrate.py two more (a
docstring at :37 and the official-format path at :164-170, 1.8 + words / 2.6 plus 0.5 s per gap, inside 4-15 s). The
order of the text resolves it: once cuts are made at real pauses, a take gets about one spare second, because
babble in that second sits after a pause and is cut away, while a take with no slack ends mid-word on slow reads.
The 5 s floor is what troubleshooting.md:13 names as the cause of words after a short line.

## Verification of the miner reports

- **Mechanical, every row:** a script outside the clone resolved all 300 rows' `file:line` citations against
  `7bdc063` (the all-1 `T:` rows after the 84-line correction) and looked for a number from each rule inside the
  cited lines (±2). all-1: 176 rows, all resolved, 55 of 55 number-bearing rows confirmed. all-2: 124 rows, all
  resolved, 50 of 50 confirmed.
- **Read whole by hand (marked **v**):** SKILL.md:122-124, :135-146, :181-203; troubleshooting.md:5 and :13; qa.md:13;
  prompting.md:31-32, :56-57, :66-80; reference.md:207-210, :289-295; art-animation.md:51-62;
  `tools/voice_similarity.py:1-10`; `tools/asr_words.py:1-11` and :21-25. Gravitone at `19c89737`:
  `lib/imaging/video/comfyH3Ref.ts:1-80`, `lib/producers/productionAudio.ts:1-40` and :55-60 and :95,
  `lib/imaging/video/comfyH3.ts:20-40`, `pipeline/trailer/cut.mts:70-90`, `pipeline/production-shots.py:1-30` and
  :86-125, `lib/production/eye.ts:41-47`; its 11-21 quest log, entries 02:45-03:26. Ours:
  `.ai/shift/replicas/shift-replica-voice-refaudios/result.json` and `verdict.json`.
- **Re-measured on our side (CPU, ffmpeg ebur128 with true peak, no clone involved):** the anime two-voice film cut
  -14.2 LUFS, -1.4 dBTP; the rtai animatic -14.7 LUFS, -0.8 dBTP (assembled by that replica's own script with a
  loudness filter set to -1.5 dBTP before the AAC encode); two rtai board cuts -15.5 LUFS, -0.5 dBTP and -15.4 LUFS,
  -1.3 dBTP. Two of four sit above -1 dBTP after encoding, as the miner reported.
- **Not recomputable:** the 36-take A/B, the 10-line voice-reference A/B, the 18-of-18 list case, the IoU, rim and
  emotion figures. No raw data is in the tree.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Miner | Lander | Outcome |
|---|---|---|---|---|
| 1 | Speech in the vendor's dialogue markup, a closing silence, the take sized to the words (a1 S34, S35, S45, S08, T09; a2 I6, I7) | content G 4 R 1 (a1 C1); +3 narrow (a2 V1) | G 1 (boundary to `inline-direction-dialect`: in a joint audio-video model the whole prompt is candidate speech) +1 convergence on length only (qingshan rows 54-55) − R 2 (the comparative claim is prose; our one free-text take started on time) = **0**, length alone **+2** | **held**: `shift-replica-mwsf-speech-fence-and-length` (30 GPU min); spec W1 |
| 2 | A recogniser tidies flubs; decode verbatim with a disfluent prompt; cut at pauses, not word edges (a1 S41-S44, S46, S59, Q02, Q09, Q12; a2 V3src, J8, J9) | content (a1 C2), +3 (a2 V3) | G 1 +1 (refutes `round-trip-intelligibility`'s "show as insertions") − R 2 (that sentence becomes false: a rewrite) = **0** | lead; spec W2 |
| 3 | Turbo ignores a blocking video; pinned guides make it jump (a1 S25; a2 H1, H2, H13, P19), and a depth control under the turbo LoRA draws a rim (a2 G1) | lead + GPU P1 | lead: the two measurements do not meet (placement vs smoothness), no production renders reference videos | lead; spec W7 |
| 4 | Loudness by make-up gain at the encode, master below -0.5 dBFS, true peak read after the encode (a1 Q17, Q18, S61, S62, R20; a2 J1, J2) | currency | covered by `loudness-and-peak-acceptance`; re-measured on four of our cuts | covered; spec W4 |
| 5 | A scene picture among the references is played as a scene; a close-up carrying the room description dissolves; the still shows the aim, not the flash (a1 S31, R33, R50; a2 A3, C1, H3) | voices | voices | **held**: voices on `shift-replica-icfs-shot-reference-subset` and `shift-replica-fpte-start-frame-before` |
| 6 | A silent listener's mouth is held in the edit with a looped stretch of the same take (a1 T07, R16, Q08; a2 I1-I3) | lead + CPU P2 | G 2 +0 − R 2 (locked camera only; a visible loop) = **0** | lead; spec W6 |
| 7 | Palette drift enters at the edited keyframes before the model; check guides against one anchor (a1 Q27-Q30, T14, T16, S12, S13, R42) | content (a1 C3) | G 1 +0 − R 0 = **+1** | lead; spec W8 |
| 8 | Internal-cut and photo-opening detector per take (a1 Q10) | lead | lead (JavaDerek G10 reads scene score at assembly; this reads it per take) | lead; spec W5 |
| 9 | Speaker similarity per take, re-roll under a floor (a1 Q04, T03, R51; a2 I15) | adopt | covered by `three-axes-beside-intelligibility` (thresholds are per embedding) | covered; spec W3 |
| 10 | Prosody beside clarity: words per second, pause share, pitch variation in semitones (a1 S38) | currency | currency kept here: an instrument for the blind spot `three-axes-beside-intelligibility` names, one comparison | currency |
| 11 | A list invites an inserted item (18 of 18 seeds); rewrite, do not re-roll (a1 S37) | covered | covered by `change-the-text-before-the-settings` | covered |
| 12 | Voice-reference hygiene: halves test, spectrum copied, timbre-and-accent binding, two-pass delivery (a1 S04, S05, S36; a2 I8, I10, I11) | leads | leads (our voices are designed, not cloned) | leads |
| 13 | Action reads from staging, not motion adapters (a1 R49, R50; a2 G2-G5) | lead | the aim-in-the-still half is a voice (row 5); the rest leads | lead |
| 14 | Everything else | - | catalogue verdicts stand as the miners wrote them | leads, covered, not ours |

## Apply list (gravitone builder specs, top-8 blockers first; nothing edited here)

### b5 / I: speaking takes

**W1, the speaking prompt fences the line and the take is sized to it (only if the held row wins).** *Where:*
`lib/imaging/video/comfyH3Ref.ts:37` (`speakingPrompt` quotes the line in prose) and :58 (`length: H3_FRAMES`, 124
frames whatever the line), called from `lib/producers/productionAudio.ts:95`; `SPEAK_SECONDS` at :57 assumes the
fixed length. *Smallest change:* write the subject definition, the voice reference declared as timbre only with a
not-copied retention line, the line alone inside the vendor's dialogue tag with a language marker and closing
punctuation, then a silence sentence; pass `frames` from 0.8 + 1.0 + words / 2.6 s snapped up to the 17k+5 grid.
*How a full video shows it:* lines start on the cut with no words outside the script, and short lines stop being
padded.

**W2, a speech gate after every speaking take.** *Where:* a new step after the take lands; nothing in
`productionAudio.ts` scores words today. faster-whisper large-v3 is already on disk for `pipeline/yue2/score.py:32`.
*Smallest change:* two decodes per take, plain and prompted with disfluent text; pass when recall is at least 0.9
(the better decode), the prompted decode holds no unscripted word or fragment, and the first and last scripted words
are heard by name; re-roll up to three seeds, then record the line unresolved for a rewrite. *How a full video shows
it:* no invented word reaches the operator's page.

**W3, speaker similarity on designed voices.** *Where:* the same step. *Smallest change:* an embedding cosine of the
take's vocal against the role's frozen reference, thresholds set on our own same-voice and other-voice anchors (per
`three-axes-beside-intelligibility`), starting from the source's 0.85 for on-screen stems as a prior only. *How a full
video shows it:* the "voice does not fit" notes (our-bugs I) fall.

**W6, a listener mouth hold in the edit (CPU, waits for a take that needs it).** *Where:* `pipeline/trailer/cut.mts`
builds each scene's video chain at :70-76. *Smallest change:* an optional per-scene `hold` (start, length, side,
feather) overlaying a forward-and-backward loop of the scene's own quietest mouth stretch on the listener's side,
locked-off scenes only. *How a full video shows it:* in a three-plus character scene the listener reads as listening,
with no visible loop.

### b7 / J, K: the mix and the cut

**W4, the trailer cut measures its delivery.** *Where:* `pipeline/trailer/cut.mts:86` ends the graph in
`alimiter=limit=0.89` at 48 kHz, a sample-peak limiter, and nothing reads the encoded file. *Smallest change:* run
ebur128 with true peak on the encoded output, print integrated loudness and true peak, and fail at -1 dBTP or above;
before the limiter, refuse a mix whose sample peak is above -0.5 dBFS (lower the hot scenes' `gainDb` instead).
*Before:* two of four of our recent cuts measured -0.8 and -0.5 dBTP after encoding. *After:* the next trailer-class
cut prints both numbers and none ships above -1 dBTP.

### b4 / C, L and N: seams, openings, palette

**W5, internal cuts and photo openings flagged per take.** *Where:* `pipeline/production-shots.py:166-174`, the
ledger write. *Smallest change:* ffmpeg's scene score inside the take and a frame-0 against 2.2 s difference on a
small grey thumbnail; write both into the record. Report only. *How a full video shows it:* takes that dissolve in
from a reference or cut mid-shot are marked before review.

**W7, a warning where the turbo LoRA meets a reference video or a control.** *Where:* `pipeline/production-shots.py:113`
picks the LoRA unless the job says `"turbo": false`, including jobs with `refVideos` or `control`. *Smallest change:* a
printed warning naming the two claims (placement ignored, a silhouette rim), no default change. *After:* the next
job that pairs them says so in its log.

**W8, guide frames checked against the scene's anchor before render.** *Where:* beside `lib/production/eye.ts:41-47`,
which judges identity, room and wardrobe in words, not colour. *Smallest change:* the mean colour of a neutral patch
(wall, floor) in each guide keyframe against the scene's approved anchor; flag a shift above a threshold set on
frames the operator called drifted. *How a full video shows it:* first and last frames of a scene agree on neutral
surfaces across the cut.

## Held GPU proof

`shift-replica-mwsf-speech-fence-and-length` (held, media queue, device gpu, 30 min on Lynx, never run here). LOST
PROPERTY, an original 25 s two-hander of four short lines at a depot's lost-property window, cast on the 11-11 route
(Codex stills, ElevenLabs v3 designed voices) and rendered on the production speaking route as gravitone builds it.
Every line twice, two seeds each: the line quoted in prose in a 124-frame take, against the vendor's dialogue markup
with a closing silence in a take sized to the words. Both cuts made by one pause rule. It stops before arm B if arm
A's two shortest lines come back clean on both seeds, because then the failure is absent on our route. It decides
spec W1.

## Leads (return conditions)

| # | Lead | Return when |
|---|---|---|
| 1 | Speech fence and take length | the held row's verdict |
| 2 | Tidying recogniser, pause-anchored cuts | spec W2 runs on a production and its extra-word count is read against the operator's notes |
| 3 | Turbo and reference video; depth-control rim | a production renders a blocking video as a reference, or a control take shows a rim |
| 6 | Listener mouth hold | a three-plus character dialogue take with a moving listener mouth exists |
| 7 | Palette drift before the generator | a board-first production's first and last frames disagree on a neutral surface |
| 8, 12, 13 | Internal-cut detector; voice-reference hygiene; action staging | the first production that hits each one; the seven-cut fight verdict for 13 |
| cat. | Masked composite repair of a locked shot, prop-count gate, post-impact guides carrying aftermath, music-only soundtrack for silent shots, H3 audio-only effects takes, keyframe drift instrument, mono fold of speech shots | the first production that hits each one |

## Not read

- Bodies of greybox.py, motion_graphic.py, gpu_queue.py and the Blender scripts beyond docstrings and constants;
  narrate.py and resolve_edit.py in part (lines listed in the all-2 report). No issues or pull requests exist.

## Catalogue

Merged from the two scoped catalogues: `a1` (SKILL.md = S, reference.md = R, qa.md = qa, troubleshooting.md = T;
`T:` lines corrected by -84 against the miner's report) and `a2` (models.md, art-animation.md, prompting.md,
fizgig.md, README.md, templates/, and `t/` = `tools/`). Rows are in our words; the repository has no licence.
Defect classes are from the 12-11 defect ledger (A identity, B small faces, C seams, D strays and ghosts, E handled
objects, F camera, G motion, H action beats, I dialogue and voice, J sound, K edit, L visibly AI, M story, N
technical, O burned text); b1-b8 or a trailing number are the top-8 blockers. "Ours" is gravitone at `19c89737`
(`gv:`), the registry (`ar:`) or the qingshan deep-sweep note (QS). The Miner column is the seat's verdict; the
Lander column overrides it where filled, and **v** marks a row read by hand at the cited line. Nothing was dropped.

#### a1: qa.md: the gate table (qa.md:9-27)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a1.Q01 | Gates follow the media actually used; every delivery, whatever the medium, gets continuity, pacing, speech/mix and full exported-playback review | qa:3-4 | K, J / 7 | gv music-clip SKILL:324 freezedetect + join sheets, manual | covered |  |
| a1.Q02 | Dialogue words: ASR recall >= 0.9 and precision >= 0.8 is a screen, not approval; an approved line stays exact; never shorten an approved line to please the recogniser | qa:11; speech_qa.py:157-161 | I / 5 | absent on H3 speaking takes: `gv:lib/producers/productionAudio.ts:95` plans a take, nothing scores its words; `gv:lib/producers/voiceFx.ts:190` passes ElevenLabs takes on loudness only (per gv conform evidence) | **adopt** (apply A1) | lead (triage 2); spec W2 |
| a1.Q03 | Narration timing: no voice-over over on-screen speech; a flagged overlap is fixed by moving the line's start, shortening it, or moving it to a quiet shot | qa:12; T:8 | J, K / 7 | absent (no narration track planner in productions) | test, low priority (narration is rare in our cuts) |  |
| a1.Q04 | Voice identity: speaker similarity >= 0.92 for narration clips and >= 0.85 for on-screen stems against the voice reference; below that, re-roll that seed | qa:13; voice_similarity.py (WavLM base-plus-sv) | I / 5 | absent on takes; `ar:knowledge/.../three-axes-beside-intelligibility.md:40-50` already says numbers are per-embedding and must be calibrated | **adopt with our own calibration** (A2): the 0.92/0.85 pair is WavLM-sv-specific, converges with markgill (plan theme names 0.92/0.85) | **v**; covered by three-axes-beside-intelligibility; qa.md says 0.92/0.85, the tool's own docstring 0.90/0.80 |
| a1.Q05 | Every re-rolled take is transcribed again: a new seed can change the words | qa:14; S:210; R:298-299 | I / 5 | absent | adopt (part of A1) |  |
| a1.Q06 | Stills gate: exactly one of each character, right relative scale, no garbled text; fail -> bounded seed sweep +1..+3 | qa:15; S:74-75 | A, D, O / 1, 8 | `gv:lib/production/eye.ts:41-47` judges identity/room/wardrobe, not character count or scale | test (add count/scale to the eye, A6) |  |
| a1.Q07 | Action shots: a ~1 fps tile must read left to right with no reversed physics; fail -> restage the still with a fixed camera | qa:16 | H / 3 | gv trailer-clip SKILL:82 frames at 0.1/2.6/5.0 s, manual | covered (and Q22 says a 1 fps sheet cannot prove timing) |  |
| a1.Q08 | Silent mouths: a tight crop strip (16 columns) of the non-speaking face, checked **on the cut with holds applied**: the mouth never opens; fail -> edit-layer hold | qa:17; T:11 | I / 5 | ar two-voice replica measured listener lips by prompt (`ar:.ai/shift/replicas/shift-replica-1130b-anime-two-voice-turns/plan.md:16`); gv productions: absent | **test** (P2, CPU only) |  |
| a1.Q09 | Invented words: ASR each dialogue span of the vocal stem up to the cut end; nothing scripted-outside may survive inside the cut; set `out` at last word + ~0.4 s **and** before the next speech span; a fixed +0.8 s once let 0.6 s of babble through | qa:18 | I, J / 5 | absent | adopt (A1) | lead (triage 2) |
| a1.Q10 | Internal cuts: scene-change detector (ffmpeg scdet, threshold 18) inside the used window, plus a frame-0 vs frame-at-2.2 s difference on a 64x36 grey, mean-removed thumbnail; > ~45 flags a "photo opening" or dissolve; one continuous shot required | qa:19 | C, L / 4 | absent: `gv:pipeline/production-shots.py:161-174` writes a ledger with no picture measure | **adopt** (A4, CPU) | lead; spec W5 |
| a1.Q11 | Internal-cut fix: pin `first_frame` to the keyframe, give subjects as sheet-only pictures, no room description on close-ups; trim only when the cut falls outside the line | qa:19; S:122-124 | C, L / 4 | gv docstring production-shots.py:24 "a room plate ... owns the view: give it only to the shot that IS the plate's angle"; comfy-packs.md:36 | converges-with (our own room-plate rule); covered |  |
| a1.Q12 | Narration words: recall >= 0.9 and precision >= 0.85; H3 takes often open with 1-2 s of garbage or the reference's own words | qa:20 | I / 5 | absent | adopt (A1) |  |
| a1.Q13 | Score vocals: an ASR vocal check hallucinates text on instrumentals; use stem loudness instead: a vocal stem >= 30 LU below the mix is instrumental, within ~5 LU is a real vocal (or a lead instrument) -> re-roll | qa:21; S:223 (ignore ASR on stems under -50 LUFS) | J / 7 | absent for beds that must be instrumental | lead (model-free; YuE2 itself is out of scope by operator decision) |  |
| a1.Q14 | Hands: five fingers on every visible hand; fail -> re-roll, or restage the keyframe with hands resting or holding a prop | qa:22 | E / 3 | absent as a gate | covered as practice (our-bugs E names the same restage); lead |  |
| a1.Q15 | Cache: a dry run must report zero stale shots before a cut | qa:23; R:54-56 | ops | gv production-shots.py skips existing files only (:165) | not ours (our cache keys differ; covered by registry cache-key work) |  |
| a1.Q16 | Titles: grab a frame at every title's start + 1 s in the cut; no badge or lower third over a face | qa:24; S:280-281 | O, K | gv text lives in the edit layer (our-bugs O) | covered |  |
| a1.Q17 | Delivery loudness: decoded delivery within +-0.5 LU of the target, true peak <= -1 dBTP | qa:25; R:139-143 | J / 7 | `gv:lib/musicVideoExport.ts:378-397` -14 LUFS / -1 dBTP static gain; `gv:pipeline/trailer/cut.mts:86` only a sample-peak `alimiter=limit=0.89`, no loudness or true-peak measure | covered in registry (`loudness-and-peak-acceptance.md:33-39,66-76`); **apply** to trailer cut (A7) | spec W4 (triage 4) |
| a1.Q18 | Master clipping: the PCM master's max volume must stay below -0.5 dB; overs are clamped in a 24-bit master and no later limiter repairs that distortion; fix by lowering hot tracks, never by raising timeline gain | qa:26; S:288-292; R:137-140 | J / 7 | trailer cut.mts reaches level by per-scene `gainDb` then limits (:76,:86) | **adopt** (A7): the stage order is new to the registry (see C6) | spec W4 (triage 4) |
| a1.Q19 | Delivery size: fit the destination; CRF 23 ~ 60 MB for 4 min at 1344x768 | qa:27; S:282-283 | ops | gv deliver.mts:22,32 x265 CRF 22 + VMAF >= 95 | covered |  |
| a1.Q20 | Check frames at scale with one ffmpeg call per shot (fps, crop, scale, tile), not a loop of per-frame seeks (loops timed out twice) | qa:29-31 | ops | gv strips already single-call | covered |  |

#### a1: qa.md: editing, repair, sequence, sound, delivery (qa.md:33-84)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a1.Q21 | Reference repairs: compare approved source, raw candidate and composite at full size; a red-painted reference is not a mask; verify unchanged pixels outside the mask, registration, edges, anatomy, identity, occlusion, contact; a valid still does not approve its video | qa:35-38 | D, E / 8 | absent (no masked repair route) | lead (blocker 8 wants masked repair; partial-regeneration-seams covers the seam principle) |  |
| a1.Q22 | Pacing and causality: play the actual cut at delivery speed; cut dead holds but keep anticipation, contact, response, recovery; entrances need a motivated route; reject teleporting cast, false flashes, sounds without actions; shorter is not approval | qa:39-41; S:255-261 | H, K, M / 3, 7 | gv music-clip LESSONS:66 (agents judged "alive" from strips and were wrong; show takes at speed) | **converges-with** gv LESSONS:66, qingshan KV-46 (cut on the hit); covered |  |
| a1.Q23 | Retiming: keep approved dialogue at normal speed on its own track; re-step contacts in the retimed export and realign effects there; check cut edges and screen direction; record source fps/ranges, speed, integer output frames, cue positions | qa:42-44; S:262-270; R:177-182 | H, C, K | gv trailer-clip SKILL:36 "1x by default; speech and impacts shift when sped up" | covered |  |
| a1.Q24 | Structure and extent: read back the timeline's items, gaps/overlaps and source ranges; compare expected frame count/runtime with the rendered file, not job completion; re-check final extent and decoded true peak after delivery processing | qa:45-47; S:284-287 | K, J | gv cut.mts:61-64 window and rate errors, total printed | covered (registry gap-and-refusal-honesty, silent-defects-get-a-code) |  |
| a1.Q25 | Rig/sword gates only for requested rigged animation; never a prerequisite for ordinary edits | qa:49-51 | ops | n/a | not ours (scope rule) |  |
| a1.Q26 | Continuity: inspect every keyframe edit, boundary and action transition at full size; match scale, floor positions, occlusion, limb/prop design, accumulated aftermath; for fast shots step adjacent frames around lift, flash, recoil, hit, because a ~1 fps sheet cannot prove timing; reject texture seams, popping patches, duplicate flashes, delayed reactions | qa:56-59 | C, D, H / 4, 3 | gv music-clip SKILL:413 sheet at joins; LESSONS:75 "chains accumulate faults no single check catches" | converges-with (our LESSONS:75); covered |  |
| a1.Q27 | **Palette gate (mandatory): compare first and last frame of the whole sequence, each shot's endpoints and every edited keyframe with the approved starting frame, on the same neutral structural surfaces under comparable light; keep motivated light and intentional object colours** | qa:60-64 | N, L | our-bugs N "solved (rule)" for RGB-YUV conversions only; `ar:knowledge/.../continuation-level-matching.md:14-25` covers level drift inside chains | **adopt** (C3, A5) | lead (triage 7) |
| a1.Q28 | Locate the first divergence: compare matching source, editor viewer and exported frames before changing grade, colour management or encoding; do not assume a codec fault | qa:65-66; T:18 | N | absent as a written rule | adopt (part of C3) |  |
| a1.Q29 | **Before H3: compare every first/last guide and edited keyframe with the approved palette, including materials that should be unchanged; reject mismatched endpoints before rendering, because H3 propagates their colour difference** | qa:67-69 | N, C / 4 | gv production-shots.py:31 measures H3 returning guides ~5.5 levels darker, but nothing checks guides against each other before render | **adopt** (C3, A5) | lead (triage 7) |
| a1.Q30 | A "change only the hand" prompt is not a local edit: check whether the workflow has a spatial preservation mask or redraws the whole frame; an init image alone does not freeze unedited pixels; reference conditioning and img2img both shift colour | qa:69-71; S:59-60; T:27-29 | N, L, A | our keyframes are Codex image_gen redraws (board-first); no pixel check of an edit against its source | **adopt** (C3) |  |
| a1.Q31 | Sound selection: verify licence/attribution and waveform onset/tail; audition source solo, its track solo and the final mix at the same level; each visible gunshot must read as a real recorded report, ricochets supplement it; mechanical sounds follow visible travel/start/stop | qa:72-77; T:16-17 | J / 7 | gv sound hunt + measure (lib/sound/measureRun.ts:88) | covered in part; lead for the "solo -> track -> mix" listening ladder |  |
| a1.Q32 | Speech in the mix: compare clean source dialogue with the mixed cut by ear, last word and surrounding silence included; ASR assists, never approves | qa:78-79 | I, J | `ar:.../listening-board.md` | covered |  |
| a1.Q33 | Delivery: inspect editable cuts and separate tracks, preview exported frames, play the whole export with sound; meters, peaks, ASR and tool success never prove mix quality or visual consistency; keep older approved versions and exact recipes; keep preferences, observed failures and unverified diagnoses apart; a small representative pass must pass before broad regeneration | qa:80-84; S:119-120; T:19 | K, L | gv LESSONS:66; registry verify-cheapest-artifact-first | covered (converges) |  |

#### a1: troubleshooting.md (symptom | cause | fix)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a1.T01 | VBAR allocation failure -> dynamic VRAM on and fragmented -> restart ComfyUI with dynamic VRAM disabled | T:5; R:358-360 | ops | not seen on Lynx | not ours (no evidence we hit it); keep as lead for the box |  |
| a1.T02 | ~150 s per step then abort -> VRAM spilled to shared memory with two GPU jobs -> one GPU job at a time | T:6 | ops | gv production-shots.py:13,141 waits while the queue holds another job | covered |  |
| a1.T03 | Narrator timbre flips on one line -> a bad take -> re-roll that line's seed and re-score similarity | T:7; R:296-299 (VibeVoice ~1 in 10 wrong timbre) | I / 5 | absent | adopt (A2) |  |
| a1.T04 | Dialogue sounds cut off -> narration laid over it -> move the line off the flagged span | T:8 | J | absent | test (Q03) |  |
| a1.T05 | Editor unreachable -> scripting off | T:9 | ops | n/a | not ours (Resolve) |  |
| a1.T06 | Re-rendered shot stale in the editor -> editor caches by path -> import content-addressed copies | T:10; R:152-153 | ops | gv cut.mts reads clips by id from disk each run | not ours (Resolve-specific; principle covered) |  |
| a1.T07 | **Silent character's mouth moves while another talks -> H3 lip-syncs every mouth in frame, worst in the first ~2 s when speech starts at 0 s -> edit-layer hold; do not tell the speaker to hold still at the start** | T:11; R:121-124; mouth_hold.py:1-18 | I / 5 | ar two-voice route held the listener by prompt + one pre-timed track (verdict "close", 2026-12-02); 3-5 casts still fail (our-bugs I) | **test** (P2): converges-with JavaDerek C2 ("the audio decides the mouth") | lead (triage 6) |
| a1.T08 | Background copied from a likeness photo -> ref mode with a framing still but no set description -> describe the set and layout in words in every ref-shot prompt | T:12 | L, F | gv docstring production-shots.py:24 (plate owns the view) | converges-with; covered |  |
| a1.T09 | **Extra words after a short line -> a 5 s minimum shot for a 2-7 word line -> "after it, silence" in the audio line, then cut at the end of the line** | T:13; S:49-50,145-146 | I / 5 | `gv:lib/imaging/video/comfy H3.ts:28` H3_FRAMES = 124 (5.17 s) fixed for every speaking take; `comfyH3Ref.ts:37` no silence clause | **adopt** (C1, A1) | **v** (line 13); held (triage 1) |
| a1.T10 | Editor crop values in pixels not fractions | T:14 | ops | n/a | not ours |  |
| a1.T11 | Prop or limb repair looks pasted or pops -> medium mismatch or a patch moving on its own -> reviewed reference repair mask for stills; check registration and temporal repair separately; keep staging refs geometric, hidden limbs occluded | T:15; R:244-246 (pasted prop composites rejected; drawing the prop with model geometry as a reference worked) | E, D / 3, 8 | absent | lead |  |
| a1.T12 | Gunfire lost under ricochets -> selection, alignment or masking are hypotheses, not shown by peaks -> source solo -> track solo -> mix; align the report | T:16 | J | n/a | lead (Q31) |  |
| a1.T13 | Door sound wrong -> the user's rejection establishes the mismatch, not a technical cause -> audition grounded mechanical sounds against visible travel | T:17 | J | n/a | covered (operator verdict is the oracle, our practice) |  |
| a1.T14 | Scene grows progressively green -> drift may enter at keyframe edits, generated video, editor or export -> compare endpoints and intermediate edits, then source/editor/export frames; correct the first diverging stage, anchoring neutral structures | T:18 | N | absent | adopt (C3) |  |
| a1.T15 | Peaks, ASR and export pass but review fails -> automated checks do not establish perceptual quality -> listen source-solo vs mix, compare exported frames, play in full; keep the issue open | T:19 | L, J | gv LESSONS:66,75 | converges-with; covered |  |
| a1.T16 | **Three-shot palette trace: cool handoff -> whole-frame reference redraws of an endpoint -> already-green ending -> three "integrated" endpoint corrections each yellower -> H3 propagating the mismatched first/last colours; the correction workflows had no init and redrew the whole image despite "change only the hand"** | T:21-30 | N, C | absent | adopt (C3; the trace is the incident) | lead (triage 7) |

#### a1: SKILL.md

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a1.S01 | Editing first: cuts, trims, source performances, sound and reference repairs before commissioning new generation; an action scene alone is no reason for a 3D rig project | S:8-17 | M, ops | our board-first route | covered |  |
| a1.S02 | Real people: 2-3 real photos as identity refs (generated stills are framing only) and a clean 10-20 s voice clip sent as the voice reference on every shot they speak in | S:33-34 | A, I / 1, 5 | gv ref2va route uses the cast voice as `ref_audios` (docs/productions.md:205) | covered |  |
| a1.S03 | Own-words summaries of copyrighted source; never name existing shows/films/studios in prompts, describe the look | S:35-36 | ops | covered by our practice | covered |  |
| a1.S04 | Voice reference from a video: score every kept span against one known-pure span; keep only spans >= 0.95 | S:38-40 | I / 5 | absent (we design voices) | lead |  |
| a1.S05 | Vet every voice clip: first half vs second half similarity; below 0.85 can mean two speakers; ask before cloning (one real host scored 0.76 and was all him) | S:41-42 | I | absent | lead (the 0.76 case says the floor misfires; report it with the rule) |  |
| a1.S06 | Prop descriptions are rewritten to match the downloaded photo; text that contradicts the reference image wins about half the time | S:43-44 | E, A | absent | lead |  |
| a1.S07 | One idea per shot; plan the cut around readable beats, not generator minimum length; H3 shots 5-10 s (trained 5-15 s); generated length is not cut length | S:48-51 | K, H | gv trailer SKILL:74 one shot per clip | covered |  |
| a1.S08 | Dialogue allowance = 1 s lead + words / 2.6, minimum 5 s; short lines acquire invented filler, trim after the approved line, never through it | S:49-50 | I / 5 | H3_FRAMES fixed 124 | adopt (C1; resolved formula in 1a) | held (triage 1); the three length formulas resolved in the note |
| a1.S09 | Decide what a first-time viewer must understand in the first 20 s and stage it on screen, not in narration | S:52 | M / 6 | gv clay-animatic blind read (our-bugs M) | covered |  |
| a1.S10 | Separate roles among references: scene/camera, identity, detail geometry, appearance | S:55-56 | A, F | gv production-shots.py docstring refs roles | covered |  |
| a1.S11 | Local defect: a marked scene copy plus the relevant unmarked identity/prop reference; keep the untouched original and a separately reviewed composite mask | S:57-58 | D, E / 8 | absent | lead (Q21) |  |
| a1.S12 | Red paint and "preserve everything else" guide the model, they do not freeze pixels | S:59-60 | N, D | absent | adopt (C3) |  |
| a1.S13 | Keep one approved scene/palette anchor and consistent references across the sequence; do not reinvent each keyframe independently or replace a whole frame for a tiny defect | S:61-62 | N, A / 1 | board-first Codex keyframes are drawn per shot from sheet + plate | **adopt** (C3: one anchor frame per scene for the palette check) |  |
| a1.S14 | Keyframe style text and video style text are kept aligned | S:63-64; T:29-30 | L, N | absent | lead |  |
| a1.S15 | Pin every still's seed so edits elsewhere never re-roll it | S:70 | ops | gv productions record seeds (production.ts takeSeed) | covered |  |
| a1.S16 | Failing still: repair from the approved source before a bounded seed sweep (3 temp ids, +1..+3) | S:74-75 | A, D | absent as a rule | lead |  |
| a1.S17 | Never render video from an unreviewed still | S:76 | L, A | gv eye.ts advisory on keyframes | covered (advisory) |  |
| a1.S18 | Look at every still at full size, not only the contact sheet: hands, merged characters, scale errors hide at thumbnail size (a puppet fused with a prop; an adult shrunk into a child) | S:77-79 | D, E, A | gv eye reads full files | covered |  |
| a1.S19 | Two or more characters in a keyframe: one picture per role (location crop, each character's single-pose sheet crop, prop still) through the H3 still graph, not the image editor; the editor invented a stranger for a back view | S:80-83 | A, D / 1, 8 | absent | lead (sibling scope fizgig.md owns the method) |  |
| a1.S20 | Costume variants must be written into the keyframe prompt; the editor copies the outfit of the identity photos and ignores the description | S:84-85 | A / 1 | gv music-clip LESSONS:41 outfit-change sentence | converges-with; covered |  |
| a1.S21 | Screens, dashboards, counters, dialogs: drawn motion graphics, not generated monitor close-ups; H3 toured the room or cut to a webcam face in most monitor shots | S:86-88; R:314-324 | O, F | our-bugs O text in the edit layer | covered |  |
| a1.S22 | Generate only missing or rejected footage; never re-render a good performance to fix an editable hold | S:91 | ops, I | registry edit-plan-over-regeneration | covered |  |
| a1.S23 | Two ComfyUI instances, one per GPU role; aux card <= 60 % VRAM when it drives the desktop; H3 on a smaller card swapped 2.4-2.8x slower | S:95-104 | ops | single card on Lynx | not ours (one GPU) |  |
| a1.S24 | Outputs carry their node id: ComfyUI also returns echoed input videos in unstable order; accept only `type: output` | S:107-108; R:271-273 | ops | gv production-shots.py:155 filters `type == "output"` and prefix | covered |  |
| a1.S25 | **Turbo presets are for plain shots and drafts; with a ControlNet control video (white contour rim) or a reference video (ignored under turbo), render non-turbo** | S:109-110; h3_render.py:41,54-60 | L, G | gv production-shots.py:9,11,15,17 runs the 4-step turbo LoRA with `refVideos` and `control` by default; its own docstring:21-23 says the soft video reference gave smooth motion | **test** (discriminator: his "turbo ignores the reference video" against our round-1 measure; a lead, sibling prompting.md may hold the method) | lead (triage 3) |
| a1.S26 | Never stop a process you did not launch (a worker killed the user's open Blender) | S:111-112 | ops | our shift rules | covered |  |
| a1.S27 | Drafts at 512p turbo, 3 seeds; seeds do not transfer across resolutions (noise drawn per latent shape); prompt, guides, refs and timing do; an audio lock pins dialogue through the frame-0 guide from draft to final | S:113-116 | ops, I | absent | lead (seed non-transfer is model-generic, useful for our draft-then-final idea) |  |
| a1.S28 | Budget: ref 8-step at 1344x768 1.5-10 min per shot; with contention a 5 s shot 5-9 min vs ~3; QA each finished segment while the next renders | S:117,125-127; R:331-334 | ops | gv timing in production-shots docstring | covered |  |
| a1.S29 | After any change of approach, one small representative pass first (motion, dialogue, mixed audio, palette) | S:119-120 | L, K | gv LESSONS:66 | covered |  |
| a1.S30 | Re-roll one shot by changing its seed; the effective seed is in the cache key | S:121 | ops | gv takeSeed | covered |  |
| a1.S31 | **Ref shots open on, or cut mid-shot to, a subject picture that has a background, and dissolve in from it: give non-lead characters sheet crops on white only and pin the first frame to the keyframe on every ref shot (it counts toward the 9-picture limit)** | S:122-124 | C, L / 4 | gv production-shots.py:7-9 refs + guide; comfy-packs.md:36 crop-as-first-frame held 12/13 | converges-with our crop-as-guide rule; detection is Q10 (adopt) | **v**; voice on icfs (triage 5) |
| a1.S32 | After 3 unsuccessful re-rolls, report the issue and repair or restage; never label it approved | S:131 | L, ops | gv: seeds rendered and kept by eye | **adopt** as a stop rule (A3) |  |
| a1.S33 | No narration over on-screen dialogue (plan first) | S:134 | J | absent | test (Q03) |  |
| a1.S34 | **H3 speech in MiniMax's official format: spoken words only inside `<d>[English] ...</d>` ending in punctuation; speaker ids `(S1)`; the voice reference declared as a timbre reference for the subject with a not-copy retention line; voice-over as an off-screen line with the speaker's lips closed. Free-text lines made H3 read prompt text aloud first (the style paragraph, the name, "that is the only speech"); 36-take A/B: old format line at 3.5-4.6 s after babble in 2/3, official 0-0.4 s in 11/12; dialogue goes in the body, never the soundscape field** | S:135-144; R:69-71 | I / 5 | `gv:lib/imaging/video/comfyH3Ref.ts:37` free text `saying: "<line>"`; ar two-voice replica used `<d>[English]` (`jobs.mjs:39`) and closed positive | **adopt** (C1, A1) converges-with JavaDerek A49 and our replica | **v**; held (triage 1, new row) |
| a1.S35 | No spare seconds in a speech take: H3 fills silence with babble or a garbled replay of the voice reference; size the take to the words (0.8 s + words / 2.6) | S:145-146 | I / 5 | H3_FRAMES 124 fixed | adopt (C1) | **v**; held (triage 1) |
| a1.S36 | Clean voice references: a cleaned reference (halves 0.95) gave takes 0.95-0.97 vs 0.84-0.91 for the old clip; H3 copies the reference's spectrum: a clip band-limited to ~3 kHz made every take tinny and EQ barely helped; full-band hiss-free fixed it (0.87 vs 0.82 to the original voice, 10-line A/B) | S:147-155 | I / 5 | our voices are ElevenLabs designs (full band); not measured as H3 refs | lead (check spectrum of our ref slices; cheap) |  |
| a1.S37 | Lists invite inserted babble: a three-item list got an invented extra item on 18 of 18 seeds; one line per item passed first seed; a line failing the same way on every seed is rewritten or split, not re-rolled | S:156-159 | I / 5 | absent | covered by `ar:.../change-the-text-before-the-settings.md`; add the 18/18 case as evidence (currency) |  |
| a1.S38 | Narration engines judged by ear, not by predicted quality: a cleaner engine (PESQ 3.85 vs 2.51, similarity 0.95 vs 0.94) was called "stretched ... no emotion": same words/s (2.09 vs 2.07) but pitch variation 2.4 vs 3.4 semitones; check pace and pitch variation (words/s, pause share, f0 std in semitones) beside any clarity score | S:160-172 | I, L / 5 | absent | **currency** to three-axes-beside-intelligibility (its "blind spot" paragraph lacks an instrument; this gives one) |  |
| a1.S39 | ~10 % of lines needed 12-40 seeds on clone engines; prefer a shorter passing seed over time-stretching | S:170-172 | I | absent | lead |  |
| a1.S40 | Narration takes rendered at 256 px short side when only audio is kept: 11-20 s instead of 3-7 min | S:173-175; R:67-68 | ops, I | absent (our speech takes keep their picture) | lead (useful if we ever take H3 audio only) |  |
| a1.S41 | Babble inside a line cannot be cut: ASR every clip and re-roll under recall/precision 0.9, up to 8 seeds, keep the best, similarity breaks ties | S:179-180 | I / 5 | absent | adopt (A1, A3) | lead (triage 2) |
| a1.S42 | **Gate with a verbatim recogniser: Whisper tidies speech into the expected sentence (passed "no warranting, no warning"); decode with a disfluent prompt so stutters, repeats, fillers and gibberish are written out; pass only with recall >= 0.9, no extra words (precision 0.9 still let 2-word repeats through), no cut-off fragment, first and last scripted words heard, no word holding more than 0.65 s + 0.08 s per letter of voiced audio, < 0.1 s of voiced audio after a pause outside the words** | S:181-190; narrate.py:574-627 | I / 5 | absent | **adopt** (C2, A1) | **v**; lead (triage 2) |
| a1.S43 | **Cut at real pauses; the recogniser only picks which pause: its word edges end long words early, give a final consonant to the next word, start words inside the pause and complete clipped words from context; anchor inside the first/last words (within 6 dB of the span peak) and cut 60 ms into the first silence of >= 120 ms (in-word closures are 40-60 ms); check the cut on the take (end level < -30 dB), because no transcript shows a clipped ending** | S:191-198; narrate.py:518-527,605 | I, J / 5 | absent | **adopt** (C2, A1) | **v**; lead (triage 2) |
| a1.S44 | Align on every spoken token: number tokens split ("50" + ",000") dropped lines into a fallback that cut mid-word; a fallback cut now fails the gate | S:199-201 | I | absent | adopt (C2 detail) |  |
| a1.S45 | With pause-based cuts, give takes ~1 s of headroom: a tight take ended mid-word on slow reads; babble in the spare second sits after a pause and is cut away | S:202-203 | I / 5 | absent | adopt (C1; resolves S35) | **v**; held (triage 1) |
| a1.S46 | Same rules for on-screen trims: ASR-timed in/out cut lines short or kept gibberish; check each trim's level on the vocal stem (mid-sound = wrong) and cut at the deepest dip (10 ms RMS frames) between line and glued babble | S:204-209 | I, K / 5 | absent | adopt (C2) |  |
| a1.S47 | Direct the read: one tone for 70 lines is flat; per-line delivery that follows the story; H3 follows it (solemn 1.2-1.6 words/s vs hype 2.1-2.6, same accuracy); a slow delivery gets a longer take (2.0 instead of 2.6 words/s) | S:211-214; R:75-77 | I / 5 | `gv:comfyH3Ref.ts:37` takes an optional `direction` prefix | covered by `ar:.../spoken-delivery-direction.md`; the words/s figures are a currency example |  |
| a1.S48 | Score model drifts to its training culture's idiom on generic tags; name the tradition and instruments, exclude the drift, render 4 seeds and rank with CLAP against wanted vs unwanted styles | S:217-222 | J | YuE2 out (operator: music only, from-scratch songs stopped 11-07) | not ours (operator decision); the CLAP wanted-vs-unwanted ranking is model-free: lead |  |
| a1.S49 | Sound effects from audio-only H3 takes of the shot's subjects doing the action, 3 auditions, CLAP picks, -20 LUFS, laid un-ducked | S:224-226; R:93-98 | J / 7 | gv sound hunt (lib/sound) | lead (H3 audio-only SFX is new to us; YuE2 rule not involved) |  |
| a1.S50 | Suno cover of a script-shaped skeleton (Audio Influence >= 80 %, instrumental, splice stray sections on bars, re-apply the curve gain) | S:227-238 | J | operator dropped Suno mirroring | not ours (operator decision) |  |
| a1.S51 | Pick takes on cut-in ease: vocal gate (2 of 10 "no vocal" covers failed), lead-in, dropouts, natural ending at segment + 2 s overlap; chroma-DTW drift means nothing on looped or drone material; normalise each kept take to the bed level (-15.5 LUFS) | S:239-243 | J, K / 7 | absent for beds | lead |  |
| a1.S52 | After any score change confirm it reached the export (md5 of a decoded PCM window): a trim cache keyed by name and length replayed an old score | S:244-245 | J, ops | absent | lead (registry silent-defects covers the principle) |  |
| a1.S53 | Picture cuts, sound placement and mixing belong in an editable timeline; a flattened ffmpeg assembly alone is not delivery; keep dialogue, reports, impacts, mechanisms, ambience on separate tracks | S:250-252 | J, K | gv cut.mts is a flattened ffmpeg assembly | not ours (Resolve-centric; our editor is the operator's verdict page + ffmpeg); principle covered by multitrack-timeline-discipline |  |
| a1.S54 | Versioned timelines; record exact source ranges, frame rate, cue positions, trims, gains so an approved cut is reproducible | S:253-254 | ops | gv edit.json scenes | covered |  |
| a1.S55 | Pacing pass before generating replacements: enter near the first useful motion, cut once the beat lands; earlier blocking can supply timing without becoming the video input | S:255-258; R:181-182 (one fight beat 21.167 s -> 6.208 s) | H, K, G / 3 | gv trailer cut in/out per scene | converges-with qingshan KV-46; covered |  |
| a1.S56 | Arrivals through a visible route with consistent scale, cast count, screen direction, accumulated aftermath; an unexplained appearance needs a source repair, not a trim or mute; diagnose source -> viewer -> export | S:259-261 | C, M / 4 | absent as a rule | lead |  |
| a1.S57 | Retime picture only for non-dialogue action; nearest-frame sampling where interpolation invents limbs; no generic speed field | S:262-265 | G, H | gv cut.mts:64 rate 0.5-2 via atempo | covered |  |
| a1.S58 | Place each shortened item before its successor (an append with the old duration overwrites); distinguish source, timeline and audio time bases | S:266-268 | K, ops | gv cut.mts F() frame snapping | covered |  |
| a1.S59 | **H3 invents words before lines as often as after, and speaks short lines with long pauses: out = shortest prefix holding the whole line + 0.5 s (0.7 s for a sung last note); only when words precede it, in = latest start still holding it - 0.25 s; transcribe the already-separated stem** | S:276-279; R:125-126 | I, K / 5 | absent | adopt (C2) | lead (triage 2) |
| a1.S60 | Titles default top right; grab a frame at each and move left where a face is covered | S:280-281 | O | covered | covered |  |
| a1.S61 | Measure the decoded final delivery's loudness/true peak after AAC; encoding can overshoot the limiter ceiling | S:284-287 | J | registry loudness-and-peak-acceptance:39,73 | covered |  |
| a1.S62 | Never reach loudness by turning the timeline up: raising every item to -14 LUFS clipped the 24-bit master 457 of 1010 s, the limiter hid it, the user heard voices go "WAY better" once clean; master stays below -0.5 dBFS; loudness comes from the encode's make-up gain ahead of its limiter; check master clipping whenever a mix sounds harsh or dull, before blaming the voice engine | S:288-292 | J / 7 | trailer cut.mts gains then limits | **adopt** (C6, A7) | spec W4 (triage 4) |
| a1.S63 | Finish with a whole-film consistency sweep, exported-frame inspection and full playback; report what remains broken rather than treat ASR, meters or export success as approval | S:293-295 | L | gv LESSONS:66,75 | covered |  |

#### a1: reference.md

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a1.R01 | Stage order: script -> treatment -> shot list -> greybox blocking -> stills -> H3 per shot -> speech QA -> narration -> editor cut | R:3-12 | M, ops | our board-first stages | covered |  |
| a1.R02 | Cache: a still or shot re-renders only when its prompt, parameters or input images change; the API graph is written beside each render | R:54-56 | ops | gv job JSON beside the take | covered |  |
| a1.R03 | Voice-over generated separately so the narrator stays the same across the film | R:59 | I | dub route | covered |  |
| a1.R04 | Narration lines carry a start in seconds inside the shot and may run into the next; overlaps warned | R:62-63 | J, K | absent | lead |  |
| a1.R05 | H3 narration take: staged narrator on camera, only audio kept, cut at pauses; ready-made clip override | R:64-68 | I | absent | lead |  |
| a1.R06 | Narration cut from word timestamps by a persistent Whisper large-v3 worker (~1.2 s per take), dip-search fallback | R:72-74; S:176-178 | ops, I | absent | adopt with C2 (instrument choice) |  |
| a1.R07 | Delivery is in the cache key: changing it makes a new take; film default delivery | R:75-77 | ops | gv take hash includes prompt (productionAudio.ts:105) | covered |  |
| a1.R08 | Check-clip gate list restated (recall, verbatim no-extras, edge words, stretched words, voiced-after-pause, near-silent cut end) | R:78-83 | I / 5 | absent | adopt (C2) |  |
| a1.R09 | Score text normalisation: digits spelled as words, years as spoken, compounds matched either way | R:83-85 | I | registry normalize-before-you-compare | covered |  |
| a1.R10 | A line may be read in another character's voice (a letter read in its writer's voice) | R:86 | I | n/a | not ours (no case) |  |
| a1.R11 | Tempo change with pitch kept is cached beside the 1.0 clip so it never re-renders a take | R:87-88 | ops | n/a | lead |  |
| a1.R12 | Bed modes: H3 audio with vocals separated out (when voice-over got baked in), none (silent B-roll under music and narration), full (keep prompted effects after a CLAP check) | R:89-92 | J / 7 | trailer-clip keeps H3 native sound (`trailer-clip/SKILL.md:6,37`) | lead ("instruments" bed is a cheap fix for baked-in speech) |  |
| a1.R13 | Generated SFX: audio-only take, trimmed from first sound to duration, -20 LUFS, CLAP audition | R:93-98 | J | absent | lead (S49) |  |
| a1.R14 | Tracks: picture, shot audio, narration, music, SFX, holds, letterbox, titles | R:101-104 | K, J | gv cut.mts one video + one audio | not ours (Resolve) |  |
| a1.R15 | Music defaults: gain -6 dB, a further -9 dB duck under narration and on-screen dialogue, 1 s fade in when entering mid-score, 1.5 s fade out | R:107-113 | J / 7 | gv dub arm d ducked rain bed (our-bugs J) | covered in part; defaults are a lead |  |
| a1.R16 | Hold field: a short stretch of the shot's own render, looped forward and backward and cropped, laid over the whole shot to keep a silent mouth shut; same camera and light so the seam does not show | R:121-124; mouth_hold.py:5-17 (stretch chosen by minimum red-pixel or frame-difference energy inside a head box at 8 fps) | I / 5 | absent | **test** (P2) | lead (triage 6) |
| a1.R17 | out/in fields drop invented words after/before a line; narration start stays relative to the cut shot | R:125-126 | I, K | gv scene in/out | covered (mechanism); rule in S59 |  |
| a1.R18 | Still mode with a linear pan/zoom rendered 2x supersampled | R:129-133 | K | gv music-clip has stills? n/a | not ours |  |
| a1.R19 | Ducking: split the shot audio around each narration line (0.15 s lead, 0.25 s tail, bridge gaps < 0.35 s), 6-frame crossfades | R:134-136; resolve_edit.py:94 | J / 7 | absent | lead |  |
| a1.R20 | Loudness: render master; while sample peak > -0.5 dBFS lower every item 6 dB and re-render (max 3); then encode make-up gain to -16 LUFS ahead of a -2 dBFS limiter at 4x oversampling, fitted on audio-only test encodes until within 0.3 LU; true peak stays under -1 dBTP | R:137-143; resolve_edit.py:56-58,99-100 | J / 7 | gv musicVideoExport.ts:378-397 static gain to -14 capped by -1 dBTP (no limiter); trailer cut.mts:86 sample-peak limiter | covered for music videos; adopt for trailer (A7) | spec W4 (triage 4) |
| a1.R21 | Editor AAC encoder puts a +24 dBFS click in the first 50 ms | R:144 | J | n/a | not ours (Resolve); the habit "inspect the first 50 ms" is covered by edge fades (cut.mts:70) |  |
| a1.R22 | Mono fold of on-screen dialogue: H3 shot audio has a slight stereo spread (L/R correlation ~0.95, side 15-18 dB under mid) heard as phasey; fold speech shots to mono, keep music and SFX stereo | R:148-151; S:161-162 | I, J / 5 | gv cut.mts keeps stereo H3 audio | **test** (CPU, A8): measure our H3 takes' L/R correlation |  |
| a1.R23 | Media imported from content-addressed copies | R:152-153 | ops | n/a | not ours |  |
| a1.R24 | Clone bake-off on one line: similarities 0.96-0.98 across five engines, all transcribed correctly; chosen on naturalness | R:155-158 | I | registry listening-board | covered (close scores do not rank) |  |
| a1.R25 | Editor API limits (no automation curves, no limiter) explain split-piece ducking and limiting at encode | R:165-166 | ops | n/a | not ours |  |
| a1.R26 | Replacement branches: new manifest, recipe list and timeline name; keep originals; same checks on the branch | R:173-176 | ops | registry gate-record-outlives-the-media | covered |  |
| a1.R27 | Native retime with nearest-frame sampling keeps source frames and gives exact integer duration | R:177-182 | G, H | gv atempo/setpts | covered |  |
| a1.R28 | Masked repairs verify unchanged pixels outside the mask; route big repairs to the bigger card, never raise the budget | R:183-185 | D / 8 | absent | lead |  |
| a1.R29 | **Shot-specific mask composites repair a locked shot without regenerating its action: protect moving foreground, remove a stray across its whole visibility interval (not its first frames), refuse existing outputs, record decoded frame counts, copy the original audio packets and verify their hashes; not a tracker, cannot create motion** | R:186-191 | D / 8 | absent (our-bugs D: strays open, masked regional repair wanted) | **lead** (method record for blocker 8; no model involved, CPU composite) |  |
| a1.R30 | Pad a PCM source end with silence to an exact frame boundary rather than trim speech | R:192-194 | I, K | gv cut.mts apad + atrim to frame span (:76) | covered |  |
| a1.R31 | Stream-copy picture from the master into the delivery; loudness meters are evidence, not listening approval | R:195-197 | J | covered | covered |  |
| a1.R32 | Still engines: no refs -> text-to-image; refs -> reference editing; build character and set sheets first, then each keyframe from those sheets | R:203-206 | A / 1 | Codex image_gen with sheet + plate | covered |  |
| a1.R33 | **Keyframes start from the greybox render of the shot as init (denoise 0.85); a set sheet given as a reference instead made every shot copy the sheet's camera (reverse angles came out forward); refs then carry only characters as single-pose sheets** | R:207-210 | F, A / 4 | gv comfy-packs.md:36 (sheet + wide room failed 4/4); our blockout tool Blender (operator 12-10) | converges-with; covered for H3 refs; lead for Codex keyframes (Codex has no init/denoise) | **v**; voice on icfs (triage 5) |
| a1.R34 | Depth-locked keyframes for action: draw from greybox depth with a depth control LoRA, then img2img refine 0.5 from character sheets; init-only kept layout but not poses, aim or props; H3 attaches muzzle flashes to whatever gun it drew | R:211-216 | H, E / 3 | gv depth-capsule control (LESSONS:50) on video, not stills | lead (Flux-family model, retired 11-08; the order "depth first, identity refine second" is model-free) |  |
| a1.R35 | A named-style node exists only for stills; paste the same style prose into the video style | R:217-219 | L, N | absent | lead (S14) |  |
| a1.R36 | Greybox: one camera axis per scene; carry bodies and wreckage into every later shot; write every character's screen side into the treatment | R:229-230 | C, H / 4 | memory film-craft-before-keyframes; previz row 38a2252e9 | covered (prose axis held) |  |
| a1.R37 | Imported rigged models hold props by a grip point; head look through an aim bone | R:231-235 | ops | Blender blockout | not ours (sibling art-animation scope) |  |
| a1.R38 | Textured render as both init and reference gives a geometry-faithful paint-over; for a freer drawn scene drop init, lead with the approved art, and reduce the blocking reference to a small blurred greyscale staging diagram | R:236-239 | L, F | 12-10 blockout comparisons | lead (a third arm for the blockout question; operator rule: compare at the final clip) |  |
| a1.R39 | **Post-impact guides must contain the accumulated blood, damage and debris: a clean closing guide erases effects generated between keys; carry a selected generated aftermath into later shots; widen a framing by expanding the actual aftermath (record frame hash and canvas expansion) rather than chaining ever-cropped previous-shot frames** | R:240-244 | C, H / 4, 3 | absent | lead (action continuity; one voice) |  |
| a1.R40 | Planted characters: actual end-frame handoffs and first/last-frame conditioning | R:244-245 | C / 4 | chained-H3 continuity dropped 11-19 | not ours (operator decision; no new mechanism) |  |
| a1.R41 | Pasted prop composites were rejected in review; drawing the prop with model geometry as a reference worked | R:245-246 | E / 3 | absent | lead |  |
| a1.R42 | Colour drift across a sequence can start before the edit: successive full-frame reference redraws recolour unchanged architecture, then H3 propagates differently coloured endpoints; trace to the source, then correct toward the opening palette while protecting character colours and practical lights | R:247-250 | N | absent | adopt (C3) | lead (triage 7) |
| a1.R43 | Burst effects: droplets flatten into floor splashes | R:253-254 | ops | n/a | not ours |  |
| a1.R44 | Turnaround sheet: one wide image, four views panel by panel with explicit head direction for each profile, a layout paragraph (each view alone, wide gaps, head to toe, relaxed A-pose, weapons hanging down); a creature needs a distinct rear feature or the back view comes out as a second front; a splitter cuts views at one scale and rejects touching or cropped sheets | R:255-261 | A, D / 1 | gv styled sheets; markgill 3-view ref2v (plan theme) | converges-with markgill (plan theme, blocker 1); lead for the rear-feature rule and the splitter's reject |  |
| a1.R45 | Shot fields: duration 5-15 s; fl mode = text/image/first-last interpolation; ref mode = subjects with photos, voices, timestamped guides; first/last become guides automatically; a framing still is a soft layout reference so likeness comes from photos; at most 9 reference images | R:262-270 | A, F | gv production-shots.py:5-17 | covered |  |
| a1.R46 | Consistent voices: pick a clean line from a render's vocal stem, trim and normalise it into the voice file; voice-over needs the mouth stated closed or H3 lip-syncs the narration | R:274-278 | I / 5 | ar two-voice route | covered; tension with JavaDerek A42 (naming the mouth pulls the camera into close-up) noted in C1 |  |
| a1.R47 | Prompt style: timestamped beats `[0s-3s]`, camera language, explicit audio line | R:279-280 | H, F | gv production-shots structured format (round 3) | covered |  |
| a1.R48 | Per-shot style variants replace the film style | R:281 | L | covered | covered |  |
| a1.R49 | Community action/physics LoRAs at 0.3-0.5 under the 4-step turbo gave glitchy distortion and nonsensical combat (shots hitting things behind the shooter) on 2 of 3 shots; the author warns of blur at 4 and 8 steps | R:282-288 | G, H / 2, 3 | gv: no motion LoRA in production | lead (negative result; one voice) |  |
| a1.R50 | **Action that reads came from staging, not LoRAs: an "action" style minus glitch/smear words plus "one continuous camera setup with a clear and consistent sense of space"; pick a keyframe where the gun already points at the target with nothing behind the shooter; never put a muzzle flash in the still (it animates as a tracer going the wrong way): show the aim, not the shot; describe the hit relative to "straight in front of her gun" from a fixed camera** | R:289-295 | H, E / 3 | memory film-craft-before-keyframes (wind-up, contact keyframe); seven-cut fight "no throw is shown" | **test** (P3 proposal is folded into the existing fight replica, see 4b); converges-with JavaDerek shot guide (cause and effect) and qingshan KV-46 | **v**; voice on fpte (triage 5) |
| a1.R51 | Narration voice drift: VibeVoice clones the wrong timbre ~1 take in 10; score every clip, re-roll under ~0.9; ASR the re-roll too | R:296-299 | I / 5 | absent | adopt (A2) |  |
| a1.R52 | **Colour priming: H3 attaches any colour named in the prompt to faces; "emerald only on machines" and even "no green" gave the hero and rescuers green eyes; describe eye colour positively and name the colour of screen glow** | R:300-302 | L, A / 1 | absent | lead; converges-with JavaDerek A41 (prohibition tokens prime) |  |
| a1.R53 | Negation primes: "no glasses" added glasses, "no green" added green; describe what is there | R:303-304 | L, E | our-bugs E: "empty hands, no instrument" **fixed** an invented guitar | lead with a conflict: our own case says a negative fixed a prop; the discriminator is untested (named object vs colour) |  |
| a1.R54 | **Framing and scale lock: H3 pushes into close-ups even when told "static, no push-in", making props and foreground characters look huge; setting the last frame to the same still as the first pins composition, palette and scale for the whole clip; text alone does not hold framing** | R:305-307 | F / 4 | our-bugs F: positive "locked-off tripod" wording already holds drift to 0.01-0.02 px/frame on reference-free takes | lead, **no proof** (holds are solved for us; the open part of F is moves, which a same-still pin forbids) |  |
| a1.R55 | State relative scale in the still prompt; never use a character sheet as a ref for a prop (its close-up scale leaks); background children stopped cloning a prop once the prop's still left their refs | R:308-311 | A, D, E / 1, 8 | absent | lead (the "clones of a prop" case is a look-alike-stray mechanism, blocker 1/8) |  |
| a1.R56 | Black mode: black picture over faint room tone, no GPU, for narration-only beats | R:312-313 | K, J | gv trailer cut.mts true-silence blacks (:52-58) | converges-with (ours uses silence, his room tone); lead: a faint bed avoids a dead-air hole (our-bugs J) |  |
| a1.R57 | Motion-graphic templates drawn frame by frame, no GPU; everything inside the letterbox | R:314-324 | O | covered | covered |  |
| a1.R58 | Anime look: flat cel-shaded reference frames plus framing guides; the "2d colored anime" prompt sentence made no measurable difference in one A/B; a latent-upscale pass (4-step LoRA, 50 % denoise) suggested, untried | R:325-329 | L | memory: still-prompt templates showed no edge (12-10); H3 latent upscaler on disk | covered (converges with our prompt-template verdict); upscale suggestion untried, lead |  |
| a1.R59 | Timing at 20 steps on a 96 GB card: 864x480 5 s ~80 s; 1344x768 9 s 12-13 min; run all stills then all shots to avoid model switches | R:331-335 | ops | gv batches | covered |  |
| a1.R60 | Turbo presets: fl 8-step, fl 8-step 768p (invented glasses in A/B), fl 4-step v1.2 with video/audio shift 6/3 (the audio-fix release), ref 4-step, ref 8-step; A/B 7 s: 8-step 256 s, 4-step 140 s, 4-step at 6 steps 160 s; 4-step matched 8-step on picture and transcript | R:336-346 | L, I | gv production-shots.py:16 shift [6,3], ref 4-step turbo LoRA | covered (converges on shift 6/3) |  |
| a1.R61 | Comfy-Org MCP for interactive single-shot work; batch tools for the repeatable pipeline | R:349-355 | ops | n/a | not ours (no ComfyUI calls on Lynx from agents in this plan) |  |
| a1.R62 | Long-running ComfyUI with other big models loaded -> VBAR failure; /free does not fix it | R:358-360 | ops | n/a | lead (T01) |  |
| a1.R63 | fl shots invent a new voice every time; a recurring speaker needs ref mode with a reference voice; then the first frame guides only frame 0, so camera words matter more | R:361-363 | I, F / 5 | gv: FL2V graph has no audio input (JavaDerek A66 converges) | covered |  |
| a1.R64 | Invented words before/after a line: telling the character "says exactly one line and nothing else" plus "No other speech" usually fixes it | R:364-366 | I / 5 | absent | **superseded inside the source**: SKILL.md:139-141 found that free-text instruction is itself read aloud; record as the older rule, not adopt | superseded inside the source by S34 |

#### a2: b1 / A, B: identity and wardrobe

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.A1 | Likeness comes from 2-3 real photos as the subject's references. The keyframe goes in as a *framing* reference (viewpoint and placement only, a "weak_reference"), not as a frame guide: a guide pins the still's pixels, face included | prompting.md:11-14; t/h3_render.py:31-34, 330-335 | A | PS pins a Codex keyframe as the frame-0 guide (PS:99-103); the keyframe IS our identity source (board-first) | not ours: our keyframes are drawn on-model by Codex. A third reference role worth knowing (lead) |  |
| a2.A2 | With a framing reference, the set and layout must also be written in words, or H3 takes the background from the likeness photos | prompting.md:15-16 | A, F | ML:57: words over a sheet plus a room picture invented a room 4 of 4 | converges (the source of the room must be named) |  |
| a2.A3 | Subjects get character pictures only. A full scene photo, or a tight crop of one, makes H3 cut to it for a second or more (six ref shots in one film; an episode cut to a shelf crop) | prompting.md:66-70 | C, K, D | "a room plate owns the view: give it only to the shot that IS its angle" (PS:22) | converges with PS:22 and QS (room picture owns the view); voice for the held `icfs-shot-reference-subset` | **v**; voice on icfs (triage 5) |
| a2.A4 | Use crops of a sheet, never the whole sheet, as references. Klein duplicates people when a sheet is a reference: use a single-pose reference and sweep seeds +1..+3 | fizgig.md:73; prompting.md:29-30 | D, A | sheet ghost fixed by LoRA 0.6 + er_sde/beta, 0 ghosts in 100 (ML:58); whole sheet still fed | lead. Klein evidence (retired); contests markgill's whole-sheet ref2v use, so the lander weighs it |  |
| a2.A5 | Never use a character sheet as a reference for a prop: its close-up scale leaks; write relative scale in words | prompting.md:27-28 | E | none | lead (Klein-only evidence) |  |
| a2.A6 | Say what stays whose when a character stands near a look-alike prop (a puppet became half potato) | prompting.md:22-24 | A, E | none | lead (Klein) |  |
| a2.A7 | Costume lives in the still prompt, or the identity photo's jacket is copied onto the variant | prompting.md:81-83 | A | outfit sentence (ML:41); `gv:lib/production/draw.ts:44` "her clothes are the ones written above" | covered |  |
| a2.A8 | The subject desc is "who, age, build, hair; *in this film* clothes" | templates/shots.json:13 | A | identity-split-from-state technique | covered |  |
| a2.A9 | Identity follows the supplied sheet, so give it the current design | art-animation.md:58-59 | A | covered by practice | covered |  |
| a2.A10 | Keep an approved starting frame as the palette/medium anchor through every edit. The still style and video style must agree: changing the video style cannot fix a recoloured still | art-animation.md:10-16 | L, N | approved-reference-sheet (visual-style-locking) | covered |  |
| a2.A11 | Keyframe drift gate: set SSIM on the depth-masked background < 0.55, or a cast colour-histogram Hellinger distance > 0.45, flags a keyframe against the shot's first (336×192, depth cut 0.35) | t/consistency_qa.py:5-10, 68-74 | A, N | identity ruler on faces; no palette/set drift number on keyframes | **test** (CPU instrument on our Codex keyframe sets; thresholds tuned on Klein, so recalibrate) |  |
| a2.A12 | A turnaround sheet must split into exactly 4 separate views, reject touching or cropped views, and keep one scale and ground line | t/split_views.py:5-9, 44-54 | A, D | none | lead (3D intake; relevant only if crops replace whole sheets, see A4) |  |
| a2.A13 | Sheets: 3 of 8 needed seed +1..+3 (a detail on side views only, a missing front view); layouts vary, so crop by white gutters and record hand-set boxes | fizgig.md:69-73 | A | Codex sheets | lead (model differs) |  |
| a2.A14 | Multi-character keyframe reference order: the location crop nearest the camera, each character's single-pose crop (back view for a back shot), then props marked "prop design only, ignore its backdrop". 31 of 36 passed first time; failures fixed by seed +1 or by naming the missing element | fizgig.md:74-81 | A, D | Codex takes 3 references; reference-role-map technique | covered (role map); the numbers are currency |  |
| a2.A15 | A still that is meant to show nobody says "Nobody in frame"; every keyframe says "One of each only" | templates/shots.json:23-24 | D | draw.ts "Exactly one woman in the frame" | covered |  |

#### a2: b2 / G, L: motion quality, look

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.G1 | **Depth ControlNet + turbo LoRA draws a flickering white rim along the control silhouette.** Weaker control, backdrop depth, normalised depth and defringing failed; dropping the LoRA (20 steps) removed it (158 → 46 rim px/frame). The code warns on any final with both | art-animation.md:60-62; t/h3_render.py:53-55, 661-664 | L, D | PS runs control with the turbo LoRA by default (PS:113, 116-120); LOG notes darkening, never a rim | **test** (CPU: measure an edge-rim metric on our existing control takes, Halvorn shot 4 and quest pass 1) | **v**; lead (triage 3) |
| a2.G2 | Hands: ask for "natural human hands with five fingers each", and stage hands resting or holding; raised counting hands come out with four fingers | prompting.md:57-59; templates/shots.json:33 | E, L | none in PS prompts | lead (positive phrasing, one voice) |  |
| a2.G3 | A/B any LoRA per shot, never film-wide: action LoRAs broke 2 of 3 shots | prompting.md:36-37 | G, L | Flex 6-step adopted after A/B (memory) | covered (practice) |  |
| a2.G4 | Weapon lifts are fast and purposeful. For drawn animation, use one coherent continuous drawing for hard prop motion, not local animated patches that pop | prompting.md:33-35; art-animation.md:141-143 | G, E, D | none | converges with the b8 rows (patches pop) |  |
| a2.G5 | Write H3 action in the native format: `[Shot 1]` plus timestamped beats, each beat naming the limb, screen direction, contact point and result; camera moves as type + amplitude + speed; a hit gets "a single white impact frame" | art-animation.md:63-67 | H, F | round-3 structured format (PS:25-27) | converges (JavaDerek shotguide, cause and effect); the impact frame is a lead |  |
| a2.G6 | Draft settings: short side 512, the mode's turbo preset, 3 seeds (seed, +1, +2), never written over the final | t/h3_render.py:56-59, 105-107, 653-658 | L | "render seeds and keep the smooth ones" (PS:27) | covered |  |
| a2.G7 | Base sampling: res_multistep, simple, denoise 1, 20 steps without turbo. Turbo presets: fl8, fl8_768, fl4 (sigma shift 6/3), ref4, ref8 | t/h3_render.py:91-99, 187-192, 270-271 | L | same default sampler (PS:121-122); shift 6/3 for 8-step (PS:114) | covered |  |
| a2.G8 | Fizgig still graph: er_sde / beta, 18 steps, denoise 1, 1344×768, 1 MP nearest-exact references | fizgig.md:31-35 | L | er_sde/beta in our sheet-ghost fix (ML:58) | converges on the sampler; Fizgig node not on disk (lead) |  |
| a2.G9 | Plain img2img from a greybox render drifted (guards facing the wrong way, flashes from the wrong end); a depth-locked control keyframe matched it | art-animation.md:40-44 | H, F | Codex paints over the blockout to an outline bar (LOG:389-390) | covered (ours measured) |  |

#### a2: b3 / H, E: action beats and handled objects

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.H1 | **Ref-video blocking works only non-turbo and unpinned:** a 448×256 clay blocking clip as the labelled motion/camera video, separate labelled character and environment pictures, NO guides, NO turbo, at 672×384 and 20 steps (~80 s). H3 then followed the eased dolly (zoom 1.19 vs 1.178), the placement (bbox IoU 0.917) and the gesture timing, with no clay leak. **Turbo ignored the video** (IoU 0, an invented walk-in). **Pinned guides make it jump between keys** | art-animation.md:51-59, 109-112, 125-126; t/h3_render.py:39-43, 181-186, 605-611, 665-668 | H, C, F | PS defaults to turbo even with `refVideos` (PS:113). LOG:14 says turbo 4-step + soft blockout + **a frame-0 keyframe guide** "follows the mannequin's place, facing and rhythm" | **test: GPU proof P1.** It contradicts our turbo result, but ours had a keyframe pin that can carry placement, so the video's own share under turbo is unmeasured | **v**; lead (triage 3) |
| a2.H2 | The ref-video motion map lists only the actors. The set is labelled as design/palette "redrawn from the video's viewpoint ... not a shot to cut to"; the video's untextured surfaces are placeholders | art-animation.md:109-110; t/h3_render.py:315-325, 353-358 | H, C | the quest round-3 prompt named the mannequin as a subject (LOG:82) | part of P1 | lead (triage 3) |
| a2.H3 | Action: stage the aim in the still, not the muzzle flash; fixed camera; the target "straight in front of the gun" | prompting.md:31-32 | H | none in code | **converges:** QS "a start keyframe shows the entry state, never the completion"; adds a voice to the held `fpte-start-frame-before` | **v**; voice on fpte (triage 5) |
| a2.H4 | Every beat states its initial and final pose, occlusion, camera scale and retained aftermath | prompting.md:33-34; art-animation.md:134-138 | H, C | memory film-craft-before-keyframes | covered |  |
| a2.H5 | Cannon beat: one flash, recoil and an immediate hit on the adjacent frame; no second bang or delayed reaction | art-animation.md:136-138 | H, J | seven-cut RESULT: "no silence before contact" | covered (contact keyframe) |  |
| a2.H6 | Two solo studies are not a fight: carry spacing, blade ownership, direction and recovery from the selected out-frame of one exchange into the next | art-animation.md:116-118; models.md:169-173 | H, C | film-craft memory | covered |  |
| a2.H7 | Generated prop-count gate: step through the generated output at full size; still exactly one sword per fighter through occlusions; count physical objects, not trails; a correct source count is not proof of the generated count | art-animation.md:158-159 | E, D | none (E open; QS face count vs cast is the people form) | lead (an object-count gate beside QS's face count) |  |
| a2.H7a | Blade continuity: one coherent blade guard to tip, stable length/curve/edge, plausible foreshortening; no splits, merges, detached tips, rubber bends or teleports. Inspect beyond the contact-sheet sample | art-animation.md:160 | E | none | lead (sword-specific; the object-continuity form is H7) |  |
| a2.H7b | Hand attachment and arm shape: hands stay on their own handle, fingers close plausibly, wrists and elbows move continuously. A 5 mm source grip error is a reach screen only | art-animation.md:161 | E | none | lead (E form of H7) |  |
| a2.H7c | Camera-specific defects: reject visible new weapon/body or hand/hand intersections and floating props; list exemptions with frame and camera; never turn a solo metric into whole-fight clearance | art-animation.md:162 | E, D | none | lead (with H7) |  |
| a2.H8 | Exchange timing gate: the response follows the staged event with no delayed or duplicate contact. Record the source-frame map, fps and trims | art-animation.md:163 | H | seven-cut timing notes | lead |  |
| a2.H9 | A ≈1 fps sheet is navigation only: inspect adjacent frames at each critical event and play the whole sequence | art-animation.md:165-166 | H, D | ML:20, ML:75 (full size, at speed) | covered; a practice voice |  |
| a2.H10 | Gate source blocking and generated video separately. Rig qualification does not transfer to a new camera, retime or take | art-animation.md:151-153, 172 | H | compare-at-the-final-clip memory | covered |  |
| a2.H11 | Matched old/new A/B (same camera, timing, prompt, refs, seed, size, steps), or call it a feasibility study | models.md:189-191; art-animation.md:119-121, 174-178 | process | trial-matrix-design; falsifier memory | covered |  |
| a2.H12 | The user rejected stationary swing drills as worse than the existing blocking: keep the released choreography for rig comparisons | models.md:195-199 | H | blockout tool chosen per memory | practice (no rule) |  |
| a2.H13 | Blocking video: render each shot's actual camera at 24 fps and 448×256; keep every frame and its exact length (124 frames = 124/24 s) | models.md:175-177; art-animation.md:86-87 | H, C | our blockouts at the shot size | part of P1 | lead (triage 3) |
| a2.H14 | Side-view fights: hide the near wall in the greybox, put the camera outside it, one screen direction for the whole fight | art-animation.md:68-69 | C | 180-degree rule in cinematic-language | covered |  |
| a2.H15 | Say the cast count in every keyframe prompt, or the depth map's mannequins become extra people | art-animation.md:49-50; prompting.md:6 | D | draw.ts:44-45 | covered |  |

#### a2: b4 / C, F: seams, camera, continuity across cuts

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.C1 | **Close-up B-roll must not carry the whole-room description.** A room description plus a close-up made fl shots dissolve into the room and back, even with first = last frame. Describe only what the keyframe shows and end on "one continuous shot ... never cuts away" | prompting.md:75-78 | C, F, K | PS:22 (room plate only for its own angle) | **converges:** QS "room authority scales with shot size"; adds the text half of that rule as a voice on the held `icfs-shot-reference-subset` | **v**; voice on icfs (triage 5) |
| a2.C2 | A style names a place and H3 goes there: a "grand opera house" style turned an exterior into a stage interior, so exteriors need their own style variant | prompting.md:79-80 | F, L | style lines in music-clip worlds | lead (a style paragraph must name no location; one incident) | **v**; lead (markgill note triage 3) |
| a2.C3 | A ref shot can open on, or dissolve in from, one of its subject pictures; pin the opening with first_frame plus framing | prompting.md:71-73 | C, K | PS always pins frame 0 (PS:99-103) | covered | **v**; covered by reference-admitted-late |
| a2.C4 | Framing lock in fl mode: last frame = first frame; "text alone never holds framing" | prompting.md:17 | F | a locked-off tripod sentence held drift to 0.01-0.02 px/frame (PS:26; QS) | not ours: our measurement contradicts "never", and a first = last pin freezes motion (G) |  |
| a2.C5 | Scale jumps: keep the camera still and let the subject move | prompting.md:44-45 | F | ML:60 (moves invent rooms; locked holds) | covered |  |
| a2.C6 | Continuity at a cut on one camera: match every bone, IK target and prop at the cut frame, then ease into the motion over ~8-12 frames (hand jumps of 38-78 px). Compare against the cut's real out-frame (`shot_selects`), not the take's last frame | models.md:258-261 | C | chains dropped 11-19; trim offsets (ML:34) | lead (blockout-side; the "compare with the real out-frame" half is model-free) |  |
| a2.C7 | Keep the grip the same across a cut; check blade screen angles across cuts | models.md:228-231 | C, E | none | not ours (rig props) |  |
| a2.C8 | Preserve aftermath across cuts (blood, debris, a dropped helmet); greybox debris "lands and stays" | art-animation.md:134-135; t/greybox.py:33-35 | C | state-parts keyframes (LOG:491) | covered |  |
| a2.C9 | `@prev` chains the previous render's last frame | t/h3_render.py:612-620 | C | dropped 11-19 | not ours (operator decision) |  |
| a2.C10 | Fractional source-frame interpolation raised grip error; integer frames lower it but can repeat or skip frames | models.md:206-209 | C | none | not ours (rig retime) |  |

#### a2: b5 / I: dialogue, lip-sync, voice

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.I1 | **A silent character with an obvious mouth keeps moving its lips during the other's line.** Seeds, prompts, dropping the subject and separate "listening" renders all failed. Fix it in the edit: on that character's side of the frame, overlay a 2 s mouth-shut stretch of the SAME render, looped forward and backward, cropped with a feathered edge (softness 30) at 0.03 beyond a box around the head | prompting.md:46-53; t/mouth_hold.py:1-18, 70-79; t/resolve_edit.py:45-50 | I | two-voice route: listener lips closed (anime two-voice verdict 12-02), but solved for 2 voices only; 3-5 open | **test (CPU proof P2).** Model-free repair for blocker 5, locked-off camera only | lead (triage 6) |
| a2.I2 | Choosing the stretch: lowest (max, mean) over 8 fps windows inside the box, by red-pixel count (felt mouths) or frame-difference (people). Red props in the box fool it, so check by eye on a close-up crop strip of the cut | t/mouth_hold.py:13-18, 42-60; t/sheet.py:9-10 | I | none | part of I1 |  |
| a2.I3 | Give the silent one a closed-mouth reference picture and a silent subject variant ("mouth a flat shut seam"); keep "mouth" out of the global style | prompting.md:53-54, 63; templates/shots.json:4, 15 | I | two-voice keyframes: "both mouths closed and clearly visible" | converges |  |
| a2.I4 | Two characters in frame: one speaks per shot, the other described as silent; name the speaker's position ("the man on the left") | prompting.md:42-47 | I | the two-voice route put both lines in one shot and held (pre-timed track) | covered (ours is stronger) |  |
| a2.I5 | Speech starts at 0 s in ref mode whatever the prompt says. Never tell the speaker to hold still at the start, or the opening words go to another mouth in frame | prompting.md:38-40 | I | our route pre-times onsets at 0.5 s (two-voice plan) | converges with QS 52 (an off-screen speaker lip-syncs whoever is visible); lead for H3-native speech |  |
| a2.I6 | **Short lines in a 5 s shot get padded with invented words.** Say the line is the only speech and silence follows; trim with `out`. Size the take to the line: 1.8 s + words/2.6 (2.0 for a slow read) + 0.5 s per gap, 4-15 s | prompting.md:56-57; t/narrate.py:157-170; templates/shots.json:41-42 | I, J | `gv:lib/imaging/video/comfyH3Ref.ts:58` fixed `H3_FRAMES` | **converges** with QS 54 (line + 0.5-1.0 s; surplus fills with gibberish): two external voices on H3. Content candidate V1 (narrow) | **v**; held (triage 1) |
| a2.I7 | Spoken words go only inside MiniMax's `<d>[English] ...</d>` tags with `(S1)` IDs. A line quoted in free prose gets the prompt text itself spoken aloud as babble | prompting.md:7-9; t/narrate.py:157-159 | I, O | `comfyH3Ref.ts:37` puts the line in quotes in free prose (`saying: "${line}"`) | converges with QS 55; seam S3 (route switched off) | held (triage 1) |
| a2.I8 | Voice references leak their words (H3 spoke the reference's transcript first): build references of ≥ 8 s from several approved lines; trim with `in` | prompting.md:84-86 | I | ElevenLabs lines; no H3 voice references in production | lead (H3-native speech) |  |
| a2.I9 | Emotion: write a verb + delivery outside `<d>`. Laughter went from CLAP 0.59 to 0.96 | prompting.md:89-92 | I | voiceDesign tags for ElevenLabs v3 | lead (H3 speech) |  |
| a2.I10 | Anger builds in layers: face/body acting + the non-verbal beat as its own event, also in the soundscape + a voice reference bound to **timbre and accent only**. Including "pitch" pinned the calm pitch; dropping it gave CLAP angry 0.29 → 0.68, arousal 0.58 → 0.71, similarity 0.97 → 0.93 | prompting.md:93-96 | I | — | converges with QS 51 (voice words re-cast the voice); lead. The source's own code default keeps "pitch" (h3_render.py:363-364) |  |
| a2.I11 | A voice reference caps arousal (0.53-0.57). Two-pass fix: render with no reference, then feed that take as `<Audio 2>` "delivery reference, not its voice" next to the timbre reference: arousal 0.87-0.93 at similarity 0.80-0.83; frantic rather than happy, so listen | prompting.md:97-101 | I | — | lead |  |
| a2.I12 | Shots where nobody speaks: give H3 a music-only soundtrack line. Ambience ("footsteps, traffic, no voices") produced invented, lip-synced speech; a solo fiddle kept mouths shut. Also drop the shot's audio in the cut (`bed: none`) | prompting.md:60-64 | I, J | PS keeps no sound by default (PS:128-129), but the picture can still lip-sync. ML:73: a sung mix opened the mouth 43-49 % | converges with QS 58 (silent units murmur, 13 of ~150); lead |  |
| a2.I13 | ASR hallucinates text on music ("the song is a tribute to ..."): judge a silent mouth by frames, not by the transcript | prompting.md:64-65 | I, J | — | converges with QS 57 (no_speech ≥ 0.5 is not speech evidence); currency |  |
| a2.I14 | Speech QA per shot: vocal stem (MelBand RoFormer), then ASR, then recall AND precision against the script; flag min < 0.7. Precision catches invented babble. Numbers are spelled out and compounds split before comparing | t/speech_qa.py:6-13, 63-88, 142, 158 | I | no ASR gate in gravitone speech code (`productionAudio.ts`, `productionSlateActs.ts`) | covered in the registry (round-trip-intelligibility); absent in gv |  |
| a2.I15 | Speaker similarity: WavLM base-plus-sv x-vector cosine, silence trimmed at 35 dB; same speaker usually > 0.90, a different one < 0.80; multi-speaker stems score lower | t/voice_similarity.py:1-8, 15, 25 | I | no speaker-similarity check in gravitone | covered in the registry (three-axes-beside-intelligibility); **test** in gv (seam S5) | **v**; covered |
| a2.I16 | Preserve a clean source line exactly; no filler; do not replace a clean performance just because a generated take exists | art-animation.md:139-140 | I | — | covered |  |
| a2.I17 | Mono-fold dialogue shots' audio; H3 speech has a slight stereo spread (L/R correlation ~0.95) | t/resolve_edit.py:59-61 | I, J | none | lead (minor) |  |
| a2.I18 | Voice reference build: isolate vocals, split at silences (-35 dB, 0.3 s, spans ≥ 0.8 s), keep spans whose ASR matches a keep-phrase at ≥ 0.6, cap at 20 s, loudnorm to -20 LUFS (TP -2), mono 48 kHz | t/voice_ref.py:7-12, 27-28, 91-93 | I | ElevenLabs designed voices | not ours (we design voices; no cloning from source video) |  |

#### a2: b6 / M: story

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.M1 | Treatment: a logline (who wants what, what stops them, how it ends); beat 1 is "what a first-time viewer must understand" | templates/treatment.md:3, 12-15 | M | beat sheets; QS 67 (who, where and stakes in ~10 s) | covered |  |

#### a2: b7 / K, J: edit and sound

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.J1 | **Never reach loudness by raising timeline gain:** it clipped 457 of 1010 s of one master. Lower every item 6 dB and re-render while the master's sample peak is above -0.5 dBFS; stop after 3 renders rather than deliver a clipped master | t/resolve_edit.py:55-58, 98-100, 644-654; commit `7bdc063` | J | `gv:pipeline/trailer/cut.mts:76` per-scene gain, then `alimiter=limit=0.89` at 48 kHz (:86). No LUFS target, no peak check after AAC. My measure: 2 of 4 of our cuts are above -1 dBTP | covered in the registry (loudness-and-peak-acceptance: true peak on the delivered encoded file); **currency + seam S4** | spec W4 (triage 4) |
| a2.J2 | Make-up gain toward the target ahead of a limiter oversampled at 192 kHz with a -2 dBFS ceiling; lower the ceiling while true peak after AAC is above -1 dBTP (at -14 LUFS a 48 kHz limiter left -0.4 dBTP after AAC); up to 8 audio-only test encodes until within 0.3 LU; warn above 0.5 LU | t/resolve_edit.py:97-98, 575-590, 660-674 | J | as J1 | as J1 | spec W4 (triage 4) |
| a2.J3 | Programme loudness -16 LUFS by default; x264 CRF 16 delivery (the template says 23) | templates/shots.json:10-11; t/resolve_edit.py:57, 575 | J | -14 LUFS teaser mix (ledger J) | covered (target is a choice) |  |
| a2.J4 | Ducking on the timeline, not baked: bed -14 dB under narration, 0.15 s lead, 0.25 s release, gaps bridged under 0.35 s, 6-frame ramps; music -6 dB with an extra -9 dB under narration AND on-screen dialogue; narration +4 dB over the bed; clips normalised to -20 LUFS | t/resolve_edit.py:24-27, 53-55, 94-97, 401, 479-489 | J | dub arm d: a ducked rain bed; cut.mts per-scene gain | lead (numbers as currency for video-assembly multitrack) |  |
| a2.J5 | Audio cuts: a 10 ms fade-in and **60 ms fade-out**; 10 ms clicked when an end cut fell inside a held sound after the last word | t/narrate.py:396-401 | J | cut.mts fades at least 8 ms at each edge (:72-76) | **test (CPU, seam S4b)** |  |
| a2.J6 | Narration timing report: a line overlaps the next (< 0.2 s gap), runs > 2.5 s into the next shot, or overlaps on-screen speech by > 0.15 s (taken from vocal stems) | t/narrate.py:43-44, 828-845 | J, K | ledger J: "voice groups sliding seconds early" | **test** (seam S4c, cut.mts `--dry`) |  |
| a2.J7 | "at" means the first word lands there: loudnorm first (whispers fall below any fixed gate), then trim leading/trailing silence | t/narrate.py:381-390 | J, K | — | lead |  |
| a2.J8 | Narration take gate: recall ≥ 0.9 (better of verbatim and plain decodes); no extra words in a **verbatim-prompted** Whisper decode; both edge words heard (similarity ≥ 0.8); take level ≤ -30 dB just inside the cut end; < 0.1 s of voiced audio outside words; no word holding more than 0.65 s + 0.08 s per letter of voiced audio | t/narrate.py:572-629 | I, J | no ASR gate in gv speech code | covered in part (round-trip-intelligibility); the verbatim decode is new (V3) | lead (triage 2) |
| a2.J9 | Cut a take at real pauses: ≥ 0.12 s below -38 dB re peak. Stop closures inside a word are 40-60 ms. Fallback cut candidates are envelope dips ≥ 6 dB under the median speech level, 0.12 s apart | t/narrate.py:405-408, 518-540 | J | — | lead |  |
| a2.V3src | Whisper copies its prompt's style: a disfluent prompt ("Um, uh, I-I mean, the, the thing") makes it keep stutters, repeats and fillers; without it, three measured flubs read as clean lines; small.en tidied a flub | t/asr_words.py:1-11, 21-25, 47-49 | I, J | no ASR gate in gv speech | **content V3** (vendor corroboration below) | **v**; lead (triage 2) |
| a2.J10 | Score hit report: a hit is t ≥ 20 s with momentary loudness ≥ 6 LU over the previous 20 s median; onsets < 2 s apart merge; the cut aligns a title card with one | t/music.py:16-17, 38, 81-100 | K | spectrogram terrain, analyzer-driven cuts (ledger K) | lead (YuE2 scoring is out; the analysis is model-free) |  |
| a2.J11 | A vocal stem under -50 LUFS is separator residue: ASR on it invents whole sentences, so check level before reading text; "clean" = ≤ 3 words heard | t/music.py:132-145 | J | — | converges with I13 and QS 57; currency |  |
| a2.J12 | **SFX from H3 itself:** a small-picture (448×256) ref-mode take of the shot's own subjects doing the action, with the sound as the only audio ("No speech, no voices, no music"); decode audio only (~15 s a take on his card). Leading silence removed, cut to length, 0.3 s fade, -20 LUFS (TP -1.5); audition seeds 1..N, CLAP cosine to the label, ranked last when softmax < 0.5 | t/sfx.py:1-18, 35, 60-70, 96-112 | J | ElevenLabs sound (`gv:lib/music/elevenlabs.ts`); per-scene sound design "still manual" (ledger J) | lead; GPU proof only if a sound-design row asks (P3) |  |
| a2.J13 | Audio-only H3 takes at a small picture (only the audio is kept, the audio latent is unchanged) | t/narrate.py:188-200 | J | — | lead (cost trick, if we use H3 audio) |  |
| a2.J14 | A picture-free beat is black frames with faint brown-noise room tone (amplitude 0.01) | t/h3_render.py:698-711 | J | trailer cut: black is true silence (cut.mts:1) | not ours (opposite choice on record) |  |
| a2.J15 | Sound direction from the cel short: real recorded gun discharges, a heavier distinct cannon; a door gets a grounded mechanical slide or latch, never a sci-fi whoosh | art-animation.md:144-147 | J | — | lead (taste) |  |
| a2.K1 | Zoom punch-in (×1.25) on a render as extra coverage; holds inherit the zoom | t/resolve_edit.py:37, 50; templates/shots.json:36 | K | finishing pushes (LOG:29) | covered |  |
| a2.K2 | `in`/`out` trims drop words H3 invented before or after a line | t/resolve_edit.py:41-44 | K, I | in/out in edit.json | covered |  |
| a2.K3 | Every run adds a new timeline, earlier cuts kept; media imported from content-addressed copies, because Resolve ignores files rewritten in place | t/resolve_edit.py:8-10, 63-65 | process | no Resolve | not ours |  |

#### a2: b8 / D: ghosts, strays, repair

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.D1 | Local repair: keep the approved image untouched; paint the defect red on a separate copy, paired with an unmarked identity/detail reference. Red paint tells the model where; it is not a mask | fizgig.md:13-15 | D, E | none | lead (Fizgig not on disk) |  |
| a2.D2 | "fully_preserved" and "repair only" are conditioning words, not guarantees: an empty latent at denoise 1 resynthesises the whole frame; img2img does not freeze pixels either | fizgig.md:63-65 | D | ledger blocker 8 wants masked repair | converges (partial-regeneration-seams); practice voice |  |
| a2.D3 | Exact preservation: register the candidate to the source, composite only a reviewed mask, verify the pixels outside it (feather included), inspect the seam at full size. Registration that warps anatomy (shifted wrist, moved arm) rejects the candidate | fizgig.md:85-92 | D, E | none | covered (partial-regeneration-seams) |  |
| a2.D4 | **A corrected guide is not corrected footage:** regenerate the video or use a proven tracked multi-frame repair; never loop a still patch over motion. A rendered cannon overlay and a generated arm patch "looked stylistically wrong and popped in" (user-rejected) | fizgig.md:96-97; art-animation.md:141-143 | D, E | blocker 8 seeks masked regional re-generation | **converges** as a counter-voice: local patches pop; one voice with user verdicts. Lead for the b8 lander |  |
| a2.D5 | Fizgig trials: weapon geometry from a model reference transferred; 3 of 3 hand trials rejected (redesign, shifted registration, whole-arm movement) | fizgig.md:101-106 | E | E open | practice (hands are not repaired by still edits) |  |
| a2.D6 | Never take an echoed input (the LoadVideo preview) for the generated output: select by output type and node; a regression test guards it. An earlier failed A/B came from a review row that was the animatic input: label review rows | t/h3_render.py:490-496, 684-686; t/test_h3_render.py:1-40; art-animation.md:56-57; t/gpu_queue.py:27-29 | process | PS:154-156 filters by output type and prefix | covered |  |
| a2.D7 | Monitor/screen scenes flashed to an invented webcam face even when pinned: put screens in motion graphics and keep the person shot away from the monitor setup | prompting.md:72-74; t/motion_graphic.py:1-6 | D, O | text and HUD in the edit layer (memory) | covered |  |
| a2.D8 | Colour and negation priming: any colour or object named gets attached to something. "Clear desk" gave a glass desk; "webcam framing" put a webcam in shot. Describe positively | prompting.md:18-21 | D, E | negative-prompting (the absent channel means positive phrasing) | covered; the examples are currency |  |

#### a2: Process, rigs, operations (grouped; mostly not ours)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| a2.P1 | Qualify a rigged model before any shot: pose repair cost ~15 agent-hours against ~4.3 for five finished shots (3-4×) | models.md:3-11 | process, H | Halvorn: 15 blockout rounds, mostly on animation mechanics (`.ai/shift/runs/previz-blocking-to-camera/Sl2n1j7w6xI.md:46`) | **converges** (practice): blockout cost goes to rig mechanics. Informs the blockout-tool choice; no rule to land |  |
| a2.P2 | Weights: at most 4 influences per vertex; prune under ~0.05; no non-bone deform groups; smooth shoulder/hip/elbow. Stray tiny weights made most torso folds | models.md:13-19 | not ours | mannequins/capsules | not ours (no rigged hero models in production) |  |
| a2.P3 | Dual-quaternion deform made it worse (2,033 events). Without twist bones a 55° one-frame pronation pop (52 px) needed a 30-frame ramp | models.md:20-26 | not ours | — | not ours |  |
| a2.P4 | Loose islands and rest-pose intersections listed before any gate; props as separate objects (22,300 faces reclassified); costume bulk 1,200-4,400 crossings; ROM test of ~30 poses | models.md:27-39 | not ours | — | not ours |  |
| a2.P5 | Rewrap onto a donor rig: one JSON profile per character, region-gated garment weights (an elbow moved hips 158 mm), a clearance envelope solved by minimal shoulder rotation | models.md:41-60 | not ours | — | not ours |  |
| a2.P6 | Completion markers (`QUALIFICATION_COMPLETE`, `SWING_COMPLETE`) are not approvals; `crossed_elbow_frames=0` is not a crossed-arms test | models.md:58-60, 84-85, 159-165 | process | unmeasured-is-not-pass law | covered |  |
| a2.P7 | Keep each asset and its evidence together per character; write rebuilds to new directories; never substitute older shared outputs | models.md:62-81 | process | gate-record-outlives-the-media | covered |  |
| a2.P8 | Image-to-3D of a thin prop: a three-quarter view with the guard face legible; an exact side view gave two fused blades. Orbit before export; reject fused pairs even if called one mesh; one export had five loose fragments and ~129-unit scale | models.md:98-117 | E (assets) | TRELLIS for weapons (memory) | lead → game-production image-to-3d-input-gating (cross-domain) |  |
| a2.P9 | Swing solver: length 0.52 × height, elbow swivel ±60°, Gaussian smoothing σ 1.5 frames, sori threshold 0.004 of blade length; clear = grip error ≤ 5 mm; 14/160 and 32/160 clear frames | models.md:119-165 | not ours | — | not ours |  |
| a2.P10 | Grip library per prop, not per shot (a frozen per-shot grasp forced 36-65° wrist bends; a 25° roll plus 5 mm slide fixed all); floor marks slightly above the floor | models.md:222-233 | not ours | — | not ours |  |
| a2.P11 | Gate what the camera sees: hard gates at 0 (prop vs actor, hand vs hand, hand vs held prop, floor); self-crossings exempt if authored, hidden by ray-cast, or a fold ≤ ~4 px span and ≤ 2.5 px deep. Visibility-first would have saved hours per shot | models.md:235-254 | H, E (blockout) | Halvorn blockout QA | lead (model-free blockout rule) |  |
| a2.P12 | Rebuild loop triangles from the evaluated mesh at every pose; report any-weight and > 0.001 mask counts | models.md:249-252 | not ours | — | not ours |  |
| a2.P13 | Readable art beyond zero crossings: bound clavicles ~15-25°; a face-occlusion check on held poses; scan prop positions for per-frame teleports (a drone jumped 1.3 m); hidden props by ray-cast, not frustum | models.md:262-269 | H, E | — | lead (teleport scan for blockouts) |  |
| a2.P14 | Blender ops: at most 16 CPU Blender processes, `-t 1`, low priority (53 processes starved the desktop); never stop the user's GUI Blender; GPU and CPU pixels differ, so re-baseline pixel hashes; 8 shards ran 4.1× faster | art-animation.md:28-36; models.md:271-277; t/blender_shard.py:1-30 | ops | Blender GPU allowed in shifts (memory) | lead (ops) |  |
| a2.P15 | Aux card VRAM budget 0.60, free above 0.50; leases with kill-on-close | t/gpu_queue.py:11-15, 36-45 | ops | single box | not ours |  |
| a2.P16 | Default seed = film seed + crc32(shot id) mod 100,000, so reordering never re-rolls. A shot re-renders only when its effective spec digest changes; edit-only fields are excluded from the digest | t/h3_render.py:51-52, 513-514, 673-687 | process | PS seed default 7700 for every shot (PS:123), and PS skips any shot whose file exists, whatever changed in the job (PS:35, 166) | lead (ops: a changed job keeps its stale take silently) |  |
| a2.P17 | Up to 9 reference images per shot; `ref_image_size: match`; frames on the 17k+5 grid; 124-362 frames (5-15 s) | t/h3_render.py:111-114, 253, 346-347; t/narrate.py:135 | — | generated-shot-sourcing application | covered |  |
| a2.P18 | `audio_lock`: the guide audio goes in at frame 0 through AddGuide, so dialogue timing matches between draft and final | t/h3_render.py:61-62, 234-267 | I, K | PS:107-112 (the track slice anchored at frame 0) | covered; converges with markgill's pinned vocal |  |
| a2.P19 | Draft ref-video shots non-turbo at 672×384, 20 steps | t/h3_render.py:59, 106, 199 | H | — | part of P1 | lead (triage 3) |
| a2.P20 | Call ComfyUI `server_info` first; missing packs are prerequisites; never silently substitute an editing method; log differences (an fp16 VAE replaced int8) | fizgig.md:20-37 | process | gap-and-refusal-honesty | covered |  |
| a2.P21 | Inspect one representative candidate at full resolution before sweeping seeds or repairing a sequence | fizgig.md:41 | process | verify-cheapest-artifact-first | covered |  |
| a2.P22 | Requirements: developed on a 96 GB card; H3 at 1344×768 needs a lot of memory; Krea-2/Klein for stills; YuE2 instrumental LoRAs are non-commercial | README.md:48-69 | — | Flux retired 11-08; YuE2 music only | not ours (context) |  |
| a2.P23 | Kenburns stills rendered at 2× and reduced (the Resolve API has no keyframes) | t/h3_render.py:46-50, 443-469 | — | — | not ours |  |
| a2.P24 | Keyframe engines: Krea-2 8 steps cfg 1 euler; Klein 4 steps, img2img denoise 0.85; depth control Krea-2 LoRA strength 1.0 → Klein refine 0.5; Z-Image Fun ControlNet 0.9 | t/keyframes.py:12-28, 45-59, 79, 97, 156, 210 | — | Codex image_gen | not ours (retired 11-08) |  |
| a2.P25 | The guide retention line hard-codes "flat cel-shaded colours and linework" into every keyframe binding: one project's style leaked into generic code | t/h3_render.py:344-345 | L | — | lead (an incident class: style words in shared code) |  |
| a2.P26 | Greybox mannequin: poses, aim points, one-frame muzzle flash, gore/debris that lands and stays, a depth video (near = white) per shot | t/greybox.py:1-37 | H | Blender blocking (LOG:8) | covered |  |
