---
source: youtube:lyNzEk8H9AM
kind: video
url: "https://www.youtube.com/watch?v=lyNzEk8H9AM"
title: "아스트라 + 블렌더 + 힉스필드 조합으로 AI 비용 반토막 내는 법"
author: "브랜드 도적단 / 반토막AI (same channel and voice as 2026-12-05-context-as-input-consistency-lecture; first-party build walkthrough with a free skill and a paid course)"
words: 2257
extracted: 11
accepted: 0
declined: 0
leads: 2
already_covered: 7
untriaged: 2
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 0
run_id: intake-lyNzEk8H9AM
siblings: 0
fetches: 0
rescan_when: the operator reopens the previs video route; or a source shows colour-coded blocks binding figures that words cannot address (same pose, crowds, crossing paths); or 8 weeks elapse (2027-01-30)
---

# Previs colour blocks and the cost of re-generation, 2026-12-05

Board run `intake-lyNzEk8H9AM`, 0 siblings. Auto-translated captions. No fetch. One local example
drawn with Codex `image_gen` (no GPU).

**Class and expected yield:** a first-party build walkthrough from the same channel mined an hour
earlier (`2026-12-05-context-as-input-consistency-lecture`), so it is the **same voice** and adds no
convergence to that note's rows 2 and 3. It is the operating half of the same method: the previs
skill's three rules (subtraction, colour, separation) and its cost argument. Expected: catches
against `motion-plate-library` and `reference-role-map`, nothing above a lead. That held.

The previs video line is closed by the operator (R13 closed 2026-11-08: "structure solid, visual
quality underwhelming"; the 12-02 chair verdict: no 3D/Blender), so no GPU was spent on a previs
clip. The one claim a still can test was tested, with real risk built in, per the operator's
correction on the previous run that an easy scenario decides nothing.

## Triage (accept bar +3)

| # | Candidate | Anchor | Read | G/R/C | Decision | Home / why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Cost is re-generations, not model price; a vendor's data put one 10 s shot at ~42 generations | [00:00:00]-[00:00:52] | likely catch + unverified number | - | catch; number is a lead | `cost-per-usable-output`. The 42-generations figure is relayed from another vendor's release, not fetched; return: when a primary for it is read |
| 2 | Convert the source clip to an appearance-free mannequin video before binding | [00:02:36]-[00:03:28] | likely catch | - | already covered | `motion-plate-library` § The plate, live footage "run through the same normalization" |
| 3 | A video-made previs can only be re-rolled; a built one can be edited line by line | [00:03:53]-[00:04:44], [00:08:11] | catch | - | already covered | `motion-plate-library` § When the plate was built, the scene is the asset (near verbatim) |
| 4 | Humans as three blocks, objects as boxes at real size; detail gets copied | [00:06:02]-[00:06:28] | partial | 1/2/1 | untriaged, `reconsider?` | Same voice as 12-05 lecture row 2; no new convergence |
| 5 | Colour each block by the reference that replaces it; keep those colours out of the final palette | [00:06:28]-[00:06:54], [00:09:04] | partial | 1/2/1 | lead; local example, not-better on stills | Same voice as 12-05 lecture row 3 and third channel after 11-19 S1/D2. See § Local example |
| 6 | Separate channels: previs for where/when/angle, photos for faces and clothes, text for hands, expressions, textures | [00:06:54]-[00:07:20] | catch | - | already covered | `reference-role-map`; the `typed-input-owns-its-channel` law |
| 7 | Ask the real size of each prop; give a photo of every state it passes through (folded, unfolded) | [00:07:45]-[00:08:37] | likely catch | - | already covered | `motion-plate-library` ("state every number"); `approved-reference-sheet` (an undemonstrated view is improvised) |
| 8 | On a rotating product, paint the box's front and back different colours so the turn reads; supply a back photo | [00:10:47]-[00:11:13] | partial | 1/2/1 | untriaged | An orientation marker on the plate. Nearest: `camera-position-not-focal-length` puts an asymmetric feature on probe characters for the same reason (a side swap is otherwise invisible). Not owned for plates |
| 9 | For stills: lock composition in a loose draft, then add product, model and mood images last | [00:09:56]-[00:10:47] | likely catch | - | already covered | `reference-admitted-late` |
| 10 | Have the agent emit the image upload order and the full prompt | [00:08:37] | catch | - | already covered | `reference-role-map` |
| 11 | Pick the previs source by need: video AI to keep the direction, built 3D or a phone to change camera and cuts | [00:09:31]-[00:09:56] | catch | - | already covered | `motion-plate-library` decision rules |

auto=0/2/0, fp=0. Leads under the corroboration table: rows 1 (number) and 5.

## Local example: colour-coded vs grey blocks (row 5)

Host: Front Row Job, a front-row beat (C04b): Ines seated in a front-row chair on the left, Lena
standing at the end of the row on the right, a stranger in the middle distance. **Risk built in:**
Lena and Ines share nearly one face on their kept sheets (only bun vs braids and navy vs brown coat
separate them); the references are attached in the reverse of their screen order (image 2 Lena,
image 3 Ines); and the third figure has no reference, which is FRJ's open defect class (stray
figures wearing the leads' coats).

- **A:** image 1 = a grey block layout; figures named by pose and position.
- **B:** image 1 = the same layout in yellow (Ines), purple (Lena), teal (stranger); figures named
  by colour, "the block colours are labels only".

Five checks per frame, pre-registered: Ines seated left; Lena standing right; the stranger is
neither; exactly three people; no block colour in the picture. Pre-registered reading: if A scores
full, colour buys nothing on stills.

| Arm | Draws | Checks passed | Wall time |
| --- | --- | --- | --- |
| A grey, words | 3 | 15/15 | 63, 72, 65 s |
| B colour map | 3 | 15/15 | 72, 65, 57 s |

Codex CLI 0.172.0, 1672x941. Counts are the director's pre-read (opinion).

**Verdict: not-better (operator, 2026-12-05: "no difference"; scratch deleted on sign-off).** Both arms bound every figure correctly; no swap, no stray coat,
no colour leak. On stills, words address a block fine when pose and position already distinguish
it. Colour's remaining job is where words cannot address a block: same-pose figures, crowds, or
figures crossing in motion. That is the video route, closed. And under our depth-controlled camera
route a proxy's colour carries nothing at all (2026-11-08 L5), so even reopened it would bind only
on an RGB reference-video route.

## Leads

- **Row 5, colour-coded blocks.** Return: the operator reopens previs video on an RGB reference
  route, or a figure-binding failure appears in a production where words cannot address the
  figures (same pose, crowd, crossing).
- **Row 1, the 42-generations-per-shot figure.** Return: when its primary is read.
