---
source: "youtube:vqHfolHIlEk"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=vqHfolHIlEk
title: "How I Made an AI Short Film with Consistent Characters, Singing, and Emotion"
author: "AI Video School"
words: 1501
extracted: 32
accepted: 0
declined: 0
leads: 4
already_covered: 18
untriaged: 0
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 1
run_id: dialogue-acting-lipsync
siblings: 1
rescan_when: "the operator wants sung shots with backing vocals or ad-libs on our stack, so the stem-against-mix comparison has a production to run in; or a second voice reports timed focus moves inside a dialogue two-shot; or 8 weeks elapse (2027-02-06)"
---

# AI Video School, The Album, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `dialogue-acting-lipsync` (two videos, two voices: this one and Tao Prompts, note
`2026-12-11-tao-prompts-talking-ai-characters`). **Same channel and voice as Discarded Companion and Jetty Tsunami**
(cluster `identity-continuity-finished-shorts`), so the three notes count once and agree with each other for nothing.
A first-party walk through a finished late-2025 short on hosted tools: a song made first, characters from structured
prompts, a sung performance lip-synced from the song's isolated vocal stem, and a dialogue sequence held inside one
frame. Expected yield: low; the cluster attached it for the vocal-stem route only.

**Outcome.** Nothing lands. The vocal-stem route is practice, not a measurement: the maker used the stem and did not
compare it with the mix, so it adds no comparative evidence to the direction `music-video-production` already holds
("a direction, not a rule"). It is held there, with gravitone spec V1. It says nothing about casting 3-5 voices or
fitting a voice to a face. The in-frame dialogue staging (focus moved to the speaker on timestamps) is new to the corpus
and stays a lead on one voice.

## Verification of the miner's report

- **Transcript re-read whole by the lander** (1501 words). Rows checked: c01, c02, c04, c05, c06, c07, c08, c10, c11,
  c13, c14, c16, c17, c19, c20, c21, c22, c23, c24, c25, c26, c27 (22 of 28 transcript rows, 79 %). Corrections:
  - **c25:** the translation check did not catch a confirmed error. The maker says he does not know whether the line
    is really "that's an old floor", "but if he is" the check saved him ([00:08:55]-[00:09:15]). One practice instance
    of an independent check flagging a doubtful line, nothing more.
  - **c27:** the transcript does not say the outtake lyric was sung unprompted by a native-audio model; the lines sit
    in the outtakes without attribution. **Unverified.**
  - **c17, c18:** removing a figure from a kept frame to make the start anchor of an entrance is the same voice's
    Discarded Companion c04, judged covered by `generated-shot-sourcing` (rung 3) earlier tonight. Covered here too,
    not a lead.
- **Corpus:** `music-video-production` "Sync is a claim the audience can check" re-read: the stem-against-mix question
  is open there, with one practitioner, the singing-face literature and one render of ours.
- **Gravitone at `19c89737`, re-read:** `pipeline/production-shots.py:10,15` (`refAudios` and `audio` are "the
  track's slice", the mix), `pipeline/yue2/_post_dsp.py:132` (`vocal_stem`, the RoFormer stem, cached) and `:155`
  (`vocal_onset`), `lib/imaging/video/comfyH3Ref.ts:37` (one speaker per take). As the miner said.
- **Not re-opened:** the IM8 write-up (c29-c32, the miner's fetch: **unverified by the lander**), gravitone
  `music-clip/LESSONS.md:57,62,65,73` (cited from the miner and the sibling notes; **unverified** here).

## Catalogue

Defect classes from `.ai/shift/runs/discovery-1211/our-bugs.md`. `gv:` = gravitone at `19c89737`. Our words.

| id | Rule or incident | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| c01 | Where the song is the subject, make the song first; picture follows | 00:47-00:57 | K | music clips analyse the track first | covered |
| c02 | Simple lyrics with words a foreign audience knows | 00:57-01:30 | M | from-scratch song generation stopped 11-07 | not ours |
| c03 | Machine-translate the lyrics before the music model | 01:23 | - | - | not ours |
| c04 | His and hers versions by covering the song with the vocalist changed | 01:40-02:03 | I | no cover feature in our route | not ours |
| c05 | Drive a sung lip-sync from the singer's isolated vocal stem | 02:03-02:39, 05:45-05:57 | I | gv `production-shots.py:10,15` slices the mix; stem separator exists (`_post_dsp.py:132`) unwired | **held** (row 1), spec V1 |
| c06 | Edit with the full vocal-and-music track, never the conditioning stem | 06:00-06:10 | J | `music-video-production`: the master is delivered untouched | covered |
| c07 | Sung and spoken shots start from a grab of an already-kept shot | 05:34-05:45 | A, L | start from a kept take's frame (music-clip lessons) | covered |
| c08 | Several sync engines tried on one start frame; one kept | 06:10-06:36 | I | our route is fixed | not ours (vendors, no measure) |
| c09 | A chatbot writes structured prompts for the video model | 02:39-04:40 | A | prompt templates had no edge (operator, 12-10) | not ours |
| c10 | Fix the character description, rebuild it from screenshots of a kept take, reuse it | 03:04-03:56 | A | identity carried by pictures | covered |
| c11 | The description drifted over four weeks | 03:04-03:20 | A | drift across takes known | covered (practice) |
| c12 | Cut a rendered scene the story does not need | 03:56-04:08 | M | beat sheets | covered |
| c13 | A staging the model would not draw (cashier across the counter) was dropped | 04:08-04:15 | E, H | plan what the model is good at | covered |
| c14 | A character's day as short independent action shots | 03:29-04:22 | C | independent shots, hard cuts | covered |
| c15 | A wardrobe detail blocked by the vendor's filter | 04:55-05:05 | - | local models | not ours |
| c16 | Close-up continuity with a wide: name the background geometry across the frame and an anchor prop | 05:05-05:25 | A, C | closer framings cropped from a kept wide | covered (ours by pixels) |
| c17 | Edit the entering figure out of the end frame to make the start frame, then animate start to end | 06:52-07:15 | C | same voice's Discarded Companion c04; `generated-shot-sourcing` rung 3 | covered |
| c18 | Turn the figure by image edit for a walk-away start frame | 08:19-08:30 | C | as c17 | covered |
| c19 | A held listening reaction: one frame as both start and end, prompt only the reaction | 07:15-07:40 | H, C | shared boundary keyframes (operator rule); no same-frame reaction recipe in the corpus | lead (row 3) |
| c20 | The same frame starts the next 10 s dialogue clip | 07:26-07:40 | C | a shared keyframe at a hard cut | covered (chained continuity dropped 11-19; this is a cut, not a chain) |
| c21 | Prefer dialogue where the camera does not cut but things change in frame | 07:40-07:53 | I, K | per-speaker takes (`comfyH3Ref.ts:37`) | lead (row 2) |
| c22 | Timestamp the lines and a rack focus so focus sits on whoever speaks | 07:53-08:19 | I, F | absent (corpus and gravitone) | lead (row 2) |
| c23 | Cut to the listener's reaction, then back | 08:19 | H | shot-reverse-shot | covered |
| c24 | Write lines in English and ask the model to speak another language | 08:35-08:55 | I | we send exact text | not ours |
| c25 | Check a foreign line with another model's translation; it flagged a doubtful line | 08:55-09:15 | I | `round-trip-intelligibility` | covered (corrected, above) |
| c26 | A 10 s clip holds a two-person exchange | 07:40 | I | H3 clip lengths | not ours |
| c27 | Outtake: an unprompted famous lyric | 10:11-10:38 | J | generator audio never ships | covered; attribution unverified |
| c28 | Outtakes show cheap discards | 09:40-10:38 | L | take economics | covered |
| c29 | IM8 (PJ Ace): no on-camera lines; one cloned line over picture | IM8 page (unverified) | I, L | `form-follows-what-the-track-gives` (music only) | lead (row 4) |
| c30 | IM8: script, treatment, shot list with a reference per shot, keyframes, then animation | IM8 page (unverified) | M | board-first (11-20) | covered |
| c31 | IM8: a digital twin from one real photo | IM8 page (unverified) | A | designed casts | not ours |
| c32 | IM8: the opening shot decides the video | IM8 page (unverified) | K | hook rules | covered |

Totals: 32 rows. Held 1 (c05), leads 4 (c19, c21, c22, c29), covered 18, not ours 9.

Practice: The Album is a published film made with c05-c07, c16, c17, c19, c20, c22, c23 and c25. Practice evidence,
never a second voice.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | Sung shots are conditioned on the singer's isolated stem; the edit uses the mix | partial | 1 (adds a practitioner to an open direction) / 2 (prose; the maker made no comparison, so no convergence on the comparative claim) / 1 = **-1** | **held** in `music-video-production`'s direction; spec V1. The miner's +2 currency is struck: a currency row says the world moved under a published claim, and nothing moved |
| 2 | Dialogue two-shot with focus moved to the speaker on timestamps, instead of cutting between singles | thin | 2/2/2 = 0 | lead; the same voice's Discarded Companion fell back to a close-up when a two-shot made both talk |
| 3 | Same frame as start and end for a held listening reaction | thin | 1/1/1 = 0 | lead |
| 4 | Keep lines off camera when sync cannot be trusted (IM8) | thin | 1/1/1 = 0 | lead; our two-speaker route now holds sync, so the trigger is rarer |
| 5 | Derive an anchor by editing the kept frame | - | - | covered (same voice's c04, earlier tonight) |

auto=0/5/0, fp=0 (the miner admitted nothing at +3; its one currency row is re-shaped, not a false accept).

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blocker 5 (I): V1, stem slice for sung shots (row 1).** `gv:pipeline/production-shots.py:10,15` takes the shot's
slice of the mix as `refAudios`/`audio`. Smallest change: a job field `"audioFrom": "vocal-stem"` that cuts the
shot's slice from `pipeline/yue2/_post_dsp.py:132` `vocal_stem(track)` instead of the mix, keeping the head lead the
music-clip lessons set; unsung shots keep their low-passed mix. Measure in a real music clip, not a fixture: the
mouth-open fraction on frames where the stem is silent inside a sung close-up (instrumental bars, a second voice's
ad-lib), and the offset between `vocal_onset` (`:155`) and the first mouth opening, stem against mix, two seeds;
judged by the operator in the cut at speed. Priority low: our sung choruses already read as synced, so the gain is at
intros and ad-libs. No GPU row filed: the source shows no failure to compare against, and the direction already holds
one render of ours; it runs when a production with backing vocals or ad-libs wants sung shots.

**Blocker 5 (I), coverage: none to build.** Row 2 would sit at `gv:lib/imaging/video/comfyH3Ref.ts:37`
(`speakingPrompt`, one speaker per take); no change until a second voice.

## Leads (return conditions)

- Row 2 (timed focus to the speaker): a second voice, or a three-speaker scene where singles cut too often.
- Row 3 (same-frame held reaction): a production with a listening beat between two dialogue clips.
- Row 4 (lines off camera): when a production's sync fails on a face it cannot cut away from.

## Not read

The film itself and the on-screen prompts (structured character prompts at 04:22, the music style at 01:40, the
focus prompt at 07:53: none in the captions), so the timestamp format and tries behind row 2 are unknown.
