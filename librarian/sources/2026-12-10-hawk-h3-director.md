---
source: "github:Srioff-ashish/Hawk-Minimax-H3-Directory @ a1d7280d"
kind: practitioner build-walkthrough in repository form (a ComfyUI Director node pack plus a hosted studio API)
url: https://github.com/Srioff-ashish/Hawk-Minimax-H3-Directory
title: "Hawk MiniMax H3 Directory (Director, Story Planner, studio API)"
author: "Srioff-ashish (builder)"
commit: a1d7280d15563b745769c875ea8fcd4b6970fca2
licence: MIT
words: 1,651 README; 23,294 in-tree docs (12-10: long-videos.md whole and the join sections of troubleshooting.md; 12-12 deep sweep: all of docs/, 2,183 lines); about 9,700 in hawk_h3/prompts/planner_system.md and the generic rules of hawk_api/guides/ (12-12); hawk_api code read only at replace.py:425-436, graph.py:72, schemas.py:66
fetches: 2 (12-12 lander: the hosted card for the H3 weights, and the ComfyUI H3 tutorial)
extracted: 195
accepted: 0
declined: 0
leads: 43
already_covered: 81
untriaged: 7
currency: 3
held: 1
dispatched: 0
applied: 0
shipped: 0
run_id: h3-long-take-segment-carry
siblings: 3
rescan_when: "the repository publishes a rendered film with its seam numbers; or the operator names a beat that must run past one generation with a line across the join (the held replica lead below); or shift-proof-hawk-ref-image-size returns a verdict; or 8 weeks elapse (2027-02-04)"
deep_sweep: "2026-12-12, run h3-carry-repos-deep-resweep, plan-20261211-210542: docs/ whole, hawk_h3/prompts/, hawk_api/guides/, same pin a1d7280"
---

# Hawk MiniMax H3 Directory, mined under /shift, 2026-12-10

Plan `plan-20261210-204917`, cluster `h3-long-take-segment-carry`. The merged technique and the builder specs are
in [[2026-12-10-h3-master-extender]].

A builder's ComfyUI Director that chains H3 reference-mode segments into one film. The tree ships mechanism and no
measurement: no clip, no seam numbers, no benchmark. Its carry is gravitone's own 11-23 `guideClip` (the previous
segment's last 5/22/39 frames at frame 0 of the stock guide node) with one addition: the tail's sound rides in the
same guide (`hawk_h3/director.py:215-235`, re-read; "A 1-frame guide is 42 ms -- too short to carry meaningful
sound").

**Boundary finding.** Its continuation "keeps same people, place, light" (`docs/long-videos.md:29`), and
`director.py` and `media.py` hold no colour, level or grade step (grep, re-read). On our stack the guide comes back
darker every time it was measured (5.5 levels at 1280x704 in gravitone's log; 1.8-2.7 at 832x448 on the 11-19
replica, re-measured this run). Its join repair is a 60 ms crossfade "to hide any click or level jump"
(`long-videos.md:31`; `media.py:75-100` fades inside the trimmed span, so length stays locked). A tens-of-ms fade
hides a click; a sustained gain step survives it. Its audio is decoded per segment through ComfyUI's
`vae_decode_audio` (`director.py:37, 537`), the normalising decode the landed technique names. This source is the
negative case the technique's audio section answers.

## Triage

Accept bar +3. Phase 7.7: gate=skipped. Rows 2 and 5 reach +2 with our own tree as the second voice and are
render-bound; nothing here clears the bar alone.

| # | Claim | G/R/C | Outcome |
| --- | --- | --- | --- |
| 1 | The guide carries the tail's sound with its frames, in one keyframe | 1/0/1 | covered (the 11-30 re-mine caught "overlap audio carried"); seam (c) below |
| 2 | Trim the re-rendered head from the picture, crossfade the sound inside the trimmed span | 2/0/2 | untriaged, render-bound; its boundary (a crossfade is not a gain match) is in the landed technique |
| 3 | Resume on a chained fingerprint (`script.py:774`) | 1/0/1 | covered: `chained-block-identity`; seam (d) below |
| 4 | Per-segment reference subsets, renumbered | 0/0/1 | covered (the 11-19 tag-order bullet) |
| 5 | A longer tail makes the model cling and inherit the camera; one frame frees a changing beat | 2/0/2 | untriaged; gravitone's round 4 measured the camera inheritance (LOG 138-140) |
| 6 | A segment that starts on an exact picture is a cut and takes no tail (`script.py:732`) | 1/1/1 | untriaged |
| 7 | Never carry continuity across an outfit change | 1/2/1 | untriaged |
| 8 | Bind each line to the speaker's body; say what speaker and listener mouths do | 2/2/2 | untriaged, render-bound |
| 9 | Segments past 12 s crash natively on one rented GPU, so the cap is 12 s (`script.py:18-22`) | - | lead; contradicted here (345-frame segments rendered 12-01) |
| 10 | Encode every segment's conditioning first, so the encoder and DiT swap once | 1/2/1 | untriaged |
| 11 | One music bed under the whole film after rendering | 0/0/1 | covered |
| 12 | The continuation keeps the light | 1/0/1 | **refuted on our stack**; folded into `continuation-level-matching` and the H3 application bullet, no separate row |

## Builder specs (gravitone `pipeline/production-shots.py` at `19c89737`)

Order and the grade spec are in [[2026-12-10-h3-master-extender]].

- **(d) Stale continuation, CPU.** Line 166 `if os.path.exists(out): ... continue`: a continuation whose
  `guideClip` was cut from a parent since re-rendered is skipped, and its join no longer matches. Line 18's "Nothing
  here reads another take's pixels" has been untrue since `guideClip` (lines 13, 104). Smallest change: key = hash
  of the sorted job JSON plus the bytes of every input in `files` (line 82); write `<out>.key`; skip only on a match,
  otherwise rename the old output `<out>.stale-<time>.mp4` (never delete) and render. Hashing the guide clip's bytes
  gives the chain property without a previous-key field. Measure with `run()` stubbed: build A, then B with its
  guide cut from A; change A's bytes; re-run. Before: B skipped. After: B re-queued.
- **(c) Guide clip sound, render-bound.** Lines 104-106 pass `video(g, "gcl", ...)`, and `video()` (lines 68-71)
  returns only `GetVideoComponents` output 0 (images); output 1 (audio) is never wired. The stock node takes a
  clip's soundtrack and crops it only to the video's remaining length (ComfyUI `nodes_minimax_h3.py`, re-read), so
  the extraction would have to cut it to exactly frames/24 s. Smallest change: a `"guideClip": {"file", "sound":
  true}` flag that wires `audio_vae` and output 1, refused when `"audio"` is also given. **Hold until a verdict**:
  native-sound carry is the half the operator dropped on 12-01, and gravitone production lays the track's slice or a
  dub, not H3 speech.

## The replica: held as a lead, not filed

The source's example film (`example_workflows/02_multi_segment_film.json`) is a script with placeholder people:
826 frames, 34.42 s, recomputed by the miner. Nothing to remake.

The miner's scenario on our material: the Front Row Job's C09, C11 and C12, all on plate P6 (Lena takes her seat;
Vera's "Morning, Lena." across join 1; Otto's "Nine years. Took you long enough."), about 27 s as three
`guideClip`-with-sound segments with level fit and trimmed overlaps, beside the shipped cut and one 362-frame
generation. It is a good falsifier: a line falls on a join and two people enter off the tail, where 11-19 failed.

It is held, because the record says no one would use the answer today:
- 2026-11-19: chained H3 continuity dropped (one-frame chains; "visual quality drops with each scene").
- 2026-11-20: the Front Row Job closed positive cut board-first; board-first works.
- 2026-11-23/24: gravitone's quest r4 measured 9 of 9 continuations smooth, and the operator accepted a chained
  opening (T9); on 2026-11-30 the operator closed that quest for its one-long-take aim and pointed H3 at clips with
  many cuts.
- 2026-12-01: the latent picture-and-sound handover dropped (`shift-replica-lat-breath-of-the-organ`, joins 5.6 and
  7.3 dB). Its row stays as recorded; it is not re-filed.

Filing it would reopen two drops on one source that rendered nothing. **Return condition:** the operator names a
beat that must run past one 362-frame generation with a line across the join, or asks to reopen native-sound carry.
Then the row is ready as written above, with `render.use` = gravitone production long takes, a rehearsal at
960x544 on segments 1-2 as its STOP rule (a join step over 3 dB or an audible room restart ends it), and "find the
cut" asked before any join time is shown.

## Licence and execution

MIT: code reusable with the notice; nothing was copied into the corpus. Nothing in the clone was run.

## Deep sweep, 2026-12-12

Plan `plan-20261211-210542`, cluster `h3-carry-repos-deep-resweep`, two scoped rows (`--docs`: all nine pages of
`docs/`; `--guides`: `hawk_h3/prompts/planner_system.md`, `hawk_api/guides/poses.md` and `pose_status.json`), same
pin `a1d7280`. The 12-10 rows above stand and are not re-filed. Sibling note this run:
[[2026-12-10-h3-master-extender]]. Landed tonight and kept consistent: [[2026-12-12-h3md-director]],
[[2026-12-12-markgill-ai-music-video-pipeline]], [[2026-12-12-michaelweber-short-film-pipeline-skill]],
[[2026-12-12-javaderek-music-video-pipeline]], [[2026-12-12-qingshan-short-drama-deep-sweep]].

**What the scope is.** User docs for a reference-mode Director and its hosted API, an LLM planner's system prompt
that writes H3 segment prompts, and an adult position guide whose generic staging rules were tested by the builder
on still engines and on an adult H3 finetune. No clip, no frames, no raw data: every rule is a practitioner
statement, and "tested" means one builder's prose. About half the planner restates MiniMax's own prompt guide and
counts as covered. Carry rules stay not ours (chained H3 dropped 11-19). Nothing reaches +3, so no content lands.

### Verification (lander)

- **Mechanical, every row:** a script outside the clone resolved every `file:line` the two catalogues cite and
  looked for each rule's numbers inside the cited lines (±2). `--guides`: 94 of 94 rows resolve; 10 of 11
  number-bearing rows confirmed, and the eleventh (the badge totals) was recomputed from `pose_status.json`: 78
  positions, 57 good, 19 partial, 2 bad, as the miner said.
- **Miner error, `--docs`:** 41 of 89 rows cited lines past the end of `docs/long-videos.md` (179 lines),
  `docs/nodes.md` (307) and `docs/getting-started.md` (161), and two more cited in-range lines that hold something
  else. Every one was found by content and its evidence is corrected in the catalogue below (for example the face
  fix is `long-videos.md:136, :151` and `nodes.md:247`, never-end-on-a-pose `nodes.md:154`, the LoRA modality note
  `nodes.md:57`, "native 1344x768" `nodes.md:239, :290`). The other 48 resolve; 15 of 15 number-bearing rows
  confirmed. The durations table (`nodes.md:297-305`) recomputes on the 17k+5 grid.
- **Read by hand (27 rows):** T14c, T16, N03, N06, N11, N14, L02, L07, L09, R12, PS-01, PS-08, PS-10, PS-13,
  PS-30, PS-34, PS-35, PG-16, PG-18, PG-21, PG-23, PJ-01, and the gravitone lines the specs cite at `19c89737`
  (`production-shots.py:9, :24, :32-33, :88-92, :124, :160-170`; `production-clips.py:72`; `comfyH3Ref.ts:37, :58`;
  `draw.ts:43-45, :255-258`). Two corrections: the head-count-first test (PG-18, `poses.md:23`) was a still-engine
  test on a three-person image, not H3, and the miner's currency sentence for the reference-size bullet repeats
  arithmetic the corpus already holds (`process--generated-shot-sourcing.md:150-160`), so it is not carried.
- **Fetches (2):** the hosted card of the H3 weights says nothing about the reference size the 4-step reference
  LoRA was distilled at (it lists the file only). The ComfyUI H3 tutorial, read through a fetch summary, says 4-step
  turbo "can barely apply references (pose/face drift)" and advises turbo off or more steps. Our own log found the
  base model at 20 steps no better at a 105 px face (`production-shots.py:32-33`), so that line is currency, not a
  route change.

### Triage (lander re-score; bar +3, G/R/C)

| # | Row | Catalogue | Score | Outcome |
| --- | --- | --- | --- | --- |
| 13 | `ref_image_size: max` holds a face better than `match` | T14c; code `hawk_api/replace.py:432` makes `max` the face-replace default | G 2 (the default of every production shot, blocker 1) +1 convergence (markgill, base model, 12-12 note triage 5) − R 2 (no voice measured; markgill's builder says the reference turbo LoRA was distilled at `match`) = **+1** | **held GPU proof** `shift-proof-hawk-ref-image-size` (below). Hawk runs the same 4-step reference LoRA (`nodes.md:50`) and still recommends `max`, which is why the caveat is tested, not taken |
| 14 | A wardrobe, place, look or prop picture puts whoever is in it into the shot; say it adds nobody | PS-10 | voice | **voice on** `shift-replica-icfs-shot-reference-subset`, whose pre-read found the plate's people did not come in on our route. The adds-nobody clause is that row's spec R1 |
| 15 | A pose or reference phrased as the last frame is copied whole; place it mid or late with motion after | N11, PS-13 | covered by practice (miner scan: no gravitone prompt ends on a reference tag) | **voice** for JavaDerek row 35. The pack contradicts itself (`scripts.md:195-196`, `long-videos.md:154`). Doc fix in spec K3 |
| 16 | Count the people first, then the camera, then the bodies | PG-18 | G 1 − R 1 (one still-engine test in an adult three-person image) = **0** | lead, spec K4. Return: a board with two or more people, or a stray look-alike on a board |
| 17 | Pose references: timed mention, pose-only clause, skeleton image matched to the framing, one pose per beat | N05-N10, T19, T20, R13, PS-12, PS-54 | G 1 − R 1 = **0** | lead. Return: a beat that must hit a pose where hard depth control cannot run |
| 18 | The camera must see the contact point; orientation written in frame coordinates | PG-03, PG-06, PG-15 | G 2 − R 1 (prose tests on still engines) = **+1** | lead, spec K5. Return: the seven-cut verdict re-plans S7 ("no throw is shown") |
| 19 | A non-default pose slides to the nearest common pose; restate its distinguishing attribute and its support in every description | PG-23, PG-24, PJ-02 | G 2 − R 1 (adult finetune badges) = **+1** | lead; the pose case of `default-look-attractor` |
| 20 | Speech: about 2 words per second (planner), 2.5 (docs); unscripted time fills with speech; fill gaps with a scripted action | PS-01, PS-30, PS-35, T16 | voice | **voices on** `shift-replica-mwsf-speech-fence-and-length`. "Fill the gap with action" is the opposite remedy to trimming the take; recorded here, not added as an arm |
| 21 | One beat per 5 s; several poses in a short segment rush or skip | S02, N10, PS-44 | voice | voice for h3md R12 (seconds per move, lead) |
| 22 | A LoRA's strength reaches the soundtrack through the shared blocks; `a=0` does not mute it | N03 | G 1 − R 0 = **+1** | lead (currency for the H3 application when a LoRA strength changes on a take that keeps H3 sound) |
| 23 | "No X" for a reference's contribution ("supplies only the camera move; do not take the person") | T15 | contested framing | recorded beside h3md T4: Hawk negates what a reference may contribute, h3md's null negated a finish quality, our guitar fix negated content and worked |

### Contested, both sides recorded (nothing lands)

- **Exclusion naming its noun.** For: Hawk's planner names the fallback language in its exclusion sentence
  (`planner_system.md:103`), and our "the hall stays empty; no figures appear" held (music-clip SKILL.md:382-383).
  Against: the same file's pose guide found that naming an alternative drew both (`poses.md:20`), and the extender's
  writer rules treat any negated presence as a request (see its note). Voice on the held `jdmv` row's exclusion arms.
- **Land key poses at segment ends** (`long-videos.md:154`, `scripts.md:195-196`) against **never end on a pose**
  (`nodes.md:154`, planner `:25-27`). The pack's newer writer prompt sides with "never"; so do JavaDerek 35 and our
  practice.

### Held GPU proof

`shift-proof-hawk-ref-image-size` (backlog, `queue: media`, about 35 GPU min). Shots K1 (wide, small faces) and K7
(side-on medium) of the spare-key film from `shift-replica-icfs-shot-reference-subset`, on gravitone's production
graph with only the reference size changed: `max` at two seeds, `match` at the second seed beside the film's own
`match` take. `render.use`: the default at `pipeline/production-shots.py:91` (and `comfyH3Ref.ts:58`,
`production-clips.py:72`). Judged by the operator's blind pick at speed; face crops and the 1.5x floor are side
numbers. It needs the icfs media: copy it at setup, or re-render the two `match` takes. Where failure is likeliest:
K1's 25-45 px faces (no setting may help) and a sheet ghost under `max`.

### Apply list (gravitone `19c89737`, read only; nothing edited there), by top-8 blocker

- **b1 identity.**
  - **K1, reference size as a job field** = markgill spec M3, one more voice. `production-shots.py:91`
    `"ref_image_size": "match"` becomes `j.get("refImageSize", "match")`; the same at `production-clips.py:72` and
    `comfyH3Ref.ts:58`. The default changes only if the held proof picks `max`. A full video shows it as Marta and
    Ivo reading as their sheets in wides.
  - **K4, count first on the board** (lead). `lib/production/draw.ts:257` builds `${ROLES} ${identity} ${shot}
    ${GUARDS}`, and "Exactly one woman in the frame." closes GUARDS (`:44-45`). Smallest change: move the count
    sentence to the head. Test with Codex only, when the return condition fires: redraw the multi-figure frames of
    one board both ways and count strays by eye.
- **b5 dialogue.** No new seam: the speaking route is michaelweber spec W1 (`comfyH3Ref.ts:37`, `:58`), held behind
  the mwsf row. Hawk adds its words-per-second figures.
- **b8 strays.** The adds-nobody clause belongs to the icfs row's spec R1 (a role per reference in
  `production-shots.py` `graph()`, refused when a set picture carries no people declaration). No second spec.
- **b3 action beats.**
  - **K3, the guide example.** `production-shots.py:9` documents `"guides": [{"file": "pose.png", "at": 60}]`. An
    AddGuide picture is a hard keyframe and is copied whole (N11, JavaDerek 35), so the example should name a frame
    of our own render. Doc-only; no behaviour changes.
  - **K5, contact staging** (lead). In the shot lane's motion sentence (`lib/frames/shotPrompt.ts`, `actionFor`):
    each body in contact gets its own sentence with its limbs and whose hand, and the camera is placed where nothing
    stands between the lens and the contact. A full video shows it as the throw or hand-over visible on the cut.
- **b4 seams, b7 edit, b2 motion, b6 story.** Nothing from this scope. Carry rules are not ours (11-19).

### Not ours (from this sweep)

The motion-booster default LoRA (our boosters deformed, music-clip LESSONS.md:73), RIFE for choppy motion (our
failure is held frames), lettered product text (text lives in the edit layer), still-prompt word ranges (templates
gave no edge, 12-10), the adult finetune's posture badges except as a lead for a future vertical H3 route, setup
and API plumbing, and every carry, tail and crossfade mode.

### Catalogue (merged from both scoped reports; our words; Check = the lander's verification)

Defect classes A-O and blockers 1-8 are from `.ai/shift/runs/discovery-1211/our-bugs.md`. "gv" is gravitone at
`19c89737`. JD, MW, QS: tonight's JavaDerek, michaelweber and qingshan notes. Scores inside the Verdict column are the miner's; the triage table above is the lander's re-score and governs. A "v" in Check means the cited lines
resolved in the clone; "relocated" means the miner's line was wrong and the lander's corrected line is shown.

#### Scope `docs/`

Ids: T = troubleshooting, L = long-videos, R = recipes, N = nodes, S = scripts, A = api, G = getting-started and
colab. Classes A-O and blockers 1-8 come from `.ai/shift/runs/discovery-1211/our-bugs.md`. "gv" means
gravitone at `19c89737`.

**Already in the 12-10 note; listed so nothing is silent, and not re-filed:**
- tail sound carried in the guide (row 1)
- trim plus 60 ms crossfade (row 2; the miner line is past end of file, the 12-10 note cites `long-videos.md:31`)
- chained fingerprint (row 3; `long-videos.md:95-105`)
- per-segment reference renumbering (row 4)
- a longer tail clings (row 5; `long-videos.md:56`)
- encode all first (row 10, `long-videos.md:165`)
- one music bed (row 11)
- "keeps the light" refuted (row 12, `long-videos.md:29`)

| id | The rule, in our words | Evidence | Class / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| T01 | Wrong look or shape errors right after loading mean the fl2va model was loaded where ref2va belongs | troubleshooting:48-49; nodes.md:23 | L | gv `production-shots.py:42` loads ref2va | covered | relocated by lander (miner line points elsewhere) |
| T02 | At most 9 pictures, a batch counting each image; a reference video needs at least 5 frames and should run 2-15 s | troubleshooting:55-59; nodes.md:120-122, :152 | - | process--generated-shot-sourcing H3 bullet | covered | relocated by lander (miner line past end of file) |
| T03 | Pictures default to "all", so poses get crowded out of the 9-image cap; list the pictures per segment | troubleshooting:78 | A | gv jobs send 0-3 pictures | covered | v |
| T04 | The pack's parser turns prose like "video 2" or "image 1" into tags; rephrase | troubleshooting:85-86; scripts:119 | - | gv writes tags itself | not ours: a pack parser hazard, and the stock node does not rewrite prose | v |
| T05 | Over 15 s is clamped; split into two segments | troubleshooting:89 | - | 362-frame cap known | covered | v, numbers 1/1 at the line |
| T06 | A tail that does not fit a short segment falls back to a smaller tail | troubleshooting:90; long-videos.md:55 | C | - | not ours: carry-only (dropped 11-19) | relocated by lander (miner line past end of file) |
| T07 | H3 is "documented for" at most 12 reference files | troubleshooting:91 | A | gv sends at most about 5 | not ours: unverified figure we never reach | v, numbers 1/1 at the line |
| T08 | Warn above 7,000 prompt characters, style block included | troubleshooting:92; scripts:224 | L | gv max 4,883 chars in 646 jobs (measured) | covered by practice | v, numbers 1/1 at the line |
| T09 | Out of memory, often at the start of a later segment because the guide adds tokens: unload cached models and retry once | troubleshooting:147-148; api:502; colab:245 | ops | gv logs the failure and moves to the next job (`production-shots.py:45`) | not ours: an ops convenience, no defect class | v |
| T10 | A segment decoded at a different audio rate from earlier segments: the old run used another audio VAE | troubleshooting:144-145 | J | - | not ours: carry and resume | v |
| T11 | A jump in position or light at a join: use a longer tail and have the next prompt continue the action | troubleshooting:154 | C / 4 | 12-10 row 12 refutes the light half on our stack | not ours: carry-only (dropped 11-19); light half refuted | v |
| T12 | A repeated moment at a join means the next prompt restarted a finished action; start it from the end state | troubleshooting:155 | C / 4 | h3md P32/P51 (end-state restatement) | not ours (carry); converges with h3md P32/P51 | v |
| T13 | An audio click at a join: crossfade 100-150 ms; only reassembly reruns | troubleshooting:156 | J | 12-10 row 2 boundary (a fade is not a gain match) | not ours (carry); the range is new and changes nothing | v, numbers 2/2 at the line |
| T14a | Face drift: send the face picture in every segment with that character | troubleshooting:163; long-videos.md:149 | A / 1 | gv sends the sheet in every shot with the character | covered | relocated by lander (miner line past end of file) |
| T14b | Face drift: name the distinctive traits | troubleshooting:163; scripts:218 | A / 1 | identity-split-from-state | covered | v |
| T14c | **Face drift: set `ref_image_size` to `max`** (up to a 2,048 px short edge) for the final render when the face must hold | troubleshooting:163; long-videos.md:136, :151; nodes.md:247 | **A, B / 1** | gv hard-codes `"match"` at `production-shots.py:91`, `production-clips.py:72`, `comfyH3Ref.ts:58` and both lab tools; `max` never rendered; the corpus says "unmeasured" (process--generated-shot-sourcing, `ref_image_size` bullet) | **test** (P1) | relocated by lander (miner line past end of file) |
| T14d | Face drift: remove competing references (another person's photo, a busy video); a location photo in a close-up distracts | troubleshooting:163; scripts:134-137 | A / 1 | `production-shots.py:24` (a plate owns the view); `shift-replica-icfs-shot-reference-subset` running 12-12 | converges with the icfs held row, qingshan 39 and michaelweber a2.C1 (a voice, no measurement) | v |
| T14e | Face drift: try the `beta` or `normal` scheduler on reference-heavy prompts | troubleshooting:163; nodes.md:243 | A, D | gv's ghost fix er_sde + beta, measured 0 of 100 (`music-clip/LESSONS.md:58`); 248 of 646 jobs use it | covered (our measured route already uses beta; the source's reason is identity, ours is the sheet ghost) | relocated by lander (miner line past end of file) |
| T15 | When a reference contributes the wrong thing, give it one narrow job and say what it must not provide ("only the camera move; do not take the person or place") | troubleshooting:165-166; recipes:47,52,94,99 | A, D | react--reference-role-map (negative scope per role) | covered; see the note on contest X1 | v |
| T16 | Dialogue cut off or rushed: budget about 2.5 words per second or lengthen the shot | troubleshooting:168-169; recipes:82; scripts:216 | I / 5 | `comfyH3Ref.ts:37` quotes any line; `:58` fixes 124 frames whatever the line | converges with michaelweber W1 (words / 2.6 s): a voice for the held row | v, numbers 1/1 at the line |
| T17 | Soft or smeary output: 30 steps without turbo, 8 with it; raise megapixels | troubleshooting:171-172; nodes.md:241 | L / 2 | gv 4-step turbo; base model at 20 steps was no better at a 105 px face (`production-shots.py:32-33`) | not ours: our own measurement outranks the claim | relocated by lander (miner line past end of file) |
| T18 | Unwanted subtitles: put "No subtitles, no on-screen text." in the style block | troubleshooting:174-175 | O | `pipeline/trailer/keys.mts:68`; text-in-edit-layer rule | covered | v |
| T19 | Pose not followed: mention the pose at a moment in the action; match the framing (a full-body pose needs a full or medium-wide shot); about one pose per few seconds | troubleshooting:177-178; nodes.md:151 | H / 3 | gv uses hard depth control (`production-shots.py:16,21`), not pose references | lead (C2) | relocated by lander (miner line past end of file) |
| T20 | The pose image's face, clothes or background leak: use a skeleton render, keep the pose-only clause non-empty, describe the wanted outfit through a picture reference | troubleshooting:180-181; nodes.md:149-150; recipes:250,278 | A, D / 8 | absent (route unused) | lead (C2) | relocated by lander (miner line past end of file) |
| T21 | Music changes at every join: carry audio, describe the same music in style, or write Music N/A and lay music in the edit | troubleshooting:183-184; recipes:186 | J / 7 | gv lays the track's slice (`production-shots.py:15`) | covered (12-10 row 11); carry half not ours | v |
| T22 | Setup items: install, `(none found)`, LoRA line format, Sol/Sage skipped, Atlas errors, caching | troubleshooting:15-46,98-151 | - | - | not ours: setup and pack plumbing | v |
| L01 | Within a scene segments continue; between scenes, cut; the first segment of a scene re-establishes who, where and the look | long-videos.md:62 | M, C | board-first independent shots (11-20) | covered | relocated by lander (miner line past end of file) |
| L02 | Mode table: tail_39 for fast motion where direction matters; tail_5 lighter; last_frame (no audio) for a soft beat change; carry_audio off keeps the picture hand-off with fresh sound | long-videos.md:44-54 | C | - | not ours: carry-only (11-19), sound carry dropped 12-01 | relocated by lander (miner line past end of file) |
| L03 | You cannot change a middle segment without re-rendering what follows; accept that or make the next segment a cut | long-videos.md:120 | C (cost) | ledger cost row: "a late retake also re-renders what follows" | covered | relocated by lander (miner line past end of file) |
| L04 | A 0.4 MP preview at the same seed is not a frame-accurate miniature (a new size is a new sample); it tests script, timing and reference jobs only | long-videos.md:134-141; api:161 | L (cost) | resolution-as-stage-property ("a render at a new size is a new sample"); 12-10 rehearsal STOP rule | covered | relocated by lander (miner line past end of file) |
| L05 | A clean reference set: a sharp front or three-quarter face, a full-body wardrobe shot, a detail close-up; "compatible references beat many references" | long-videos.md:150 | A / 1 | approved-reference-sheet; gv sheets | covered | relocated by lander (miner line past end of file) |
| L06 | Put the look in `style:` so light and colour do not wander | long-videos.md:152; scripts:220 | N, L | style-block-restated-every-call | covered | relocated by lander (miner line past end of file) |
| L07 | Land key poses at segment ends so the next segment starts from a known pose | long-videos.md:154; scripts:177,195-196; recipes:265 | H, C | - | not ours (a carry purpose). **The source contradicts itself here**: see N11 | relocated by lander (miner line past end of file) |
| L08 | Cut now and then: a scene change re-established from references resets accumulated drift | long-videos.md:155 | A, C / 1 | board-first; ledger A mitigation | covered | relocated by lander (miner line past end of file) |
| L09 | Choppy motion: interpolate to 48 fps with RIFE | long-videos.md:179; nodes.md:252 | G / 2 | gv's failure is held frames ("animates on twos", `production-shots.py:22,28`) | not ours: interpolating between duplicated frames adds no motion; it is the wrong fix for our defect | relocated by lander (miner line past end of file) |
| L10 | Speed: fp8 weights, text encoder on CPU, `match`, fewer references, Sol+Sage, tail_5, 0.8 MP | long-videos.md:175, :178 | ops | - | not ours | relocated by lander (miner line past end of file) |
| R01 | Single-clip prompt shape: a reference-job sentence, the action, the camera ("static, then a slow push-in"), a Sound line, Music N/A | recipes:22-28; getting-started.md:105-127 (approx.) | - | gv structured full-reference format (round 3, `production-shots.py:25-26`) | covered | relocated by lander (miner line past end of file) |
| R02 | For an outfit, first make one clean image of the character already wearing it; it is "the strongest result" | recipes:36 | A / 1 | gv draws sheets in costume; michaelweber a1.S20 | covered (converges) | v |
| R03 | Write "take its colour, fabric and cut exactly, not the model wearing it" so H3 does not borrow the outfit model's face | recipes:47,52 | A, D | react--reference-role-map | covered (a voice) | v |
| R04 | A voice reference is 5-15 s of one speaker with no music | recipes:58 | I / 5 | gv dialogue uses H3 ref_audios with designed voices; the corpus holds no length spec | lead (an untested threshold; see the tail) | v, numbers 1/1 at the line |
| R05 | A voice taken from a video goes to `audios`, not `video_soundtracks`, so it becomes its own `<Audio N>` | recipes:60; nodes.md:123-124, :156-160 | I | tag-order bullet in process--generated-shot-sourcing | covered | relocated by lander (miner line past end of file) |
| R06 | "`<Audio 1>` is her voice: take its timbre, accent and relaxed pace" | recipes:69,77; scripts:206 | I / 5 | michaelweber W1 (voice declared as timbre only) | converges (a voice) | v |
| R07 | Copying a move: trim the reference to 2-10 s of the move; "supplies ONLY the dance moves, their timing and the circling camera; do not take the person, clothes or location" | recipes:88-99 | G, H | gv soft blockout video reference (`production-shots.py:7,21`); michaelweber a2.H1; h3md R13 | covered (converges) | v, numbers 1/1 at the line |
| R08 | Read the plan before any GPU: bypass the Director, queue, read, then render | recipes:130-134; nodes.md:220 | M / 6 | board-first, animatic, blind read | covered | relocated by lander (miner line past end of file) |
| R09 | An in-segment timed cut ("Top-down cut at 00:05") | recipes:154; scripts:217 | K, C / 4 | seven-cut arm B hit 5-6 of 6 cut times | covered | v, numbers 2/2 at the line |
| R10 | Durations under 5 s round up on the grid (4 s -> 4.46 s) | recipes:162 | - | recomputed; javaderek 51 | covered | v, numbers 1/1 at the line |
| R11 | Readable product text: spell the words, typeface feel, colour and animation, and forbid all other text | recipes:192-210 | O | rule: text and HUD live in the edit layer | not ours: contradicts our solved-by-rule route | v |
| R12 | Old stock graph defaults: res_multistep, simple, 8 steps, shift 12/3, Sol tau 1.25 -> 0.8, 928x928 at 0.8 MP, 15 s | recipes:234-239; nodes.md:306-307 | L | gv res_multistep/simple at 4 steps (`:121-122`); shift 6/3 noted for the 8-step LoRA (`:114`) | not ours: our routes are measured; shift 12 with turbo is untested here and no defect points at it | relocated by lander (miner line past end of file) |
| R13 | A pose that freezes mid-segment and then moves on ("freezes at the top of the kick from `<Pose 2>`, then lands softly") | recipes:271 | H / 3 | memory film-craft-before-keyframes (contact keyframe, freeze, held reaction) | lead (C2) | v |
| N01 | Patch order: model -> sigma shift -> LoRAs -> Sol -> Sage | nodes.md:15-16 | - | gv applies the LoRA, then the shift (`:89,114-115`) | not ours: in ComfyUI a sampling patch and weight patches should commute (unverified, no defect points at it) | relocated by lander (miner line points elsewhere) |
| N02 | Default VAE precision: video VAE fp16, audio VAE fp32 | getting-started.md:36-37 | L / 2 | gv video VAE is int8 (`production-shots.py:44`); no fp16 file on disk | lead: a decode-quality question, needs a download (night) and a GPU A/B; no current verdict points at the VAE | relocated by lander (miner line past end of file) |
| N03 | LoRA v/a/t multipliers touch only the video-, audio- and text-only layers; the shared blocks always take the plain strength, so `a=0` does not mute a LoRA's effect on sound | nodes.md:57 | J, L | gv turbo LoRA at 0.6 on 248 jobs, many with `sound: true` | lead (currency for the H3 application: a LoRA strength change also moves the soundtrack) | relocated by lander (miner line past end of file) |
| N04 | LoRA Stack: apply order slot 1 -> 4, chain for more, "no limit" | nodes.md:74 | - | gv uses one LoRA | not ours; contested by h3md C47 (ComfyUI keeps only the last bypass-type LoRA) | relocated by lander (miner line past end of file) |
| N05 | H3 ref2v has no pose ControlNet; a pose travels as an extra picture with a pose-only clause, after the regular pictures, renumbered | nodes.md:140, :145; scripts:188 | H / 3 | gv has a local control patch (hard body depth, `production-shots.py:16`) | not ours as stated (our stack has control); the mechanism is lead C2 | relocated by lander (miner line past end of file) |
| N06 | **Pose-only clause** (verbatim role): "a body-pose guide only, never a frame to reproduce ... take only pose, limb and hand positions and head angle; do not take identity, face, hair, clothing, colours, lighting, style, background or framing; never show the pose image itself in any frame" | nodes.md:146 | A, D / 8 | gv refs carry free "words" (`production-shots.py:6`) | lead; converges with michaelweber W1 and P25 (retention lines) | relocated by lander (miner line past end of file) |
| N07 | A good pose image: a skeleton render is safest; a photo needs plain clothes and background; match the output framing; at most 9 images | nodes.md:148-152 | H, D | - | lead (C2) | relocated by lander (miner line past end of file) |
| N08 | Mentioning `<Pose N>` sends it; a pose listed without a mention is sent but "H3 won't know when to use it" | nodes.md:143-144; scripts:187; recipes:276 | A, D | gv 0 unassigned references in 646 jobs | covered by practice | relocated by lander (miner line past end of file) |
| N09 | Say WHEN the pose happens, as the body doing it ("At 00:05, she raises both arms into the pose shown in `<Pose 2>`") | nodes.md:143 | H / 3 | gv timed beats in the structured prompt | lead (C2) | relocated by lander (miner line past end of file) |
| N10 | Several poses in a short segment make H3 rush or skip; one pose per beat | scripts:197; troubleshooting:178 | H / 3 | h3md R12 (seconds per move) | converges with h3md R12 (a voice) | v |
| N11 | **Never make a pose the last frame**: "ends in the pose" or "the video ends on `<Pose 1>`" turns the image into a keyframe, and H3 may copy the whole picture (person, background, framing) into the final frames; place it mid or late and script motion after it | nodes.md:154 | **D / 8, H / 3** | gv: 0 of 706 prompts end on a reference tag (measured) | converges with javaderek 35 (a last-frame input is a target re-imposed every step) and qingshan 20 (entry state); covered by practice. Note: contradicts the source's own L07 and S06 | relocated by lander (miner line past end of file) |
| N12 | The planner gets 3 frames (start, middle, end) of each reference video with timestamps; audio only as a text line | nodes.md:186 | M | gv plans are not LLM-from-references | not ours | relocated by lander (miner line past end of file) |
| N13 | The planner's reply is validated before any render; invented references fail early | nodes.md:215; troubleshooting:117 | M | gv jobs are hand-built | not ours; converges with h3md C03/C60 (plan lint) | relocated by lander (miner line past end of file) |
| N14 | "0.98 MP at 16:9 is H3's native 1344x768" | nodes.md:239, :290; colab:122 | L / 2 | gv renders 1280x704 in 635 of 646 jobs (0.90 MP, 8.5 % fewer pixels); our trial-matrix probe used 1344x768 | lead: an unverified "native" claim with no defect tied to it | relocated by lander (miner line past end of file) |
| N15 | Music bed: resampled, looped or trimmed, faded; bed -3 dB, scene 0 dB, 2 s fade; a connected bed turns every segment's `non_diegetic_music` to N/A | nodes.md:237, :254-257; api:261-264 | J / 7 | gv round 3 sets `non_diegetic_music` in the structured prompt; gv master chain sets levels | covered (12-10 row 11); levels not ours | relocated by lander (miner line past end of file) |
| N16 | Read the exact encoded prompt (after style and renumbering) when a result ignores a reference | nodes.md:267; scripts:192,234; recipes:277 | A | gv `rec` keeps the job (`production-shots.py:170`) | covered | relocated by lander (miner line past end of file) |
| N17 | Segment files keep uncrossfaded audio; only the final file is crossfaded | nodes.md:281 | J | - | not ours | relocated by lander (miner line past end of file) |
| S01 | Prompt order: reference jobs -> opening frame -> action in playback order as visible behaviour -> one main camera move ("say what we see after the move") -> exact dialogue with speaker, sound next to its cause, ambience, Music N/A -> ending pose | scripts:203-212 | H, F, I | gv structured format; michaelweber a1.R47 | covered, except "say what we see after the move" -> lead (F: our moves invent rooms, `music-clip/LESSONS.md:60`) | v |
| S02 | Fit the action to the length: 5 s is about one beat, 8 s one or two shots, 15 s a short shot list; 6 s holds one sentence | scripts:216 | H / 3 | memory film-craft ("one clip = one action or one camera travel"); h3md R12 | converges (a voice) | v, numbers 1/1 at the line |
| S03 | Voice references: say which character gets the voice, and write new lines for them | scripts:222 | I / 5 | anime two-voice route (speaker binding) | covered | v |
| S04 | Avoid keyword soup, unassigned references, paragraphs of dialogue in short shots, conflicting camera directions, and text you did not spell out | scripts:223 | L, O | gv 0 unassigned | covered | v |
| S05 | The whole script is checked before the first segment renders: unconnected tags, tags a segment left out, bad duration, seed or continuity values | scripts:121-128; troubleshooting:68-83 | M (cost) | gv scan: 0 unassigned | covered by practice | v |
| S06 | Write a pose as the end state of a movement ("ends in", "lands in", "freezes in"); put it at a segment's end when the next should start from it | scripts:195-196 | H | - | not ours (carry purpose); contradicts N11 | v |
| S07 | A soundtrack shifts the standalone audio numbering by one | scripts:161-163 | I | tag-order bullet | covered | v |
| A01 | A required default LoRA that is missing refuses the render instead of rendering without it; LoRAs applied are compared with those requested and a mismatch warns | api:88,99,104 | L (ops) | ComfyUI refuses a missing `lora_name` | not ours (one LoRA); the applied-vs-requested check converges with h3md C47 | v |
| A02 | Turbo LoRA present -> 8 steps by default, else 30 | api:90,253 | L | see T17 | not ours | v, numbers 1/1 at the line |
| A03 | Shipped default LoRAs: turbo 1.0 required, `H3_Motion_BoosterV2` 1.0 and an NSFW LoRA 0.8 optional | api:110 | G / 2 | "every booster deformed her" (`music-clip/LESSONS.md:73`) | not ours: measured negative on our stack | v, numbers 3/3 at the line |
| A04 | Model choice: bf16 is best quality and slowest; int8 and fp8 faster | api:267; colab:122 | L / 2 | gv int8 ref2va; no bf16 on disk | lead: a download-bound quality A/B; nothing points at quantisation yet | v |
| A05 | Restart detection: ComfyUI restarted -> job `failed`, `resumable`; one render at a time | api:498-500 | ops | `production-shots.py:148` (10 misses -> "ComfyUI gone") | covered | v |
| A06 | Still check: a vision model scores each image against the brief (faces, hands, anatomy, outfit, setting, garbled text); a batch fails when every image says "retry" or the best score is under 6, then the next engine rung is tried | api:460 | L, E, A | gv `eye.ts` advisory on keyframes (michaelweber a1.S17) | lead: the "best < 6" floor is new; no calibration given | v |
| A07 | Storyboard panel check: never drop a panel only because someone in it has no identity picture; when it drops more than half, the board stops for review | api:379 | M, A | gv board gate not read here | untriaged (see tail) | v |
| A08 | A second "Make film" reuses every render part whose inputs did not change | api:379 | ops | spec (d) in the 12-10 note | covered | v |
| A09 | Still engines: Qwen Image 2.1 at 30 steps, cfg 2, euler/simple, with a repair LoRA; Z-Image Turbo 8 steps cfg 1; Krea 2 identity edit `ref_boost` 4 (1 looser, above about 8 fights removals), 10 steps, cfg 1, grounded at 768 px; Seedream 5.5 edits ignore the input shape, so pass `size` | api:405-421,454 | L, A | Codex image_gen is main (memory) | not ours | v, numbers 5/5 at the line |
| A10 | P-H3-Image: 8 steps, no CFG, a fixed sigma grid; edits up to 8 images (`<Picture 1>` is the one edited) at 4 MP; text-to-image at 8 MP; a Qwen3.5-9B prompt upsampler on by default; int8 set about 31 GB VRAM; runs as a LoRA on fl2va if the full model is absent | api:423-445 | L, A | P-H3-Image is the local still backup (memory) | lead (currency for our backup engine; nothing measured) | v, numbers 1/1 at the line |
| A11 | Per-engine prompt word ranges (Krea 40-100, z-image 80-250, Seedream 30-100) | api:448 | L | 12-10 blind A/B: templates gave no edge | not ours | v, numbers 6/6 at the line |
| A12 | Agent, personas, memory, Drive, security, MCP plumbing | api:3-160,326-400,508-545 | - | personas out of scope (12-08) | not ours | v |
| G01 | An alternative model, "10Eros-Max beta5 TURBO hybrid int8", with a baked turbo distill that reads references | getting-started.md:34; colab:217 | L, G | not on disk | lead (download-bound, nothing measured) | relocated by lander (miner line past end of file) |
| G02 | The first render of a session is slower: Sol kernels compile for each new resolution and length | colab:114 | ops | gv runs no Sol | not ours | v |
| G03 | Incident: a `style:` line written straight above scene 1 swallowed the first block, so 4 scenes gave 3 segments and scene 1 showed inside every segment; fixed in the parser | colab:239 | M, C | gv composes one prompt per job; no shared style parser | not ours (pack parser). A generic check (segments out = scenes in) already holds in gv jobs | v |
| G04 | Example films: the placeholder 3-segment script and the example workflows | getting-started.md:77-79 | - | 12-10: nothing to remake | covered (no replica) | relocated by lander (miner line past end of file) |

Counts: 84 lines catalogued (the 8 rows already in the 12-10 note are listed above the table and not counted here).

| Verdict | Lines | Check |
|---|---|---|
| test | 1 (T14c) | no line cited |
| lead | 17 (T19, T20, R04, R13, N02, N03, N06, N07, N09, N14, S01's camera clause, A04, A06, A10, G01; C2 groups the pose lines) | no line cited |
| converges (a voice for a held row) | 8 (T14d, T16, R06, N10, N11, S02, plus R07 and R02 corroborating) | no line cited |
| covered (including "by practice", measured above) | about 31 | no line cited |
| not ours | about 27 (carry-only 7, setup/ops 9, our own measurement outranks 5, other 6) | no line cited |
| untriaged | 1 (A07) | no line cited |


#### Scope `hawk_h3/prompts/` and `hawk_api/guides/`

Evidence prefixes: `PS` = `hawk_h3/prompts/planner_system.md`, `PG` = `hawk_api/guides/poses.md`,
`PJ` = `hawk_api/guides/pose_status.json`. Defect classes and blocker numbers come from
`discovery-1211/our-bugs.md`. Gravitone (`gv:`) was read at `19c89737`. Other abbreviations: JD = JavaDerek note,
MW = michaelweber note, QS = qingshan deep-sweep note, all from 2026-12-12. "12-10 #n" is a row of the existing Hawk
note.

#### Planner prompt (`hawk_h3/prompts/planner_system.md`)

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| PS-01 | Any audible time left unscripted gets filled by H3 with invented speech, often in the wrong language | PS:3 | I, J / 5 | `gv:lib/imaging/video/comfyH3Ref.ts:37` free-text line only | covered: converges with MW S08/R64 and QS 54; held in `shift-replica-mwsf-speech-fence-and-length` | v |
| PS-02 | A continuation starts exactly where the last segment ended, mid-action, without re-establishing | PS:8 | C / 4 | `guideClip` (production-shots.py:13) | not ours (chained carry dropped 11-19; no new mechanism) | v |
| PS-03 | Do not give the previous segment a reference label. Describe the opening state in [Shot 1] | PS:8 | C | n/a | not ours (carry-only) | v |
| PS-04 | Turn continuity off across an outfit change. Identity across that cut comes from the picture and the repeated description | PS:9 | A / 1 | board-first | covered (12-10 #7) | v |
| PS-05 | "last_frame" mode: hand over only the final picture, for a gentle scene shift | PS:10 | C | n/a | not ours (carry-only) | v |
| PS-06 | The renderer prepends the shared style text and its own pose-only sentence. The planner must not repeat either | PS:11 | L | `gv:lib/frames/shotPrompt.ts` compiles style once | covered (`style-block-restated-every-call`) | v |
| PS-07 | Use global reference numbers. The renderer renumbers per segment | PS:15 | A | n/a | covered (12-10 #4) | v |
| PS-08 | Every tag in a prompt must be in that segment's lists. Leave out references the segment does not need: fewer render faster and "drift less" | PS:16-17 | A, C | production-shots refs 0-3 | covered (12-10 #4; MW held `icfs-shot-reference-subset`) | v |
| PS-09 | One narrow job per reference. Settle conflicts in text ("hair from P1, coat from P2"). Name traits, not "the same woman" | PS:18 | A / 1 | `gv:lib/production/draw.ts:44-45` "Take only who she is ... (face, hair, build)" | covered (`reference-role-map` steps 1, 4) | v |
| PS-10 | A reference picture for wardrobe, place, look or a prop puts whoever appears in it into the shot as an extra person. State that it adds nobody, and scope it as attribute transfer ("outfit only; the wearer's face and body are ignored") | PS:19 | D, A / 8, 1 | `gv:pipeline/production-shots.py:90` joins each ref's free `words` into the prompt and checks nothing. Plates are empty by construction (QS 40) | **test** (cheap lint, apply D1). The principle is covered by `reference-role-map` step 4. The H3 instance is new | v |
| PS-11 | A voice reference gives timbre only: ignore its language and content, write new lines | PS:20 | I / 5 | two-voice route | covered (MW S34) | v |
| PS-12 | A pose reference gives body pose only, never identity, clothing, background or framing | PS:24 | A | no pose-reference route | covered (`reference-role-map`) | v |
| PS-13 | A pose image is copied literally when the text makes it a frame. Never write that the shot ends in, becomes, matches or freezes on the pose. Place it mid or late, never in the final second, and script motion after it | PS:25-27, :125 | H, G, K / 3, 2, 7 | `gv:pipeline/production-shots.py:9` `guides` at any frame, including the end; music-clip LESSONS:34 "lag" from a held last frame | **test** (lead +2, apply H2). Converges with JD 35 and film-craft-before-keyframes ("eases to rest") | v |
| PS-14 | A pose is never its own subject_definitions entry, and never triggers the "keyframe completion" prefix | PS:28 | H | no pose-reference route | not ours today (folded into PS-13) | v |
| PS-15 | Mention a pose only in its own segment. Pictures plus poses total at most 9 | PS:29 | — | node cap | covered (`process--generated-shot-sourcing` node bullet: 9 images) | v |
| PS-16 | Use the six-section format when any reference is present, the three-field format when none | PS:33-36 | — | round 3 format (production-shots.py:25-28) | covered (vendor) | v |
| PS-17 | Never a line made only of `---` | PS:38 | — | n/a | not ours (no stated failure; likely the planner's own parser) | v |
| PS-18 | Labels are defined in every segment. Never introduce an undefined label | PS:63, :67 | A | n/a | covered (vendor) | v |
| PS-19 | Itemise each outfit (top, bottom, legwear, shoes, accessories) and say it is worn "for the entire segment". Adult-tuned bases undress people a prompt does not keep dressed | PS:64 | A / 1 | outfit block held 18/18 (QS 16) | itemising covered (QS 16). The whole-segment clause: lead. The base-specific claim: not ours (stock ref2va) | v |
| PS-20 | Task-type prefixes, retention markers, no `(S1)` inside retention_analysis | PS:65-66 | — | round 3 format | covered (vendor ref guide :134-167) | v |
| PS-21 | `[Shot N] At MM:SS.mmm` with strictly increasing times, restarting per segment | PS:82 | K | seven-cut arm B | covered (vendor base :89) | v |
| PS-22 | A cut must add new subject, space, state or viewpoint. For a small change of distance or angle, move the camera instead | PS:83 | K, C | — | covered (cinematic-language scene grammar; vendor :92) | v |
| PS-23 | Every shot has an observable end state. End on a clear frame | PS:84 | H, C | — | covered (MW a2.H4); the carry half is not ours | v |
| PS-24 | Camera = type + amplitude + speed, written inside the sentence | PS:86-88 | F / 4 | — | covered (vendor base 4.3) | v |
| PS-25 | Use a static or locked camera for precise lip-sync or fast repetitive motion | PS:89 | F, I | locked-off tripod sentence (QS note :98-101) | covered (converges) | v |
| PS-26 | Stable `(S1)` IDs, and both labels on every line: `<Subject N> (S1) says`. A bare ID lets H3 pick the wrong mouth in a two-shot | PS:92-93 | I / 5 | two-voice route | covered (MW S34; `reference-role-map` decision rule) | v |
| PS-27 | On a speaker's first line, describe the voice outside the tag | PS:94, :121 | I | — | covered (vendor; MW S34) | v |
| PS-28 | After every line, say what the speaker's mouth and the listener do ("lips closed") | PS:95 | I / 5 | anime two-voice | covered (MW T07 lead) | v |
| PS-29 | When action and line must land together, write them in the same clause ("As she lifts the cup, ... says ...") | PS:96 | H, I / 3, 5 | `gv:comfyH3Ref.ts:37` carries the line only | **lead** (+1) | v |
| PS-30 | Fill every gap between lines with an explicit physical action: silent unscripted time is where filler speech appears | PS:97, :118 | I / 5 | absent | **lead**: proposed arm for the held mwsf replica. The remedy is the opposite of MW S08 (fill the time instead of trimming the take) | v |
| PS-31 | Voice-over uses "says in an off-screen voiceover", and the on-screen character's lips stay closed | PS:98 | I | — | covered (vendor base :136; QS 52) | v |
| PS-32 | A line cut off by the segment's end ends with `<cutoff>` | PS:99 | I, K | — | covered (vendor ref :221) | v |
| PS-33 | Write Hinglish in two scripts. Romanised Hindi is read as English and mispronounced | PS:100-102 | I | English productions | not ours (generic: write each language in its own script; a lead only if a non-Latin-script line is cast) | v |
| PS-34 | The exclusion sentence names the language: "no Chinese, no other language at any point, including before, between and after" | PS:103, :115, :122 | I, J / 5 | music-clip SKILL.md:382, 388 write "no X" | **lead**: boundary to JD 31. Naming the model's fallback language names a noun the model already invites, so this is the inert case of "an exclusion manufactures its noun" | v |
| PS-35 | Word budget: at most about 2 spoken words per second of speaking time (10 for 5 s, 20 for 10 s, 30 for 15 s) | PS:104 | I, K / 5 | `H3_FRAMES` fixed (MW S08) | **currency**: a third figure beside MW S08 (2.6 words/s plus a 1 s lead) and QS 54, for the held replica's length arm | v, numbers 5/5 at the line |
| PS-36 | On-screen text verbatim in quotes, and avoided unless asked | PS:106 | O | edit-layer text rule | covered (class O, solved by rule) | v |
| PS-37 | Soundscape: 1-4 sentences, ambience and physical sounds only. One main sound plus at most one quiet background layer. N/A only for silence | PS:108 | J | production lays its own track; H3 sound dropped unless `sound: true` (production-shots.py:14) | dialogue kept out of the soundscape is covered (MW S34). One main plus one background: not ours today | v |
| PS-38 | Music is instrumental, with no mood adjectives. Under dialogue it is "very low" or N/A. Never music, dialogue and busy effects at full level together | PS:110, :141 | J | one bed after render | covered (12-10 #11) | v |
| PS-39 | Script every audible moment or silence it explicitly. State both positive and negative sound constraints | PS:114-116 | I, J | — | covered (MW speech fence, held; JD exclusion lead) | v |
| PS-40 | Non-verbal vocal sounds are written "wordless, no words, no syllables" | PS:117 | I, J / 5, 7 | absent; seven-cut "no audible silence before contact" | **lead** (+1) | v |
| PS-41 | Favour medium and close framing, because small faces degrade first | PS:119 | B / 1 | face floor about 80 px | covered (our-bugs B) | v |
| PS-42 | A segment without speech says so ("nobody speaks; all lips stay closed"), and music is N/A | PS:124 | I | non-singing rule landed (JD 3) | covered | v |
| PS-43 | Repeat each recurring character's full identity description word for word in every segment. Never shorten it to "she" | PS:126 | A / 1 | `.ai/shift/replicas/shift-replica-bbtc-front-row-job/bible.json:7-9` reused verbatim | covered (`style-block-restated-every-call`). Boundary: `reference-role-map` step 3 says not to re-describe beside a mapped reference; Hawk does both | v |
| PS-44 | Description length scales with duration: 120-200 words for 5 s, 200-350 for 8-10 s, 350-500 for 15 s. 5 s is one beat; 8-10 s is one or two shots | PS:130 | G, H, M | no number; one action per clip (film-craft) | **lead** (+1; unmeasured) | v, numbers 9/9 at the line |
| PS-45 | Style: 1-2 sentences, under 300 characters (medium, lens, grain, light, colour, "no subtitles"); sound stays out of style | PS:134 | L, O | `gv:shotPrompt.ts` style compiler | covered (MW S34 found a free-text style paragraph read aloud) | v, numbers 1/1 at the line |
| PS-46 | Avoid tag soup, unassigned reference dumps, and identity, place and wardrobe taken from one busy clip | PS:138-139 | A | — | covered (`reference-role-map` step 1) | v |
| PS-47 | No dialogue paragraphs in short segments. Sung lyrics come out as nonsense | PS:140 | I | we pin the sung track as audio | not ours (we never ask H3 to sing from text) | v |
| PS-48 | No stacked sound, conflicting camera or light, or crowded physics, crowds, tiny text and new faces all at once | PS:141-143 | J, F, D | — | covered (vendor; `one-function-per-visual`) | v |
| PS-49 | No sexual content with anyone under 18. No copyrighted melody | PS:144-145 | — | — | not ours (policy, not craft) | v, numbers 1/1 at the line |
| PS-50 | A beat with no reference image drifts in face, wardrobe and place | PS:149 | A / 1 | board-first | covered | v |
| PS-51 | Number requested stills after the attached ones, and never use them in segments | PS:151 | — | — | not ours (planner schema) | v |
| PS-52 | What earns a picture: one head-and-shoulders identity sheet per recurring character in neutral light, each location, each look change, and the hero prop. Reuse the sheet | PS:152-153 | A / 1 | sheets and plates | covered (`reference-shows-only-invariants`) | v |
| PS-53 | Every hard cut needs a picture | PS:154 | A, C | board-first | covered | v |
| PS-54 | Use a pose image only where the body action is the point, and keep the identity picture too | PS:155 | H / 3 | — | lead (with PS-13) | v |
| PS-55 | Still prompts: 40-100 words, concrete, camera, light and a rendering word; no keyword lists, no negatives | PS:156 | L | Codex native prompts | not ours (the 12-10 blind A/B found templates gave no edge) | v, numbers 2/2 at the line |
| PS-56 | A label is one narrow job. Keep the reference count small | PS:157-158 | A | — | covered | v |
| PS-57 | Duration 5-15 s. Continuity is inherit, off, last_frame or tail_5/22/39 | PS:185-186 | C | — | not ours (carry; tails covered by 12-10 #5) | v, numbers 3/3 at the line |
| PS-58 | List hygiene: only numbers that exist, never across kinds | PS:187-189 | — | — | not ours (schema). Converges with QS 52 (ordinal coincidence) | v |
| PS-59 | The checklist is numbered out of order (12 and 13 come before 10 and 11) | PS:123-126 | — | — | nothing (editorial) | v, numbers 4/4 at the line |
| PS-60 | H3 renders 1-15 s at 24 fps with native stereo sound | PS:3 | — | H3_FRAMES on the 17k+5 grid | covered | v, numbers 2/2 at the line |

#### Pose guide (`hawk_api/guides/poses.md`): generic rules only

| id | Rule, in our words | Evidence | Defect / blocker | Our stack today | Verdict | Check |
|---|---|---|---|---|---|---|
| PG-01 | Base models know no pose names. A LoRA answers its training-caption vocabulary, so end the prompt with its tag line. One test: tags drew the pose where geometry alone did not | PG:7 | A / 1 (once a character LoRA exists) | the character LoRA was never trained (our-bugs A) | not ours today; lead tied to blocker 1 | v |
| PG-02 | A qualifier belongs in the same sentence as the position it qualifies, not a later one | PG:8 | H | — | untriaged (adult-specific example; no test given) | v |
| PG-03 | Two bodies in contact: give each body its own sentences, account for all four limbs, and say whose hand it is ("his right hand"). Otherwise bodies merge, legs drop and arms are added | PG:9; :104, :143 | D, E, G / 8, 3, 2 | `gv:pipeline/parody/motion.py:151` refs describe build only; notes S03 fist bump "already touching at frame 0" | **test** (lead +2, apply H1) | v |
| PG-04 | Name what holds each body up, or it floats or slides | PG:10; :274, :379 | G / 2 | absent | lead (+1) | v |
| PG-05 | A face turned away, buried or under hair is lost. Turn the cheek toward the camera and hold the hair back | PG:11; :90, :1039, :1052 | A, B / 1 | absent as a rule | lead (+1). Converges with JD 22 (pose costs more than size) | v |
| PG-06 | The camera must see the contact point. With a thigh, hip or back between the lens and the contact, the model guesses. Same-seed test: a side profile hid it; a low angle and POV showed it | PG:12, :15, :22; :405, :752 | H, E / 3 | absent; seven-cut S7 "no throw is shown" | **test** (lead +2, apply H1) | v |
| PG-07 | When a body should be off-frame (POV), say it is out of frame and never describe it whole: describing it pulls it back in | PG:13 | D / 8 | — | lead. Converges with JD 31 (naming manufactures) | v |
| PG-08 | Frame shape trades face against body: 9:16 gives the bigger face, 16:9 keeps the feet. Use portrait for POV, standing and upright poses | PG:13, :23; PJ:262-264 | B | H3 is landscape only (`gv:lib/imaging/video/comfyH3.ts:31`) | not ours today; lead | v, numbers 2/2 at the line |
| PG-09 | Image engines differ in how well they follow the same wording | PG:14 | — | Codex image_gen main | not ours | v |
| PG-10 | A recipe for prompt order in explicit stills | PG:16 | L | — | not ours (templates no edge) | v |
| PG-11 | Video: one pose per segment. A change inside a segment breaks the bodies, so it becomes a new segment | PG:17 | H, G / 3 | film-craft "one clip = one action" | covered | v |
| PG-12 | Motion must be physically possible: the body carrying the weight cannot also swing freely. Name the speed and hold it unless the change is the point | PG:17 | G / 2 | absent | lead (+1) | v |
| PG-13 | The rhythm written for the motion drives the sound. Script the sound with an exclusion | PG:18 | J | — | covered (PS-39) | v |
| PG-14 | With picture references, say which picture is which person before the pose. Still describe a pose reference in words | PG:19 | A | — | covered (`reference-role-map`) | v |
| PG-15 | Orientation (facing away, reversed bodies) fails most often. Say it three ways. If it still fails, place each head in frame coordinates and say where the camera stands. Tested: that fixed two poses that wording alone did not | PG:19; :392, :551, :564, :660 | C, F / 4 (screen direction) | absent; our-bugs C "screen direction reversed in one scene after the transition" | **test** (lead +2, apply C1) | v |
| PG-16 | Naming an alternative in the prompt ("or the reverse ...") drew both: two people. Describe one version only | PG:20; :340 | D / 8 | not checked in our compilers | lead. Converges with JD 31 | v |
| PG-17 | A word that is also an object gets drawn as the object (a tag word came out as a garden tool) | PG:21; :473, :486 | E | — | covered (`shape-language-over-nouns`; JD row 6 lead) | v |
| PG-18 | Open with the head count ("exactly N people and no one else") and say where each one is, then the camera, then the bodies. Tested: with the camera first and the count later, an extra person came back | PG:22; :863 | D / 8 | `gv:lib/production/draw.ts:44-45, :257` puts "Exactly one woman in the frame." at the end of the prompt | covered in part (draw.ts; MW A15). The ordering is a **test** (apply D2) | v |
| PG-19 | Two people of one kind: give them distinct looks and name them by look or place every time, never by pronoun | PG:22; :712 | A, D / 1, 8 | bible strings verbatim | covered (PS-43) | v |
| PG-20 | Three bodies merge more easily than two, and four strain the model; fall back to fewer | PG:22; :1012 | D, I / 8, 5 | our-bugs I: casts of 3-5 fail | lead (converges) | v |
| PG-21 | Lying bodies need a 16:9 frame: in 9:16 the model stands or sits them upright. Tested on the H3 hybrid finetune; 16 entries pass only at 16:9 | PG:23, :87 (28 `frame:` lines); PJ notes | G, H | landscape only | lead (+2 render-bound; returns with a vertical H3 render) | v, numbers 4/4 at the line |
| PG-22 | An event inside a body cannot be shown, so show its effect on face and breath. A continuous whole-body rotation cannot be shown in one shot, so cut between the two states | PG:24 | H / 3 | mage-water "never perform the move" | lead. Converges with film-craft | v |
| PG-23 | A non-default pose slides toward the nearest common pose (legs unfold, the body sits up, a support vanishes). The fix is to restate the distinguishing attribute and what holds it in every description | `watch:` lines, about 60 of 78, e.g. PG:37, :169, :248, :353, :366, :446, :525 | H, G / 3, 2 | absent | **lead** (+2). Converges with `default-look-attractor` (that technique covers look; this is pose) | v |
| PG-24 | A prop the pose depends on vanishes unless it is named with its role in every description | PG:37, :274, :419 | E / 3 | our-bugs E | lead (+1) | v |
| PG-25 | Similes ("like a tiger") mean nothing to the model; describe the movement | PG:327 | G | — | covered (JD idioms lead) | v |
| PG-26 | When a target state is unreliable as a still, start the video on the nearest reliable state and let the motion reach it | `watch:` at PG:726, :779, :821, :835, :891 | H / 3 | — | lead (+1) | v |
| PG-27 | Abstract geometry gives wrong anatomy. Describe the picture concretely: the camera, and where each body lies in the frame | `watch:` at PG:379, :807 and others | E, H | — | converges with PG-15 | v |
| PG-28 | Expect two or three takes for the hard compositions | PG:807 | ops | retake cost about 25 min | currency | v |

#### Pose test badges (`hawk_api/guides/pose_status.json`)

| id | Rule or result | Evidence | Defect | Verdict | Check |
|---|---|---|---|---|---|
| PJ-01 | 78 poses tested with reference pictures on the H3 hybrid finetune: 57 good, 19 partial, 2 bad. Badges are shown in the UI, never sent to a model | PJ:2; recomputed | — | currency (adult finetune, not our stock ref2va) | v, numbers 0/3 at the line |
| PJ-02 | The pose drifts mid-segment: turns partway (2), slides off after 3 s, rises to kneeling | PJ:122-124, :138-140, :166-168, :265-268 | C, H / 4, 3 | lead (with PG-23) | v |
| PJ-03 | The shot opens on an unrequested close-up (3) | PJ:130, :146, :238 | F | lead (+0; no cause given) | v |
| PJ-04 | "the first second is a glitch frame" | PJ:281 | K, D | lead (+0) | v |
| PJ-05 | An extra person at the frame's edge (2 bad), or a second person in the first frame only | PJ:186, :254, :198 | D / 8 | converges with our-bugs D strays | v |
| PJ-06 | "keep her body text clothed" | PJ:183 | — | not ours | v |

**Counts (91 lines):**
- covered: 46
- not ours: 16
- test: 6 (PS-10, PS-13, PG-03, PG-06, PG-15, PG-18)
- lead: 19
- currency: 3
- nothing: 1

Leads that also converge are counted as leads.

