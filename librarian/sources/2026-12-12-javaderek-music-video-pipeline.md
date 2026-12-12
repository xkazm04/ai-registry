---
source: "github:JavaDerek/music-video-pipeline @ bf4534a5"
kind: first-party-practitioner-account
url: https://github.com/JavaDerek/music-video-pipeline
title: "music-video-pipeline: deep sweep of the README, the agent file, the architecture doc, the shot-writing guide, the render corpora and the other design docs"
author: "JavaDerek (owner) and the repository's agents"
licence: MIT
words: 145132
extracted: 781
accepted: 2
declined: 0
leads: 24
already_covered: 8
untriaged: 0
currency: 5
dispatched: 0
applied: 2
shipped: 0
held: 1
fetches: 0
run_id: javaderek-music-video-pipeline-deep
siblings: 1
rescan_when: "the held Unlatched replica gets its verdict (shift-replica-jdmv-unlatched-storms-method); gravitone builds spec G5 or G7 and measures it; the owner publishes the measurement folders the docs cite; or 8 weeks elapse (2027-02-06)"
---

# music-video-pipeline, deep sweep, mined under /shift, 2026-12-12

Plan `plan-20261211-210542`, cluster `javaderek-music-video-pipeline-deep`: 7 scoped rows over one repository at
`bf4534a5` (2026-12-08, MIT), so **one voice**. No earlier note exists for it. The repository turns a finished
song into a music video on a local audio-driven video model (the same family as our default H3 route), one
generated shot per lyric chunk, and its prose is unusually measured: most rules carry an issue number, an
identical-seed A/B or a viewer report. Two shipped videos, "Deathless" (8:32) and "The Lucky Ones", are its
practice evidence, and the plan names a third, "Storms", as the method to replicate.

Seven miner seats read README.md (2,116 lines), CLAUDE.md (278 lines, two seats), docs/ARCHITECTURE.md with the
code it names, docs/shot-writing-guide.md, the three corpus docs and the remaining 26 docs. They wrote 781
catalogue rows. They are merged below in our words.

**Outcome.** Two amendments land at +3 in `task` mode, verdict unmeasurable. Both have a second voice measured on
our own model, and both were checked in the clone and in gravitone's lessons:

- **A still-started shot's size is set in the still, not in the words**
  (`cinematic-language/camera-position-semantics`, decision rule appended). The source measured it on 39 sung shots
  and one speaker; our music-clip lab measured it on 23 shots from the other side.
- **A non-singing face is quieted in the audio's spectrum, not in the prompt or the level**
  (`music-video-production` golden path, appended to "Sync is a claim"). The source showed rewording and a -60 dB
  cut both fail; our lab showed a 220 Hz low-pass take the mouth from 43-49 % open to 0 %. This also corrects the
  golden path's one-render remark that the bed was not mouthed.

Everything else is held, a lead or a builder spec. Every GPU proposal from the four miner proof sections
(readme P1-P3, claude-1 P1-P3, arch P1, shotguide P4, corpus P4) is folded into **one held full-video replica**,
`shift-replica-jdmv-unlatched-storms-method`: a 60-90 s section of the Unlatched track made with the source's
method end to end, with single-variable arms where a miner proposed a separate proof.

**Changed from the miners, and why.**

1. *The exclusion-clause finding drops from content to a lead (+2).* Claude-1 C1 and arch C1 proposed it as new.
   `prompt-dialect-matching` already says positive phrasing belongs to the classes where a negated noun pulls its
   concept in, and `negative-prompting` already caps prose negation at one tight clause on a model with no negative
   channel. What is new is the falsifier note (the clause is inert where the scene already invites the noun), which
   is one voice.
2. *The non-singing mouth lands with the source's own correction, not arch C2's remedy.* Arch C2 (and the
   `config.py:452-474` docstring it cites) says to attenuate the stem. CLAUDE.md:68 records that a -60 dB slice did
   nothing (#90, closed) and the field was left unset. The docstring is marked "Unverified against a render"; the
   later line is a measurement, so this is not a self-contradiction picked, it is a hypothesis superseded.
3. *Grammatical subject (readme K1, +3 proposed) is a lead at +1.* The A/B (#26) is told in prose without counts,
   our "move never performed" failures are not tests of sentence grammar, and the repository's own pop-beat corpus
   declines a subject-position lint as "necessary but not sufficient".
4. *Start-frame face gate (readme K2, +3 proposed) is a spec, not content.* `generated-shot-sourcing` rung 2 already
   says a single-image anchor locks identity; what is new is the gate, and its floor was calibrated on real photos,
   which the same repository says do not transfer to generated faces (claude-2 K2).
5. *Leading vocal offset (claude-1 C3) is a replica arm at +2,* because our own lesson that the slice's absence,
   reference or frame-0 anchoring made no visible difference (music-clip LESSONS.md:63) argues against it.

## Verification of the miner reports

The reports are leads. The lander re-read the clone and gravitone at `19c89737`, nothing was executed in either,
and every script ran outside the clone.

- **Every catalogue row, mechanically.** A script parsed each row's citation (file:line, with the report's short
  names such as README, guide, syncscore.md resolved to the file), pulled the numbers from the row's rule and
  looked for each within the cited lines ±3.
  - 781 id rows: R01-R128, J01-J131, C2-01..63, A01-A118, S01-S66, DC/SC/VD 93, D001-D182.
  - **322 rows (41 %) had at least one number confirmed at the cited place.** 453 carry no number to check; their
    citation resolved and was in range. 1 row (rest D, one line) had no parsable citation.
  - 5 rows missed, each read by hand: J43 ("8.5 minutes", written "eight and a half" at :47, holds); A21 (issue
    #132 is at `alignment_quality.py:1931`, not :656, holds); A59 (2^64-1 written as `0xFFFF...` at
    `workflow_graph.py:175`, holds); A114 (`faces.py:118`, not the config lines cited, holds); D013 (the 4.16 ->
    7.15 -> 8.37 line is `syncscore.md:83`, not `spoken-script-guide.md`, holds). No row was found wrong.
- **Load-bearing rows read by hand at the cited line:** CLAUDE.md:38, :45, :46, :47, :52, :60, :66, :68, :83;
  README.md:107-116, :538-559, :844-852; `spoken-script-guide.md:186-200`, :300-310; `desync_risk.py:10-32`,
  :100-130; `config.py:452-474`; `slicing.py:1316-1325`; `voicing-corpus.md:121`; `shot-writing-guide.md:27-34`,
  :935-947; `deathless-render-corpus.md:207`, :429. All hold as the miners report them except where corrected below.
- **Gravitone, read at `19c89737`:** `clips-h3.py:31`, :45, :60, :75-92, :122-123; `comfyH3.ts:33-37`;
  `assemble.mts:44-61`, :73, :79; `lyricsParse.ts:37`, :64-67; `production-shots.py:4-24`, :90-124;
  `vlm-probe/identity.py:20`, :113-114; `trailer/rushes.mts:12`, :21; music-clip LESSONS.md:38-80;
  trailer-clip LESSONS.md:6.
- **Miner errors corrected:**
  - arch A38 / C2 omit CLAUDE.md:68's measured null for level (claude-1 J64 has it).
  - readme R99's reseed stride is 2654435761, not 2^32 (arch).
  - readme R83 describes cinematography as unrendered; it was rendered 2026-09-20 (rest).
  - The guide's and the README's desync face ranges differ: the README uses medians (0.0557-0.1982 noticed,
    0.0090-0.0441 not, `desync_risk.py:104-125`), the guide max values (0.0778-0.2101, 0.0120-0.0474). Both
    are right for their statistic; the band is 0.0474-0.0778 on max, n = 7, one render.
  - "4:22, about 36 shots" in the README is The Lucky Ones, not Storms (Storms 4:33 per the label page the corpus
    seat read).
  - syncscore scores 13 of 14, not 14 of 14 (rest); syncscore and the spoken-render doc disagree on restoring the
    nearest miss (rest D-row; left as the source's open contradiction).
  - The clips-h3 docstring's "x1.8" is a speed-up forced by `assembly.json`; `assemble.mts` slows only clips
    shorter than their span (readme seat read it as a slow-down).
- **Recomputed outside the clone (miners' scripts, re-checked by the lander on the numbers used):** 513.917 s, not
  513.931 (claude-1); 41 voiced and 39 instrumental chunks; voiced face presence 53.24 % (the doc writes 53.25 %);
  gaze-held shots 15.3 % against 59.7 %; profile 23.2 %; dark-ending floor midpoint 25.65; render time against
  latent area 2.49 vs 2.50 (claude-2).
- **Unverified, kept and marked:** 46 chunks over 141 frames against the doc's 45 (corpus; not resolved); the
  Storms cut timing and config (its watch page returned no metadata; the method is taken from the docs, not the
  shipped cut); every measurement folder the docs cite sits outside the tree, so no viewer verdict or render
  number can be recomputed from pixels.
- **Not re-run:** no render, no alignment, nothing in the clone executed. Storms itself used a realism LoRA at 0.8
  and one chained boundary (`faces.py:49-63` fixtures); we have neither (chained H3 dropped 11-19), so the replica
  replicates the method, not the exact configuration.

## Catalogue

Merged from the 7 scoped catalogues; each row names the seat and its candidate id (K, C, N) or catalogue row where
the claim was raised (seats: readme, claude-1, claude-2, arch, shotguide, corpus, rest). Rows that only restate a sibling row are merged into it; nothing was dropped.

- Defect classes are from the 12-11 defect ledger: A identity, B small faces, C seams, D strays and ghosts, E handled
  objects, F camera, G static or deforming motion, H action beats, I dialogue and voice, J sound, K edit, L visibly
  AI, M story, N technical, O burned text. b1-b8 are the top-8 blockers.
- "Ours" is gravitone at `19c89737` or the registry.
- Verdicts: **landed**, **held** (an arm of the held replica), **spec** (a gravitone builder spec below), **lead**,
  **covered**, **currency**, **not ours**.
- **v** marks a row read by hand at the cited line; the rest passed the mechanical check or carry no number.

### b5 / I: sung and spoken shots in sync

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 1 | Camera words do not set face size on a still-started shot: 39 sung shots asked close delivered 0-36 % of frame; crop the still to the size the shot needs [claude-1 C4, arch C9] | CLAUDE.md:83 **v**; README:538-559 **v**; `spoken-script-guide.md:302-308` **v** | B, I | LESSONS:57 crop held 19/23, words invented a room 4/4; :64 crop is the cheaper face | **landed** (camera-position-semantics) |
| 2 | From a tight still the camera pulls back unless a framing sentence with the person as subject holds it (4 of 4 pulled back; 4 of 4 held) [claude-1 C4] | `spoken-script-guide.md:186-200` **v** | F, B | LESSONS:76 paint every wall; crop with furniture | landed with row 1 (boundary) |
| 3 | A non-singing face handed the full mix mouths it; rewording reduces, -60 dB does nothing [claude-1 C8 and J64, arch C2] | CLAUDE.md:68 **v**; `config.py:452-474` **v** | I, J | LESSONS:73 low-pass 220 Hz: 0 % vs 43-49 % | **landed** (music-video-production) + spec G5 |
| 4 | A sung shot's mouth starts at frame 0 wherever the voice starts; measure the leading vocal offset and move the cut to the first word, trading whole grid steps with the neighbour [claude-1 C3] | CLAUDE.md:66 **v** | I, K | LESSONS:62 late by the dropped head; :63 no visible difference | held (arm: slice at first word vs handle) |
| 5 | A shot counts as sung only if 25 % of it is voiced; below, prompt it instrumental [arch C4] | `slicing.py:1316-1325` **v** | I | LESSONS:62 sung shots placed on no vocal | spec G4 (with lyric lines) |
| 6 | Face size, not offset, decides whether a desync is noticed (band 0.0474-0.0778 on max, n = 7, offsets run backwards) [readme K5] | README:544-548, :844-852 **v**; `desync_risk.py:10-32`, :104-125 **v** | B, I | no severity rule | lead |
| 7 | Naming eyes and mouth in its own sentence pulls the face to full presence (3 chunks, identical seeds) [shotguide K7, arch C9] | `shot-writing-guide.md:840-844` | B, F | no test | held (folded into row 1's framing arm) |
| 8 | A gaze that settles on something in the scene keeps a face 15.3 % of the time against 59.7 %; a glance does not lose it [corpus K1] | `deathless-render-corpus.md:429` **v** | B, I | no orientation rule | held (arm: gaze vs glance on chorus close-ups) |
| 9 | Count face presence per sung shot (12 frames); a third of sung chunks showed a face in 3 or fewer [corpus K2] | `deathless-render-corpus.md:121-210`, :207 **v** | B | MTCNN keep_all in ruler, no count | spec G7 |
| 10 | A turn away keeps sync (7 of 7); a whole-shot walk away lost it (1); profile scores low on frontal detection [shotguide K6] | guide:689-775 | I, F | none | lead (n = 1, detector confound) |
| 11 | A sync meter calibrated on clean speech cannot hear a voice under a mix slice; on speech judge spans of 3 s or more on offset; keep the nearest miss by offset [rest N1] | `syncscore.md:83`, :88-138 **v** at :83 | I | quest called sync "acceptable" | lead |
| 12 | A mouth-motion vs loudness meter ranked the worst sung shot 33rd of 36 [claude-1 C12] | CLAUDE.md:71 | I | none | lead |
| 13 | Dialogue shot = setup still + finished line pinned at frame 0 (3 of 6 in sync vs 0 of 15 reference-audio-only) [claude-1 C9] | CLAUDE.md:86; `spoken-script-guide.md:294-300` | I | LESSONS:63 no visible difference on sung slices | lead (multi-speaker; behind the dub verdicts) |
| 14 | Per-chunk speech layout (first word 0.10 s in, tail ≤ 0.55 s, pauses to 0.45 s, 0.90x) beat silence padding on a viewer grade [readme K9] | README:459-483 | I | dub rounds closed 11-19 | lead |
| 15 | Stem conditioning fails by omission: a vocoded voice lands in "other"; check sung slices for peak under -45 dBFS, instrumental for leakage over -30 dBFS, refuse a stem whose length differs [rest N2] | `vocalist-diarization.md`, `duet-separation.md` | I, J | slices from the mix | lead |
| 16 | Stereo placement before separation for duets [claude-1 C13] | CLAUDE.md:112 | I | no duets | lead |
| 17 | Unknown speaker: decline and show the neutral face; an authored binding always wins [corpus K6, rest N8] | `vocalist-diarization.md:184-264` | I, A | one cast per production | lead (3-5 voices, b5) |
| 18 | A multi-shot generation sings in only one of its shots [readme K6] | README:933-938 | I, K | one-generation multi-cut route | lead |

### b1 / A, B: identity across cuts

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 19 | On a first-frame-only route the start still is the identity; gate it before render on face presence and recognition against the cast, floor on the refuse side [readme K2, claude-1 C6] | README:112-116 **v**; `faces.py:118-148` **v** at :118 | A, B | LESSONS:65 photoreal follows the start frame 3/3; no gate | spec G7 + held (gate in the replica) |
| 20 | Build a reference set as a chain from one anchor view (img2img from the earlier file, denoise < 1), never a seed sweep; score it pairwise [claude-2 K1] | `castgen.py:444-571`; CLAUDE.md:154-155 | A | cast cards drawn one by one | held (cast step of the replica) |
| 21 | Identity floors from photographs do not transfer to generated faces (they cluster); say so in every report [claude-2 K2, readme K8] | `castcheck.py:28-34` | A | identity-ruler-calibration rungs from film | currency (identity-ruler-calibration) |
| 22 | A published same-identity threshold rejects real non-frontal frames (0.363 vs genuine 0.353); pose costs more than size; pick the most confident reference face, not the largest [rest N5] | `seed-face-recognition.md` | A | ruler rungs | currency |
| 23 | A reference is also lighting and expression: frontal anchor, three-quarter, one in the film's grade; every recurring extra gets one [corpus K5] | `design-synthetic-cast.md:57-63`, :118-134 | A, D | reference-shows-only-invariants | covered (and contested by it: invariants only) |
| 24 | Demeanour has its own field and states an endpoint ("grave, unsmiling"), never a displacement; a smiling photo otherwise decides [claude-1 J43] | CLAUDE.md:47 **v** | A, M | identity-split-from-state | covered |
| 25 | Every person a line mentions resolves to a cast entry the prompt carries; an unbound pronoun gets a new face each shot (7 of 9 lines; structural check 2 of 80, no false positive) [claude-1 C5, shotguide K3] | CLAUDE.md:38, :45 **v**; guide:995-1072 | A, D | trailer LESSONS:6 unbound "workers" drew humans; qingshan binding by id | lead (3-5 cast; b5) |
| 26 | Morphing between two characters reads as a mid-range identity score against either [rest N9] | `design-voiced-as.md:205-212` | A | none | lead (prediction, unrendered) |
| 27 | A realism adapter at 0.8 gave clearly better faces at 1.5 % wall clock (one viewer) [arch C8] | `config.py:1644-1652` | L, A | none | lead (download; t2v-trained, effect on our routes unknown) |

### b3 / H, E: action beats and handled objects

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 28 | Asked for a cause and its effect in one shot, the model renders the effect and drops the agency; give causation room: plant, contact (named body part on named object), consequence, end state [shotguide K1] | guide:27-51 **v**, :70-85, :243 | H, E | seven-cut "no throw is shown", mage-water "never perform the move" (failures, not tests of this remedy) | held (arm: one shot vs three on the door beat) |
| 29 | The model renders the grammatical subject; put the event in the subject slot [readme K1] | README:107-111 **v**, :1047-1054 | H | none | lead (+1; own counter-evidence: pop-beat corpus) |
| 30 | A figure of speech naming an object puts the object on screen; read every noun at face value [shotguide K2] | guide:935-993 **v** at :935-947 | E, D | LESSONS:61 air guitar drew a guitar twice; :51 rain on the window invented a window | lead (+2; shape-language-over-nouns covers the principle) |
| 31 | An exclusion clause naming an uninvited noun manufactures it (harness, carabiners, rope on one chunk); inert where the scene already has it, so test where nothing invites it [claude-1 C1, arch C1] | CLAUDE.md:46, :52 **v**; `config.py:586-615` | D, E | LESSONS:61 "no instrument anywhere" removed an invited guitar | lead (+2) + held (arm on an empty room) |
| 32 | A replacing clause beats an adding one [arch C10] | `prompting.py:231-234` | E | none | lead |
| 33 | A gag reads only in the venue that owns its objects; a venue change gets its own shot [shotguide K9] | guide:1074-1104 | M, H | SKILL.md:372-374 place change cuts | lead |
| 34 | A repeated lyric naming an object is a free plant and payoff [shotguide K8] | guide:1106-1127 | M | motif-establish-vary-payoff | currency |

### b4 / C, F: seams and camera

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 35 | A last-frame input is a target re-imposed every step; a portrait wired there drags every shot to its pose [rest N4] | `workflow-template-guide.md:210-239` | C, F | clips-h3 uses the next keyframe as intended | covered |
| 36 | Chained shots drift; stop the chain on a measured drift, and a joinjump of 3 % / 10 % face position separates noise from seen jumps [readme K11] | README:1450-1461 | C | chained H3 dropped 11-19 | not ours (only the drift stop is new; lead) |
| 37 | "No cuts" in the prompt does not stop cuts; scan each clip at assembly, threshold 0.25 inside a 0.15-0.30 plateau agreed on two renders [claude-1 C2, readme K7] | CLAUDE.md:60 **v**; README:1479-1491 | K, C | `trailer/rushes.mts:21` JUMP 0.3 at the plateau edge; music-clip assembly has no scan | currency + spec G10 |
| 38 | Never refer to another shot; describe the thing in full [shotguide K5] | guide:906-933 | C | style-block-restated-every-call | covered |
| 39 | A per-shot world state replaces the global sentence for that shot, never qualifies it [shotguide K4] | guide:515-530 | C, M | LESSONS:41 a "NOT wearing" sentence worked on stills | lead |

### b2 / G, L: motion and look

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 40 | A whole-video look sentence is a staging variable, not a grade: at identical seeds it moved pixels 33-51, cut detail 18-52 % and re-staged shots [rest N6] | `design-cinematography-profiles.md:308-322` | L, G | visual-style-locking: a constant block | lead (one A/B, 4 chunks) |
| 41 | One style block in every prompt, restated in full; keep out of it anything that changes over the video [readme catalogue] | README:522 **v** | L | style-block-restated-every-call; identity-split-from-state:20-21 | covered |
| 42 | Recurrence test: an instruction re-read every shot must hold on every shot; state endpoints, never displacements [readme K3] | README:89 **v**, :506-514 **v** at :506 | M, A | identity-split-from-state | covered (small addition left as lead) |

### b7 / K, J: lyric timeline, edit and sound

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 43 | Alignment fails silently (a refrain placed 12 s into a fade-out); check each placed line against consonant-band energy (> 3.4 kHz vs the track median) and the mirror check for unplaced voice [readme K4, claude-1 C7] | README:1297-1327; CLAUDE.md:48, :76 | K, I | LESSONS:62 sung shots on no vocal; `align.ts:18` voice map "derived, not heard" | spec G9 + lead |
| 44 | A phantom lyric is too clean, not too quiet: HNR 21.9 and 12.5 dB on instrument tones vs ≤ 7.5 dB on all 49 sung lines [rest N3, arch C6] | `voicing-corpus.md:101-134`, :121 **v** | K | none | spec G9 + lead |
| 45 | Which whisper model is config: base found 77 s of vocal on an 8:32 song, small 187 s, medium hallucinated a lyric 17 s early; measure per song [claude-1 catalogue] | CLAUDE.md:13 **v** | K | Gemini-placed lyrics (LESSONS:6) | lead |
| 46 | Repeat directives and section headers are not sung lines; a lyrics file is what was sung, in order [rest N7] | `lyrics-format.md:524-547` | K | `lyricsParse.ts:64-67` gives "(x2)" a sung id | spec G4 |
| 47 | Cut-placement collisions resolve in a fixed priority (fitting phrase > between-word cut > lead-in seconds > in-word cut) [arch C3] | `slicing.py:2201-2264` | K | beat snap only (`assemble.mts:44-50`) | lead |
| 48 | A sung chunk is never stretched; coverage is padded with instrumental time instead [readme catalogue] | README:677 **v**; CLAUDE.md:102, :123 **v** | I, K | `assemble.mts:58-61` retimes every clip | spec G3 |
| 49 | Ending luma under an absolute floor (25/255) flags a shot; a drift band false-alarms on 45 % of shots with a light arc [corpus K3, readme K12] | `deathless-render-corpus.md:65-112`; `luminance.py:1-95` | K, L | none | spec G10 + lead |
| 50 | World state cannot be read back from pixels (a blast reads as snow); author it as a tag and check the tag [corpus K4] | `deathless-render-corpus.md:583-631` | M | image-prompt-composition | currency |
| 51 | Durations snap to the model's 5 + 17k frame grid at 24 fps (ask 6.0 s, get 6.35 s); the timeline covers the whole track so video offset equals audio offset [readme and arch catalogues] | README:72 **v**, :667-674 **v**; CLAUDE.md:102 **v** | N, K | `production-shots.py:18` claims a snap, :91 passes frames through | spec G6 |

### b6 / M: story and staging

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 52 | Lyrics are read for meaning before a concept is staged [claude-2 K6] | CLAUDE.md:176-183, :63 | M | form-follows-what-the-track-gives | covered |
| 53 | Warning-tier lints get one revision round; errors two bounded rounds; never grind to zero (two runs differ by 41) [claude-1 C10] | CLAUDE.md:30, :41, :78 | M, N | music-clip SKILL.md:148 does the opposite | lead |
| 54 | Lint keywords are chosen by measuring them on a corpus with a known outcome; a set that scores noise is retired [corpus K7] | `deathless-render-corpus.md:375-431` | N | measurement-honesty | covered |
| 55 | A delivery table from a closed vocabulary with a flatness warning makes comic contrast authorable [rest N10] | `spoken-script-guide.md:79-97` | I, M | none | lead |

### Process, cost and not ours (grouped)

| id | Rule, our words | Evidence | Class | Ours | Verdict |
|---|---|---|---|---|---|
| 56 | The sampler reads the seed mod 2^32; a seed is reproducible only on the same precision, GPU, attention kernel, resolution and build; derive it from the shot's id and record the stack [claude-2 K3, arch C5, readme R99] | `workflow_graph.py:175-206` **v** at :175; CLAUDE.md:216, :221 | N | `clips-h3.py:123` seed by sorted position; ledger has no seed or stack | spec G2 + lead (+2) |
| 57 | Resume by tiered fingerprint; measure from the plan that rendered [readme K10, corpus K8] | README:1364-1425 | N | `clips-h3.py:60` skip if the file exists | covered (generic caching technique) |
| 58 | Render time scales with latent area, not frame count (2.49 vs 2.50) [claude-2 K5] | CLAUDE.md:207 | N | none | lead |
| 59 | A frame ceiling is confirmed on decoded files, never run state [claude-2 K4] | CLAUDE.md:211 | N | unmeasured-is-not-pass | covered |
| 60 | Hosted tiers and prices; the local weights' licence excludes one territory [claude-1 C11] | CLAUDE.md:90 | N | local route | currency |
| 61 | The workflow host on a network interface without auth is remote code execution [claude-2 K7] | CLAUDE.md:216 | N | local only | not ours |
| 62 | Node ids looked up by class, never hard-coded [arch catalogue] | ARCHITECTURE.md | N | `clips-h3.py` hard-codes "140:129" and others | spec G1 (same edit) |
| 63 | Everything else: CLI, config plumbing, edit modes, host operations, test harness [the remaining rows of every scope] | as cited per row | N | - | not ours |

## Triage (lander re-score; bar +3, G/R/C)

The score is gain minus risk; R 0 means the lander opened the cited lines.

| # | Claim | Miner | Lander | Outcome |
|---|---|---|---|---|
| 1 | Still-started shot: size from the still (cat. 1-2) | +3 (claude-1 C4) | G 1 (boundary in `camera-position-semantics`) +1 convergence (our music-clip lab, measured on H3: words invented a room 4/4, crops held 19/23; a second independent pipeline) +1 refutes the corpus (its "prompt in the ladder's own names" is followed on stills, not on still-started video) − R 0 = **+3**, cost S | **landed**, task, unmeasurable |
| 2 | Non-singing mouth: spectrum, not prompt or level (cat. 3) | +2 (claude-1 C8), arch C2 as attenuation | G 1 (boundary to the golden path's open question) +1 convergence (our LESSONS:73, measured on H3) +1 refutes the corpus ("the face did not mouth the instrumental bed") − R 0 (the docstring is marked unverified; CLAUDE.md:68 is the measurement) = **+3**, cost S | **landed**, task, unmeasurable; remedy one measurement and the text says so |
| 3 | Exclusion clause manufactures an uninvited noun (cat. 31) | +3 (claude-1 C1, arch C1) | G 1 (falsifier boundary) +1 convergence (LESSONS:61; training-data: encoders read negation poorly) − R 0; no refute (prompt-dialect-matching and negative-prompting already say it) = **+2** | lead + replica arm |
| 4 | Grammatical subject (cat. 29) | +3 (readme K1) | G 1 +0 − R 0 (prose A/B without counts; the repo's own corpus calls a subject lint not sufficient) = **+1** | lead |
| 5 | Causation given room (cat. 28) | +3 (shotguide K1) | G 2 (technique in performance or frame-direction) +0 (our failures are symptoms, not tests of the remedy) − R 1 (one render's table) = **+1** | held (door arm) |
| 6 | Idioms drawn (cat. 30) | +3 (shotguide K2) | G 1 (boundary to shape-language-over-nouns) +1 convergence (LESSONS:61, :51) − R 0 = **+2** | lead; return: one more idiom incident in a finished cut, or the replica's lyric shots |
| 7 | Start-still face gate (cat. 19) | +3 (readme K2), lead (claude-1 C6) | G 1 (instrument; premise covered by generated-shot-sourcing rung 2) +1 convergence (LESSONS:65) − R 1 (floor calibrated on photos, claude-2 K2) = **+1** | spec G7 + held |
| 8 | Reference chain from one anchor (cat. 20) | +3 (claude-2 K1) | G 2 +0 − R 1 (the pairwise floor it relies on is the photo floor) = **+1** | held (cast step) |
| 9 | Seed reproducible on the same numerics (cat. 56) | +3 (claude-2 K3) | G 1 (boundary to "provenance travels with the clip") +1 (training-data: cross-GPU nondeterminism) − R 0 = **+2** | spec G2 + lead |
| 10 | Gaze wording kills face presence (cat. 8) | +3 (corpus K1) | G 2 +0 − R 1 (one render; profile confounds the detector, shotguide K6) = **+1** | held (arm) |
| 11 | Face presence per sung shot (cat. 9) | +2 | G 2 (instrument) +0 − R 0 = **+2** | spec G7 |
| 12 | Leading vocal offset (cat. 4) | +3 (claude-1 C3) | G 1 +1 (LESSONS:62 late mouth by dropped head) − R 1 (own counter-evidence LESSONS:63) = **+1** | held (arm) |
| 13 | Lyric placement checks: consonant band, HNR (cat. 43-44) | +3 (readme K4, rest N3) | G 2 +1 (LESSONS:62 shots on no vocal) − R 1 (one song, thresholds untested on ours) = **+2** | spec G9 + lead |
| 14 | Sync meter blind on sung shots (cat. 11) | +3 (rest N1) | G 2 +0 − R 0 = **+2** | lead |
| 15 | Stem failure checks (cat. 15) | +3 (rest N2) | G 2 +0 − R 1 (one vocoded song) = **+1** | lead |
| 16 | Scene-cut plateau 0.25 (cat. 37) | currency | currency: our trailer scan sits at 0.3, the plateau's edge | currency + spec G10 |
| 17 | Generated faces cluster; photo floors do not transfer (cat. 21-22) | +3 (claude-2 K2) | G 1 +0 − R 0 (stated caution, no number) = **+1** | currency |
| 18 | Speech layout per chunk (cat. 14) | lead | +2 (one monologue per arm) | lead |
| 19 | Face size decides desync visibility (cat. 6) | lead | +1 (n = 7, a band not a threshold, and the source says so) | lead |
| 20 | Everything else in the catalogue | - | rows 10, 12, 13, 15-18, 25-27, 32-33, 36, 39-40, 45, 47, 53, 55, 58 | leads (return conditions below); covered 23, 24, 35, 38, 41, 42, 52, 54, 57, 59 counted as 8 distinct techniques |

## Apply list (gravitone builder specs, top-8 blockers first; nothing edited here)

### b5 / I: sung shots

**G5, the non-singing slice is low-passed, not handed the mix.** *Where:* `pipeline/production-shots.py:107-112`,
the `audio` slice uploaded and anchored at frame 0. *Smallest change:* an optional job key `voiced: false`; when
set, the runner writes the slice through a 220 Hz low-pass before upload and records `audioFilter` in the take
ledger. *Before:* every slice is the mix. *After, measured:* on the held replica's instrumental close-ups, mouth
open share in 12 sampled frames with the face toward the lens, full mix vs low-passed, at one seed. Target: the
low-passed arm at or near 0 % while whole-frame motion stays within 20 % of the mix arm. Floor: LESSONS:73's
43-49 % vs 0 %.

**G3, a sung clip is never retimed.** *Where:* `pipeline/music-clip/assemble.mts:58-61` computes
`rate = (b - a) / span` for every clip. *Smallest change:* when the shot is sung (from the plan), refuse
`|rate - 1| > 0.005` and print the shot id and the span it needed. *Before:* sung clips are slowed or sped with no
guard. *After:* zero sung shots with rate ≠ 1 in the next music clip's assembly log.

**G8, the first/last-frame route refuses sung lines.** *Where:* `pipeline/music-clip/clips-h3.py:82-85` (the
pre-flight loop). The FL2V graph has no audio input. *Smallest change:* exit on a shot whose plan marks it sung,
naming the ref2va route. *After:* zero sung shots rendered on FL2V.

### b1 / A, B: start stills and faces

**G7, the start still is measured before render; faces counted after.** *Where:* pre-flight in
`clips-h3.py:82-85` and the job load in `production-shots.py`; the detector in `pipeline/vlm-probe/identity.py:113-114`
(MTCNN already `keep_all`). *Smallest change:* (1) read the start still's largest face height and identity
against the cast card; refuse a sung shot whose face is under the planned size (source: 89 px of 480 failed, 150 px
synced, 210 px fixed) or whose identity falls under the ruler's own rung, never the source's photo floor. (2) After
render, write `facePresence` (share of 12 sampled frames with a detected face) per take. *Before:* nothing.
*After:* every sung take carries both numbers; target, no sung take kept with presence under 6 of 12.

### b7 / K, J: lyric timeline and edit

**G4, directive lines are not sung lines.** *Where:* `lib/music-clip/lyricsParse.ts:64-67` gives every
non-empty non-tag line an id; the tag regex at :37 matches only whole-line brackets. *Smallest change:* treat a
line wholly in parentheses or matching a repeat directive (`x2`, `repeat`) as a tag. Add the 25 % voiced-fraction
rule where the plan marks a shot sung. *After:* "(guitar solo)" and "(x2)" get no sung id on the next track.

**G9, placed lyrics are checked against the audio.** *Where:* `lib/music-clip/align.ts` (its own header at :18
says the voice map is "derived, not heard"). *Smallest change:* per placed line, the share of energy above 3.4 kHz
against the track median and an HNR value; flag a line with a low consonant share or HNR over 10 dB. A flag, never
a fix. *After:* on the Unlatched master, the count of flagged lines, read against the lyric sheet by ear.

**G10, assembly reports in-clip cuts and dark endings.** *Where:* `assemble.mts:73-79` after the mux.
*Smallest change:* per clip, ffmpeg's scene score (flag ≥ 0.25) and the last frame's mean luma (flag < 25).
Report only. *After:* the counts printed per assembly; checked against the operator's next notes.

**G6, frames are snapped to the grid the doc claims.** *Where:* `production-shots.py:91` passes `j["frames"]`
straight through; :18 says they snap. *Smallest change:* round to the 5 + 17k grid (124, 141, 158 ...) or refuse an off-grid value. *After:*
zero off-grid jobs.

### Process

**G1, the music-clip route renders on the adopted schedule.** *Where:* `clips-h3.py:122` sets the 8-step turbo
LoRA; `lib/imaging/video/comfyH3.ts:33-37` defaults to `flex6`, adopted 11-19. *Smallest change:* use the flex6
LoRA and sigmas; while there, find nodes by class rather than the hard-coded "140:..." ids. *After:* the next
music clip's ledger names the flex6 engine.

**G2, a seed that can be reproduced.** *Where:* `clips-h3.py:123`, seed = 5000 + sorted keyframe position, so
adding a keyframe reseeds every later shot; the ledger line writes no seed. *Smallest change:* seed from a hash of
the shot id plus a generation counter; write seed, LoRA, precision, resolution and a prompt hash to the ledger.
*After:* a re-roll of one shot leaves the others' seeds unchanged (diff of two ledgers).

Also noted for the skill (not edited): music-clip SKILL.md:382 and :388-389 write exclusions as "no X"; under row 3
of the triage they hold only where the scene already invites X.

## Held GPU proof

`shift-replica-jdmv-unlatched-storms-method` (held, media queue, device gpu, est. 90 min on Lynx, never run here).
A 60-90 s section of "Leave the Door Unlatched" with a sung verse close-up run and the chorus turn, 12-18 shots,
style C3, character S2, made with the source's method end to end: lyrics aligned and checked (G9), a lyric-driven
shot plan with a drift stop, seed stills through a face gate (G7), one style block in every prompt, sung shots on
ref2va with their slice and never retimed, soft subtitles as tracks. Shown beside the existing Unlatched film-5
cut. Arms, each one variable at one seed: sung slice starting at the first word vs our handle (row 12); non-sung
close-ups on a 220 Hz low-passed slice vs the mix (row 2, landed text); gaze vs glance on two chorus close-ups
(row 10); "nobody else in the room" vs a positive empty-room sentence on the empty-door shot (row 3); the latch
beat in one shot vs plant, contact, consequence (row 5); a still cropped to the face vs the same framing in words
(row 1, landed text). It decides whether gravitone's music-clip skill adopts the lyric-aligned plan, the start-still
face gate and the global style block as defaults.

## Leads (return conditions)

| # | Lead | Return when |
|---|---|---|
| 3, 6 | Exclusion falsifier, idioms drawn | the replica's empty-room arm; one more idiom incident in a finished cut |
| 4, 5 | Grammatical subject, causation given room | the replica's latch arm, or the seven-cut route verdict |
| 7, 8, 17 | Start-still gate, reference chain, generated-face floors | G7's numbers on the replica; the operator's identity pick on it |
| 9 | Seed reproducibility | G2 built and a re-roll compared |
| 10, 11, 12, 19 | Gaze, face presence, vocal offset, desync band | the replica's arms and G7's presence counts |
| 13, 14, 15 | Lyric checks, sync meter, stem checks | G9 on the Unlatched master; a sung route with stems |
| 18, cat. 13, 16-17, 25 | Speech layout, dialogue pinning, duets, speaker binding | a 3-5 character dialogue scene is planned (b5) |
| cat. 27, 40 | Realism adapter, look sentence as staging | a night download window; a style-locking test with seeds |
| cat. 36, 39, 45, 47, 53, 55, 58 | Drift stop, per-shot world state, alignment model, cut priority, lint rounds, delivery table, render cost | the first production that hits each one |

## Not read

- Code bodies beyond the lines the docs cite (the arch seat sampled `faces.py`, `slicing.py`, `workflow_graph.py`,
  `alignment_quality.py`, `prompting.py`, `config.py`, `desync_risk.py`; the rest of `music_video_maker/` was not
  read line by line).
- The tests directory and the CLI.
- The measurement folders the docs cite, which sit outside the tree.
- The shipped videos themselves: the Storms watch page gave no metadata, and no cut was downloaded.
