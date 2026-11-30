---
layer: application
type: application
subject: perf-regression-gating
technique: noise-floor-before-the-threshold
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# An A/A twin in every table, and a load column for the cores nobody else counted

gtai is a top-down open-city action game on a deterministic native city simulation. Its
frame-cost comparisons run on a workstation that up to fifteen build lanes and other
projects share. Read at gtai `d8628cc7f` on 2026-11-30, and every anchor below was
re-opened at that commit. The Node major is witnessed by `README.md:95` "Node 24 and Python with".
The tree builds the technique's paired comparison, measures its noise floor inside every
comparison rather than once, and adds two lessons the technique lacked.

## Conforms: paired rounds, and an A/A floor printed with every table

Each round runs every arm once, so per-round differences cancel the machine's drift:
`tools/perf/paired.mjs:2` "every round runs each arm once, so `b - a` per round cancels the machine's drift"
The base arm always gets an identical twin, so the floor is measured in the same job as
the change:
`tools/perf/fight_gate.mjs:11` "as the A/A control, so every table prints its own noise floor."
Both arms come from one build and differ by flags:
`tools/perf/fight_gate.mjs:12` "an A/B is two flag sets on one build"
The verdict reads a bootstrap interval of the median per-round delta and refuses to call a
direction inside the twin's half-interval:
`tools/perf/paired.mjs:67` "Math.abs(med) > floor"
The decision that made this the combat frame's instrument records why a plain wall-clock
A/B was refused:
`docs/decisions.md:1126` "Rejected: wall-clock A/B without a load column (city p50 read 4.5-9.8 ms on identical code tonight)"
That is the technique's step 8 done well. The spread that bounds the comparison is the
paired one, measured unchanged against unchanged, in the same session.

## Upward lesson: log the cores other processes took, per round

The run ledger counted only the game's own processes. On a shared machine, the load that
moves a frame time comes from everything else, so the instrument records it beside every
figure:
`tools/perf/fight_gate.mjs:43` "Cores the rest of the machine took during a run (GetSystemTimes minus this run): any process, not"
`docs/decisions.md:1126` "other projects' tsc / vitest / rustc took 3-15 of 16 cores"
The ledger then states load per experiment:
`docs/perf/LEDGER.md:131` "others 4-14, median 7"
The technique told the reader to sample the conditions that move the number. This tree
also writes the dominant condition down per replicate, so an outlier round can be explained
instead of argued about.

## Upward lesson: a revert made for resolution is reopened when a finer instrument exists

A native rewrite of a hot loop was reverted because the instrument of the day could not
see it:
`docs/perf/LEDGER.md:131` "was reverted at it7 because six wall-clock pairs could not resolve it."
Re-applied and measured in processor seconds with paired rounds and a twin, it showed a
clear gain (`docs/perf/LEDGER.md:139` "A real gain: frame p50 -0.235 ms (-8.6 %)"). The
entry concludes:
`docs/perf/LEDGER.md:141` "the it7 revert was a limit of the instrument, not the idea."
A verdict that was unverifiable for resolution is not a refutation. If the change is
reverted anyway, record it as unresolved and reopen it when the instrument improves.

## Deviations

- **The round count is a default, not a stop on stability.** The usage line shows
  `tools/perf/fight_gate.mjs:4` "[--rounds=6]", and the decision admits it is owed:
  `docs/decisions.md:1126` "Re-check: on a quiet machine, set the default rounds from the A/A's width."
- **No tolerance, so no pass.** The call is LOWER, HIGHER or WASH
  (`tools/perf/paired.mjs:66` "let call = 'WASH';"). There is no smallest regression the team
  has committed to, so the instrument reports direction and never certifies a change as
  harmless. The decision keeps it a dev command for that reason
  (`docs/decisions.md:1126` "its verdict is relative to its own A/A"). The word WASH, though,
  reads as *no difference* where the technique asks for *cannot resolve at this floor*. A
  reader of a table full of WASH cannot tell a null effect from a lane too noisy to see one.
- **The twin's floor is a half-interval from one session.** It is re-measured every run,
  which is better than a stored spread. It still describes one evening's machine, and the
  ledger notes the twin itself drifting (`docs/perf/LEDGER.md:139` "The A/A is not perfectly flat this time").
