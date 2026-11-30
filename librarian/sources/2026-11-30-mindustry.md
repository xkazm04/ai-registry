---
source: "github:Anuken/Mindustry @ 19a0f40d"
kind: repository
url: https://github.com/anuken/mindustry
title: "Mindustry, the automation tower-defense RTS, read for cross-genre simulation design; run opened by onboarding gtai and third-life"
author: "Anuken and contributors"
words: 793
extracted: 26
accepted: 3
declined: 0
leads: 3
already_covered: 1
untriaged: 16
dispatched: 3
applied: 5
shipped: 2
run_id: intake-mindustry-1130
siblings: 0
fetches: 0
rescan_when: "upstream ships a fixed-step or replay mode, or its wave-version regeneration (SectorInfo waveVersion) is wired, or ContentLoader's linear-id check gains a caller; or 8 weeks elapse (2027-01-25)"
---

# Mindustry, read for simulation design across genres, 2026-11-30

The operator asked for a game-development intake of Mindustry with two consumers in mind, `gtai` (a
top-down open-city action game on a deterministic native simulation) and `third-life` (a sandbox whose
games are built by LLM builders on a deterministic kernel), and asked first that both games be scanned
and wired into the registry. Neither was registered, so the run opened with that onboarding (below) and
then mined the source. **A source originates a finding; it never authorizes one.** Board: 0 live
siblings at claim, one sibling intake committed lessons mid-run (no subject overlap).

`words: 793` is the landing page only. The yield is in-tree code: no design documents exist, so four
read-only scouts swept about 11,000 lines across four slices (entities and code generation, world
simulation and logistics, AI and game systems, saves/mods/tests). Expected yield for a game repository
of a different genre: mostly mechanisms the corpus lacks (a forge job) and few claims. That is what came.

## Pre-step: onboarding gtai and third-life (operator request)

- Registered both in `projects.json` (Wolf) and `librarian/projects.md`; `game-production` admits the
  `gdscript` and `java` stacks. Each project got `.ai/manifest.yaml` (domains game-production and
  software-engineering, draft scope), gtai a 30-context `context-map.json`, and both a registry map.
- Eight read-only scouts (4 per game) wrote 55 design-record entries; ten forge workers landed them.
- Landed: subjects `deterministic-simulation-authority` (8 techniques from the games, +1 from this
  source), `proxy-player-tuning-loop` (4), `machine-builder-kit` (7); 22 techniques in existing subjects;
  two boundary sections (best-of-N carve-out in `noise-floor-before-the-threshold`, zero tolerance by
  restricting the operation set in `declared-numeric-tolerance`) and five upward-lesson sections; 41
  applications against the two trees. Convergences that drove the three subjects: save-as-tape-and-hash
  (two gtai scouts), processor-time watchdog and composed-equals-alone hash (two third-life scouts),
  skill-bracket bots (gtai combat and the third-life bot hand).
- These techniques were forged FROM the projects, so their applications are the projects' own record
  (conform / deviate / upward lesson), not Phase 7.5 A/B rows. The deviations they found are listed under
  "Fleet findings".

## Design record (Mindustry)

Routing count, per system: **world simulation 4 NONE** (idle sleep, merged network, scarcest-input
efficiency, pipelined physics) and **navigation 3 NONE** (shared field, cost layers, controller cost):
both scoped forges. Entities/networking 2 NONE (no fleet consumer is networked: parked as a lead).
Saves: 1 NONE + a cross-slice convergence (below). Decision: two subjects forged in this session, plus one
technique. `systems-canon` is now at its cap of 10.

| # | decision | corpus before | landed as |
| --- | --- | --- | --- |
| W2 | connected producers/consumers merge into one network, one satisfaction ratio | NONE | `resource-network-simulation/merged-network-one-satisfaction-ratio` |
| W3 | a machine runs at its scarcest input; a full output withdraws demand | NONE | `.../efficiency-is-the-scarcest-input` |
| W4 | an item moves only when the receiver accepts; tiny buffers; stamped times | PARTIAL (edge-queue-policy) | `.../accept-before-handoff`, `.../due-time-stamp-over-countdown` |
| W1 | idle buildings leave the update set; events wake them | NONE | `.../idle-entities-sleep-until-an-event` |
| N1 | one shared distance field per (side, movement kind, goal), double-buffered | NONE (no pathfinding content existed) | `shared-field-navigation/one-field-per-goal-and-movement-kind` (+ determinism rider) |
| N2 | movement kinds as cost functions over one packed cell word; local repack | NONE | `.../cost-layers-over-one-cell-word` |
| N3 | an obstacle costs its break cost to a sieging AI, impassable to a commanded unit | NONE | `.../obstacle-cost-by-controller` |
| E2 + D1 + D2 | saves cross records whose code is gone: length-prefixed, per-record revision, name-table remap, generated readers per field snapshot | PARTIAL (SE native-document-format) | `deterministic-simulation-authority/snapshot-saves-that-survive-a-changing-game` |
| W7 | simulation time is the clamped frame delta; determinism given up | MODELED (`update-order-and-frame-coherence`) | catch; the source's clock drift is cited as a counter-example in the idle-sleep application |

Anchors for every row are in the applications (8 against Mindustry, 1 against gtai, 1 against
third-life), each verified by `check-anchors` at the pinned commit.

## Triage (Phase 5, accept bar +3)

| row | shape | G/R/C | rule | decision |
| --- | --- | --- | --- | --- |
| resource-network-simulation | XL subject | escalation E4 | operator authorized forging in the request | dispatched, landed |
| shared-field-navigation | XL subject | escalation E4 | same | dispatched, landed |
| snapshot saves (E2+D1+D2) | technique | 3/0/2 | convergence of two scouts on different packages; director re-opened 8 anchors | accept, landed |
| all others below | technique / amendment | at most 2/1 | no convergence, not in the scan's top 15 | untriaged |

`auto=1/16/2 fp=0`.

## Untriaged (nobody verified these; anchors at commit 19a0f40d)

| id | candidate | home if landed | anchor |
| --- | --- | --- | --- |
| E1 | conflicting component behaviour needs a declared winner or the assembly is refused | gameplay-runtime-patterns | `annotations/src/main/java/mindustry/annotations/entity/EntityProcess.java:460` |
| E5 | caller identity taken from the channel; relay only after validation | SE near one-validation-door | `annotations/src/main/java/mindustry/annotations/remote/CallGenerator.java:379`, `:384` |
| E6 | pooled entity gets a fresh id on reuse; release deferred one frame | amendment, allocation-discipline-in-the-hot-path | `.../entity/EntityProcess.java:605`, `:633` |
| W5 | player scripts get an instruction budget accrued per tick, carry-over capped | SE guest-execution-bounding | `core/src/mindustry/world/blocks/logic/LogicBlock.java:557`, `:570` |
| W6 | physics on worker threads, applied one frame late as a delta | rigid-body-simulation-stability | `core/src/mindustry/async/PhysicsProcess.java:25`, `:85` |
| N4 | endless wave schedule as parametric rows evaluated at N, seeded per place, capped | combat-pacing-and-dramatic-arc | `core/src/mindustry/game/SpawnGroup.java:72` |
| N5 | off-focus regions kept as a summary of observed rates, frozen while contested, settled on re-entry | gameplay-runtime-patterns (extends activity-bubble tiers) | `core/src/mindustry/game/Universe.java:206`, `:213` |
| N6 | game mode as a preset over one flat serialized rules record, recovered from its flags | design-canon-as-executable-law | `core/src/mindustry/game/Rules.java:275` |
| N7 | objectives as a DAG stored flat with parent indices; only the authority completes | branching-narrative-graph-validation | `core/src/mindustry/game/MapObjectives.java:188` |
| D3 | content as data parsed into the code classes; load order is an id contract | gameplay-runtime-patterns | `core/src/mindustry/mod/Mods.java:912` |
| D4 | content patches by path, reversible, never stacked, protected fields refused | content-drift-and-revision | `core/src/mindustry/mod/DataPatcher.java:87` |
| D5 | trust tier decided by the arrival channel of one format | SE two-tier-extension-format | `core/src/mindustry/mod/DataPatcher.java:76` |
| D6 | the headless game as the test harness: old-build fixtures, pinned external content | design-canon-as-executable-law | `tests/src/test/java/ApplicationTests.java:608` |
| E3 | synced field kept as current/last/target, blended, owner ignores the server | (lead below) | `.../entity/EntityProcess.java:391` |
| E4 | full-state self-contained snapshot packets plus an id tombstone | (lead below) | `core/src/mindustry/core/NetServer.java:40` |
| N2b | hierarchical portals re-cut only when an edit is on a cluster edge | folded into cost-layers prose, no technique | `core/src/mindustry/ai/ControlPathfinder.java:364` |

## Leads

- **Replicated world state** (E3, E4): a subject-sized pair. Return when a fleet project goes networked.
- **Counted script budget for shared items** (W5): third-life's guest limit is a 250 ms clock limit and
  its kernel says there is no sandbox. Return when third-life builds code-item sharing.
- **Pack data restored unchecked** (D-seam): third-life restores stored pack data without comparing the
  version and hash it stored beside it. Return as a code row when pack sharing lands.

## The source against itself (falsifiers, recorded in applications)

- Script-visible time drifts from the world below about 15 fps: the clamp slows the world while
  `state.tick` advances by the raw delta (`Vars.java:180` against `Logic.java:528`).
- The promised wave regeneration by version is never wired (`SectorInfo.java:79`, `Waves.java:13`).
- The strict-mode position correction runs only on dedicated servers (`Administration.java:542` against
  `NetServer.java:782`).
- Hedged, by reading only: a debug-only dense-id check has no caller while content can be removed from
  the middle of the list (`ContentLoader.java:85`, `:273`).

## Fleet findings (from the onboarding scan; each written into an application)

- gtai records a CONTENDED, unjudged budget as PASS by written policy (law L1).
- gtai's provenance log: 324 game-art files without a line, 224 stale hashes, about half the lines
  awaiting owner review; the coverage check is a TODO.
- gtai's tuner floor returned 0 for a fully censored bracket, so the expert bracket read "noise" (fixed, below).
- gtai's checkpoint carried no build identity, so a rules change looked like corruption (fixed, below).
- third-life: 768 tracked foreign media files sit outside the asset manifest, against the contract that
  says none exist; a builder's one-line deviation note overrides a measured kit regression (law L7).
- third-life's `main` and the active branch are 410 commits apart; applications pin the active branch.

## Phase 7.5 (apply)

Rows are in `librarian/applied.md`: 5 applied, 5 unapplied with return conditions.

- **code, better (gtai):** the build stamp half of snapshot-saves. Before, another build's checkpoint loaded; after, it is refused as a build mismatch before replay (unit test red then green, 11/11, save scenarios 3/3). Limit: dev builds share one id until exports stamp a commit, and the loader still files the refusal as corrupt.
- **code, better (gtai), from the onboarding:** agent-salt-null-floor. Before, a fully censored bracket read floor 0 and verdict noise; after, all censored and no floor. Floor: gauntlet tools 127/128, the one red identical on untouched main.
- **simulation, not-better (third-life):** idle-entities-sleep-until-an-event. Whole-pack sleep already exists and is logged as events; skipping ticks for a quiet pack mid-round is wrong there, because a pack counts its own ticks and the project chose slow motion over stopping.
- **simulation, unmeasurable (gtai):** one-field-per-goal (conforms by construction: synchronous, tick-bound) and cost-layers (a road-tile car fill is the cheap first try; it must land in both runtimes, flagged off, with one dated re-pin).
- **unapplied:** obstacle-cost-by-controller, merged-network-one-satisfaction-ratio, efficiency-is-the-scarcest-input, accept-before-handoff, due-time-stamp-over-countdown. Return when a fleet project grows breakable obstacles on an AI route, or a logistics network (a third-life machine-game pack is the likely first).

## Directions not proposed

None. Seams were coverage or task-sized; the replicated-state and script-budget leads are directions for
when their preconditions exist.
