---
layer: application
type: application
subject: metric-gates
technique: ratchet-design
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# Two ratchets in one gate: a declared count drop, and a size baseline raised by the change it held

third-life, a desktop game-making tool, runs two ratchets through its Node tooling under
`devx/`: a **count ratchet** inside the gate engine (a test step may not find fewer units
than its last green run), and a **size ratchet** among its architecture rules (a source
file already over the line budget may shrink, never grow). Anchors were resolved on
2026-11-30 at HEAD `e80533f4`; the Node major is witnessed by `foreman/package.json:7` ">=24".
One conforms where the technique is subtle and deviates where it is plain; the other
conforms on paper and shows the upward re-baseline in the wild.

## Conforms: a drop is divergence until declared, and the declaration becomes the floor

The count ratchet is the technique's "refuse silence on the drop" built as the primary
rule rather than as a refinement. A counted step that found fewer units than the last
green run of the same tier fails, whatever it claims, with the sanctioned response in the
message (`devx/lib/gate/drops.mjs:36` "a real removal is declared with --expect-drop").
Deleting tests is legitimate, and the gate lets it through only when the run says so in
advance; the declared run's count is then the next baseline
(`docs/GATE-HONESTY.md:27` "so its count is the next baseline").
That is the technique's narrow honest auto-update: downward only, triggered by a named
declaration on the change under review, never by whatever the tree measured.

The baseline selection also refuses the instrument-failure route: only a passing, counted,
actually-run row sets it, so a run that broke and found nothing cannot lower the floor
for the next one (`devx/lib/gate/drops.mjs:4` "A failed or not-run row never sets it").
Every passing counted step prints its delta against the last green run, so a reader sees
the ratchet clicking rather than trusting that it does
(`docs/GATE-HONESTY.md:28` "Every passing counted step shows its delta").

## Deviation: the count baseline is per-machine and gitignored

The technique's first rule is that the baseline is a committed, reviewed artifact, and
this one is not. The count baseline is the latest qualifying row of a local history file
(`docs/GATE-HONESTY.md:25` "The baseline is the latest row of `.tl/gate-history.jsonl` of that tier in which the step"),
and that directory is ignored (`.gitignore:29` ".tl/").
The consequences follow the technique's list exactly. A fresh clone or a new worktree has
no history, and the comparison does not fail closed: a step with no earlier count passes
with a note (`devx/lib/gate/drops.mjs:31` "no earlier count").
So the first run in every worktree is unratcheted and silently becomes that worktree's
floor; a drop made there and run once is laundered into the baseline. Two checkouts hold
two baselines, one checkout's verdict cannot be reproduced in another, and the
declaration that records an intended removal lives in a file nobody reviews.

The standard stays. The cheap fix is the technique's: commit the per-step found counts as
a plain file the declared-drop run rewrites, so the drop and its declaration land in the
same diff as the deleted tests.

## Conforms on paper: the size ratchet's rule is the technique's

The architecture rules declare the size ratchet as data, and the rule's own note states
the direction (`devx/arch.rules.json:3` "ratchet: the baseline holds the current level and it may only go down").
The rule itself names the budget and the grandfathering
(`devx/arch.rules.json:17` "files already over are held at their baseline size (may shrink, never grow)").
The baseline is a committed file, per-file bucketed, which is the granularity the
technique asks for: one file's growth cannot hide behind another's shrink.

## Deviation: the upward re-baseline made inside the change that grew the file

The working journal of one performance run records three size moves in one line: two
files cut far below their old sizes, and one grown past its held size with the baseline
raised to match (`devx/JOURNAL-P1.md:15` "world.gd +9 (684, baseline bumped from 675: the guard hooks)").
The commit that landed the run (`b7999521`) carries both the file's growth and the
baseline edit from 675 to 684. That is the upward re-baseline as a side effect, which the
technique names as the social death of a ratchet: the reason ("the guard hooks") is real,
but it lives in a time-stamped journal line, not in a reviewed diff of its own, and the
bump rode in the same change as two large downward moves that make the baseline diff read
as progress overall.

Two things keep this from being worse, and both are worth stating. The file later shrank
below its old held size, so the raise did not become a permanent floor. And the rule's own
note says "may only go down", which means the bump contradicts the tool's documented
contract; the checker accepted it only because it reads the baseline file and has no way
to know the edit's direction.

The upward lesson for the technique's own tooling: **a ratchet checker can see the
baseline file's diff**, so it can refuse an upward entry in the same change that touches
the file it holds, and require that raise to land alone.
