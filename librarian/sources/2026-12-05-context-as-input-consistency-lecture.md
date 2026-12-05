---
source: youtube:_GMMtFjyClY
kind: video
url: "https://www.youtube.com/watch?v=_GMMtFjyClY"
title: "2026년 AI 영상 일관성, 90분 올인원 강의 (매그니픽 워크플로우, 힉스필드 프리비즈 스킬 제공)"
author: "브랜드 도적단 / 반토막AI (Korean practitioner lecture, recorded seminar; the back half is Q&A; a paid course is promoted at [00:58:08]; the hosted node canvas and the hosted video vendor are both named and both sell to the audience)"
words: 11859
extracted: 16
accepted: 0
declined: 0
leads: 2
already_covered: 9
untriaged: 5
currency: 0
dispatched: 0
applied: 0
shipped: 0
held: 0
run_id: intake-_GMMtFjyClY
siblings: 0
fetches: 0
rescan_when: a video route shows a costume reference's face or a lead's costume bleeding into another figure; or a second independent channel shows a masked or headless costume reference beating an unmasked one; or the creator's free previs skill zip is read; or 8 weeks elapse (2027-01-30)
---

# Context as input: a 90-minute consistency lecture, 2026-12-05

Board run `intake-_GMMtFjyClY`, 0 siblings live at claim and through the run. Captions were the
auto-translated English track (`en-orig` rung), so product names arrive garbled ("Free Biz",
"pre-beads", "Hex Field", "Astra"); they were read as previs, the hosted video vendor and the
frontier text model. No fetch spent. One local example drawn with Codex `image_gen` (no GPU).

**Class and expected yield, stated first:** a first-party practitioner account (a seminar by someone
who runs this pipeline for brand work), with a sales half (the course, the node canvas, the vendor
comparison) and an operating half (what breaks a wear shot, why the previs is rough, where artifacts
come from). Media-generation is the corpus's deepest bundle on exactly this topic, and the previs
method has seven channels already (`2026-11-19-built-motion-as-video-reference`). Expected: mostly
catches, one or two boundary rows, no technique. That held: 0 accepted, 9 caught, 5 untriaged,
2 leads.

**Scorecard focus read at Phase 1:** the last ten rows are /shift batch runs that all stop at a held
render; the funnel loses at `apply`. This run's answer: the one row with a render-checkable claim
got its local example drawn this sitting instead of being held.

**The one idea of the lecture**, stated by the creator as the course's thesis ([00:03:07],
[00:59:49]): every failure is a context failure, and context comes in three channels with fixed
jobs: the input image carries appearance, the previs carries motion and camera, the prompt carries
only what neither can. Missing context fails, and so does **redundant** context: a channel that
carries something it was not assigned leaks it ([00:38:40]). This is the corpus's
`typed-input-owns-its-channel` law and `reference-role-map`, said in a practitioner's words. A
catch, and a clean second voice on the law.

## Triage (Phase 5, accept bar +3)

Upper-layer rows were scored. No currency row was admitted (vendor prices and the draft tier are
already in the 2026-11-30 notes).

| # | Candidate | Anchor | Read | G/R/C | Decision | Home / why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A live-action motion reference leaks its cast; strip appearance from the motion channel | [00:38:40]-[00:39:05], [01:06:13] | likely catch | - | already covered | `motion-plate-library` § The plate ("strips appearance on purpose"); live footage enters only "run through the same normalization" |
| 2 | Keep the previs as rough boxes: detail in the plate is followed as shape; small motions go to the prompt | [00:49:17]-[00:50:09], [01:09:39]-[01:10:04] | partial | 1/2/1 | untriaged | Boundary on `motion-plate-library`: the plate's coarseness caps the motion it can carry. The corpus says "minimal detail" and never says what the plate then cannot carry. One voice, prose only |
| 3 | Colour each primitive by the input it stands for, and map colour to reference in the prompt | [00:50:09]-[00:50:34], [00:52:41]-[00:53:06] | partial | 2/1/1 | untriaged, `reconsider?` | Third channel on 2026-11-19 S1/D2 ("name each primitive", 2/1/1) and 11-16 row 3b. Convergence was already counted there, so GAIN stays 2. Discriminator from 2026-11-08 L5: under a depth control a proxy's colour carries nothing, so this binds only routes that send the RGB plate (as here, a reference-video model). Banked wording at 11-19 still stands |
| 4 | Mask the head on a costume reference that shows another person | [00:28:29]-[00:29:21], [00:33:26]-[00:34:17] | real gap (render-bound) | 2/2/1 | lead only (operator); example had no risk of failure, so it decides nothing | Boundary on `reference-role-map` / `reference-shows-only-invariants`: that file says "an image cannot be scrubbed, only composed", which is true of the identity reference itself; a SECONDARY reference can be scrubbed of the channel it does not own. GAIN 1 +1 (narrows a standing sentence). See § Local example |
| 5 | A costume or accessory reference must be worn on a body; a flat lay leaves fit and scale to the training average | [00:28:02]-[00:28:29], [01:31:21]-[01:32:45] | partial | 2/2/2 | untriaged | Nearest: `approved-reference-sheet` ("a view the sheet never demonstrated is a view the first generation will improvise"), which is about views of a subject, not about a garment's fit. New technique, home contested (reference role map vs a product-reference capture stage nobody owns) |
| 6 | Shoot product references at 2-3x zoom from a distance; close wide-angle perspective is read as the product's shape | [01:25:15]-[01:26:08] | partial | 2/3/1 | untriaged | Optics are training-data convergence (V2 cleared); that the model reads perspective as shape is the source's prose. No subject owns reference capture; `camera-position-not-focal-length` is about test design, not this. -1 |
| 7 | Repeated generative edits stack artifacts; run one detail-restoring pass at the end, re-run it from its input, never on its own output | [00:24:28]-[00:27:10] | partial | 1/2/1 | untriaged | No corpus file names artifact accumulation across chained image edits. It sits beside the `edit-do-not-regenerate` law as its cost on a lossy medium, not against it. Lead-shaped until measured |
| 8 | Character sheet in three views; a video needs the back view because the angle cannot be predicted | [00:20:34]-[00:21:51], [00:35:10]-[00:35:36] | likely catch | - | already covered | `approved-reference-sheet` § When the sheet holds a subject. The 16:9 aspect advice is a tool fact |
| 9 | Show every state the shot will show (lid open, head off the dryer) | [01:08:48], [01:17:51]-[01:18:17] | likely catch | - | already covered | Same rule as row 8 applied to states: a state the references never showed is improvised |
| 10 | Mint a fictional brand face by mixing several generated faces | [00:16:10]-[00:19:40], [01:16:06] | likely catch | - | already covered | `reference-shows-only-invariants` already assumes minting rather than choosing (2026-09-01 catch) |
| 11 | Run one face prompt through several image models to see each model's attractor | [00:11:48]-[00:13:29], [00:17:53] | likely catch | - | already covered | `default-look-attractor` |
| 12 | Model-native voices converge; give the video model a designed voice as audio | [01:11:21]-[01:12:12] | likely catch | - | already covered | `character-voice-design`; our route is the ElevenLabs layer (arm d shipped 11-19) |
| 13 | Have the agent write the reference-role prompt ("Image 1 is ..., Video 1 is the previs: follow its motion, not its look") | [00:52:41]-[00:53:31] | likely catch | - | already covered | `reference-role-map` |
| 14 | Draft at the lowest tier and ask for the price before every call | [00:53:58]-[00:54:52] | likely catch | - | already covered | `cost-per-usable-output`; the draft tier is in 2026-11-30 `blockout-directed-product-ad` currency |
| 15 | A hosted vendor's motion-swap product is the same model with the source cast left in | [01:05:48]-[01:06:39] | catch | - | already covered | Row 1's mechanism applied to a product; vendor claim, nothing to strip |
| 16 | A vendor MCP driven from the agent is cheaper than the agent hosted inside the vendor | [01:03:38]-[01:04:53] | thin | - | lead | Pricing claim on two subscriptions; not checked, no seam. Return: when a fleet project drives a hosted video vendor through MCP |

auto=0/5/0, fp=0. Rows 4 and 16 are leads; 2, 3, 5, 6, 7 are untriaged (nobody verified them; not
declined).

## Local example: masking a foreign head on a costume reference (row 4)

Host: Front Row Job (the 12-cut heist short the operator closed positive on 2026-11-20), its kept
sheet for Lena and plate P2 (the bandstand lawn). Beat: a disguise cut, Lena posing as concert staff.
The costume reference W was drawn first: a different woman (copper-red curly hair, round
tortoiseshell glasses) in a burgundy usher's blazer. Red hair and glasses are the countable leak
markers; Lena has dark hair in a low bun and no glasses.

- **Control C** (positive control, no costume image): Lena sheet + plate, the uniform in words.
- **Arm A**: Lena sheet + W as is + plate, with the reference-role map ("image 2 controls the clothing
  only").
- **Arm B**: the same with W's head covered by a flat grey box, as the source does.

Two draws per arm (Codex holds no seed). Countable expectation per frame: exactly one person; dark
hair in a low bun; no glasses; burgundy blazer with brass buttons and a badge.

A falsifying arm was added once A came back clean:

- **Arm D**: Lena sheet + W unmasked + plate, plain prompt "put the woman from image 1 in the outfit
  from image 2", no role map.

| Arm | Draws | Leak markers (red curls, glasses) | Floor held | Wall time |
| --- | --- | --- | --- | --- |
| C words only | 2 | 0/4 | 2/2 | 64, 109 s |
| A unmasked + map | 2 | 0/4 | 2/2 | 75, 74 s |
| B masked + map | 2 | 0/4 | 2/2 | 68, 65 s |
| D unmasked, no map | 2 | 0/4 | 2/2 | 70, 72 s |

Codex CLI 0.172.0, 1672x941, nine calls including W, no GPU. Marker counts are the director's pre-read,
labelled opinion; the operator's look at the review page is the verdict.

**Operator, 2026-12-05: no leak difference between arms, but the scenario carried no risk of breaking it. Kept as a lead only.** The test was too easy: a strong one-face sheet and a costume model who looked nothing like Lena gave the engine no reason to confuse them. A real stress case needs a weak or single-image identity reference, a costume model close in look, or the video route. Pre-read: The source's failure did not reproduce: 0 of 8 frames leak, the
no-map arm D included, so the mask has nothing to fix on this engine. Two readings, not separated by
this example: the engine binds identity to the image named as the person, or the Lena sheet protects
itself (one face at maximum scale, per `approved-reference-sheet`). The source's engines were other
hosted image models; this is one engine at n=2 per arm. One side finding: arms A, B and D copied the
badge text "Usher" from the costume photo, while the words-only control invented a badge and in C2
printed "Lena" on it, which gives the disguise away. A costume photo carries copy that words leave
to the model. That is a catch for `reference-role-map` (the reference holds what it is told is
load-bearing), not a new rule.

The seam was chosen to falsify: arm D is the one where the source predicts a leak. It did not leak,
so the row cannot land as a rule, and the corpus sentence it would have narrowed ("an image cannot be
scrubbed, only composed") stands untouched. Where the bleed is real in this fleet is the video route:
Front Row Job's open defect (operator, 2026-11-20) is stray figures wearing the leads' coats, which is
a costume channel leaking onto extras on the H3 multi-reference clip route, the reverse direction.

## Leads

- **Row 4, costume-reference head mask.** Not reproduced on Codex stills (0/8 leaks, no-map arm
  included). Return: when a video route (H3 multi-reference clips) shows a costume reference's face or
  a lead's costume bleeding into another figure; then mask vs role map is the pair to run there, on
  the Front Row Job stray-coat defect.
- **Row 16, vendor MCP economics.** Return: when a fleet project drives a hosted video vendor through
  MCP.

## Catches worth keeping

The source's thesis is the corpus's `typed-input-owns-its-channel` law in plain words, from a channel
with no tie to any earlier voice. Rows 1, 8-15 each name the file that already says them.
