---
source: "youtube:ocbwttMi72M"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=ocbwttMi72M
title: "How I Made a Short Film with Seedance 2.0 & Kling 3.0 (FULL BREAKDOWN)"
author: "Lennard Smith"
words: 4959
extracted: 46
accepted: 0
declined: 0
leads: 6
already_covered: 28
untriaged: 1
currency: 3
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 0
run_id: fix-pass-and-take-economics
siblings: 2
rescan_when: "a second independent voice states shot-level selection inside a multi-shot clip, or the operator's seven-cut verdict asks for a seed mix; or 8 weeks elapse (2027-02-05)"
---

# Lennard Smith, BONE THRONE breakdown, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `fix-pass-and-take-economics` (three videos, three voices; siblings: Nora Digital
Lab's The Gardener and Theoretically Media's agent-run remake). The maker's own retrospective of a finished 5 min
action short made for a contest: about 370 generations, about 100 final shots, nine long days, with a section on what
he would change. Cloud models throughout, so tool names are leads; the model-free rules are the yield. Expected yield
for this class: one or two rules with conditions, and an honest cost line.

Transcript (en captions, 4,959 words, stamped about every 25 s, so `[mm:ss]` is the nearest preceding stamp). The
finished film and everything only on screen (prompt text, the colour-coded timeline, before/after stills) were not
seen. No fetch.

**Outcome.** Nothing lands. His central take rule (row 1) has no second voice: the lander checked both siblings and
Hu Jin's write-up, and none of them selects sub-shots across takes of one generation. Its only other support is our
seven-cut fight seeds, which await the operator's watch, so it is held with that return condition. The miner's GPU
proof (harvest close-ups from the fight's tail to anchor the next scene) is **dropped**: one harvested frame anchoring
the next clip is the last-frame carry the operator dropped on 11-19, whatever the frame's design.

**Boundary finding.** His take economics rest on one property: re-running the same multi-shot prompt returns takes
whose cuts and framings match, so a shot inside one generation can be cut from whichever take played it. That cures
what varies between draws (a wrong background on one angle, a fumbled line) and nothing every take shares. It is also
what reconciles him with Nora Digital Lab's "build in shots, so a failure is one fix": a one-generation sequence stays
one-fix-per-shot only while each sub-shot can be replaced from another take.

## Verification of the miner's report

- **Transcript sample (11 of 46 rows, 24 %):** L01 (he normally works linearly from the start; for the contest he
  first validated that the fight was possible, [02:39]), L04 (foot pedal driving the stone, "pedaling just doesn't
  look right"), L07 (sparks painted in "help the video model understand", [06:13]), L13 (the line waits until the last
  few seconds and the clip cuts off its very end, [09:21]-[09:47]), L22 (two models run, each character's performance
  taken from whichever played him better, [14:48]), L23 (backgrounds of some angles wrong; same prompt over and over,
  "mix and match shots between takes", [15:13]), L26 (face changed because the first frame was a profile wide,
  [18:49]), L30 (assembly reached 4:45 with a big scene and an escape still to make), L32 (a couple of seconds of the
  father singing in a wide with no visible lip movement; fix would be a close-up sooner, [24:47]), L38 ($817 total,
  $577 "used", [27:02]) and L40 (370 generations, 100 final shots, nine days). All confirmed.
- **Cost recompute (lander, own arithmetic):** 270 + 200 + 100 + 100 + 40 + 70 + 37 = 817, matches. Used: 270 + 50 (a
  quarter of 200) + 200 + 40 + 70 + 37 = 667, or 567 if the second $100 lost to the face restriction is excluded.
  His $577 matches neither; a $10 gap or an unstated partial use. 370 / 100 = 3.7 generations per final shot, but
  several final shots come from one 15 s multi-shot generation, so the per-shot split is unknown.
- **Our seven-cut seeds (measures.json re-read):** arm B seed 1 matched 5 of 6 requested cuts (3.88, 6.25, 8.63,
  10.29, 11.42 s; the 2.0 s cut a sub-threshold spike), seed 2 matched 6 of 6. Render-bound and unwatched, so it
  supports nothing that lands.
- **Gravitone (repo-relative, HEAD 19c89737):** `pipeline/trailer/cut.mts` `--dry` prints per-scene source window and
  mean dB only (about :77); `.claude/skills/music-clip/SKILL.md` review sheet "rows are seeds" and 3 seeds per scene;
  `.claude/skills/trailer-clip/SKILL.md` Stage 3 "an end frame is painted from its own start frame at the same
  camera". Confirmed.

## Catalogue

Defect classes and blockers from the cluster's defect ledger (blocker 1 A/B, 2 G/L, 3 H/E, 4 C/F, 5 I, 6 M, 7 K/J,
8 D). gv = gravitone. Every rule was used on a finished, published film whose defects the maker names: practice
evidence for the path, never a second voice.

| id | Rule or incident, our words | Evidence | Class | Our stack today | Verdict |
| --- | --- | --- | --- | --- | --- |
| L01 | Prove the one scene the film depends on, on the riskiest model, before producing in order | [02:39]-[03:30] | M, H (3) | sound test and concept openings first (trailer-clip); cheap-probe ladder (phase-order-and-graduation) | covered; practice |
| L02 | Then generate linearly, scene by scene | [02:34], [03:30] | M | plan order | covered |
| L03 | Route simple static shots to the cheaper model | [03:30] | cost | per-shot routing; LTX default | covered |
| L04 | A mechanism the model cannot perform (a foot pedal driving a grinder) failed on two takes; fix: drop the mechanism, keep the visible action | [03:56]-[04:52] | H, E (3) | stage defects are not cured by rerolls; one clip = one action | covered |
| L05 | The wide reverse failed again (wheel static, an extra bashing a blade on a second stone) | [04:52]-[05:17] | H, D (3, 8) | - | evidence only |
| L06 | When the prompt cannot fix it, change the input still | [05:17] | H | redraw `--only --again` | covered; third voice for the fix order held in the Gardener note |
| L07 | Paint visible evidence of the action in progress (sparks) into the start still | [05:44]-[06:13] | H (3) | keyframes describe pose, not evidence of action | lead; consistent with the continuing-process clause of the held start-frame rule |
| L08 | A crudely drawn background extra acted badly; detailing him in the still improved his action | [06:13], [07:59] | D, H (8, 3) | - | lead (one observation) |
| L09 | Crop a region (a face), enhance the crop, paste it back with masked edges | [06:41]-[07:34] | B, L (1, 2) | our face loss is the motion model's floor (about 80 px), not anchor detail | not ours |
| L10 | One still repair took at least 30 min of hand work | [07:34] | cost | - | number only |
| L11 | Native dialogue inside the video model instead of TTS plus lip-sync | [08:15]-[08:54] | I (5) | native speech judged not good enough (11-19) | not ours: operator decision |
| L12 | Native dialogue goes out of sync | [09:21] | I (5) | two-speaker route measured r 0.89-0.93 | covered |
| L13 | Native dialogue waits until the last seconds of a clip and loses its end to the clip end, even with time to spare | [09:21]-[09:47] | I, K, J (5, 7) | no check that a line ends inside the used window | lead (row 2); builder spec A2 |
| L14 | Dialogue still needs several takes; usually one is acceptable | [09:47] | I | - | evidence |
| L15 | Complex fights failed on every model but one; use it only there | [10:12] | H, G | - | not ours: cloud model choice |
| L16 | Multi-reference mode: a start image, a character reference, no end frame | [10:37]-[11:20] | A | prefer references when staging must stay free | covered |
| L17 | A failed take with good framing becomes the next anchor: export the frame, fix the background in a still, rerun first + last | [11:27]-[11:50] | A, F | anchor minted from the motion model | covered; not extended (11-19 carry decision) |
| L18 | 15 s clips written as a per-second shot list in one prompt | [12:07] | C (4) | seven-cut arm B | covered (timeline-block prompting) |
| L19 | One multi-shot generation holds characters, location and action continuity better than separate shots | [12:07]-[12:34] | C, A (4, 1) | seven-cut arm B, unwatched | covered; practice for a route the operator has not picked; disagrees with Nora N19 |
| L20 | Spend a fight generation's tail on a close-up of each fighter, to anchor the next scene | [13:03]-[13:58] | A, L | angle library in generated-shot-sourcing | covered; miner's proof dropped (carry decision 11-19) |
| L21 | Colour-code the timeline by source generation | [14:23] | provenance | provenance travels with the clip | covered |
| L22 | Run one dialogue scene on two models; take each character from the model that played him better | [14:23]-[14:48] | I | per-shot routing | covered; boundary L37 |
| L23 | Re-run the same multi-shot prompt; cut each sub-shot from the take that got it right | [14:48]-[15:13], [16:31]-[16:56] | D, H, C (8, 3, 4) | mixed cuts per scene exist (assemble.mts, edit.json `dir`); no sub-shot selection | **held row 1**; builder spec A1 |
| L24 | Mixing takes is real editing: timing re-adjusted in the edit | [16:56] | K | cut.mts in/out | covered |
| L25 | Polish a weak 720p shot by upscaling a still and re-running it on a 1080p model | [18:24]-[18:49] | L | x2 upscale default | not ours: a regenerate that drops the take's motion |
| L26 | A face changed mid-shot because the start frame showed it only in profile in a wide | [18:49]-[19:00] | A, B (1) | no rule that a face a shot reveals must be in an anchor | lead (row 3); builder spec A3 |
| L27 | Off-axis angles dropped a large set piece in most takes | [19:16]-[19:42] | F, D | blockout plus reprojected master paintings | covered |
| L28 | Repair the set in the still rather than reroll; accept imperfect scale on a quick shot | [20:09]-[21:01] | D | redraw `--only --again` | covered; fix-order voice |
| L29 | Story too big for the runtime; parts rushed or cut | [21:14]-[22:18] | M (6) | beat count from duration | covered |
| L30 | Rough assembly as you go exposed the overrun with two scenes left; cut before producing more | [22:18]-[23:54] | M, K | rough cut with seed 1 everywhere | covered |
| L31 | Cut a whole intro and let a later shot introduce the hero | [23:54]-[24:30] | M, K | - | covered (story craft) |
| L32 | A voiced line over a wide where the singer's lips do not move was left in; cutting to a close-up sooner was the fix | [24:47] | I, K (5, 7) | listener-lips-closed check on the two-voice route | lead (row 4) |
| L33 | Native voices differ between shots and models; a per-character voice pass was planned, skipped | [24:47]-[25:14] | I (5) | designed voices | covered |
| L34 | Grade does not match between shots (admitted) | [25:14] | N, L | one grade across every shot (default-look-attractor); not in gv assemble | covered; supports the grade builder spec in the Theoretically Media note |
| L35 | Native SFX used more than usual for time | [25:38] | J | baked-in audio rule | covered |
| L36 | Upscale everything to one size; light grain at the end | [26:09] | L | x2 upscale; no grain pass on generated films | covered; second voice beside Theoretically Media for the grain spec |
| L37 | Taking performances from two models splits each character's voice too | [24:47]-[25:14] | I | as L33 | covered |
| L38 | Cost: about $817 in all, "about $577 used" | [26:16]-[27:02] | cost | local stack | currency; recomputed above |
| L39 | Hard shots are unpredictable: half a day on a few seconds | [27:28] | cost | retake about 25 GPU min | lead (no rule) |
| L40 | 370 generations, 100 final shots, 9 long days | [00:29], [27:54] | cost | 3 seeds per scene | currency (calibration) |
| L41 | A platform's top plan is the floor for a 5 min film | [27:54] | cost | local | not ours |
| L42 | A vendor restricted faces mid-production after credits were bought | [26:36] | provider risk | local | currency (cloud routes only) |
| L43 | References: plain background, full body, close-up, sometimes side and back | [01:47]-[02:12] | A | approved reference sheet | covered |
| L44 | Upscale references once, then use one image model that changes angles and keeps identity | [02:12] | A | board-first stills | covered; multi-view from an image model, against Theoretically Media's orbit video |
| L45 | Story built on a personal nugget so the fight has stakes | [00:57]-[01:22] | M (6) | beat sheets, blind read | not ours here (story cluster) |
| L46 | World first, then story; the mythic element kept to one image | [00:29]-[01:47] | M | - | not ours here |

46 rows: held 1 (L23), lead 6 (L07, L08, L13, L26, L32, L39), covered 28 (incl. L06, L28 as fix-order voices),
currency 3 (L38, L40, L42), not ours 7, evidence only 2 (L05, L14). Unverified rows are those outside the 11 checked;
none was dropped.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | Re-run a multi-shot generation on the same prompt and anchors; select per sub-shot, cut each from its best take at that take's own cuts; cures draw-varying defects, never shared ones | partial | 1 (amendment to generated-shot-sourcing "Acceptance and economics") / 0 / 1 = +1 | **held**: one voice (siblings and Hu Jin checked, none does it); our seed evidence unwatched. Draft D1 below |
| 2 | A jointly generated line is timed by the model and can lose its end to the clip end; accept a speaking take only when its last word ends inside the used window | partial | 1 / 0 / 1 = +1 | lead; builder spec A2 |
| 3 | A start anchor locks only the identity it shows; a face seen in profile or too small is invented when it turns | partial | 1 / 2 (narrows a standing sentence of rung 2) / 1 = -1 | lead; builder spec A3 |
| 4 | A voiced line over a visible, unmoving mouth is a defect; cut to the speaker or away | thin | 1 / 2 / 1 | lead |
| 5 | Paint evidence of a continuing action into the start still | thin | 1 / 2 / 1 | lead; folded as practice into the Gardener note's held row |
| 6 | Prove the load-bearing scene first; harvest close-ups; route easy shots cheap | - | - | covered |
| 7 | 3.7 generations per final shot; $567-667 used | - | - | currency (calibration) |
| 8 | A cloud vendor restricted faces after purchase | - | - | currency (cloud routes) |

auto=0/5/0, fp=0 (the miner accepted nothing).

### Draft D1 (row 1, held), for `generated-shot-sourcing` "Acceptance and economics"

> Inside a multi-shot clip, select per shot, not per clip. A generation that cuts several times inside itself,
> re-run on the same prompt and anchors, returns takes whose cuts land at nearly the same times with the same
> framings; each shot inside it is then its own selection, cut from whichever take performed it at that take's own
> cut points, and labelled with its source take. The mix cures what varies between draws and nothing every take
> shares. Join takes only where the generation itself cut, and lay the sound bed again across the mixed cut.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blockers 8, 3, 4 (D, H, C): A1 sub-shot take mix (row 1).** After the operator's seven-cut verdict.
- `gv:.claude/skills/music-clip/SKILL.md` review-sheet bullet ("one sheet per scene: rows are seeds"): one bullet
  after it: a clip that cuts inside itself is reviewed per sub-shot; measure each seed's cut times, make the sheet's
  columns the sub-shots and its rows the seeds, and write edit.json with one scene per sub-shot (`dir` = seed,
  `in`/`out` = that seed's cuts); join seeds only at the generation's own cuts; a defect on every seed goes back to
  the brief. Same line in trailer-clip Stage 4 step 1. `gv:pipeline/trailer/cut.mts` already accepts a repeated id
  with its own `dir`, so no code.
- Full-video measure, no GPU: the seven-cut arm B seeds 1 and 2 exist. Before = the better single seed; after = a mix
  taking each sub-shot from the better seed. Judged at the final clip against both seeds, counting per-sub-shot
  defects. Stated in advance: S7 (no throw on either seed) is not cured; a visible jump or sound step at a seed
  boundary confirms the join limit.

**Blocker 5 and 7 (I, K): A2 line ends inside the window (row 2).** CPU only.
- `gv:pipeline/trailer/cut.mts` `--dry` (about :77, the line printing source window and mean dB): for each scene,
  the RMS of the last 0.25 s of its window against the clip mean; print `SPEECH AT OUT` within 6 dB (a line still
  running at the cut). For dialogue folders, compare the last scripted word's end from the existing word timer with
  `out`. Thresholds are proposals to set on our clips.
- Measure: run over existing H3 dialogue folders and compare flags with notes on clipped or late lines; a full video
  shows it as no line cut off at a scene end.

**Blocker 1 (A, B): A3 the face a shot reveals is in an anchor (row 3).**
- `gv:.claude/skills/trailer-clip/SKILL.md` Stage 3 step 2: "When a shot turns a face toward camera that its start
  frame shows only in profile or under about 80 px, paint the end frame with that face, or give the cast sheet as a
  reference." Measure needs renders on a production with head-turn shots; the face floor may dominate. No proof filed.

**No seam:** L09, L25, L11 (reasons in the catalogue).

## Leads (return conditions)

- Row 2: a clipped line on one of our native-speech takes, or a dialogue route that keeps native timing.
- Row 3: a head-turn shot of ours whose face drifts from a profile start.
- Row 4: a sung or spoken line over a wide in one of our cuts.
- L08, L39: a render that isolates them.

## Untriaged

Story craft (L45, L46, L31) belongs to the story cluster; anchors [00:29]-[01:47], [21:14]-[24:30].

## Not read

The finished film, every on-screen prompt, still and timeline. A replica of the fight-plus-close-ups clip would need
frame grabs of the prompt boxes, and it overlaps the seven-cut replica.
