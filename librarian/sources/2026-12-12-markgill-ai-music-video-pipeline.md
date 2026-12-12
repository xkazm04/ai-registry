---
source: "github:markgill47-lab/ai-music-video-pipeline @ 021d15a"
kind: first-party-practitioner-account
url: https://github.com/markgill47-lab/ai-music-video-pipeline
title: "ai-music-video-pipeline: deep sweep of FINDINGS, README, CLAUDE.md, PIPELINE, the three projects' shot lists and scripts, and tools"
author: "markgill47-lab"
licence: CC0-1.0
words: 22104
extracted: 242
accepted: 0
declined: 0
leads: 13
already_covered: 4
untriaged: 0
currency: 3
dispatched: 0
applied: 1
shipped: 0
held: 2
fetches: 0
run_id: local-h3-pipelines-markgill-michaelweber
siblings: 2
rescan_when: "the repository publishes a third release asset, an A/B of ref_image_size match against max, or a stem-versus-mix lip-sync measurement; arm A2 of shift-replica-jdmv-unlatched-storms-method gets its verdict; or 8 weeks elapse (2027-02-06)"
---

# ai-music-video-pipeline, deep sweep, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `local-h3-pipelines-markgill-michaelweber`: two scoped rows over one repository
at `021d15a` (CC0), so **one voice**; the cluster's other repository has its own note,
[2026-12-12-michaelweber-short-film-pipeline-skill](2026-12-12-michaelweber-short-film-pipeline-skill.md). No earlier
note exists for this one. It is the stack nearest ours: local H3 first-frame and reference modes in ComfyUI on one
card, with two finished four-minute music videos published as release assets (`v1.0`, 2026-09-29; `not-my-pig-v1.0`,
2026-10-04; the miner checked both exist, nobody watched or downloaded them) and a third, no-singer cut finished per
its own shot list and kept local. Those are practice evidence for its rules, never a second voice.

Two miner seats read FINDINGS.md, README.md and CLAUDE.md (1,257 lines, every line), and PIPELINE.md, the skill
summary, all of `tools/` and the three projects' shot lists, queues, edit and prompt generators. They wrote 242
catalogue rows, merged below.

**Outcome.** Nothing new reaches +3 in the corpus. What lands is a **third voice on tonight's landed paragraph** in
`music-video-production` (a non-singing face is quieted in the audio's spectrum): this pipeline hands every shot
where nobody sings the instrumental stem, in all three of its cuts, after watching a full mix make three faces mouth
one line in unison and a frozen-speech rewrite change nothing. It is appended under the paragraph and changes no
rule. Arm A2 of the held Unlatched replica gains a separated-vocal leg so the stem and the low-pass are read side
by side. Two voices go onto held replicas: frames without the lead start from the empty plate, and a lineup sheet
played as a shot (both on `shift-replica-icfs-shot-reference-subset`). Nine gravitone builder specs and 13 leads.

**Changed from the miners, and why.**

1. *Audio per face (findings C1, +4 proposed; pipeline K1, +3) is a voice, not a new landing.* JavaDerek's lander
   landed the non-singing rule three hours earlier with our own lab's measurement. The miners' drafts would have
   rewritten that paragraph; the stem is the same rule reached by separation, and this source has no count of its
   own, so it is appended as practice and an observation.
2. *Empty-plate rule (pipeline K2, +3) is +1.* Practice in one shipped video is not a second voice. No other source
   states the derivation rule, but the held shot-reference replica tests its mechanism (a reference asserts what it
   shows), so it joins that row as a voice.
3. *No character rule in the style line (pipeline K3, +3) is +2.* A second voice exists (michaelweber: a style that
   names a place sends exteriors indoors), but `style-block-restated-every-call` already scopes per-shot overrides;
   only the one-character case is new, a boundary.
4. *Reference played as a shot (findings C3, +3) is +2.* `reference-admitted-late` already says a reference-conditioned
   clip opens on the reference. The new parts, a frame pinned at 0 and people carried in pinned frames rather than a
   lineup sheet, are a boundary with three voices (this one, michaelweber, qingshan).
5. *`ref_image_size` max (findings F06, C5) stays a lead.* The source ran `max` on the base model at 20 steps; its
   own builder comments that the 4-step reference turbo LoRA, our route, was distilled at `match`
   (`tools/build_r2v.py:23`). The cost line is currency kept here, with the miner's correction: "four sheets at max
   cost twice" is 1.39x per second of footage once length is taken out.
6. *The FL2V refusal (JavaDerek spec G8) has a live alternative.* This source's second video ran first-frame mode with
   the slice pinned through the guide node on every sung shot (70 of 71 usable on the first pass). Spec M2 records
   it beside G8; the operator picks one.

## Verification of the miner reports

- **Mechanical, every row:** a script outside the clone resolved all 242 rows' `file:line` citations against
  `021d15a` and looked for a number from each rule inside the cited lines (±2). Findings seat: 153 rows, all
  resolved, 58 of 58 number-bearing rows confirmed. Pipeline seat: 89 rows, 84 resolved, 24 of 30 confirmed. The
  four unresolved rows used `make_prompts.py` for `prompts/shots/make_prompts.py` (corrected in the catalogue, read
  by hand: A06 :89-96 holds the timed `<d>` lyric lines, R04 the retention words). Of the six misses, two are the
  miner's own recomputations from the shot list (M09, M11) and four were read by hand and hold (C02, V01, E6).
- **Read whole by hand (marked **v**):** FINDINGS:176-186, :208-223, :673-676, :686-687, :692-698, :785-789,
  :853-857, :889-891, :954-956, :959-965; PIPELINE:54-55; the skill summary :42-44; `not_my_pig/queue_shots.py:1-6`
  and :144-157; `grounded/SHOTLIST.md:9-10`; `no_fucks_at_all/SHOTLIST.md:27-28`; `tools/build_r2v.py:18-30`
  and :140-146. Gravitone at `19c89737`: `pipeline/production-shots.py:1-30`, :86-125, :160-175;
  `pipeline/production-clips.py:72`; `lib/imaging/video/comfyH3Ref.ts:58`; `pipeline/music-clip/clips-h3.py` (no
  audio node anywhere); `.claude/skills/music-clip/SKILL.md:269`; `pipeline/yue2/post.py:1-30`.
- **Recomputed:** 29:49 over 345 frames is 124.5 s of render per second of footage, against 15:02 over 10.1 s =
  89.3 s; 1.39x, at nearly equal output pixels (1120x640 = 0.72 MP vs 0.7 MP). The cost linearity at
  FINDINGS:218 holds (0.7 x 21:28 = 15:01.6).
- **Not checked:** the lip-sync and beat significance figures (the mouth traces in `projects/*/out/` are empty in this
  shallow clone); the 4:01 durations; whether Grounded was ever released.

## Triage (lander re-score; bar +3, G/R/C)

R 0 means the lander opened the cited lines.

| # | Claim | Miner | Lander | Outcome |
|---|---|---|---|---|
| 1 | Shots where nobody sings hear the instrumental stem (fi L08, L09, K11; pi A02, A07) | +4 (fi C1), +3 (pi K1) | Already landed tonight at +3 (JavaDerek note, row 2). This adds a voice with practice in three cuts; no rule changes | **landed as a voice** (appended paragraph); jdmv arm A2 gains a stem leg; spec M1 |
| 2 | A frame without the lead is derived from the empty plate, never from her master (fi F14; pi F02, F07) | +3 (pi K2) | G 1 (boundary to the star topology in `generated-shot-sourcing`) +0 (practice only) − R 0 = **+1** | **held**: voice on `shift-replica-icfs-shot-reference-subset`; spec M4 |
| 3 | A rule about one character in the shared look line reaches every shot (fi F15, F16, G10, D03; pi C11, C12) | +3 (pi K3), lead (fi C7) | G 1 (boundary: `style-block-restated-every-call` already scopes overrides per shot) +1 convergence (michaelweber prompting.md:79-80) − R 0 = **+2** | lead; spec M6 |
| 4 | Reference sheets played as shots; pin a set frame at 0, carry people in pinned frames (fi F25-F27; pi R07, E3) | +3 (fi C3) | G 1 (boundary: `reference-admitted-late` has "a clip opens on the reference") +1 convergence (michaelweber SKILL.md:122-124, prompting.md:66-73; qingshan QC-004/005) − R 0 = **+2** | lead; voice on icfs; spec M7 |
| 5 | `ref_image_size` max; reference tokens near free at 10 s, 1.39x per second at 14.4 s (fi F06, O01, O04; pi R02) | currency (fi C5) | Currency, kept in this note. Not carried into the application: our route is the turbo LoRA, distilled at `match` per the source's own builder | currency + lead; spec M3 |
| 6 | Props are characters: a recurring prop gets its own sheet, a held prop is drawn into the body sheet (fi E01-E03; pi C05) | +3 (fi C4) | G 1 (`reference-role-map` already lists a prop among heterogeneous references) +1 (qingshan row 35, a hero prop card, QC-043) − R 1 (qingshan's blade still bent mid-swing) = **+1** | lead |
| 7 | The video prompt draws its nouns; write absence as a property (fi P06, E04-E06, C10; pi R15) | +3 (fi C2) | G 1 +0 (the miner's qingshan "C3" was not found in that note, so the point is not counted) − R 1 (our LESSONS:61 "no instrument anywhere" held 2 of 2) = **0** | lead |
| 8 | Lyrics in the dialogue tag do not change mouth timing (fi L02) | adopt | G 1 − R 1 (one shot, timing only, shapes untested) = **0** | lead |
| 9 | Lip-sync QA by cross-render agreement, long windows, face crops (fi L04-L07; pi Q03-Q04) | lead | lead | lead |
| 10 | Upscaler small-face revert under 40 px (fi U03; pi U04) | lead | lead (no post upscaler on our route) | lead |
| 11 | A sung clip is never retimed; timed events planned inside the render (fi K04; pi E1) | covered | covered (`segment-on-the-master-clock`); JavaDerek spec G3 already | covered |
| 12 | A pinned-end dolly that arrives early invents a second set; slow the push in words and state the arrival time (fi C03) | currency (fi C6) | currency kept here; a second voice for `generated-shot-sourcing`'s span-to-travel sizing, a prompt-side fix it lacks | currency |
| 13 | Contact errors are staged out of the start frame, not prompted out (fi E07; pi K5) | lead | G 1 +0 − R 1 (our guitar fix by wording) = **0** | lead |
| 14 | Everything else | - | catalogue verdicts stand as the miners wrote them, with reasons per row | leads, covered, not ours |

## Apply list (gravitone builder specs, top-8 blockers first; nothing edited here)

### b1 / A, B and b8 / D: identity, look-alike strays, sheets

**M4, a keyframe without the lead starts from the empty plate.** *Where:* the keyframe step, music-clip
`SKILL.md:269-273` (Prompts) and the Codex keyframe call that composes "image 1 = the set". *Smallest change:* one
rule line: a keyframe that must not show the lead is composed from the empty set plate, never edited from a keyframe
that has her in it. *How a full video shows it:* the keyframe sheet of the next music clip has no second lead and no
lead recast as an extra (the source logged three such cases in one video before the rule).

**M6, the style line carries no rule about one character.** *Where:* music-clip `SKILL.md:269` ("ONE style sentence
... repeated verbatim in every frame"). *Smallest change:* the style sentence carries look only; a colour or garment
unique to a character lives in that character's fixed phrase, and shots without the character name the others'
colours. *How a full video shows it:* no stray wearing the lead's colour or coat in the keyframes and takes (our-bugs
A, the Front Row Job strays).

**M7, sheet frames flagged at render time.** *Where:* `pipeline/production-shots.py:166-174`, after `run()` and before
the ledger line. *Smallest change:* sample the take at 2 fps and flag frames whose top band is flat near the sheets'
grey ground (the source's detector); write `sheetFrames` into the ledger record. Report only. *How a full video shows
it:* takes that open on a sheet never reach the review page unmarked.

**M3, reference size stays `match` on the turbo route and becomes a job field.** *Where:*
`pipeline/production-shots.py:91`, `pipeline/production-clips.py:72`, `lib/imaging/video/comfyH3Ref.ts:58`, each a
hard-coded `"match"`. *Smallest change:* `j.get("refSize", "match")`, honoured as `max` only when the job says
`"turbo": false`. *Before/after:* nothing moves until a base-model job runs; then the identity score of a medium-wide
shot (`pipeline/vlm-probe/identity.py`) at `max` against `match`, same seed.

### b5 / I and b7 / K: what a shot hears, and how it is cut

**M1, the shot's audio is chosen per shot: mix, low-pass, or separated instrumental.** *Where:*
`pipeline/production-shots.py:107-112`, the `audio` slice anchored at frame 0; JavaDerek spec G5 adds `voiced: false`
with a 220 Hz low-pass. *Smallest change:* let G5's key take a value, `audioFilter: "lowpass" | "stem"`, where `stem`
writes the slice minus the Mel-Band RoFormer vocal stem already run by `pipeline/yue2/post.py --stages stems`, and
record it in the ledger line. Build only the one arm A2 of the held replica picks. *How a full video shows it:*
extras and listeners stop mouthing the chorus while bodies still move on the beat.

**M2, the first-frame music route gets its slice instead of refusing sung shots.** *Where:*
`pipeline/music-clip/clips-h3.py`, which builds the FL2V graph with no audio input at all; JavaDerek spec G8 refuses
sung shots there. *Smallest change, the alternative:* when a plan entry carries a slice, add `LoadAudio` into the
frame-0 guide (`audio_vae`, `audio`) the way `production-shots.py:107-111` does. The source's second video ran this
route for every sung shot. *How a full video shows it:* the sung shots of a music clip keep their start still and
sync; the operator chooses between G8 and M2.

**M8, a level-drift flag for empty plates.** *Where:* the same ledger write. *Smallest change:* mean luma of the first
second against the last; flag a rise of more than about 15 levels on shots with no cast. *How a full video shows it:*
no empty interior that brightens mid-shot reaches the cut unmarked.

### b8 / D and process

**M9, jobs sorted by checkpoint.** *Where:* `pipeline/production-shots.py:162` runs jobs in argument order.
*Smallest change:* sort by (turbo, LoRA) before the loop. *After:* one model swap per batch in the ComfyUI log.

**M5 is JavaDerek's G3** (a sung clip is never retimed, `assemble.mts:58-61`); not repeated.

## Held GPU proof

No new row. Per the cluster yield the markgill arms fold into `shift-replica-jdmv-unlatched-storms-method`: its arm
A2 (a non-sung close-up toward the lens) now compares the mix, the 220 Hz low-pass and the slice with its vocal
separated out, reading mouth-open share, whole-frame motion and whether the body still moves on the beat. Not
banked: the miner's identity-carrier proof (face sheet plus costume sheet at `max`) because our route's turbo LoRA
is distilled at `match` and the face/costume split fits the three-picture cap only with one character; the "Not my
Pig" chorus replica, because the source's inputs (its frames, prompts and slices) would be reused, not remade, and
its use (pinning the slice on FL2V) is decided more cheaply by spec M2 against G8.

## Leads (return conditions)

| # | Lead | Return when |
|---|---|---|
| 2, 4 | Empty plate for frames without the lead; sheets played as shots | the verdict on `shift-replica-icfs-shot-reference-subset` |
| 3 | One-character rule in the shared look line | a stray in the lead's colour on one of our cuts, or a third voice |
| 5 | `ref_image_size` max | a base-model (non-turbo) job runs in production, or the turbo LoRA's own card is read |
| 6, 13 | Props as characters; stage contact out of the start frame | a held prop survives three shots on our route, or the seven-cut fight verdict |
| 7 | Prompt draws its nouns | jdmv's empty-room arm (A4) |
| 8, 9 | Lyric tags and mouth shapes; cross-render lip metric | a sung route with stems runs on our stack |
| 10 | Small-face upscale revert | a post upscaler joins our route |
| 12 | Dolly arrival stated in the clip | a pinned-end camera move longer than 10 s is planned |
| cat. | Extras' distinct faces, reserved lead colour, timed in-shot events, occluder wipe across a costume change, backward-extended beat grid, control choice for restyles, contrast-ratio silhouettes, empty-plate brightening | the first production that hits each one |

## Not read

- Binary files (frames, sheets, slices, the ONNX face model), whisper JSONs, the vendor graph templates, and
  `life_in_2045/shared/prompts/*` beyond names. About 12 of 38 and 6 of 34 shot prompt bodies in two projects
  were sampled; the shared blocks every shot uses were read whole.
- The released videos themselves.

## Catalogue

Merged from the two scoped catalogues: `fi` (FINDINGS.md, README.md, CLAUDE.md) and `pi` (PIPELINE.md, the skill
summary, `tools/`, the three projects). Rows are in our words; the source is CC0. Defect classes are from the 12-11
defect ledger (A identity, B small faces, C seams, D strays and ghosts, E handled objects, F camera, G motion, H action
beats, I dialogue and voice, J sound, K edit, L visibly AI, M story, N technical, O burned text); b1-b8 are the top-8
blockers. "Ours" is gravitone at `19c89737` or the registry. Path keys: FINDINGS = `docs/FINDINGS.md`, P =
`docs/PIPELINE.md`, SK = `.claude/skills/music-video-pipeline/SKILL.md`, T = `tools/`, NMP = `projects/not_my_pig/`,
NF = `projects/no_fucks_at_all/`, GR = `projects/life_in_2045/grounded/`. The Miner column is the seat's verdict; the
Lander column overrides it where filled, and **v** marks a row read by hand at the cited line. Every other row passed
the mechanical check above or carries no number. Nothing was dropped.

#### fi: Blocker 1: identity and wardrobe across cuts (A, B)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.F01 | A single 3-view turnaround sheet held face and full costume through sitting, standing, walking, running, other rooms and other light, with no LoRA | FINDINGS:157-160 | A | gv production-shots.py:6 takes 0-3 reference pictures; drift persists (gv LESSONS.md:51) | **test** (GP1). His shots are medium framings, and ours fail at wide (B) |  |
| fi.F02 | A 3-view sheet reads as one person. A "one person, not three" hedge was always included; whether it is load-bearing is untested | FINDINGS:170-171, FINDINGS:1072 | A, D | gv LESSONS.md:39 "reference images show only who she is" | covered (we use a similar hedge; untested on both sides) |  |
| fi.F03 | No identity bleed with two characters in one frame, given distinct `subject_definitions` and per-subject `retention_analysis` | FINDINGS:173-174 | A | gv production-shots.py:25-26 structured format (round 3) | covered (format). Two-character bleed is unmeasured by us |  |
| fi.F04 | Reference lighting and grade do not transfer: a 71 %-near-black sheet moved output by ~2 luma points. Light sheets flat | FINDINGS:162-164 | A, L | registry `reference-shows-only-invariants.md:91-104` says even light, but claims the reference carries the frame's tonal centre | covered (same action). **Currency:** the transfer mechanism disagrees, n=1 each |  |
| fi.F05 | Reference conditioning anchors what the model invents: a doorway in the plate came back in every re-angle | FINDINGS:166-168 | F, C | gv LESSONS.md:60 moves invent rooms | covered |  |
| fi.F06 | `ref_image_size`: `match` scales to the generation's pixel area; `max` caps the short edge at 2048 and never upscales. One global value, so set per-reference resolution by export size. At 0.4 MP `match` shrank a 1024² sheet to ~640². Use `max` | FINDINGS:176-186 | A, B | gv production-shots.py:91, production-clips.py:72, lib/imaging/video/comfyH3Ref.ts:58 all hard-code `"match"` | **test** (C5, GP1) | **v**; lead (triage 5), spec M3 |
| fi.F07 | Full-body sheets lose the face at ~100 px per head (aged, hair changed). Carry identity with a face sheet and costume with a body sheet, as two references | FINDINGS:629-631 | A, B | gv: one character sheet per lead | **test** (GP1). The strongest blocker-1 item; model-free | lead (GP1 not banked: see Held GPU proof) |
| fi.F08 | Costume changes as image edits of the kept body sheet hold identity: 5/5, where regenerating from the face sheet put the old coat back in half the views | FINDINGS:711-713, FINDINGS:941-944 | A | gv LESSONS.md:41 references carry wardrobe; outfit-change sentence | **adopt** (Codex edit of the kept sheet per outfit) |  |
| fi.F09 | Costume sheets drift face and hair. Fix with a head-swap pass: "keep image 1 exactly, change only his head in every view", face master and profile as images 2-3 (6/6) | FINDINGS:761-764, FINDINGS:864-868 | A | absent | **adopt** (sheet QA step, image side) |  |
| fi.F10 | Angle sheets 7-8 of 8 hold; right profile fails. Phrase angles as camera rotation ("rotate the camera 90 degrees"), not pose. A big grin de-ages ~10 years | FINDINGS:621-624, FINDINGS:765-767 | A | absent (Codex sheets) | lead (Flux Klein result; test on Codex before use) |  |
| fi.F11 | Restyling a group loses identities unless each person is named with their look and the edit says "changing only their clothes" (4/4) | FINDINGS:768-775 | A | absent | **adopt** (group-edit prompt rule) |  |
| fi.F12 | Relatives come from a parent's face; a spouse needs a fresh face or she reads as a sibling; a child from both parents' faces in one pass | FINDINGS:750-760 | A | absent | not ours (no family casts in our productions); lead for scout casting |  |
| fi.F13 | Derive every angle in a place from one master frame (multiref of master plus combo sheet): 33 derived frames, all in the right place and outfit; fixes are edits of the original frame | FINDINGS:948-953 | A, C, D | gv LESSONS.md:57 start every shot from a still or crop of a kept take; :42 master room plate | covered (converges; practice numbers) |  |
| fi.F14 | Shots without the lead start from the empty plate. Asking an edit of her master for someone else gave her the action, or two of her | FINDINGS:954-956 | D, A | absent | **adopt** (keyframe rule) | **v**; held: voice on shift-replica-icfs-shot-reference-subset (triage 2) |
| fi.F15 | Extras need a distinct face, hair and build, not just different clothes: an orange-vest canvasser came back as a second copy of her; "lanky young white man with messy red hair and freckles" fixed it | FINDINGS:964-965 | A (look-alike strays), D | Front Row Job "stray figures wearing the leads' coats" (our-bugs A); no rule | **adopt** (prompt rule), lead for registry | **v**; lead (triage 3) |
| fi.F16 | An exclusive colour rule leaks: "the only person wearing purple" dressed strangers purple in 11/26 frames. Fix: a separate look line for shots without her (11/11), and name the crowd's colours when she is present | FINDINGS:959-963 | A, L | gv music-clip SKILL.md:270 "ONE style sentence ... repeated verbatim in every frame" | **adopt** (split the look line by shot class) | **v**; lead (triage 3) |
| fi.F17 | Krea smooths faces; "eccentric character actor" aged both leads to ~55 | FINDINGS:613-617, FINDINGS:940 | A | n/a | not ours (Krea retired 11-08; Codex is our image engine) |  |
| fi.F18 | Hair colour words: "brunette" on a Black woman's hair came back black (16/16), "chestnut" went ginger; "deep dark brown, a few shades lighter" worked | FINDINGS:937-939 | A | n/a | not ours (Krea/Flux vocabulary) |  |
| fi.F19 | A look the frame lacks (black eyes on ~60 px faces) is fixed by a second edit of the finished frame; H3 then keeps it for the whole clip, singing included | FINDINGS:849-852, FINDINGS:896-897 | A, B | registry `generated-shot-sourcing.md:532-540` "the anchor is the lever" | covered (converges) |  |
| fi.F20 | Edit wording depends on face size: under ~80 px one wording, close-ups another | FINDINGS:892-896 | B | absent | not ours (horror-look specific). Recorded as a face-size split |  |
| fi.F21 | Body sheets from a child's face lost the age ("six" → toddler 3/3); give proportions ("head about one sixth of his height") | FINDINGS:860-863 | A | absent | lead (Codex child casts) |  |
| fi.F22 | Hands default to adult size. Size them against a known object ("no bigger than the brass knocker") | FINDINGS:903-904 | E | absent | **adopt** (prompt rule) |  |
| fi.F23 | An artefact in a source still (pink glow from tinted lenses) propagates into everything derived from it | FINDINGS:618-620 | A, L | absent | covered by F13 practice (pick masters clean) |  |
| fi.F24 | Three characters in one edit: the smallest slips; a targeted repaint bleeds onto the most prominent face. Fix: composite only the repaired region with a feathered mask, resizing first (1376 against 1360 px) | FINDINGS:633-641 | A, D | absent | **adopt** (masked composite repair, model-free) |  |
| fi.F25 | A lineup sheet as a reference makes H3 open on it even with start and end frames pinned (2.5 s on grey). Dropping the sheets, carrying people in the pinned frames and the prose, fixed it, and identities held | FINDINGS:785-789 | D, A | gv production-shots.py:24 "a room plate ... owns the view" | **adopt** (C3) | **v**; lead (triage 4); voice on icfs |
| fi.F26 | 5-8 references make H3 play them as shots: opened on a prop sheet for 1.2 s, stayed on a grey sheet backdrop, finale 2-4 s on sheets. Fix: pin a set frame at 0; cut around. A flat mid-grey top band detects sheet frames | FINDINGS:692-698 | D | gv LESSONS.md:58/:75 sheet ghost (overlay form); no detector | **adopt** (C3 plus detector seam) | **v**; lead (triage 4); voice on icfs |
| fi.F27 | Adding a prop reference to a character shot made H3 cut to an insert of the prop on one seed | FINDINGS:830-831 | D, K | absent | covered by F26's mechanism | lead (triage 4) |
| fi.F28 | i2v identity degrades as the camera pushes in; r2v from full-resolution sheets holds | FINDINGS:190-198 | A, B | gv SKILL.md:274 no push-in from wide to close | covered |  |
| fi.F29 | First frame when composition is the point; plate plus sheets when action matters (better identity, location, cost) | FINDINGS:200-204 | A, C | both routes exist (clips-h3.py fl2v; production-shots.py ref2va) | covered |  |
| fi.F30 | ref2va with a pinned frame and fl2va with a first frame gave the same shot at one seed, down to mouth shapes; i2v is the simpler graph | FINDINGS:843-844 | cost | both routes | covered (n=1 equivalence) |  |

#### fi: Blocker 5: lip-sync and voice (I)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.L01 | `MiniMaxH3AddGuide` with audio pins the track on the target timeline (re-injected every step, never denoised); `ref_audio` is a style reference | FINDINGS:552-556 | I, K | gv production-shots.py:95-112 has both inputs | covered (registry `process--generated-shot-sourcing.md:107`) |  |
| fi.L02 | Lyrics in `<d>` tags against "sings the verse": r 0.35 vs 0.33, both p 0.001; the two mouth traces correlate 0.76. The audio drives the mouth; the words add nothing to timing (shapes untested) | FINDINGS:580-598 | I | gv LESSONS.md:62 "she sings the words of `<Audio 1>`" | **adopt** (C1) | lead (triage 8) |
| fi.L03 | The mouth leads the voice by 2-3 frames, as real singers do | FINDINGS:591-597 | I | gv LESSONS.md:62: cut the slice 0.25 s early, or the mouth runs late after dropped head frames | covered (a different cause; both measured) |  |
| fi.L04 | Aperture-vs-loudness needs long windows: p 0.001 at 10 s falls to ~0.08 at 8.2 s; at 5 s the null median is 0.27, so judge by eye | FINDINGS:654-656, FINDINGS:684-685 | I (QA) | no lip metric in gv | **adopt** (metric caveat for any lip gate) | lead (triage 9) |
| fi.L05 | Cross-render agreement: mouth traces of four renders (two seeds, two singers, both modes) correlate 0.67-0.88, which only the pinned audio can cause. Use it over r-vs-RMS | FINDINGS:657-660 | I (QA) | absent | **test** (lead for registry; C10) | lead (triage 9) |
| fi.L06 | On speech, aperture-vs-RMS fails even on the real footage (r 0.03-0.06). Score generated against real mouth traces (r 0.64 / 0.59) | FINDINGS:916-920 | I (QA) | absent | lead (only with a reference performance, e.g. a dub) |  |
| fi.L07 | Crop and upscale small faces before mouth tracking: 0/362 detections became 362/362, r 0.54 | FINDINGS:682-684 | I, B | gv pipeline/vlm-probe/identity.py:173 upscales crops for FaceNet | **adopt** in any mouth metric | lead (triage 9) |
| fi.L08 | A pinned vocal overrides "blank face": under the full mix all three children mouthed the line in unison every take. Rewriting the prompt as frozen, mechanical speech changed nothing. Blank faces need the instrumental stem | FINDINGS:853-857 | I | gv LESSONS.md:73: mouth open in 43-49 % of samples under the full mix, 0 % low-passed at 220 Hz | **adopt** (C1, strongest blocker-5 item) | **v**; landed as a voice (triage 1) |
| fi.L09 | Vignettes pinned to the instrumental keep motion on the beat with nobody mouthing lyrics | FINDINGS:686-687 | I, K | gv LESSONS.md:73 | **adopt** (C1) | **v**; landed as a voice (triage 1) |
| fi.L10 | A close-up may not sing (2/9 on two seeds). "His mouth opening wide on every word and his lips shaping each one clearly" plus a new seed fixed both | FINDINGS:900-902 | I | absent | **adopt** (retry wording) |  |
| fi.L11 | Soft spots: the mouth barely opens on some phrases | FINDINGS:661 | I | n/a | not ours (observation, no rule) |  |
| fi.L12 | ref2va plus an AddGuide image plus AddGuide audio works: the master held the opening, the cut landed, the face sat closer to its sheet than in i2v | FINDINGS:651-653 | I, A | gv production-shots.py:109 merges keyframe and track into one guide | covered (practice corroboration) |  |
| fi.L13 | Restyle real speech: image edit of the take's own frame, then fl2va with the speech slice pinned; likeness 7/7 | FINDINGS:911-915 | I | our dub route is ElevenLabs plus Flex | lead (no live-footage restyles in our productions) |  |
| fi.L14 | A pause in pinned speech is performed as a pause, so one render covers two lines and is jump-cut | FINDINGS:925-926 | I, K | anime two-voice route used one pre-timed track (mem replica-verdicts-1202) | covered (converges) |  |
| fi.L15 | Speaker tags `(S1)`/`(S2)` assigned once in playback order; dialogue as `<d>[English] ...</d>`. Four shots and two speakers in 10.1 s each landed in their own shot | FINDINGS:65-69 | I | gv two-voice route; qingshan HG-84 | covered | held: voice on the speech-form row (mw note) |
| fi.L16 | "The ref2va checkpoint may not have seen audio guides" | FINDINGS:600-602, FINDINGS:1071 | I | n/a | superseded by L12 |  |

#### fi: Blocker 7: music-aware edit (K, J)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.K01 | A pinned song makes motion follow the song's structure: bursts on accents ~4 f late, still through the break. Unguided, the dancer keeps her own pulse. Numbers not significant (VS 0.66 vs 0.17, p 0.14; r 0.19 vs 0.13, p 0.28), one seed | FINDINGS:560-578 | K, G | gv clips-h3.py:114-117 has no audio input (fl2v route); production-shots `audio` is optional; LESSONS.md:63 "with calm prompts the slice changed nothing in 3 of 4" | **test** (contested; one seed on each side) |  |
| fi.K02 | Slice the audio to start on a beat | FINDINGS:560-561 | K | gv lib/music-clip/beats.ts | covered |  |
| fi.K03 | Intercuts under lip sync use offset = song time minus slot start; own-clock resumes only for silent vignettes | FINDINGS:705-706 | K, I | registry `segment-on-the-master-clock` | covered |  |
| fi.K04 | Timed events land on the render's clock, not the slot's: a van wipe at ~5 s in a 3.9 s slot (silent: play from 1.2 s), and a V pose at ~3 s of a 1.8 s sung slot. Extend the slot; an offset or retime would break sync | FINDINGS:992-994 | K, H, I | gv clips-h3.py:13-14 and :164 play the whole render inside the bar ("x1.8 on a 2.9 s bar"); assemble.mts:67 `setpts` rate | **adopt** (never retime a sung clip; plan the event inside the render length) | covered; spec M5 (triage 11) |
| fi.K05 | Jump cuts on the beat grid: a 15 s push played two beats on, two off reads as a deliberate stutter toward the subject. Pin the end frame | FINDINGS:881-882 | K, C | absent | **test** (cheap edit device in assemble) |  |
| fi.K06 | A silent shot with a bad first second can start late, using the render's headroom | FINDINGS:1010 | K | gv SKILL.md:315-317; `assembly.json` `in` | covered |  |
| fi.K07 | An inserted wide followed by her at the same angle reads as her popping in. Give each cutaway its own angle | FINDINGS:1009 | K, C | gv SKILL.md:274 "every cut carries something across it" | **adopt** (rule; not stated in gv) |  |
| fi.K08 | Note rounds go structure, then transitions, then polish (small physical errors after the 2x) | FINDINGS:1006-1008 | K | gv LESSONS.md:27 note rounds | covered |  |
| fi.K09 | A beat-aligned edit list assembles the cut over the song; a takes picker chooses renders | README:46-53; FINDINGS:1051 | K | gv assemble.mts beat snap (SKILL.md:265) | covered |  |
| fi.K10 | Cache the upscale per edit piece: after a fix round only changed shots re-upscale, and a cut-off run resumes | FINDINGS:1017-1020; CLAUDE:66 | ops | no upscale pass of finished cuts in gv | lead (ops) |  |
| fi.K11 | An instrumental track is pinned on every shot of a no-singer video (Grounded) | CLAUDE:20-22 | K, G | n/a | test (folded into K01) | landed as a voice (triage 1) |

#### fi: Blocker 4: seams, camera, continuity (C, F)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.C01 | Pin both ends of a camera move (AddGuide `frame_idx` 0 and -1). Pinned only at 0, a tracking take lost the set after ~3 s; two pins kept it and gave the most motion. Crops of a wide render, upscaled, work as keyframes | FINDINGS:699-704 | C, F, D | gv production-shots.py:9, :99-103 `guides[].at`; registry notes negative indices | covered (practice corroboration) |  |
| fi.C02 | Start and end pins carried a 15 s dolly; the ending landed exactly as framed | FINDINGS:796-798 | C, F | gv LESSONS.md:72 end anchor 2.1 vs 4.6 off target | covered (converges) |  |
| fi.C03 | A long dolly outruns its destination: the camera arrived at ~8 s and H3 invented a second cabin to fill the time. Fix: slow the push in words ("the same door growing steadily larger the whole way") and state the arrival at 00:12.500 of 15 s | FINDINGS:812-816 | C, F | registry `generated-shot-sourcing.md:459-497` sizes the span to the travel | covered. **Currency:** a second voice and a prompt-side fix (C6) | currency in this note (triage 12) |
| fi.C04 | H3 adds its own cuts in single-subject shots; they are often usable as coverage | FINDINGS:808-809 | C, K | gv SKILL.md:375-381 inner cut from end-frame framing | covered |  |
| fi.C05 | Cut syntax `[Shot 2] At 00:02.600, the camera cuts to ...`. Timestamps are absolute, so rescale them with duration; cuts land near the stated times | FINDINGS:62, FINDINGS:68-70 | K, C | seven-cut arm B hit 5-6 of 6 cut times (our-bugs C) | covered (converges) |  |
| fi.C06 | Camera wording is motion + amplitude + speed, from a fixed type list | FINDINGS:63-64 | F | MiniMax guide | covered |  |
| fi.C07 | Lit interiors seen through glass decay mid-shot. Halve long establishing shots and add a second angle | FINDINGS:828-829 | C | gv LESSONS.md:65 1-2 bar shots | covered |  |
| fi.C08 | Added dressing decays on a long walk (~10 s). Render the tail as its own shot from its own frame | FINDINGS:921-924 | C | short-shot rule | covered; re-anchor at ≤10 s is adopted |  |
| fi.C09 | Depth control keeps the source's scale (a tabletop diorama). H3 given the clip as a reference rebuilds it at a free scale. Author control geometry at the intended scale | FINDINGS:294-314 | F, C | gv LESSONS.md:71 Blender blockout and paint-over | covered (converges) |  |
| fi.C10 | Describe a reference video by its geometry and motion, never by what it shows (naming summons it) | FINDINGS:316-325 | F, D | gv production-shots.py:7 refVideo words "coarse 3D blockout" | **adopt** (part of C2) |  |
| fi.C11 | `ref_video_0` is typed IMAGE (a frame batch); underscore socket names; 24 fps, 2-15 s | FINDINGS:329-333 | ops | gv production-shots.py:68-71 | covered |  |
| fi.C12 | Reference-video tokens: (W/32)(H/32) per 2-frame block (recomputed, section 1). Keep the reference small and let a plate carry detail | FINDINGS:335-340 | cost | registry counts latent tokens (:95-99) | covered (a different quantity) |  |
| fi.C13 | The first frame must agree with the control pass: derive it from the control clip's own frame 0. A mismatched plate lost on frame 1 (LTX) or erased the reference (H3) | FINDINGS:342-360 | C, F | gv LESSONS.md:49 "overlay the control on the output" | **adopt** (rule for the Fun ControlNet route) |  |
| fi.C14 | A strong plate on `ref_image_0` makes r2v reproduce the plate as its opening; a plate and a reference video compete | FINDINGS:357-360 | F | gv production-shots.py:24 | covered (converges) |  |
| fi.C15 | Depth vs Canny: depth held the night grade on a textured render, Canny drifted. On flat massing, Canny kept window grids and held a golden-hour grade for 10 s. Grade stability came from a sky-rich first frame, not from the control | FINDINGS:378-428 | C, N, L | gv: H3 Fun ControlNet union on disk (`models/model_patches/`); production-shots uses body depth only | lead (LTX IC-LoRA is not on disk; one clip per claim) |  |
| fi.C16 | Choosing control: massing → Canny, textured render → Depth, real footage → Depth, pre-rendered pass → passthrough, body replacement → Pose | FINDINGS:432-438 | F, G | gv LESSONS.md:50: a depth capsule beat the OpenPose skeleton for arms and a spin | lead (ours adds a row: a rendered body-depth pass) |  |
| fi.C17 | Control restyles surfaces but cannot keep objects the control lacks: neon signage died in ~2 s; ic-strength 0.6 kept the look, not the signs. Put objects in the geometry | FINDINGS:447-477 | C, D, E | gv LESSONS.md:76 "paint every wall a move will reveal" | **adopt** as rule (converges); lead for registry |  |
| fi.C18 | IC strength: 1.0 locks, ~0.6 holds the look, 0.8 for pose | FINDINGS:479-485, FINDINGS:520-521 | F | gv production-shots.py:22-23: below 1.0, H3 Fun CN animates on twos | not ours (LTX IC-LoRA numbers; ours differ) |  |
| fi.C19 | Pose replacement tracks motion only roughly, and the background outside the control fades. Composite the character over the locked-off source | FINDINGS:487-518 | G, C | n/a | lead (no locked-off live footage in our productions) |  |
| fi.C20 | LTX IC-LoRA template repairs: latent divisible by 64; a MultiType widget shifts the next widget; read `/history/<id>` to see what was really sent; use temporally consistent depth (VideoDepthAnything), because control flicker becomes output flicker | FINDINGS:523-543 | ops, C | `moge_2_vitl` on disk; VDA not | lead (the flicker rule applies to our depth passes) |  |
| fi.C21 | A 241-frame (10 s) LTX control run held with no breakup | FINDINGS:407-409 | C | gv LTX clips 2-10 s | covered |  |
| fi.C22 | Editor captures: crop UI bars top and bottom; the cursor is burned in; pick a window whose first frame is strong | FINDINGS:391-397, FINDINGS:440-445 | ops | n/a | not ours (no editor captures) |  |
| fi.C23 | The image model reinterpreted the sky in the first frame, and the anchor spread it to the whole clip. Name the sky if it matters | FINDINGS:391-394 | L, N | registry anchor-imports-texture | covered |  |

#### fi: Blocker 8: ghosts, doubles, strays (D)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.D01 | Before upscaling, check frame grids for contact errors: limbs through objects, duplicated people, floating props. The 2x makes them leap out | CLAUDE:67-68; FINDINGS:1006-1008 | D, E | gv LESSONS.md:20; SKILL.md:207 shoot start/mid/end at 1080p | covered |  |
| fi.D02 | "One pig in the whole picture" still gave two pigs on two seeds. Editing the original one-pig frame to add only the missing detail worked first time | FINDINGS:951-952 | D | absent | **adopt** (edit, don't regenerate) |  |
| fi.D03 | A second Hawaiian-shirt man appeared until "the other guests wear plain T-shirts; he is the only man in a Hawaiian shirt" | FINDINGS:973-974 | D, A | absent | **adopt** (with F15/F16) | lead (triage 3) |
| fi.D04 | Krea spells and Flux garbles. Quote words and say "letters exactly as in image 1". H3 grew DELI a fifth letter until "always reads exactly DELI, four letters". Use a symbol where no word is needed | FINDINGS:977-981 | O | rule: text lives in the edit layer (our-bugs O, solved) | not ours (we keep text out of frames); the letter-count phrase is noted |  |
| fi.D05 | Text props survive in ref2v as their own Picture/Subject (`fully_preserved`, word quoted); smeared only edge-on | FINDINGS:665-669 | O, E | text in edit layer | not ours for text; the prop half → C4 |  |
| fi.D06 | Small figures seen from high above render as cartoons; at road level, knee-up in the foreground, they stay photographic | FINDINGS:898-899 | L, B | gv LESSONS.md:74 face floor ~80 px | **adopt** (shot-plan rule; converges with B) |  |

#### fi: Blocker 3: action beats, hands, props (H, E)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.E01 | Props drift between shots unless they have a reference. A body sheet edited to hold the cup kept it in 11/11 frames; a baby sheet and a host combo held the party. The user: "prop consistency ... dramatically improved" | FINDINGS:969-975 | E, A | gv LESSONS.md:51 objects unsolved; :75 amplifier → CD case | **test/adopt** (C4) | lead (triage 6) |
| fi.E02 | "Small silver captain's name badge" rendered as a police shield in two shots. A prop plate as its own `<Subject>`, `fully_preserved`, word quoted, held in both re-renders | FINDINGS:824-827 | E | absent | **adopt** (C4) | lead (triage 6) |
| fi.E03 | Treat props like characters: a dedicated picture plus a subject definition | FINDINGS:669 | E | absent | **adopt** (C4) | lead (triage 6) |
| fi.E04 | H3 reads size words literally: "a giant coffee cup" grew to bucket size mid-shot | FINDINGS:976 | E | absent | **adopt** (C2) | lead (triage 7) |
| fi.E05 | A verb like "turns" on an object invites H3 to transform it: a radar dome became a square antenna in 3 takes, even with "sits motionless". Edit workaround: the clean first 3.6 s at half speed with motion interpolation | FINDINGS:803-807 | E, H | absent | **adopt** (C2) | lead (triage 7) |
| fi.E06 | The prompt can reintroduce what the frame removed (newspapers). Change the frame and the prompt | FINDINGS:995-996 | E, D | gv LESSONS.md:61 naming a prop makes the prop | covered (converges; C2) |  |
| fi.E07 | Physical-contact failures are easier to stage around than to prompt out: heads through taxi roofs, an arm through a sash, a backward runner, curtains mid-room. Moving the action fixed each | FINDINGS:997-1002 | E, H | gv LESSONS.md:52 "a choreography that avoids handing objects" was never tried | **adopt** (shot-plan rule; lead for registry) | lead (triage 13) |
| fi.E08 | Lights going out works when both states are frames (lit at 0, an edited "every window dark" at the last frame), plus a timestamp | FINDINGS:887-888 | H | gv SKILL.md:338-341 a crowd-wide change cuts between two keyframes | covered (converges) |  |
| fi.E09 | Opening a door by image edit keeps the plate (6/6) | FINDINGS:869-871 | H | n/a | covered by the edit-of-frame rule (F13) |  |
| fi.E10 | A storm rendered as a calm dusk until rain and lightning were described "the whole time" / "every few seconds" | FINDINGS:801-802 | H, G | gv SKILL.md continuous-action motion lines | covered (converges) |  |
| fi.E11 | A reveal lost its man after 2 s; pinning the empty hall at 0 and his framing at the last frame fixed it | FINDINGS:802-803 | H, A | C01 | covered |  |
| fi.E12 | A vehicle that is the subject of motion moves like a model on a string. Move the camera, keep the vehicle on a level course; cut planes seen through windows to a separate exterior | FINDINGS:817-823 | G, H | absent | **adopt** (rule for vehicles) |  |
| fi.E13 | Check which way a crowd faces in the first frame (passengers sat backwards). State the facing, and the camera "overtaking each row from behind" | FINDINGS:790-795 | D, M | absent | **adopt** (keyframe QA item) |  |
| fi.E14 | Curtains: "hang from a rod over the window"; to show them shut, "one continuous wall of fabric" | FINDINGS:1000-1002 | E | n/a | not ours (single case; tail) |  |

#### fi: Blocker 2: motion quality and the "visibly AI" look (G, L)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.G01 | Ten people in a wide static shot barely move. Use a closer angle or a moving camera, and a named routine | FINDINGS:708-710 | G | gv LESSONS.md:59 static from calming boilerplate | **adopt** |  |
| fi.G02 | An ensemble dances when it has a named routine on every beat, medium-close framing and a moving camera (6/6 finale shots) | FINDINGS:989-991 | G, K | gv LESSONS.md:73 dance only in choruses | **adopt** (converges) |  |
| fi.G03 | Walking and singing toward a camera tracking backward, at 5 s: ~20 of 20 kept face, costume and set while she sang | FINDINGS:987-988 | A, I, G | JavaDerek corpus DC20: "ahead of her" gave 89 % face | **adopt** (converges across clusters) |  |
| fi.G04 | 69/80 first renders usable when the first frame carries composition and light and each 5 s holds one action | FINDINGS:878-879 | H, G | mem film-craft "one clip = one action"; qingshan CS-24; JavaDerek S10 | covered (practice numbers) |  |
| fi.G05 | Not my Pig: 70/71 usable on the first pass (the failure was a frame); 31/33 on the second | FINDINGS:985-986 | all | n/a | practice evidence |  |
| fi.G06 | Grounded: 23/28 kept on the first render | FINDINGS:800 | all | n/a | practice evidence |  |
| fi.G07 | Waxy, creased close-up skin: edit the frame ("smooth, even, glowing skin") and re-render; the upscaler makes it worse | FINDINGS:1011-1012 | L | qingshan R87/C12 skin wording contested | lead |  |
| fi.G08 | A dark first frame holds for 5 s (luma 49.6→54.3, 49.8→56.7, 59.1→59.8); drift came with a push. Carry darkness in the frame, not the prompt | FINDINGS:838-842 | L, N | registry `generated-shot-sourcing.md:532-540` | covered (corroborates) |  |
| fi.G09 | Empty plates brighten under a push or "flickers" (luma 25-30 → 48-105 within 2 s). `Static` plus "nothing moves but the rain" held most (30→32); re-roll or reuse the stable take | FINDINGS:883-886 | N, F, L | gv SKILL.md:383 H3 fills an empty set (a different failure) | **adopt** (luma-drift check) + lead |  |
| fi.G10 | A look string leaks everywhere: "night, heavy rain" put rain in living rooms. Interiors need their own look line | FINDINGS:889-891 | L, D | gv SKILL.md:270 | **adopt** (with F16) | **v**; lead (triage 3) |
| fi.G11 | Seven interventions never put a referenced face in shadow; only the environment darkened | FINDINGS:105-114 | L | absent | lead |  |
| fi.G12 | A silhouette is a contrast ratio, not darkness: same mean luma, 12× the pixels above 200. Bright openings become the key light | FINDINGS:116-132 | L | absent | lead (bright% as a metric) |  |
| fi.G13 | Shoot bright, grade down. A dark render graded to a black rectangle (mean 4.5); a bright one landed on target (34.2) | FINDINGS:134-146 | L | gv LESSONS.md:77 colour range rule only | lead |  |
| fi.G14 | `CreateVideo.bit_depth` defaults to 8; raise it for heavy grades (untested) | FINDINGS:149-151, FINDINGS:1077 | N | gv production-shots.py:127, production-clips.py:89 `bit_depth: 8` | **test** (cheap; matters only with a grade pass) |  |
| fi.G15 | Prose cannot make sci-fi places (5 tries became Earth roadhouses); one plate did it at once. Characters condition harder than scenes. Carry places with plates | FINDINGS:233-242 | L, C | gv LESSONS.md:42 master room plate | covered |  |

#### fi: Prompt structure (all classes)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.P01 | ComfyUI passes the prompt to the encoder raw, with no system prompt or template; the field scaffolding is ours to supply | FINDINGS:19-22 | all | gv production-shots.py:25 structured round 3 | covered |  |
| fi.P02 | ref2v: six fields in order, and the four retention markers (`fully_preserved` for characters, `attribute_transfer` for a look) | FINDINGS:24-37 | A | gv production-shots.py:25; qingshan HG-84 | covered (three voices) |  |
| fi.P03 | `<Subject N>` is an entity defined by a `<Picture N>`; define subjects, then refer to subjects | FINDINGS:39-41 | A | gv round-3 jobs | covered |  |
| fi.P04 | i2v: an image-alignment line ("at 0.00 seconds ... <Picture 1> is fully referenced"), then three fields | FINDINGS:43-51 | A, C | gv clips-h3.py:47-50 sends a bare motion line plus "The shot ends on:" to fl2v | **test** (the fl2v route lacks the trained scaffold) |  |
| fi.P05 | Never reuse an i2v prompt in ref2v: `<Picture 1>` changes meaning | FINDINGS:53-56 | D | separate builders in gv | covered |  |
| fi.P06 | Never write negations: the noun outweighs the "no". Removing every negation was the biggest single improvement (luma 43.1→38.8, near-black 50.2→56.2 %). Write absence as a property of what is there | FINDINGS:74-101 | D, E | gv SKILL.md:383 "no figures appear" and LESSONS.md:61 "no instrument anywhere" both worked; trailer LESSONS.md:6 "no human face, no skin" worked on Codex | **test** (contested; C2) | lead (triage 7) |
| fi.P07 | This contradicts the "short local negatives" advice tuned for another model | FINDINGS:100-101 | n/a | n/a | note |  |
| fi.P08 | Reference tags are 1-indexed in prose and 0-indexed in sockets; a reference video's soundtrack takes an `<Audio j>` first | FINDINGS:271-273 | ops | registry `process--generated-shot-sourcing.md:115-121` | covered |  |
| fi.P09 | Autogrow ceilings: 9 images, 3 videos, 3 paired soundtracks, 3 audio files; one spare socket always shows | FINDINGS:267-269 | ops | registry :89-90 | covered |  |

#### fi: Cost and operations

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.O01 | Render time tracks output pixels almost linearly; ~16k reference tokens were almost free at 10 s (recomputed, holds) | FINDINGS:208-220 | cost | registry `:160-163` "no time was measured" | **currency** (C5) | **v**; currency in this note (triage 5) |
| fi.O02 | ~2.1 min per second of footage at 1.0 MP, ~1.5 at 0.7 MP (base, 20 steps) | FINDINGS:222-223 | cost | gv turbo ~61 s GPU per second at 1280×704 (LESSONS.md:58) | not ours (base model) |  |
| fi.O03 | `beta` scheduler, 20 steps, `res_multistep`; trained range 124-362 frames; 17k+5 grid at 24 fps | FINDINGS:225-227 | n/a | gv production-shots.py:121-122 defaults `res_multistep`/`simple`; ghost fix `er_sde`/`beta` per job | covered |  |
| fi.O04 | Four sheets at `max` with guides at 345 f: 29:49 (89 s/it). The "twice" claim is 1.39x per second (section 1) | FINDINGS:673-676 | cost | n/a | **currency** (C5, with the correction) | **v**; currency, 1.39x per second recomputed (triage 5) |
| fi.O05 | Shot costs: fl2va 362 f ~25 min; 124 f ~4.8-5 min; 209 f ~17 min, 362 f ~30 min | FINDINGS:673, FINDINGS:927, FINDINGS:1017 | cost | gv clips-h3.py ~20 min per 124 f (shared card) | note |  |
| fi.O06 | Switching modes swaps a 19.5 GiB checkpoint, so batch jobs by mode | FINDINGS:204 | ops | gv production-shots runs jobs in argument order | **adopt** (sort jobs by checkpoint) |  |
| fi.O07 | LoRAs are architecture-specific: a mismatched LoRA loads, logs "key not loaded" and changes nothing | FINDINGS:248-253 | ops | n/a | lead (a silent no-op class). "H3 has no LoRA stage" is superseded by the turbo LoRAs we run |  |
| fi.O08 | Partner nodes spend credits, and their names resemble the local nodes; check the category | FINDINGS:254-257; CLAUDE:58-59 | ops | covered by our vendor rules | covered |  |
| fi.O09 | The model list refreshes without a restart | FINDINGS:259-260 | ops | n/a | not ours (trivia) |  |
| fi.O10 | Workflow validation misses AUTOGROW sub-inputs and flags MATCHTYPE falsely, so clean validation proves nothing about reference wiring | FINDINGS:262-265 | ops | gv comfyH3Ref.ts:50 checks node classes, not reference sockets | lead |  |
| fi.O11 | Free VRAM before switching model families; leftover H3 weights OOM'd the upscale | FINDINGS:729; CLAUDE:57 | ops | gv trailer LESSONS.md:8 `/free` | covered |  |
| fi.O12 | The MCP job wait aborts after 30 min of silence; poll status | FINDINGS:679-680; CLAUDE:55-56 | ops | gv polls `/history` | covered |  |
| fi.O13 | Background tasks stop at 2 h; work in resumable chunks | CLAUDE:66 | ops | n/a | covered |  |
| fi.O14 | Stale inputs: frames read masters from ComfyUI/input, so delete both copies | FINDINGS:1021-1022 | ops | gv uploads with `overwrite=true` | covered |  |
| fi.O15 | Act 2: 20 shots plus 3 redos in ~8 h unattended | FINDINGS:714 | cost | n/a | practice |  |

#### fi: Upscale (B, L, N)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.U01 | SeedVR2 at 2x: ~100 s per 3 s. Native 4K turns skin painterly and OOMs without splitting. Prefer 2x plus Lanczos | FINDINGS:723-728 | L | not on disk; our x2 is LTX/H3 latent (gv comfyLtx.ts:60) | not ours (model) |  |
| fi.U02 | The upscaler drifts warm (+11 % saturation); `wavelet` colour correction restores it, re-using cached sampling | FINDINGS:730-733 | N | n/a | not ours (model). Lead: check our x2 for a level/saturation shift |  |
| fi.U03 | The upscaler caricatures small faces, and lower denoise doesn't help. Fix: detect faces on the source (YuNet), revert faces under 40 px to Lanczos, fade out by 80 px, max-pool over ±3 frames. Keeps 91 % of sharpness, adds no flicker (1.6 vs 1.24) | FINDINGS:734-743 | B, L | absent | lead (model-free rule; untested on our latent x2) | lead (triage 10) |
| fi.U04 | YuNet finds 9-21 px faces that mediapipe misses | FINDINGS:737-738 | B (QA) | gv identity.py face detector | lead (small-face detector for our face-floor checks) |  |
| fi.U05 | Upscaling sharpens contact errors, so run the grid pass before the 2x | FINDINGS:1006-1008 | D | = D01 | covered |  |

#### fi: README / CLAUDE.md

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| fi.R01 | Two released videos with edit, upscale and shot renders | README:7-12; `gh release view` | practice | n/a | verified (existence and sizes; duration from README) |  |
| fi.R02 | Stack: H3 fl2va + ref2va; Krea 2 and Flux 2 Klein stills; librosa beats; Demucs stems; faster-whisper word timings; SeedVR2 + YuNet | README:14-19 | I, K | gv: Codex stills, Gemini/Suno line times, "no stems" (lib/music-clip/types.ts:81) | stems and word timings: **test** (C1, K); image models not ours |  |
| fi.R03 | Make further angles, takes and fixes as edits of a liked frame, not regenerations. Recurring props get their own sheet. Signs are typeset plates | CLAUDE:63-65 | A, E | gv LESSONS.md:57 | covered (props → C4) |  |
| fi.R04 | Review visually (contact sheets, frame grids, short clips) and recommend one option | CLAUDE:61-62 | QA | gv music-clip sheets | covered |  |
| fi.R05 | Downloads need the user's OK naming file, source and size | CLAUDE:60 | ops | mem large-downloads-at-night | covered |  |
| fi.R06 | Copy scripts per project; never edit the originals | CLAUDE:29-33 | ops | n/a | not ours |  |
| fi.R07 | Publishing: CC0, videos as release assets | CLAUDE:70-79 | n/a | n/a | not ours |  |
| fi.R08 | ~59 GB of H3 weights; the NVFP4 text encoder wants Blackwell | README:61-62; FINDINGS:1062-1064 | ops | gv int8 convrot encoder (production-shots.py:45) | not ours |  |
| fi.R09 | A third video (Grounded) is kept local and not released | CLAUDE:19-23 | n/a | n/a | not ours (no evidence available) |  |

#### fi: Open questions (FINDINGS:1068-1101, 19 items)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|

#### pi: Song analysis and timing

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.M01 | Analyse the song once (tempo, beat grid, ranked windows) and time every shot boundary and every lyric tag from that analysis | P:36-44; T/beats.py:23-49 | K | gv `lib/music-clip/analyze.ts` timeline (beats, sections, lyrics) | covered (track-map-before-treatment) |  |
| pi.M02 | Rank test windows by on-beat onset contrast × beat steadiness × loudness, and require at least 8 beats per window | T/beats.py:33-46 | K | absent (no window ranking) | not ours: a probe-picking aid for beat tests, with no defect behind it |  |
| pi.M03 | Separate vocals and instrumental with Demucs before anything else | P:39-40 | I, J | gv `pipeline/yue2/post.py:11` has RoFormer and htdemucs stems; the music-clip path does not use them | test (enables M05, E01) |  |
| pi.M04 | Get word-level lyrics from Whisper large-v3 on the isolated vocal. Whisper misses lines on the full mix. Use overlapping 30 s windows at a 15 s step and keep each word from the window where it sits in the middle 15 s; VAD off, no conditioning on earlier text | P:41-44; NMP/whisper_windows.py:6-16 | H, K | gv: Gemini or Suno alignment, onset-snapped (`align.ts`) | covered by another mechanism; lead for tracks without a Suno grid |  |
| pi.M05 | When the tracker misses an intro (the first beat found at 7.85 s over a whispered intro), extend the beat grid backward at the measured step so intro cuts still land on beats | NMP/shots.py:15-17 | K (intros) | gv `assemble.mts:43-48`: past the grid, the keyframe's own t stands | test (blocker 7) |  |
| pi.M06 | Snap every shot start to the nearest beat. 0 s and the song end stay put. The last shot ends on the last beat, then black to the song end | NMP/shots.py:122-139; NMP/assemble.py:31 | K | gv `assemble.mts:44-48` snaps within half a beat | covered |  |
| pi.M07 | Every shot fits one render: 0.8 s < length ≤ 5 s, asserted when the list is built | NMP/shots.py:160 | K, C | gv `shotlist.ts` refuses shots over `maxShotS` | covered |  |
| pi.M08 | Shot lengths: sung lines get two bars (8-9 beats), single-gag inserts get one bar (4 beats), nothing is longer than 5 s; the shot list is data that the markdown is generated from | NMP/shots.py:6-10, 146-171; recomputed stats above | K, M | gv LESSONS:65 "1-2 bar independent shots, hard cuts, about 12 cuts a minute" | covered; practice corroboration (17.4 cuts a minute, 4:01) |  |
| pi.M09 | Alternate the lead's sung shots with silent gag shots of other people (42 sound changes in 69 pairs, never more than 4 sung shots in a row) | NMP/SHOTLIST.md:49-182; stats | M, K | absent as a rule | lead (craft, one voice) | recomputed by the miner from the shot list; not at a line |
| pi.M10 | One location and one costume per section. The costume changes in an instrumental transition shot (revolving door into the office, a van wipe into the dress, night jacket, robe at home) | NMP/SHOTLIST.md:92-100, 132-137; NMP/shots.py:53-58, 81-86 | A, M | absent | test (wardrobe changes made legible by a motivated transition: blocker 1, class A) |  |
| pi.M11 | A comic B-plot threads the whole video (the pig and its owner in 10 shots across 7 sections), and the finale brings back everyone the lead passed that day | NMP/SHOTLIST.md:12-13, 167-172; NMP/frames.py:378-381 | M | absent | lead (story device; blocker 6, one voice) | recomputed by the miner from the shot list; not at a line |
| pi.M12 | End the video in the picture on the last beat (a lamp clicks off "at 00:02.500"); drop a shot so the climax pose lands on the outro downbeat | NMP/queue_shots.py:110; NMP/shots.py:112 | K | gv `tailTake` | converges-with gv SKILL:173-175 (endings); test the timed-event half (see M27) |  |
| pi.M13 | Longer than 15.08 s (362 f): split into two renders, ideally two angles to intercut on the beat. Shorter than 5 s: render 5 s and trim | P:51-53; NF/SHOTLIST.md:3-5 | C, K | gv `production-shots.py` 17k+5 grid; H3 124-frame floor (`comfyH3.ts:28`) | covered |  |

#### pi: Audio pinned into the render

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.A01 | Lip sync and beat timing come from the song slice pinned into the render, not from lyrics in the prompt | P:93-95; SK:59 | I | gv `production-shots.py:107-111` anchors `audio` at frame 0 (optional); `clips-h3.py:113-126` pins no audio | covered in the ref2va runner; **adopt** for the fl2va music path (E02) |  |
| pi.A02 | **Per shot, choose what the render hears: the full mix where someone lip-syncs, the instrumental stem where nobody should (otherwise whoever is on screen mouths the lyrics).** A whole video with no singer pins only the instrumental | P:54-55; SK:42-44; NMP/queue_shots.py:3-4, 148-150; NF/SHOTLIST.md:27-28; GR/SHOTLIST.md:9-10; GR/queue_shots.py:3, 88-89 | I, H | gv: no per-shot stem choice. LESSONS:73 measured the mouth open in 43-49 % of samples with the full mix and 0 % with a 220 Hz low-pass | **adopt/test** (E01; blocker 5, converges-with LESSONS:73) | **v**; landed as a voice (triage 1); arm leg on jdmv A2 |
| pi.A03 | Each shot's slice starts on the slot's first beat and runs the render length + 0.4 s, padded with silence, 44.1 kHz stereo; the render starts on that beat too, so the mouth is aligned at offset 0 | NMP/queue_shots.py:144-150; NF/queue_act2.py:75-78; GR/queue_shots.py:83-89 | I, K | gv LESSONS:62: cut the slice 0.25 s before the slot when 6 head frames are dropped | covered (same principle) |  |
| pi.A04 | The pinned audio is a guide that is re-injected every step and never denoised. The same prompt and seed without it is the baseline for judging whether audio drives timing | T/build_beat_test.py:1-7, 63-72 | I | gv `production-shots.py:107-111` uses the same node | covered |  |
| pi.A05 | A sung line is a `<d>[English] lyric</d>` tag inside "She (S1) sings ... her lips shaping every word clearly"; a spoken bridge uses a "speaks in rhythm" template | NMP/queue_shots.py:25-26, 114-116 | I | gv `comfyH3Ref.ts:37` speakingPrompt uses `<Audio 1>` wording | covered by another wording; note only | held: voice on the speech-form row (mw note) |
| pi.A06 | Long sung renders time each lyric line in the prompt ("At 00:03.800 he (S1) sings <d>...</d>"), with offsets from Whisper on the isolated vocal | NF/prompts/shots/make_prompts_act2.py:3-4; NF/prompts/shots/make_prompts.py:89-96 | I, H | absent | test (pairs with A02; the sibling's FINDINGS carries the measurement) | **v**; held: voice on the speech-form row (mw note) |
| pi.A07 | Pinned stems: `mix` for sung shots, `inst` for the rest, chosen per shot in the spec table; crew inserts with no singing pinned `mix` because the intro has no vocal | NF/queue_act2.py:28-61 | I | absent | covered by A02 | landed as a voice (triage 1) |

#### pi: Characters, props, sets, text

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.C01 | Build the face first: one close-up chosen from 16 candidates; adjust a single attribute by edit (hair to brunette, 8 phrasings) rather than regenerating | NMP/SHOTLIST.md:21; NMP/prompts/faces/*.txt | A | gv: Codex image_gen with references (LESSONS:39-42) | covered (Flux and Krea retired 11-08; the order is model-free) |  |
| pi.C02 | Eight face views come from one face, phrased as camera moves ("Rotate the camera 45 degrees to the left"), and include expressions (singing, sly, eye-roll) | P:62-65; NMP/prompts/cast/singer_views.txt | A, B | gv LESSONS:39 (three references: portrait, medium, wide) | test (camera-move phrasing on Codex image_gen; model-specific) | **v**; as miner |
| pi.C03 | Body sheet: three full-body views (front, side, back), feet visible, grey backdrop, **hands empty**; then a combo sheet of the body sheet stacked over the face sheet. The face sheet carries identity, the body sheet carries costume | P:66-69; NMP/prompts/cast/singer_body1.txt; NMP/make_sheets.py:12-17 | A | gv: character sheet plus room plate | covered (reference-shows-only-invariants); practice corroboration |  |
| pi.C04 | Every costume change is an edit of the body sheet ("Change only her clothes in all three views"), never a regeneration from the face. One combo per costume | P:70-71; NMP/prompts/cast/singer_costumes.txt; NMP/make_sheets.py:29-33 | A | gv LESSONS:41: references carry wardrobe; name what she is NOT wearing | covered (registry: a state that must vary gets its own reference) |  |
| pi.C05 | **Anything that must look the same twice (a cup, a baby, a host) gets its own reference sheet; a prop held in a hand is an edit of the body sheet so it is held. Prompts alone gave a different cup, baby or host every time** | P:155-156; SK:69-70; NMP/frames.py:323-331, 347-367; NMP/make_sheets.py:37-39; NMP/prompts/cast/cup.txt, trench_cup.txt, baby.txt | E, A | gv: no prop-sheet rule; class E is open | **test** (E05; blockers 3 and 1) | lead (triage 6) |
| pi.C06 | State the prop's scale ("about as tall as her hand is long", "fits in the palm of his hand") | P:79; NMP/prompts/cast/trench_cup.txt; NF/prompts/shots/make_prompts.py:27-29 | E | gv SKILL:271 "hands at natural scale" | covered |  |
| pi.C07 | A text prop survives when the word is quoted in the retention line (a gold "FUCK" stayed legible) | P:77-78; NF/prompts/shots/make_prompts.py:53-54 | O | gv rule: text lives in the edit layer | not ours (our rule keeps glyphs out of generated frames; class O is solved by rule) |  |
| pi.C08 | Signs and screens with words are their own text-to-image plate with the words in quotes. Image edits garbled them ("BA ANC", "SALESNDE", "A ART"); spelling a word letter by letter in an edit also failed; the plate spelled it right 4 times of 4 | P:156-157; SK:71; NMP/make_sets.py:61-64; NMP/frames.py:293-309, 410-412 | O | gv: text in the edit layer | not ours (same reason as C07); the "4 of 4" is one model's |  |
| pi.C09 | An H3 sign changed letters mid-shot (DELI grew a letter); fixed by stating "always reads exactly DELI, four letters" and re-rolling | NMP/queue_shots.py:101; NMP/takes.py:4 | O | gv SKILL:342-343: a stencilled serial spreads by 3-4 s | covered (converges) |  |
| pi.C10 | Sets are text-to-image plates of each location, empty, 2 takes each; locations are carried by images, never prose | P:75-76; NMP/make_sets.py:1-3, 75-76 | C, F | gv LESSONS:42, 57 (master room plate; start from a still) | covered |  |
| pi.C11 | **The lead owns one colour, and every set is kept free of it** ("the singer is the only purple thing in the picture") | NMP/make_sets.py:2-3; NMP/SHOTLIST.md:10, 25 | A, B, D | absent | **test** (E06: an identity cue that works at small face sizes) | lead (triage 3) |
| pi.C12 | **A look or colour rule in a shared prompt string leaks into every shot that carries it.** "She is the only person wearing purple", sent with no her in frame, dressed a stranger in purple; a crowd came back in lavender. Fix: a separate look line for shots without her, which names the others' colours ("grey, navy, brown, denim, red and green"), and "she alone wears violet" | SK:72; NMP/frames.py:28-29, 284-292, 317-320 | A, D (look-alike strays) | gv SKILL:269: ONE style sentence verbatim in every frame | **adopt** (E07; blocker 1 strays) | lead (triage 3) |
| pi.C13 | A cast group is restyled per era by editing the lineup's clothes, then a fix pass gives each person back their face by naming them in left-to-right order | GR/prompts/cast/eras.txt; GR/prompts/cast/face_fix.txt | A | absent | converges-with the sibling's FINDINGS §12; lead here |  |
| pi.C14 | One character at two ages (now and flashback) gets two face sheets and separate combos; a mirror shot carries both | GR/SHOTLIST.md:16-17, 92-94; GR/queue_shots.py:37 | A | absent | covered (a state that must vary gets its own reference) |  |
| pi.C15 | A recurring extra who must be the same person (the host, the baby) gets a card; "the only man in a Hawaiian shirt", plus the other guests' clothes named, removed a second host | NMP/frames.py:347-367, 407-409 | D, A | registry reference-role-map rule 5 | covered (practice corroboration) |  |

#### pi: First frames (stills that start each render)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.F01 | **One master frame of the lead per place; every other angle in that place is an edit of the master, not a fresh composite from the empty plate.** Fixes are edits of the liked frame | P:158-159; SK:66-67; NMP/frames.py:11-14, 61-63 | A, C | gv LESSONS:57 (a frame of a kept take, or a 2-4x crop of one); registry generated-shot-sourcing star topology | covered; practice corroboration |  |
| pi.F02 | **Shots without the lead start from the empty plate, not from her master; otherwise she takes over the action or appears twice.** Seen as she became the tangled dog walker, she stood on the stairs AND on the sidewalk, and a canvasser came back as a second her | SK:67-68; P:159-160; NMP/frames.py:299-302, 311-315, 469-472 | D (doubles), A | absent | **adopt** (E08; blocker 8) | held: voice on icfs (triage 2) |
| pi.F03 | The plate is image 1 and sets the resolution; up to 3 character references follow; the prompt names "the woman from image 2" | T/build_flux_multiref.py:1-5, 18-36; NMP/frames.py:57-63, 536-538 | A | gv LESSONS:42 (image 1 = the set) | covered |  |
| pi.F04 | Three people in one composite: the two most prominent hold and the smallest slips. Repaint that one, then **composite only the repaired region back**, because a repaint bleeds the fixed identity onto the most prominent face. Small colour errors get a hue mask, not a regeneration | P:83-86; SK:64; NF/SHOTLIST.md:43 | A, D | registry partial-regeneration-seams (video); absent for stills | test (E09; blocker 1 with 2+ characters) |  |
| pi.F05 | Pass a face close-up master alongside the combo sheet as an extra identity reference in every frame composite | GR/prompts/frames/make_frames.py:10-26 | A, B | gv LESSONS:39 | covered (converges) |  |
| pi.F06 | First frames are staged at the exact render size (fitted and cropped to 1120x640); the full-size frame is kept separately | NMP/frames.py:512-517 | L | gv renders at 1280x704 from keyframes | covered |  |
| pi.F07 | When a "one pig" sentence still gave two pigs, go back to the earlier one-pig frame and edit only the umbrella into her hand | NMP/frames.py:404-406, 416-419 | D, E | absent | covered by F01 (edit the liked frame) |  |
| pi.F08 | Fixes are appended as passes at the end of the frame file, so every frame's history stays readable; re-rolls use seed offsets of 1000 × n | NMP/frames.py:283, 322, 425, 463; NMP/frames.py:528 | — (process) | gv ledger.jsonl per take | covered |  |
| pi.F09 | A shot that repeats the previous shot's angle, first empty and then with her, reads as a mistake: change the angle | NMP/frames.py:437-450 | K, M | gv SKILL:273 "every cut carries something across it" | covered |  |

#### pi: Render recipe (H3)

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.R01 | NMP variant: fl2va, 5 s (124 f), the frame at frame 0 as `first_frame`, the slice pinned, 1120x640, 20 steps, res_multistep sampler, beta scheduler, BasicGuider (CFG 1), seed 51000 + shot index + 1000 × re-roll; about 5 min a shot on a 5090 | P:162-163; NMP/queue_shots.py:19, 144-157; T/build_beat_test.py:20-52 | L | gv `comfyH3.ts:27-37`: Flex 6-step, 1280x704, 124 f (operator pick 11-19) | not ours (our sampler was decided by blind pick); seed scheme covered |  |
| pi.R02 | NF and GR variant: ref2va with the character combos + the set plate (+ props), `ref_image_size=max`, the slice pinned, and a first frame pinned through AddGuide where composition matters; about 2 min of render per second of video | P:90-99; NF/queue_act2.py:82-83; GR/queue_shots.py:94-95 | A, C | gv `production-shots.py` ref2va turbo with `match` | not ours (turbo LoRA wants `match`, T/build_r2v.py:24) | **v**; lead (triage 5): the turbo LoRA's own setting is match (tools/build_r2v.py:23) |
| pi.R03 | The ref2v prompt has six fields: subject_definitions, summary, retention_analysis, detailed_description ([Shot 1]), overall_soundscape, non_diegetic_music. Shared subject blocks are generated by code, so every shot describes each subject with identical wording | P:96-98; NF/prompts/shots/make_prompts.py:1-2, 71-78 | A | gv `production-shots.py` docstring round 3 (same six-field format); gv SKILL:269 (fixed phrase) | covered |  |
| pi.R04 | Retention mode by reference kind: people and props `fully_preserved`, sets and studios `attribute_transfer` | NF/prompts/shots/make_prompts.py:43-62; GR/prompts/shots/make_prompts.py:40-49 | A, C | absent in tracked gv code (the job prompts live outside the repo) | test (low cost; one voice) | **v**; lead |
| pi.R05 | fl2va prompt: "At 0.00 seconds ... <Picture 1> (from [Shot 1]) is fully referenced", then one style sentence, the action, ONE camera sentence from a fixed vocabulary (Static; pushes in with small amplitude at slow speed; Tracking/Truck/Crane/Arc with amplitude and speed; handheld follows the action), a diegetic soundscape per location, and a constant music line | NMP/queue_shots.py:22-37, 114-119 | F | gv `clips-h3.py:75-79` (motion line only) | test (structured fl2va format; the camera vocabulary converges with gv LESSONS:60) |  |
| pi.R06 | An event inside a shot is timed in the prompt to land on a beat ("snapping into a V ... at 00:02.800", "clicks off the table lamp at 00:02.500") | NMP/queue_shots.py:104, 110 | H | absent | **test** (E10; blocker 3) |  |
| pi.R07 | **Many reference sheets make H3 open on, or cut to, the sheets on a grey backdrop. Fixes: pin a frame of the set at frame 0; when a start frame already holds the people, drop their sheets and describe them in prose (the plane shots: cabin plate only); in the edit, skip opening frames that show a sheet** | P:108, 131; SK:61-62; GR/prompts/shots/make_prompts.py:109-111; NF/queue_act2.py:54-56; NF/assemble_full.py:48-49, 66-77 | D (sheet ghost), C | gv LESSONS:58, 75: turbo LoRA 0.6 + er_sde/beta, 0 ghosts in 100 takes | **test** (E11; converges-with LESSONS:58 on the defect, a different mechanism) | lead (triage 4) |
| pi.R08 | A tracking shot loses the set mid-move: pin both ends (AddGuide at frame 0 and at frame -1). For the dance-line pickups, both ends are crops of the wide take, so identities and the stage come from there | P:109; T/build_beat_test.py:73-79; NF/queue_act2.py:54-56; NF/prompts/shots/make_prompts_fix.py:1-3 | C, F, A | gv LESSONS:57 (crops as start frames), 72 (end anchor: arrival 2.1 off the target against 4.6) | covered; the crop-at-both-ends variant converges with LESSONS:57 |  |
| pi.R09 | A van wipe changes costume inside one shot: start frame (tracksuit), end frame (sequin dress, van leaving the frame), and the take starts 1.2 s late in the edit so the reveal lands in the slot | NMP/queue_shots.py:20, 83; NMP/frames.py:199-204, 413-415; NMP/takes.py:3 | K (transitions), A | gv `clips-h3.py:20-21`: a location change gets no end frame | **test** (E12; blocker 7: our r23 "cannot develop transition between two cuts") |  |
| pi.R10 | Crowd dances from a wide static camera barely move. Go closer, move the camera, and name the routine ("kicks a leg high on every beat"); the result is still modest | P:110; SK:63; NF/SHOTLIST.md:82, 91-92 | G | gv LESSONS:59 (rhythmic per-shot action), 73 (dance only in choruses) | covered (converges) |  |
| pi.R11 | Camera behind a set flat goes black: cut those frames. A brief glitch (extra prop, grey flash): trim around it | P:111-112; NF/assemble_full.py:53-55 | D, C | gv SKILL:260-263 (trim to the clean part) | covered |  |
| pi.R12 | Three matched shots far apart in the video share one seed, one prompt skeleton and one camera move, with start and end frames from one cabin layout redressed per era. A/B needed a slower push to keep the door in view; C's mid-shot transition is a curtain | GR/SHOTLIST.md:70-88, 135-137; GR/queue_shots.py:61, 92 | C, M | absent | lead (motif device; blocker 4, one voice) |  |
| pi.R13 | When a take decays later (the terminal interior; a radar dome that morphs after 3.6 s in every take), use the clean head, slowed to x0.5 if needed | GR/SHOTLIST.md:130-139; GR/assemble.py:16-17 | D, L | gv SKILL:261-263: slowing a clean 40 % reads as slow motion; x0.87 is fine | not ours (our measured limit is stricter) |  |
| pi.R14 | Background planes hung "like models on strings" in a café window: re-render the frame without them | GR/SHOTLIST.md:145-146; GR/queue_shots.py:54-55 | E, D | absent | covered by S01 |  |
| pi.R15 | "Describe what you want, never what you don't: naming an unwanted thing summons it" | SK:60 | E, D | gv LESSONS:61: "empty hands, no instrument anywhere" drew no guitar (2 of 2); gv SKILL:388-389: prohibitions go in the positive line | not ours: **conflicts** with our measured LESSONS:61; NMP's "one pig in the whole picture" still gave two (frames.py:404-406, 416) | lead (triage 7) |
| pi.R16 | Turbo strength help text: raise toward 1.2 for ghosting, lower to 0.9 if over-sharp | T/build_r2v.py:144 | D | gv LESSONS:58: 0.6 + er_sde gave 0 ghosts in 100 | not ours (unmeasured help text, against our measurement) |  |
| pi.R17 | A reference video socket wants frames (GetVideoComponents). Tokens are (W/32)(H/32) per 2-frame block (121 f at 896x512 is about 27k); keep the reference small | T/build_r2v_video.py:7-23 | — | gv `production-shots.py:94` refVideos | covered (cost note is a lead) |  |

#### pi: Restyle (v2v) and the LTX fallback

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.V01 | Depth-locked restyle on LTX 2.3 IC-LoRA Union: VideoDepthAnything instead of per-frame MoGe ("control flicker becomes output flicker") | T/build_v2v_ltx.py:12-17 | C, L | gv has LTX 2.5; no IC-LoRA union in tracked pipeline | lead (cluster blocker 4: depth vs canny; the model is not ours) | **v**; as miner |
| pi.V02 | Canny keeps design lines that depth loses but crawls on noisy sources; a clean engine render is its best case. Pose discards the whole scene, so the background drifts far more | T/build_v2v_ltx.py:126-143 | C, G | gv LESSONS:50 (depth capsule kept arms where OpenPose folded them) | converges-with LESSONS:50 (on pose's weakness) |  |
| pi.V03 | Estimated depth imports the filmed scene's scale (desk boxes become desk-height rocks); authored geometry at the target scale does not | T/build_v2v_ltx.py:146-149 | F, L | gv LESSONS:71 (blockout + painted master) | covered (converges) |  |
| pi.V04 | Restyling changes surfaces, it does not add set dressing: anything that differs must be in the geometry | GR/SHOTLIST.md:85-88 | C | gv LESSONS:76 (paint every wall a move reveals) | covered |  |
| pi.V05 | IC-LoRA dimensions must be multiples of 64; distill LoRA 0.5, 8 steps, CFG 1, Canny 0.4/0.8, VDA input 518, max_res 1280 | T/build_v2v_ltx.py:222-231, 373-390 | — | not on our stack (LTX 2.5) | not ours |  |

#### pi: Review and QA gates

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.Q01 | A frame grid for every render: six or eight evenly spaced frames, each labelled with its time; the row label carries first and last frame mean luma (catches darkening and black) | NMP/review_shots.py:1-33; NMP/grid.py:16-27; NF/review_act2.py:1-4 | C, N | gv contact sheets at 0/20/40/60/80/100 % (SKILL:260) | covered |  |
| pi.Q02 | **Look for contact errors (limbs through objects, duplicated people, floating props, misspelled text) before the 2x upscale, which makes them leap out.** v4's notes were all contact errors seen on the 2x cut | P:164-165; SK:73-74; NMP/SHOTLIST.md:37-39 | D, E | gv SKILL:203-206 (full size; contact only shows at full size or in motion) | covered (converges) |  |
| pi.Q03 | Lip-sync score: mouth aperture = inner-lip gap / outer-eye distance (scale-free), Pearson against the vocal RMS envelope at lags -6..+12 frames, with a null of 1000 circular shifts. Crop and enlarge small faces first; judge clips under about 8 s by eye | T/mouth_track.py:4-30; T/lipsync_score.py:1-64; P:117-120 | I | absent in tracked gv code (lab tools only, outside the repo) | **test** (E13; blocker 5) | lead (triage 9) |
| pi.Q04 | The strongest evidence that the pinned audio drives the mouth is agreement between the mouth traces of different renders of the same slice | P:120-121 | I | absent | test (folds into E13) | lead (triage 9) |
| pi.Q05 | Beat-sync score: motion energy peaks against the beat grid (vector strength, with a null of 2000 circular shifts) and motion against music onsets at lags; only valid with a static camera | T/beat_sync_score.py:1-112 | G, K | absent | lead (blocker 2 or 7 metric; one voice) |  |
| pi.Q06 | Face size per edit piece (median of the largest face over 5 sampled frames) | T/face_sizes.py:1-31 | B | gv: the face floor rule (about 80 px), no tool in the tracked repo | test (cheap gate for class B) |  |
| pi.Q07 | Three review rounds on rough cuts (v1 user notes, v2 transitions, v3 contact on the 2x cut); each note is a timestamp and a symptom fixed in the frame spec | NMP/SHOTLIST.md:37-43; NMP/frames.py:322-496 | — | gv SKILL:198-206 (note rounds) | covered (converges) |  |

#### pi: Edit and assembly

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.E1 | **The edit is a list of (clip, song start, song end, source offset). Lip-synced pieces play at 1x from their song-aligned offset; renders start on the slot's first beat, so offset 0** | P:125-130; NMP/assemble.py:1-6, 27-31; NF/assemble_full.py:3-9 | I, K | gv `assemble.mts:60-61` stretches every clip to fill its span (x1.8 by design for H3 action, `clips-h3.py:14-15`) | **adopt** for sung shots (E03; registry segment-on-the-master-clock already calls stretch a rate error) | covered; spec M5 (triage 11) |
| pi.E2 | **Intercut two renders of the same slot every 6 or 8 beats. Silent pieces resume each take on its own clock, where the take's previous piece stopped (no action repeats). Sung pieces play from the song-aligned point** | P:130; NF/assemble_full.py:23-31, 49, 51, 60-65, 66-77 | K, C | registry coverage-across-the-phrase (same slice, cut from the map) | covered; **currency** (shipped practice; the own-clock rule for silent intercuts is new, E04) |  |
| pi.E3 | Skip opening frames where a render shows a reference sheet (1.217 s); frame 0 of a guide-pinned render is a blend smear, so start at 0.125 s | P:131; NF/assemble_full.py:48-49, 78 | D | absent | test (folds into E11) | lead (triage 4) |
| pi.E4 | A render shorter than its slot holds its last frame (the opening shot holds its first); the last shot fades out over 4 s | GR/assemble.py:1-4, 46-51 | K | gv SKILL:321-324: a 0.1-0.27 s held last frame reads as lag; slow to fill | not ours (our measured verdict); GR holds were 0.24 s and 1.3 s by design |  |
| pi.E5 | Missing renders become grey slates, so a partial cut still plays | NMP/assemble.py:5-6, 44-48 | — | gv `assemble.mts:56` exits on a missing clip | lead (convenience) |  |
| pi.E6 | Transitions (wipes, swipes, whip-pans) are made in the edit; renders stay clean. The exception is an in-render wipe (R09) | NF/SHOTLIST.md:32 | K | gv SKILL:417-418 (joins composed with handle frames) | covered | **v**; as miner |
| pi.E7 | Per-take choices live in a takes table with the reason for each re-roll ("r2: the DELI sign grew a letter") | NMP/takes.py:1-18 | — | gv ledger.jsonl | covered |  |

#### pi: Upscale and finishing

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.U01 | SeedVR2 3B at 2x with wavelet colour correction, segmented at the edit's own cuts (seams are invisible, the run resumes); 15.1 s segment cap; free VRAM first; two attempts; warn on a frame-count mismatch | P:135-137; NMP/upscale_shots.py:1-71; NF/upscale_full.py:1-37 | L | not on disk (our x2 is inside the LTX graph, `comfyLtx.ts:60`) | not ours |  |
| pi.U02 | Each shot is cached under a hash of its piece, so after fixes only changed shots re-upscale | NMP/upscale_shots.py:4-6, 34-36, 59; P:167-168 | — | n/a | not ours (no post upscaler); lead if one is adopted |  |
| pi.U03 | SeedVR2 `denoise` < 1 switches restoration off; it is not "gentler" | SK:65; T/build_upscale.py:23 | L | n/a | not ours |  |
| pi.U04 | The upscaler turns faces narrower than 40 source px into crisp wrong caricatures. Revert faces under 40 px to a plain Lanczos resize, fading out by 80 px; head ellipse at 0.95w × 1.15h, raised by 0.1h; masks max-pooled over ±3 frames so a detector dropout does not pop; YuNet threshold 0.5 | P:138-140; T/face_composite.py:1-11, 41-52, 60-61, 67, 71-88 | B, L | n/a (no post upscaler); gv face floor about 80 px | lead (model-free if we ever add a post upscaler; the 40-80 band matches our face floor) | lead (triage 10) |
| pi.U05 | For 4K, resize the 2x result; native 4K SeedVR2 is 3x slower and painterly | P:141 | L | n/a | not ours |  |
| pi.U06 | Grade presets: curves, contrast 1.22-1.40, saturation 0.80-0.88, colour balance, vignette | T/grade.sh:9-23 | N, L | gv explicit-range colour rule (LESSONS:77) | not ours (look-specific) |  |

#### pi: Operations and budget

| id | Rule, our words | Evidence | Class | Ours | Miner | Lander |
|---|---|---|---|---|---|---|
| pi.O01 | Free VRAM before switching model families; poll the queue, never hold a wait over 30 min; queue batches unattended | SK:33-36; NMP/waitn.py; NMP/comfyq.py | — | gv queue etiquette (SKILL:325-327), idle-queue alarm (LESSONS:78) | covered |  |
| pi.O02 | Budget for 71 shots: about 35 min of first frames, about 6 h of H3 first pass, about 3 h of re-renders over three review rounds, 2 h 45 min of upscale. NFAA: about 35 renders at 5-15 s, about 15 h | P:170-182 | — (cost) | gv retake about 25 min in a chain, plus downstream re-renders (our-bugs.md:39-41) | covered (evidence for independent shots: an NMP retake is about 5 min and touches nothing else) |  |
| pi.O03 | Two Python environments (mediapipe needs numpy<2; librosa needs numpy>=2) | P:25-27 | — | n/a | not ours |  |
