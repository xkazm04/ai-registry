---
source: "youtube:PH66mr80Lds"
kind: second-hand practitioner review (one tester, one run per model, sponsored)
url: https://www.youtube.com/watch?v=PH66mr80Lds
title: "The Best AI for Blender and 3D Is Here: Claude Opus 5.6"
author: "Stefan 3D AI"
words: 2551
extracted: 7
accepted: 0
declined: 0
leads: 1
already_covered: 1
untriaged: 0
currency: 1
held: 0
measuring: 0
dispatched: 0
applied: 0
shipped: 0
fetches: 6 (lander), 10 (miner)
run_id: shift-1228-timber-haul-game
siblings: 5
rescan_when: "the operator gives a verdict on shift-replica-1228-timber-haul; or a second independent source compares a drawn surface with its collider; or 8 weeks elapse (2027-02-22)"
---

# Timber-haul games built by three models, mined under /shift, 2026-12-28

Plan `plan-20261228-001813`, cluster `timber-haul-game`: one video, one channel, so **one voice**. The question
was what a driving game needs so that the load and the ground are felt.

Expected yield for this class: a few named defects and no operating constraints. That is what the video gave. The
useful rows come from engine source and a scratch simulation. **Nothing was accepted**, so no subject was edited.

## What the video says

The tester shows a timber-delivery game from each of three models. Defects named on screen:

- One build lets the truck "go through the rock, through the mountain" [00:10:22-00:10:48]. It is the same build
  the tester says "plays a little bit better".
- One build's road looks "a bit like unrealistic like I mean it's perfectly cut" [00:09:57].
- One build is "very slow" and "very hard to control", with terrible sound [00:09:31].
- In a separate boss-fight game: "if you hit someone like that, they will feel nothing" [00:07:48].

The praise in the driving test is for logs that visibly move [00:09:31]. No prompt is shown. The line "All of this
test was one prompt" [00:12:32] is spoken over the strategy game, so it does not establish how the timber games were
made.

## Triage

Rule: `/intake` Phase 5, accept when GAIN - RISK >= 3 and GAIN >= COST. Leads and currency run under the
corroboration table. Highest net score here: +2. Neither better home is in `librarian-scan`'s top 15 (miner's check),
so a new technique without convergence stops at +2.

| # | Row | Home | Voices | G/R/C | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | Compare the drawn ground with the collision ground at the same points, and gate on the largest gap | game-production/terrain-synthesis-acceptance | engine source; scratch simulation | 2/0/2 | landed later, run round2-1228-games |
| 2 | A ray-cast wheel ignores the ground collider's friction; grip must be set per wheel from the surface | game-production/top-down-vehicle-handling-model (surface-grip-drag-ladder) | engine source; scratch simulation | 1/0/1 | merged into loose-load-on-a-sprung-vehicle, run round2-1228-games |
| 3 | Suspension scaled by chassis mass does not know about a separate load | game-production/rigid-body-simulation-stability (spring-by-frequency-and-damping-ratio) | engine source; scratch simulation | 1/0/1 | merged into loose-load-on-a-sprung-vehicle, run round2-1228-games |
| 4 | Loose cargo is kept by stakes and friction first; a finer step only helps after that | game-production/rigid-body-simulation-stability | scratch simulation only | 2/2/2 | landed later, return condition met, run round2-1228-games |
| 5 | Keep the physics hard and make the failure cheap | game-production/difficulty-design-and-adaptation | one developer | 2/2/2 | lead |
| 6 | A hit needs a readable reaction | exaggerate-at-the-contact-frames | the video | - | already covered (miner's mapping) |
| 7 | Tester prefers Opus 5.6 for mechanics and Astra 6.3 for backgrounds and shading | none | the video | table rule | currency, weak: one run per model and a sponsor. It resets no clock |

### 1. Drawn ground against collision ground

Anchors: Parry `src/shape/heightfield3.rs:81-83` (rows run along z, columns along x) and the simulation.
Rapier 0.21.0 and three.js 0.188.0, a 12 x 8 m patch, 4,000 rays at each surface. Heights copied in the drawing
library's order: largest gap about 3.5 m, mean about 0.9 m. Transposed: 0.00001 m. The lander re-ran it with the
same result.

`terrain-synthesis-acceptance` tells a reader to measure at the spacing the runtime uses and to re-derive the basis
on resample. It never compares the two surfaces with each other.

Correction to the miner's draft wording: a square patch does not by itself hide a wrong axis order. A lander run on a
square grid measured 3.8 m for an asymmetric field and 0.0 m for a field that is symmetric under swapping x and z.
The test patch must therefore be **asymmetric**; non-square is optional.

Promotes when a second independent source reaches it. A built game that hits the same fault is evidence for it too.

### 2. Wheel grip and ground friction

Anchor: Rapier `src/control/ray_cast_vehicle_controller.rs:643`, where the grip limit is suspension force x step x
the wheel's own `friction_slip` (default 10.5, line 67). The file never reads a collider's friction. Measured: ground
friction 0 and 1 both gave 19.22 m/s after 3 s; `friction_slip` 0.3 gave 14.05. The field comment at line 48 speaks
of friction "between a tire and the collider it's on top of", which invites the mistake.

`surface-grip-drag-ladder` already says to resolve the surface once per step and compose grip in one expression. It
assumes a hand-written model, so the row is a boundary case.

### 3. Suspension and a separate load

Anchors: the same file, line 531 (spring force x chassis mass) and lines 449-450 with line 68 (cap of 6,000 N per
wheel by default). Measured at stiffness 30 with a 4 t chassis on four wheels: sag 0.08 m empty and 0.16 m under a
separate 4 t load. With the default cap the loaded truck rested on its belly, and so did the empty one at default
stiffness.

### 4. Loose cargo (lead)

Eleven 250 kg logs on a six-wheel box truck, about 180 m of 0.25 m bumps at 7 m/s, three seeds, logs still aboard:
no stakes 0/0/0; 0.4 m stakes 2/3/3; 0.9 m stakes 8/6/6; 1.6 m stakes 8/7/6; 0.9 m stakes with friction 0.3 0/0/0;
0.9 m stakes at 120 Hz 8/8/8. The lander re-ran the script and got the same counts.

It stays a lead because the evidence is one scripted driver and one box truck, counted by position at 32 s, and
nobody watched where the logs left. Return condition: retention measured in a playable game, or a studio's account of
how it stabilised loose cargo.

### 5. Hard physics, cheap failure (lead)

SnowRunner's lead game designer, Vitaliy Yaruta, says making the physics easier "was never a consideration", and that
they chose "a less punishing economics element, like free vehicle evacuation from anywhere and free fuel and repairs"
([TheSixthAxis, 2020](https://www.thesixthaxis.com/2020/05/05/snowrunner-interview-trucks-toughness-sequel-vitaliy-yaruta/)).
One developer on their own game, with no measured outcome. Return condition: a second studio, or player data.

## Quotes checked at the source

The miner read the interviews through a summarising fetch. The lander fetched the raw pages and searched the text.

- TheSixthAxis: every quoted phrase is on the page.
- [GamingBolt](https://gamingbolt.com/snowrunner-interview-physics-progression-customization-and-more): the words are
  there, but the miner's reading is **contradicted**. "We don't want you to drown in the nearest bog when you start"
  continues "but we also are not very keen on driving over paved roads all day". It argues for varied ground, not for
  gentler early play.
- [PC Gamer](https://www.pcgamer.com/how-one-mans-love-for-spinning-tyres-birthed-mudrunner/): the words are there,
  but "monstrous engines" describes the real military vehicles that inspired the creator. It is not a statement about
  the game's sound.
- [itch.io](https://itch.io/post/13314037): both quotes are there. The author of the vehicle pack says a centre of
  mass that is too low "under steers something terrible"; a user who halved its height reports "really stable".

## Replica

**Closed 2026-12-28 by the operator** and forged; see [the verdict note](2026-12-28-two-agent-built-games.md). The text below is as written before.

`shift-replica-1228-timber-haul` is being built from this video tonight and is banked once, as `measuring`. Its result
is unknown here, and nothing from it lands before the operator's verdict.

## Limits

- The engine files were read on the master branch; the simulations ran on the 0.21.0 package and agree with them.
- The transcript was read, not the footage.
- The phoenix, transformation, landmark and strategy-game tests were not extracted beyond the defects above.
