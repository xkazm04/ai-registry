---
source: "youtube:q_KPwp2OXBM"
kind: first-party build log with a sponsor, plus the maker's own source repository and blog post
url: https://www.youtube.com/watch?v=q_KPwp2OXBM
title: "This Is What 46 Billion Astra & Fable Tokens Can Create"
author: "Stefan 3D AI"
words: 4713
extracted: 10
accepted: 0
declined: 0
leads: 1
already_covered: 3
untriaged: 3
held: 0
measuring: 0
dispatched: 0
applied: 0
shipped: 0
fetches: "lander: 1 search, 3 pages (one was a 404), and named files of the repository; miner: blog, game page, engine vendor page, 1 search, a paper, 1 clone"
run_id: shift-1228-world-look-rework
siblings: 1
rescan_when: "the operator gives a verdict on shift-replica-1228-valley-world; or a subject that owns character assembly is opened in game-production; or witnesstodark/broken-sky publishes a release; or 8 weeks elapse (2027-02-22)"
---

# The second look pass on an agent-built online world, mined under /shift, 2026-12-28

Plan `plan-20261228-001813`, cluster `world-look-rework`: one video, one channel, so **one voice**. The repository is
https://github.com/witnesstodark/broken-sky, read at commit `6d76844b` (code MIT; art, text and sound CC BY 4.0). The
maker's blog post is https://higgsfield.ai/@stefan_3d_ai/blogs/how-i-built-a-playable-online-mmo-with-49-billion-ai-tokens.
Both share the video's author, so they add evidence and no voice.

Expected yield for this class: exact values for a builder, few upper-layer accepts. That held. **Nothing was
accepted**, so no subject was edited.

## The plan's question: which passes changed the look most, and in what order?

The source cannot rank them. No pass was tested alone, and light, ground and tree work overlap in time. The order in
`docs/HISTORY.md` is: shade and woods; contrast, road and water; local lamps and village squares; bodies and armour; then a
fixed sky, fill for the empty ground, and hit timing. The maker says light mattered most. From sampled frames of the
before/after clips, the miner's reading is that shade and ground dressing change the picture most.

One order is recorded with its reason. The first shade fix overshot: the sky file calls build 3.5 "flat, overexposed
and yellow, with almost no shadows" (`BSSky.h`, header), and later passes put the contrast back.

## Triage

Rule: `/intake` Phase 5, accept when GAIN - RISK >= 3 and GAIN >= COST. The lead runs under the corroboration table.
Highest net score here: +2. No home below is in `librarian-scan`'s top 15.

| # | Row | Home | G/R/C | Decision |
| --- | --- | --- | --- | --- |
| 1 | A worn piece replaces the body part under it | none owns it; nearest mesh-finishing-for-engine-readiness and generated-mesh-acceptance | 3/1/2 | landed later at the operator's request, run round2-1228-games |
| 2 | Figures keep a lighter shade than the world | contested: concept-scene-parity or shader-budget-authoring | 3/1/2 | merged into look-passes-behind-keys, run round2-1228-games |
| 3 | Effects are offsets from the clip's hit time | generated-video-motion-extraction/contact-window-travels-with-the-clip | 1/0/1 | untriaged, banked |
| 4 | Several kinds of ground detail with staggered fades | distance-tiered-stand-ins/ground-detail-falloff | 1/0/1 | untriaged, banked |
| 5 | A quality level changes how a far thing is drawn, not whether it is there | distance-tiered-stand-ins | 1/0/1 | untriaged, not banked |
| 6 | A shade fix overshoots to flat; put contrast back next | concept-scene-parity/isolate-the-light-before-the-surface | 1/0/1 | merged into look-passes-behind-keys, run round2-1228-games |
| 7 | Switch a light off to learn what it carries | isolate-the-light-before-the-surface | - | already covered |
| 8 | Haze is a look decision that gives depth | haze-set-before-the-tiers | - | already covered |
| 9 | One actor owns sun, sky, clouds and fog | machine-builder-kit/one-look-authority | - | already covered |
| 10 | A whole agent-built game with its source is public | none | table rule | lead |

### 1. A worn piece replaces the body part under it

Anchors: `BSWornComponent.h` (`FBSBodyPart`, `bBody`, `OnlyWith`, `AlsoSlot`), `BSWornComponent.cpp:1086-1105`,
`DefaultGame.ini` `+BodyParts` rows. The head leads the pose. Torso, hands, legs and feet are separate meshes, each tied to an
equipment slot. When a piece marked as the body is worn in the slot, the bare part is removed. Two extra cuts cover joins
that depend on a pair of slots: a shin under trousers over bare feet, and an ankle cuff when feet and legs are both bare. The
code shows the mechanism; the blog gives the purpose, that 12 bodies wear every set "without anything poking through".

**The second independent source exists.** The Space Station 3D project's own art guide says cloth rarely deforms exactly
like the body under it, and "to circumvent this, we hide portions of the body beneath the clothes, so clipping isn't an
issue" (https://ss3d.gitbook.io/art-guide/3d/rigging/rig-formatting/body-clipping, checked on the raw page). It also has garments end on
fixed cutting lines: wrist, below the shoulder, above the knee, below the ankle. It is a different project and author, and
its page was last updated about three years ago. It supports hiding covered parts and cutting on fixed lines. It says nothing
about the join pieces, which stay one-voice. Reallusion's Character Creator manual also hides body areas per garment and
saves that with the garment; its page does not say why, so it is not counted.

**It still does not clear the bar.** The miner scored 2/0/2. Convergence raises GAIN to 3. The home raises RISK to 1, which
the miner's score did not charge: `mesh-finishing-for-engine-readiness` declares its job as reduce, unwrap, bake and bind, and
no subject owns assembling a character from parts at run time. Net +2.

**There is also a tension to settle first.** `posed-see-through-render` advises a closed backing body *behind* generated
plates that part in motion. Removing the body under such a piece would open the hole that rule closes. The likely
discriminator is whether the worn piece is itself closed at its edges. Neither source tests it.

Promotes when a subject that owns character assembly exists. Opening one is a proposal for the operator, not this run's.

### 2. Figures keep a lighter shade than the world

Anchor: `BSFigures.h` header and `BSFigures.cpp:13-17`. After the world's shade was darkened again, every pawn's meshes are marked
in the stencil buffer so a post-process can give them "its own floor, tint and rim". Convergence is real but partial: the
Team Fortress 2 rendering paper adds a "Dedicated Rim Lighting" term for "situations where a character has moved away from the
light sources" (copy read from the miner's download). It adds a rim, not a floor.

The mark is still on by default. The header says the lift's numbers are in `light.json`, and at this commit that file has
none, so whether the final look uses the lift is unknown.

### 3. Effects as offsets from the hit

Anchors: `hero_clips.json` (`hit_s` 0.43, 0.53 and 0.57 s for one-hand, two-hand and shot) and `effects.json`. Most trail
windows open 0.13 to 0.20 s before the hit and close 0.04 to 0.05 s after. `contact-window-travels-with-the-clip` measures
the window and says what the game does with it is decided downstream, so timing effects from it is the missing next step.

### 4. Staggered fades

Anchor: `world_grass.json`, nine kinds of grass, each with its own start and end: filler 16-24 m, meadow 30-42 m, carpet
65-90 m, swathe 105-150 m, long grass 120-170 m. `ground-detail-falloff` declares one pair and does not say that a field
can hand over between kinds.

### 5. Far trees at every quality level

Anchor: `BSFarTrees.h`. Lower settings ended trees at a distance (600 m on Low), so the view lost its woods; a cheap copy starts at
exactly that distance. `ground-detail-falloff` step 5 already says "A quality setting must not change what the player can
see", for detail that gameplay reads. What is new is only that a skyline counts too. Too small to bank.

### 6. The overshoot

Anchors: `BSSky.h` header, `docs/HISTORY.md` tasks `light-002` (lifted deep shade) and `light-004` (revised contrast). The
technique's "darkness is subtraction" section describes the opposite swing, darkening until the room reads empty.

## Where the sources disagree

- **3D provider.** The video credits its sponsor: "all thanks to Hi3D MCP" [00:05:05], "I used Hi3D most of the time" [00:23:59].
  The blog and the README credit Tripo for the models and Higgsfield, which hosts the blog, for the 2D art. The two can both be true: the video calls
  Hi3D an "API aggregator" and lists a "3 point" among its models, which may be a caption error for Tripo. That
  is our inference. Neither account is a tool recommendation.
- **Level cap.** The video says players level "from level 1 to 25" [00:08:51], and says the same just before [00:01:16]. The blog says the zone
  "ends at level 10", and the README says quests run from level 1 to 10. In play the maker also says they are "already level 30"
  [00:18:07]. No capped value was read in the code.
- **Tokens.** 46 billion in the title, 49.5 billion in the blog and README. The video puts real spending near $4,000; the
  blog puts API prices over $21,000.
- **Time of day.** A comment in `BSSky.h` describes 16.7 h; the default in the same file is 14.5 h. The level's own value is
  not in the repository.

## Catches, checked at the home

- **Row 7**: `light.json` notes the forge wall's warm glow "stays the same with it switched off". That is step 2 of the technique.
- **Row 8**: the technique says haze gives an open scene its depth and is settled first. The maker set the final haze after the
  woods and reported no harm.
- **Row 9**: "one actor owns every part of the sky" (`BSSky.h`). `one-look-authority` puts sun, sky, fog and grade in one file.

## Lead

- **10. A public agent-built game with source.** Return condition: a project of ours needs a worked reference for a zone's light,
  scatter or equipment in the same engine.

## Replica

**Closed 2026-12-28 by the operator** and forged; see [the verdict note](2026-12-28-two-agent-built-games.md). The text below is as written before.

`shift-replica-1228-valley-world` is banked once, as `measuring`, because a builder starts it tonight. It had not started
when this note was written. No result exists, and nothing from it lands before the operator's verdict.

## Limits

- Nothing in the repository was run. Textures, meshes and the zone level were not read; the level is not in Git.
- The before/after clips and the game page are the miner's reading. Costs, counts and timings are the maker's.
- The lander's three page fetches for row 1 went to the art guide, the Reallusion manual and one modding guide that returned 404.
