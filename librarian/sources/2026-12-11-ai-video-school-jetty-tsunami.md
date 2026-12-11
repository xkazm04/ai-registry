---
source: "youtube:F5iVLP8kw44"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=F5iVLP8kw44
title: "AI Filmmaking Tutorial: How I Made Jetty Tsunami with Seedance 2.0, Kling, and Veo 3.1"
author: "AI Video School"
words: 2397
extracted: 35
accepted: 0
declined: 0
leads: 4
already_covered: 22
untriaged: 1
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 0
fetches: 0
run_id: identity-continuity-finished-shorts
siblings: 3
rescan_when: "the operator's verdict on shift-replica-icfs-shot-reference-subset (row 2 here) or on shift-replica-icfs-composite-take-mix (J15); or a production needs a tilt or push between two framings (row 1); or 8 weeks elapse (2027-02-05)"
---

# AI Video School, Jetty Tsunami, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `identity-continuity-finished-shorts`. Same channel and voice as Discarded
Companion in this cluster, so agreement between the two counts once. The maker walks his own finished short shot by
shot; partly affiliate-linked, with a course plug and no sponsor segment. Cloud models only. Expected yield: framing
and take economics; it says little about identity (one character sheet, one car sheet, nothing measured).

Transcript only (auto captions, 2,397 words). The one prompt shown (09:50), the sheets and the reverse-angle misfires
are on screen only and were not read. Caption fixes: "SeaArt" and "SeaDance" are the same video model; the total is
"around 250" dollars, not 2050 (the description says so; the listed items sum to 128 + 20 + 70 = 218 before music and
voice).

**Outcome.** Nothing lands from this note alone. Its two strongest rows are carried by other notes' held proofs:
the reference subset (row 2) is merged into the Backlash note's row 1, and its multi-shot-as-a-shoot practice (J15)
is the third voice on the take mix, held in the Dragon Blue note's row 1.

## Verification of the miner's report

- **Transcript, lander re-read:** J15 ([05:09]-[05:55], "I give it some reference images and a prompt and then I
  just get a bunch of footage back. And then I use the best shots", and "I want this shot from this clip and this
  shot from this clip", [05:35]-[06:01]), J17 ("I reduced the number of reference images and started with the moment
  he picks up the cat", [05:55]-[06:27]), J19 ("top of his head to the bottom of the frame ... so it knows where to go
  and how to pan down", [06:53]-[07:18]), J24 ("I even tried to do a performance video and it looked weird",
  [08:36]-[09:01]), J33 (the cat painted into the still "looked really weird", passed as its own element instead,
  [12:00]-[12:15]). 5 of 35 rows checked (14 %).
- **Gravitone:** `pipeline/production-shots.py:24` (the plate rule) re-read with its night log (see the Backlash
  note). The miner's other gravitone anchors (`pipeline/trailer/keys.mts:23,42-45,52-56`, `pipeline/music-clip/clips-h3.py:75-79`,
  `.claude/skills/music-clip/SKILL.md:375-380`) were not re-opened: **unverified by the lander**, used only in the
  row 1 lead.

**Changed from the miner:** C2 (+2, near miss) is merged with Backlash C1 and our night log into one row and held
there at +3 as render-bound. J15 is promoted from "covered" to a voice on the take mix: the corpus covers multi-cut
generation as a scouting pass, not cutting one shot from each of several generations. J24 is now weighed against
Discarded Companion's acted-control row (it is that voice's own counter-example).

## Catalogue

Defect classes A-O from `our-bugs.md`. `gv:` = gravitone at `19c89737`.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| J01 | Character sheet from one approved portrait; several variants, keep the best | 00:38-00:50 | A | cast sheet first and alone | covered |
| J02 | A reference sheet for a recurring object (the car) | 00:50-00:57 | A, E | no prop class in keys | covered in knowledge (`approval-reads-forward`) |
| J03 | Every still from one image model so they share a finish | 00:57 | L | one image route | covered |
| J04 | Per shot, choose start-frame animation or reference generation | 00:59-01:03 | A, C | both routes exist | covered |
| J05 | Route each shot to the model strongest at it | 01:03-01:17, 10:47-11:13 | L | local H3 and LTX | not ours (cloud) |
| J06 | A take that starts wrong can open the film | 01:30-01:42 | K | in/out trims | covered |
| J07 | Cold open on the spectacle before the title | 01:42-02:20 | M | hook craft | covered by gist only |
| J08 | Reuse an old song as source music | 02:20-02:33 | J | - | not ours |
| J09 | Speech-to-speech from the maker's own read | 02:33-02:55 | I | gravitone non-goal | lead (operator's decision; same voice as Discarded Companion c32) |
| J10 | Dialogue by implication | 02:55-03:25 | M | subtext covered | covered |
| J11 | Keep cutting to new angles in a long driving dialogue | 03:25-03:51 | G, M | "something always happens" | covered |
| J12 | Bookend: one setup repeated on the way in and out, changed | 03:51-04:17, 11:13-11:39 | M | not checked | untriaged |
| J13 | Establish a location from three angles | 04:17-04:43 | C, F | `scene-grammar-progression` | covered |
| J14 | Reverse angles fail often; no fix | 04:43-05:09 | C, F | screen direction reversed in our ledger | failure record (practice for class C) |
| J15 | **Multi-shot generation as a shoot: cut the best shot of each of several generations** | 05:09-06:01 | C, K | multi-cut scouting pass in the corpus; seven-cut arm B | **held** in the Dragon Blue note's row 1 (third voice) |
| J16 | It costs more credits; the editor's eye pays it back | 05:35-05:55 | cost | `cost-per-usable-output` | covered |
| J17 | **Restart the multi-shot at the missing moment, with fewer references** | 05:55-06:27 | A, H | `gv:production-shots.py:24` plate rule | **held** in the Backlash note's row 1 |
| J18 | Quiet character time between spectacle | 06:27-06:53 | M | story craft | covered |
| J19 | **A sliver of the end subject at the edge of the start frame turns a framing change into one move** | 06:53-07:18 | C, F | music-clip rule: draw the end frame at the start's distance, or leave it out | lead (row 1) |
| J20 | Chained start and end frames | 07:18-07:30 | C | shared keyframe at a hard cut only | covered (chains dropped 11-19) |
| J21 | A secondary character kept soft-focus all shot | 07:18-07:44 | A, B | faces under about 80 px fail | lead (row 3) |
| J22 | Time the disaster right after the emotional beat | 07:44-08:10 | M | - | covered |
| J23 | Story from a friend's worry | 08:10-08:36 | M | - | not ours |
| J24 | An acted performance video for a limp and crawl "looked weird" | 08:36-09:01 | G, H | depth-controlled heel strike measured once | failure record; counter-example to Discarded Companion row 1 |
| J25 | Several escape versions; pick the best and speed it up | 09:01-09:30 | G | H3 at about 1.8x in music clips | covered |
| J26 | Three element refs plus a prompt nailed an extra wave in one try | 09:30-09:55 | A | 0-3 picture refs | covered |
| J27 | A comic phone call as a cutaway to prolong tension | 09:55-10:47 | M, K | intercutting | covered |
| J28 | Location logic: the car stops where the wave cannot climb | 10:20-10:47 | M | - | covered |
| J29 | Three keyframes for one continuous wave shot | 10:47-11:13 | C | AddGuide beats | covered |
| J30 | A keyframe missed a door the action needed; painted in, re-animated | 11:05-11:13 | H | `approval-reads-forward` names this case | covered (practice) |
| J31 | Keep the take that looks most real | 11:39-11:50 | L | selection | covered |
| J32 | A grip on a fish could not be prompted right; accepted | 11:50-12:04 | E | class E open | failure record |
| J33 | **A second subject painted into the still looked pasted; passed as its own reference, it entered in motion** | 12:00-12:15 | A, D | keys paint every figure into the keyframe | lead (row 4) |
| J34 | The in-frame action drives the reframe | 12:04-12:29 | F | `movement-motivation` | covered |
| J35 | About 250 dollars for the film | 12:29-12:45 | cost | local | not ours (currency only) |

Totals: 35 rows. Carried by held rows in sibling notes 2 (J15, J17), leads 4 (J09, J19, J21, J33), covered 22,
failure records 3 (J14, J24, J32), not ours 3, untriaged 1 (J12).

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | For a start/end pair that changes framing, show a sliver of the end subject at the start frame's edge, and the model moves the camera instead of cutting | thin | 1/2/1 = -1 | lead: test it inside the next production shot that needs a tilt, not as an abstract pair |
| 2 | Give each shot only the references its moment contains | real gap | merged | held in `2026-12-11-backlash-one-minute-film` row 1 (+3, render-bound) |
| 3 | Keep a secondary character soft when its identity cannot hold at its size | thin | 1/2/1 | lead (his reason was story, not identity) |
| 4 | Introduce a late-entering subject as its own reference, not painted into the still | thin | 1/2/1 | lead |
| 5 | Cut one shot from each of several multi-shot generations | partial | merged | held in `2026-12-11-theoretically-media-dragon-blue-breakdown` row 1 (+1) |
| 6 | Speech-to-speech from one's own read | - | - | lead (operator's decision) |

auto=0/4/0 (rows 2 and 5 counted where they are held), fp=0.

**Why row 1 gets no GPU row.** The miner proposed a two-arm abstract pair (sky to face, with and without a sliver).
It has a clean instrument (scene-cut count inside the clip), but it is a test on content with no goal, and one voice
with no measure. It belongs inside a real shot of a kept production that wants a tilt between two framings, where the
music-clip rule now forbids drawing the end frame at all.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blocker 4 (C, F): row 1, the sliver for a planned camera move.** Unverified anchors, from the miner:
`gv:pipeline/trailer/keys.mts:23` (type `Frame`) and `:42-45` (the end-frame validator) gain an optional `move`; when
it is set, the start frame's scene must name the end subject's visible part. `:56` labels such an end frame "where the
camera arrives in one continuous move" instead of "keep the camera ... exactly". `gv:pipeline/music-clip/clips-h3.py:75-79`
appends "one continuous camera move, no cut" when `move` is set. Measure: scene cuts inside the clip (scene detection
at 12) and the existing three-frame contact sheet; a full video shows it as one sky-to-face move that plays as one
shot. Only with a production that needs it.

**Blockers 1 and 8 (A, D): row 4, a late entrance as a reference.** `gv:pipeline/production-shots.py:82` already
takes a guide and picture refs, so no code: a shot-authoring rule that the still holds no second subject, the subject
goes in as a picture, and the prompt says when it enters. Measure: ghost or pasted reads (class D) against a still
with the subject painted in. It fits inside the reference-subset replica's shot list if that replica is extended.

## Leads (return conditions)

- Row 1, the sliver: when a production plans a tilt or push between two framings.
- Row 3, soft-focus secondary cast: when a secondary face under about 80 px fails in a kept production.
- Row 4, late entrance as a reference: when a two-subject shot ghosts or reads pasted.
- J09: when the operator rules on speech-to-speech.

## Untriaged

- J12, the bookend setup: craft with no defect class; not checked against `scene-grammar-progression`.

## Not read

On-screen prompt, sheets and misfires; the finished film.
