---
layer: application
type: application
subject: cross-runtime-rules-conformance
technique: planted-mutation-proves-the-suite
stack: cpp
status: forged
verified_on: 2026-11-30
verified_against: cpp@17
---

# An exact parity gate that plants its own fault, bought by restricting the arithmetic

Source tree: `gtai` at `7d9d63690` on `main`, read 2026-11-30. All paths are relative to its
root. The port is a native C++ crowd and traffic core. The reference is a script
implementation of the same algorithm that is kept in the tree permanently. `cpp@17` is
witnessed by the standalone test build, `native/SConstruct:56 "/std:c++17"`, and by the core's
own header, `native/sim_core/src/city_core.h:1 "plain C++17, no godot types"`. Nothing in the
tree was changed for this application. No run was made for it. The figures come from evidence
the tree committed on 2026-11-03.

## The rule as the tree states it

The project standard asks for exactly what this technique asks for, and for one more thing:

- `STANDARDS.md:186 "full snapshots at N checkpoints must match exactly;"`
- `STANDARDS.md:187 "a planted-mutation check proves the test can fail;"`
- `STANDARDS.md:188 "a divergence log records who was right when the two disagree."`

The gate is `project/tests/parity/run_parity.gd`. It runs the reference against the port for
1200 steps, comparing full snapshots every 30 steps
(`project/tests/parity/city_parity.gd:6 "snapshots must be EXACTLY equal"`). It then runs again
with one fault planted halfway. It passes only if both halves come out right:
`project/tests/parity/run_parity.gd:46 "return 0 if exact and caught else 1"`. The plant is
injected at run time in the same process, so nothing is rebuilt. The unplanted run in the same
invocation serves as the restored run that the technique otherwise requires a rebuild to
obtain. That shortcut is legitimate here because the plant never touches source.

The committed result for commit `750c089` names both halves:

- `evidence/d5-city/evidence-750c089/parity-result.json:32 "exact"` is true, with
  `evidence/d5-city/evidence-750c089/parity-result.json:34 "max_abs_diff"` at 0.0.
- `evidence/d5-city/evidence-750c089/parity-result.json:36 "planted_mutation_caught"` is
  true, and `evidence/d5-city/evidence-750c089/parity-result.json:35 "planted_first_mismatch_step"`
  is 629. The fault was planted at step 600, and the mismatch was found at the next snapshot
  check.

## Upward lesson: zero tolerance, bought by the operation set

The gate compares every floating-point field exactly, with no tolerance at all. That is
possible only because both runtimes are restricted to arithmetic that rounds identically:

- `STANDARDS.md:191 "Sim maths uses only operations that round identically in both runtimes"`
- `native/sim_core/src/city_core.h:3 "doubles, + - * / sqrt floor fabs only, one 32-bit LCG"`
- `native/SConstruct:8 "-ffp-contract=off on gcc/clang, so no FMA contraction"`

The reason for the restriction is in the same rule:
`STANDARDS.md:191 "rounded the same literal differently."`. The sibling technique on declared
tolerance assumed that two runtimes drift and that the answer is a declared bound. This tree
removes the drift at its source instead. That became the technique's section on zero
tolerance by restricting the operation set.

## What the plant proves and what it does not

The planted fault is not a rule fault in the port. It moves state: every live rioter's riot
centre on the port side is shifted by `1e-9` metres
(`project/tests/parity/city_parity.gd:152 "RIOT.x + 1e-9"`). The tree calls this an ulp-sized
nudge (`docs/determinism.md:53 "plus a planted ulp-sized nudge that must be caught"`). At the
riot centre's coordinate (`project/tests/parity/city_parity.gd:21 "64.0 * 8 + 12.0"`, so 524 m),
one ulp of a double is about 1.1e-13 m. The nudge is therefore about four orders of magnitude
larger than one ulp. It shows that the scenario carries a sub-nanometre difference into a
visible mismatch within 29 steps, and that the comparator sees it. It does not show that the
gate would catch a one-ulp difference, and it does not show which rule families the scenario
exercises.

Read as a sensitivity map, it has one row, and that row is labelled "state", not a rule. A
fault in a rule — a flipped comparison in lane following, a radius moved by one step, the
cop's fire timer off by one tick — has never been planted. Under the technique, every rule
family therefore remains unproven. One scenario that mixes traffic, pursuit, a riot and
shooting makes broad coverage plausible. Plausible is not shown.

## Deviations

**The tuning literals are a fork, recorded as one.**
`docs/decisions.md:50 "about 60 numbers) still appear in both"`. The structural constants come
from one generated source (`docs/decisions.md:49 "the shared constants' one source is"`). The
speeds, radii and timers are typed twice, once in each runtime, operation for operation. The
tree's defence is `docs/decisions.md:50 "The parity gate catches any drift between them."`.
That is true of a drift between the copies. It is not true of a change made identically to
both copies, which is the usual case when someone tunes deliberately. Two copies kept equal by
a gate are still two authorities, and the gate cannot tell a tuning from a mistake made twice.

**No divergence log exists.** The standard requires one, in the line quoted above. No file in the tree records a
reference-against-port disagreement and its verdict; a search for the phrase finds only the
standard. While the gate stays green this costs nothing. The first time the two runtimes
disagree, the question of which one was right will have no record to consult.

**An input computed outside the restricted set.** The standard requires
`STANDARDS.md:191 "headings built from integer vectors."`. The riot spawner builds a heading
with the platform's trigonometry:
`project/features/city/city_spawner.gd:96 "var dx: float = cos(a * TAU / 16.0)"`. In the parity
gate each side has its own spawner computing the same value on the same machine, so both
runtimes receive identical bits and the gate cannot see the violation. The exposure is across
machines, not across runtimes: two platforms' math libraries can round that cosine
differently. The tree's cross-platform replay check passed on its sample
(`docs/decisions.md:1020 "replays hold identical (E13c)"`). That is evidence about the
machines tried, not about the rule. Sixteen headings from an integer table would remove the
exposure.

## What this realization cannot show

- No run was made for this application. The figures are the tree's committed evidence from
  `750c089`, and the gate's code was read at `7d9d63690`.
- The gate runs on Windows in CI. The Linux build under sanitizers that the standard asks for
  is recorded as a deviation in the tree itself.
