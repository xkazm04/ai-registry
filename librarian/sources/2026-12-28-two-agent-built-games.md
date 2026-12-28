---
source: "shift:round2/1228-games"
kind: first-party build evidence (two finished browser games, their code, checks and logs) with the operator's verdict
url: ""
title: "Two browser games built whole by an agent, closed by the operator on 2026-12-28"
author: "shift builders; verdict by the operator"
words: 0
extracted: 13
accepted: 7
declined: 0
leads: 0
already_covered: 0
untriaged: 3
held: 0
measuring: 0
dispatched: 0
applied: 0
shipped: 0
fetches: 0
run_id: round2-1228-games
siblings: 0
rescan_when: "a person's play of either game is recorded; or a third agent-built game reaches an ending; or a managed project uses one of the techniques; or 8 weeks elapse (2027-02-22)"
---

# Two agent-built browser games: what the builds taught, 2026-12-28

The evidence is the source, the check scripts and the logs of two replicas, read by the lander, plus runs the lander
made on copies.

## Verdicts, verbatim

| Replica | Verdict |
| --- | --- |
| shift-replica-1228-valley-world | close: "Nice, forge knowhow to ai-registry and close. No need further development" |
| shift-replica-1228-timber-haul | close: "Nice, forge knowhow to ai-registry and close. No need further development" |
| shift-replica-1228-ant-film | drop: "The quality is visibly buggy, the content itself not practical to exercise as nobody would ever watch it" |
| shift-replica-1228-picture-to-place | drop: "Not valuable or interesting" |

Nothing was landed from the two dropped replicas.

## Triage

Score rule: `/intake` Phase 5. The bar is +3 at GAIN >= COST. **Most rows below do not reach it on their own.** They land because the operator asked
for the know-how of these two games to be forged, not because the score says so. A new subject is an escalation under that rule, and the
same request decides it. One voice throughout: the same builder family made both games.

| # | Row | Home | G/R/C | Decision |
| --- | --- | --- | --- | --- |
| 1 | A finished game needs a chain of substitutes for playing | new subject agent-built-browser-game | 3/1/2 | landed on request (golden path) |
| 2 | Scripted player to the ending, runs that must fail, a careless player | same | 3/1/2 | landed on request |
| 3 | Trace motion jerks on every frame | same | 2/1/2 | landed on request |
| 4 | Look passes behind keys, in one order | same | 2/1/2 | landed on request |
| 5 | One classic script, opened from disk | same | 2/1/1 | landed on request |
| 6 | Drawn surface against solid surface | terrain-synthesis-acceptance | 3/0/2 | accepted; build evidence added a point to the banked row |
| 7 | Loose load on a sprung vehicle | rigid-body-simulation-stability | 3/0/2 | accepted; the lead's return condition (retention measured in a playable game) is met. Absorbs ray-wheel friction and separate-load suspension |
| 8 | A worn piece replaces the part under it | mesh-finishing-for-engine-readiness | 3/1/2 | landed on request; two sources and one applied pair |
| 9 | Scan for thin fins beside cut roads | slope-traversability-envelope | 2/0/1 | landed on request (amendment) |
| 10 | Shade lift overshoots to flat | look-passes-behind-keys | 1/0/1 | merged into row 4 |
| 11 | Figures keep a lighter shade | look-passes-behind-keys | 2/1/2 | merged into row 4, narrowed: it acts only in shade |
| 12 | Effects offset from the hit | - | 1/0/1 | stays queued: neither build could tell |
| 13 | Ground detail hands over between kinds | - | 1/0/1 | stays queued: the build used it without a comparison |

`accepted: 7` counts techniques, rows 2 to 8. Rows 12, 13 and "forgive the failure, not the physics" stay open. The last is mentioned as a design
choice; its return condition (a second studio, or player data) is not met.

## What the lander ran

Scratch copies on the same machine; the replicas were not changed.

1. **Loose load, 14 arms.** The timber game's own physics in Node, crane off, three levels times three random loads, one value changed per arm.
   Logs of 81 on arrival: shipped 73; posts 1.2 m 81; 0.31 m 48 with 3 runs lost; 0.05 m all 9 lost; log friction 0.3, 0.9 and 0.15:
   77, 74, 38 with 7 lost; one grip everywhere 73; driver 1.3 times faster 74; without the list of rough stretches 66; without the taught gear all three
   runs of the last level lost; reckless 9 of 9 lost; posts 0.31 m with friction 0.3: 43.
2. **Figure light.** Same page, same camera, each state captured twice. Shade view, on the figure: 83 and 69 of 255 with and
   without under the final light, 63 and 45 under the first light. Road and water views: inside the noise.
   **This contradicts the build's own verdict "no difference seen".**
3. **Jerk trace, repeated on the final build.** 12,188 frames, 20 events against 39 in the stored log. The stored log is older than the last change to the
   scripted player; the 19 that vanished were the player pacing over the bell.
4. **Fin scan** on the height data before and after: 508 and 38, as the build reported.

## What the build claims and nobody checked

- No person's play was measured, in either game. Nobody listened to the sound. No real gamepad, no second browser.
- The critic was an agent of the same family, and looked once.
- Grip per ground kind, a road shaped in the ground against a strip on top, and effects at the hit: no visible or measured gain is shown.
- One builder stopped responding at the very end; its supervisor made the final recording.

## Known faults left in the games

Toy-like people, a grey shaded cliff, stones that look stuck on slopes, far trees that visibly change shape, feet off the ground on steep slopes, a theme that
repeats often; in the other, spruces that look layered up close and an unloading shot that cannot be skipped.
