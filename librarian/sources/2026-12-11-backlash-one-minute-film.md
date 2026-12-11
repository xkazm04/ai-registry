---
source: "youtube:xSoQvMJLA3o"
kind: first-party-practitioner
url: https://www.youtube.com/watch?v=xSoQvMJLA3o
title: "I Made an AI Short Film Using Only Higgsfield"
author: "Backlash"
words: 1738
extracted: 38
accepted: 0
declined: 0
leads: 5
already_covered: 19
untriaged: 3
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 2
run_id: identity-continuity-finished-shorts
siblings: 3
rescan_when: "the operator's verdict on the held replica shift-replica-icfs-shot-reference-subset; or the author publishes the plates and prompts of takes 2-5; or 8 weeks elapse (2027-02-05)"
---

# Backlash, a one-minute film on one hosted platform, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `identity-continuity-finished-shorts` (four videos, three voices; siblings:
Theoretically Media's Dragon Blue breakdown and AI Video School's Discarded Companion and Jetty Tsunami). A sponsored
first-party build log of a 60 s, two-part, five-line film. The operating half is honest: part one took five drafts and
the video names what broke in each. The tour half (which hosted model does what) is sponsored and compares nothing,
so it was stripped. Expected yield for this class: reference discipline and take economics, as amendments and leads.

Transcript only (auto captions, 1,738 words, about 25 s per caption block). The frames, the plates and the prompts
were not seen. The planner attached a second author, Mahesh Bheemaraj's defect log of a 2:35 film ("Across Every
Universe", contra.com), read by the miner and fetched again by the lander (fetch 1 of 5).

**Outcome.** The cluster's strongest finding is built on this video and scores +3, but it is render-bound, so it is
**held, not landed**, as the replica `shift-replica-icfs-shot-reference-subset`. The finding, merged from three
external voices and our own night log: **a reference asserts everything it shows, and role words do not withhold it,
so each shot gets only the references its frame contains, and a set plate shows only the set.** Here it is the plate's
people: a shop plate with two bystanders in it, and the model "kept copying those two guys", so the cast character
stood on the customer's side or left the scene, three takes running, until the plate was reminted empty.

## Verification of the miner's report

- **Transcript, lander re-read:** B5 and B22 (gold watch "still on the same wrist"), B8 (the planted plate, "there are
  two guys in it", "that little detail is gonna cost me three takes", [00:02:35]), B16 and the take 3 and 4 losses
  ([00:05:13]-[00:05:39]), B17 ("Grandpa said nothing"), B19 (food vanishes from the grill), B9 and B20 ("I changed two
  things", the empty plate, then who stands where from the camera back, [00:06:05]), B21 (12 s for the food cart), B10
  ("Seedance copies what's in them, people included. One bad picture cost me three takes", [00:06:31]), B12 and B28
  (credits). 13 of 38 rows checked (34 %). All hold.
- **Receipt recomputed:** 90 (stills) + 540 (6 drafts x 90) + 95 (extension) + 960 (2 finals x 480) = 1,685; six
  tries at full price 6 x 480 = 2,880; draft-to-final ratio 480/90 = 5.33. As stated.
- **Attachment (lander fetch):** "If the reference image shows three monitors, no amount of 'ONE monitor only' in the
  prompt will remove them. The visual reference always wins" (M3), and the abandoned scene after two full storyboard
  regenerations and seven consistency failures across nine panels (M6), film length 2:35. Confirmed.
- **Gravitone, re-read at `19c89737`:** `pipeline/production-shots.py:24` ("a room plate among the picture references
  owns the view: give it only to the shot that IS the plate's angle") and `:80-93` (`graph()` turns every `refs[]`
  entry into `ref_images.ref_image_k` with its words and no role or content check). Behind `:24` the night log
  `foundry-out/production-fixture/quest-2026-11-21/LOG.md`: at 02:51 a close-up given the room plate "cross-dissolved
  into the master view of the room by frame 30"; at 03:26 a wide from the desk (job `jobs/p1/S07.json`, whose plate
  words read "use it only for what its objects, painted texture and light look like; the view of this shot is the
  first frame's") "left its keyframe for the plate's fourth-wall view within frames"; at 05:15 the same shot with no
  plate "the view holds". That is a measured case where **negative scope did not stop the plate**.

**Changed from the miner:** C1 is merged with Jetty Tsunami's C2 (give each shot only the references its moment
needs) and with our night log into one row, and re-scored from 0 to +3 (below). The miner held C1 at R 2 on prose;
the lander opened our own tree and found the same mechanism measured, with role words in place. The plate-people case
still rests on two authors' prose, so the held replica carries it as its falsifier.

## Catalogue

Defect classes A-O from `our-bugs.md`. `gv:` = gravitone at `19c89737`. M rows are the attachment.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| B1 | Story first as a small fixed set of spoken lines; prompts then say who stands where, the camera and what we hear | [00:00:52] | M | beat sheet, board-first | covered |
| B2 | Four candidates per still, pick the best face | [00:01:18] | A, L | kept-portrait gate | covered |
| B3 | Portrait, then a three-panel sheet (face, full front, full back) | [00:01:43] | A | sheet from the kept portrait | covered |
| B4 | Age variant derived from the base portrait (old face first, young derived) | [00:01:43]-[00:02:10] | A | none needed so far | covered (`reference-shows-only-invariants`, a varying state needs its own reference); the order is a lead |
| B5 | A small signature prop (a watch) planted and checked later | [00:02:10], [00:06:49] | A, E | no deliberate tell | lead |
| B6 | Location stills asked as "film still", not "stock photo" | [00:02:10] | L | Codex keyframes | not ours (sponsored tool choice) |
| B7 | A close plate derived from the wide plate | [00:02:35] | C, F | reprojected master painting, measured | covered (ours stronger) |
| B8 | A plate with people in it: the model cast them and the lead had nowhere to stand | [00:02:35], [00:05:13]-[00:05:39] | D, A, H | plate only on its own angle (`gv:production-shots.py:24`); no check that a set reference holds no people | **held** (row 1) |
| B9 | Fix: remint the plate with nobody in it | [00:06:05] | D, A | absent as a rule | **held** (row 1) |
| B10 | A recurring mistake: look at the references before rewriting the prompt | [00:06:31] | D, A, H | law `typed-input-owns-its-channel`; "change the reference before the prompt" | covered; row 1 widens it from the face to the set |
| B11 | One generation per 30 s part, several scenes inside, sound on | [00:03:02] | C | seven-cut arm B (one generation, 5-6 of 6 cut times) | covered |
| B12 | Draft tier: 90 credits a draft, 480 a final; test cheap, pay for the take you keep | [00:03:27] | cost | every take at full size | covered (`resolution-as-stage-property`); lead on H3 (row 2) |
| B13 | A fake-looking start frame spoils the whole clip; the body moved "like a puppet" | [00:03:55]-[00:04:20] | L, G | board-first keyframes | covered (`generated-shot-sourcing`, the anchor imports its maker's texture) |
| B14 | Fix: no start frame, the empty room and the sheet as two references | [00:04:20]-[00:04:46] | L, G | lab: start every shot from a still; a plate only for its own angle | covered: the two agree once the condition is named (that shot was the plate's own angle) |
| B15 | Critique loop: "looks AI, not cinematic" back to the prompt writer; small natural moves, every sound named | [00:04:20]-[00:04:46] | G, L, J | per-shot rhythmic action, 5 of 5 | covered |
| B16 | The cast character on the customer's side of the counter | [00:05:13] | H | - | the B8 incident |
| B17 | A setup line dropped in a multi-scene generation | [00:05:39] | I, H | two-voice speaker binding | covered (`reference-role-map`); lead for many scenes in one generation |
| B18 | Fix: say the character speaks in every scene | [00:06:05]-[00:06:31] | I | - | covered (as B17) |
| B19 | Food vanishes from the grill; the cook in the wrong place | [00:05:39] | E | open | not ours: the fix is never named |
| B20 | Blocking written from the camera back: camera, cast at the register, counter, customer, queue | [00:06:05] | H, D | no depth-order rule | lead (row 3): bundled with B9 |
| B21 | Each scene inside one generation gets an exact time | [00:06:05] | H, K | seven-cut arm B briefs cut times | covered |
| B22 | Take 5 worked: role right, queue held, watch on the same wrist | [00:06:31]-[00:06:57] | - | - | practice for B8-B9, B20, B21 together (bundled) |
| B23 | Part two keeps everything that worked; the voice described in the same words; first try | [00:06:57]-[00:07:22] | A, I | restated identity block; dialogue pinned by audio | covered |
| B24 | Drop the references part two does not use | [00:06:57] | D, F | `gv:production-shots.py:24` | **held** (row 1, converges) |
| B25 | Extension as a hold: continue the last 4 s by 5 s, no new action, no cut, so the joke lands | [00:07:44]-[00:08:14] | K, C | `guideClip` continuation, smooth 9 of 9 | lead (row 4) |
| B26 | Extension draft 15, final 80 | [00:08:14] | cost | - | covered by B12 |
| B27 | Part one, extension, part two, one whoosh | [00:08:14] | K | - | not ours |
| B28 | Receipt 1,685 credits; 2,880 without drafts | [00:08:31]-[00:09:07] | cost | - | recomputed; currency none (a vendor price) |
| B29 | Closing restatement of the rules above | [00:10:36] | - | - | the rules above |
| M1 | Build every reference first; "an hour on reference saves five in generation" | contra | A | pre-production first | covered; ratio unmeasured |
| M2 | A storyboard panel crop as the start frame beats the best text prompt | contra | F, L | lab: start every shot from a still | covered (in tension with B14, settled by B14's condition) |
| M3 | Text cannot override a strong reference: three monitors stayed against "ONE monitor only" | contra | D, E | as B8 | **held** (row 1, second author) |
| M4 | Last-frame chaining; break it and the character drifts | contra | C | dropped for H3 11-19 | context only |
| M5 | Route by shot type; the wrong tool was the dearest mistake | contra | L | routing decided | covered |
| M6 | Scene abandoned after two storyboard regenerations and 7 failures in 9 panels | contra | A, D, M | `review-iteration-loops` two drafts, one retry, fall back | covered |
| M7 | Symmetric framing plus two characters plus props "beyond reliable" | contra | A, D, E | multi-character failures in our ledger | lead |
| M8 | Watch the rough cut whole; the order changed three times | contra | M, K | three or four takes at speed | covered |
| M9 | A prompt is a director's brief, not a search query | contra | L | 12-10: native prompts and templates about equal | not ours |

Totals: 38 rows. Held 5 rows in one (B8, B9, B24, M3, with B10 covered beside them), leads 5 (B4 order, B5, B12 on H3,
B20, B25, M7 counted as one), covered 19, not ours 6, untriaged 3 (below).

## Convergence across the cluster

**One idea, four sources.** "A plate's people get cast" (here, B8-B10), "text cannot override a strong reference"
(Mahesh, M3), "give each shot only the references its moment needs" (Jetty Tsunami [05:55]-[06:27], where a
multi-shot generation that kept missing the cat pickup worked once he "reduced the number of reference images and
started with the moment") and our night log ("a room plate ... owns the view", even with scoping words) are one
mechanism seen from four sides: **a reference asserts everything it shows**, and the prompt's role words do not take
any of it back. The corpus already says this of the character reference ("every pixel asserts something",
`reference-shows-only-invariants`) and of baked-in light (`reference-role-map`, "The seam between two references
belongs to neither"). It does not say it of the set, of figures in the set, or of a reference the frame does not
contain, and the role map's step 4 says the opposite for plates: "negative scope ... is most of the value".

**Where the sources disagree.** Jetty Tsunami changed two things at once (fewer references and a later start point),
and so did this film (an empty plate and front-to-back blocking). Neither isolates the reference. Our night log does,
for one shot: same keyframe, plate in, view lost; plate out, view held. The replica splits the people case.

## Triage (lander re-score; bar +3, G/R/C)

| # | Claim | Read | G/R/C | Outcome |
| --- | --- | --- | --- | --- |
| 1 | A reference asserts everything it shows and role words do not withhold it: each shot gets only the references its frame contains; a set plate shows only the set, with nobody in it; when a mistake recurs, count what the references show before rewriting the prompt | real gap | 1 (amendment, `reference-role-map`) +1 convergence (three external voices and our night log, independent) +1 refutes (step 4's negative scope for a plate) / 0 (our tree opened: production-shots `:24` and its log, S07 job words) / 1 = **+3** | **held, render-bound**: replica `shift-replica-icfs-shot-reference-subset` |
| 2 | Draft tier: drafts decide the reference set and blocking, never which take is kept | partial | 1/2/1 = -1 | lead; on a local model a new size is a new sample (`resolution-as-stage-property`) |
| 3 | Write blocking from the camera back | thin | 2/3 (bundled with row 1's fix)/1 = -1 | lead |
| 4 | An extension as an edit-timing hold | thin | 1/2/1 | lead |
| 5 | A signature prop as a continuity tell | thin | 1/2/1 | lead |

auto=0/4/1 (row 1 escalated to the operator's pick as render-bound), fp=0 (the miner accepted nothing).

### Draft for row 1 (lands only on a keep or develop verdict), for `reference-role-map`

An appended section after "The seam between two references belongs to neither"; every standing sentence stays true,
and "an empty plate passes through as itself" becomes its positive case:

> **A reference cannot be granted less than it shows.** The map says what each attachment controls; it cannot take
> back what the attachment contains. A location plate attached to a shot from another angle pulls the shot toward
> the plate's view, even when its role line says "materials only, the view is the first frame's". A plate with
> anyone standing in it carries a cast: the figures come back as performers, in the places the plate shows, and the
> mapped subject loses the place the beats gave it. So the per-shot reference list is chosen from what the frame
> contains, not from the production's whole set, and a set plate is minted with nobody in it. Negative scope still
> earns its place on style guides and choreography clips; on a plate's view and a plate's people it is outvoted.
> Decision rule: when a cast subject keeps losing its position or vanishing, and the prompt has been rewritten once,
> count the people and the view in the attached plates before rewriting it again.

## Apply list (by defect class, top-8 blockers first; gravitone builder specs, not built here)

**Blockers 1, 3, 8 (A, H, D): R1, the reference set per shot (row 1).** Build after the replica's verdict.
- `gv:pipeline/production-shots.py:80-93` (`graph()`): an optional `"role": "set" | "cast" | "style"` per `refs[]`
  entry and an optional `"people": 0` on a set ref. A job that has a cast ref and a set ref without `people: 0` is
  refused with "set reference X may contain people: they will be cast". One rule line under `:24`. About 6 lines;
  no render changes, no pixels read.
- The shot-list writer (where jobs are produced; not traced, **unverified**): a lint that every `refs` entry names
  something the shot's frame contains (a cast member present, a plate at this angle).
- Full-video measure: on the next multi-location production, takes lost per kept shot to "cast member missing or
  in the wrong place, or extras that came from a plate", before and after, verified on the review page.

**Cost (row 2):** `gv:pipeline/production-shots.py:91` (default 1280x704) and `main()`: a `"draft": true` flag at
about a quarter of the area on H3's size grid, written under `drafts/`, never read by the cut tools. Measure: GPU
minutes per kept shot on the next production. Lead; build only with a production that wants it.

**Staging (row 3):** a rule line at `gv:pipeline/production-shots.py:25` ("order blocking from the camera back").
Lead; no change until it is separated from row 1.

**Edit timing (row 4):** `guideClip` (`gv:pipeline/production-shots.py:12`) briefed as a hold: no new action, no cut.
Measure at the next punchline: hold extension against a hard cut at the watch. Lead.

## Held proof

`shift-replica-icfs-shot-reference-subset` (GPU, replica, original content): a short two-location film made with the
reference-subset method, with one counter shot also rendered the source's way (the production's whole reference set
and a peopled plate) as the falsifier. Use: decides whether row 1 lands in `reference-role-map` and whether
gravitone gets spec R1.

## Leads (return conditions)

- Row 2, draft tier on H3: when a production's GPU budget binds.
- Row 3, blocking from the camera back: when a replica separates it from the empty plate.
- Row 4, extension as a hold: when a cut has a punchline or a reaction that lands early.
- B5 and M7: when a handled prop or a symmetric two-hander fails in a production.
- B4's order (old face first): when a production needs an age variant.

## Untriaged

- B19 (the vanishing grill food): fixed inside a bundled rewrite, cause unattributed, class E open.
- B17 for many scenes in one generation: unmeasured on our stack.
- M1's 1:5 ratio: unmeasured.

## Not read

The frames, plates and prompts (not published), the finished film's pixels.
