---
source: "youtube:0HIRIT7px9Y"
kind: vendor-walkthrough
url: https://www.youtube.com/watch?v=0HIRIT7px9Y
title: "This is How I Made an Ultra Realistic AI Short Film Using Seedance 2.0 in 4K (Full Workflow)"
author: "Higgsfield AI"
words: 0
extracted: 26
accepted: 0
declined: 0
leads: 9
already_covered: 12
untriaged: 0
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 1
fetches: 4
run_id: previz-blocking-to-camera
siblings: 2
rescan_when: "captions or a transcript appear; or the operator keeps the one-generation multi-cut route (seven-cut verdict), which makes the seating-wide A/B decidable; or the replica shift-replica-pbc-blocking-stills-dialogue is judged; else 8 weeks (2027-02-05)"
---

# Higgsfield, the "Santiago" short-film workflow, mined under /shift, 2026-12-11

Plan `plan-20261211-210542`, cluster `previz-blocking-to-camera`; siblings are the two Bhavya Shah notes (the
cluster's triage table is in `2026-12-11-bhavya-shah-dialogue-acting-previz`). Vendor content: the channel sells the
hosted route it demonstrates, so no tool claim counts. **The video has no captions and was not transcribed.** It was
read from the queue row's description and chapters and from the public prompt page the description links (12 asset
prompts, 8 scenes each one generation of at most 15 s, scene 6 20 s, with internal hard cuts). The miner fetched
that page three times; the lander once (fetch 4 of 5 in the cluster). The page shows one finished film with its
prompts: practice for the route's shape, with no generation counts, retakes or failures.

**Outcome.** Nothing lands. Two rows matter to the cluster:

- **The half-second seating wide** at the head of a one-generation cut list (scenes 3, 5, 7), offered as the fix for
  characters teleporting between takes. It meets PJ Ace #1's first pass (a wide locks where everyone is) from the
  other side, so the cluster scores it with that row (0, held). Inside one H3 generation it is decidable only if the
  operator keeps the one-generation route in the seven-cut verdict; until then it is a lead with no proof banked.
- **The fixed cast-geography sentence restated in every scene.** Our knowledge already says it
  (`scene-grammar-progression` axis discipline and eyelines in every brief); our shot compiler does not. Builder spec
  **G1** below. It also enters the cluster replica's prompts as method.

## Verification (lander fetch of the prompt page)

- C3: "The grey background and soft shadowless light keep the win rate high" (character-sheet asset). Confirmed.
- C9: "anchor everyone's position in the first frame and [the model] holds it for the entire video" (scene 3), "a
  half-second wide to anchor the seating" (scenes 5 and 7). Confirmed.
- C10: "The 180° line stays fixed: @psychologist always screen-left, @santiago always screen-right" (scene 1,
  repeated in 5 and 7). Confirmed.
- C14: the model does not take negatives, and "he is NOT crying" yields the opposite (prompting framework, not a
  scene). Confirmed. 4 of 26 rows checked (15 %); the rest are the miner's reading of the same page.
- Gravitone at `19c89737`: `lib/frames/shotPrompt.ts:171` (`DIRECTION_PHRASE`, one subject's travel direction) and
  `:185-199` (`actionFor` ends the staging with "Compose with ..."; no clause says which character holds which side).
  Confirmed.

**Changed from the miner:** the seating wide is merged with PJ #1's pass 1 into one row (two voices, different
mechanisms) instead of standing alone, and its proposed A/B is not banked: the miner's own condition (only if the
operator keeps the one-generation route) is unmet today. Its "covered, no rule change" read of C14 stands; our H3
evidence ("empty hands, no instrument" worked) partly contradicts the source.

## Catalogue

`gv:` = gravitone-gcloud at `19c89737`. Evidence is the prompt page's scene or asset, or a chapter stamp.

| id | Rule or incident (our words) | Evidence | Class | Our stack today | Verdict |
|---|---|---|---|---|---|
| C1 | Lock every recurring cast member, location and prop as a named asset before any scene | page stages 1-2 | A | sheets and plates; `reference-role-map` | covered |
| C2 | Sheet = three panels (front, back, close-up) on plain grey with thin dividers | @santiago | A | back view not a rule | test, folded into the replica's sheets |
| C3 | Neutral, soft, near-shadowless 5600 K sheet light keeps the win rate high (checked) | @santiago | A, B | `reference-shows-only-invariants` | covered |
| C4 | Location reference drawn at 3/4 so two walls give depth to move through | @office | F | absent | lead |
| C5 | Venue generated empty; the scene prompt fills the stands | @stadium, scene 2 | D | absent; RTAI ghosts multiplied into a crowd | lead |
| C6 | Garment on an invisible mannequin, object product-style; logos added in an editor | @kit, @match-ball | E | text in the edit layer | lead |
| C7 | Variants (younger, re-dressed) minted from the approved sheet | @kid-santiago | A | `reference-shows-only-invariants` | covered |
| C8 | One generation = one scene of at most 15 s with internal hard cuts | every scene | C | seven-cut arm B, verdict owed | covered by our open replica |
| C9 | A 0.5 s opening wide seats the cast; later internal cuts hold the seating (checked) | scenes 3, 5, 7 | C, M, A | establishing contract; nothing on a position anchor | lead (cluster row 2), behind the seven-cut verdict |
| C10 | Cast sides and the 180-degree line restated in every scene (checked) | scenes 1, 5, 7 | C, M | knowledge covered; gv `actionFor` lacks it | covered; spec G1 |
| C11 | Characters at the frame edge they look toward, to box them in | scene 1 | craft | `camera-position-semantics` | covered |
| C12 | Locked-off camera, one lens per scene; Dutch cant as tension, levelled when the truth is spoken | scenes 1, 3, 7 | F | locked-off sentence holds; one lens family in the replica | covered (cant as arc: craft lead) |
| C13 | Emotion as timed beats | scene 1, fan shot | H, G | `performance-direction` | covered |
| C14 | Write the wanted state, never "NOT crying" (checked) | framework | H, L | `negative-prompting`; our H3 evidence partly contrary | covered |
| C15 | Listener stated silent; one speaker per shot | scenes 3, 8 | I | closed listener lips on the solved route | covered |
| C16 | A long line split across two shots, the reverse carries the second half | scene 7 | I, K | absent | lead |
| C17 | Match cut by attaching the previous scene's last frame | scene 2 | C | chained last frames dropped 11-19 | not ours (operator decision) |
| C18 | Exactly one speed ramp in the film | scene 4 | G | absent | lead |
| C19 | A silent half-second whip pan | scene 5 | J | absent | lead |
| C20 | Handheld written as amounts (1-2 cm tremor) | scenes 2, 6 | F, G | `movement-motivation` has no amounts | lead |
| C21 | Object physics written per prop | scene 6 | E | words alone did not hold our objects | lead |
| C22 | "NO MUSIC. SFX ONLY." | scenes 7, 8 | J | replica practice | covered |
| C23 | Spell on-screen text in the prompt | scene 5 | O | text lives in the edit layer | not ours (contradicts a solved rule) |
| C24 | Per-scene white balance, 21:9, 24 fps | scene headers | N | colour handling exists | not ours |
| C25 | Story in four movements written first by an LLM | description; ch 03:00 | M | beat sheets, board-first | covered |
| C26 | A matching voice locked per character | description | I | image-designed ElevenLabs voices | covered |

26 rows: covered 12, test 1 (C2, inside the replica), leads 9, not ours 3, and C9 held with the cluster's row 2.
The page contradicts itself once (scene 4 shot 2 "the only locked camera" and also handheld bob); recorded, unresolved.

## Apply list and builder spec

- **Blocker 4 and 6, C/M: spec G1 (gravitone, a builder seat).** Where: `gv:lib/frames/shotPrompt.ts:185-199`
  `actionFor`. Today the staging is one subject's travel direction; a two-character scene has no clause on who holds
  which side, so each keyframe may swap them, and `lib/frames/shotReview.ts` checks travel flips only. Smallest change:
  an optional `geography` string on the scene (for example "A seated screen-left, B seated screen-right; the camera
  stays on one side of the line between them"), appended verbatim to every shot's action after "Compose with ...",
  restated like the style block. No review rule until measured. Measure on a real full video only: the count of shots
  in a two-character scene whose sides are swapped against the scene's first wide, before and after, read sighted from
  the keyframes and the final clip.
- **C9 seating wide:** no seam (gravitone has no one-generation cut-list builder); lead until the seven-cut verdict.

## Untriaged tail

- Everything spoken between chapter stamps (reasoning, failures shown, generation counts).
- The prompt-writer skill file linked from the page: not fetched.
