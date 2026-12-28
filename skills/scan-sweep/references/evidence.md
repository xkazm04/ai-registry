# The evidence ladder - how a finding earns its route

Read before you write `unmeasurable`, or when a fix changes a contract or a
policy (`SKILL.md` §4.11, §5): what each rung is, when it is reachable, what the
verdict is read from, and what the figure looks like per lens.

## The rungs

Take the highest reachable rung. The Method line says which one and why the
one above was out of reach. A rung skipped without a reason is a finding
routed on a story.

| Rung | What A and B are | Verdict read from | Reachable when |
| --- | --- | --- | --- |
| `gate` | the tree as it is (A) vs with the change (B), under a test or repo gate | red-then-green on a test that pins the claim; or the gate's exit code on both sides | a test exists or can be written at S; the repo has a gate that can see the surface; the tree takes a commit |
| `probe` | the same small sample on both sides - three call sites, one timed path, one reproduced flow, one store copy | the same figure taken twice on the same sample | the claim has a figure and the sample is real; no test can pin it cheaply |
| `experiment` | the same inputs run twice through a harness that ships nothing - a script over a copy, a replayed session, a hook dry-run against recorded actions | the harness's output, counted with its predicate | the effect is observable without shipping: prompts, thresholds, routing, gates, hooks |
| `simulation` | three concrete cases from THIS tree or its history - a real incident, a real PR, a real failing run - walked under A and B, one paragraph each | your own reasoning, labelled as such, with what would falsify each prediction | nothing above is reachable in the round: no instrument, a foreign tree, or the cost exceeds the round |

A simulation with three cases from the real tree beats a probe against a toy.
A simulation with invented cases is an opinion and routes as `unmeasurable`.

**Build the instrument when it is S.** When the only thing between a claim and
its `gate` or `probe` figure is an S-sized instrument - a test file, a fixture,
a counter, a timing wrapper, a script that enumerates the population - build it
first, then measure. It stays uncommitted until its item is ranked (§4.4). A
missing test is a finding of its own, and it turns a human decision into a
machine one. Ask whether a claim is untestable or only un-instrumented: the
first is a judgement, the second is work not done yet.

**Where the seed goes.**

- A parity finding whose two implementations agree today has no red on this
  tree. The question is whether both doors reach the SHARED rule: seed the
  shared implementation, never the call site, and watch the test on the second
  door go red.
- A pin on an unwritten assumption (a graph depth, a detector's blind spot) may
  change no source at all. Before / After is `unpinned` / `pinned`, and the seed
  proves it. Use a seed that is one ordinary line someone could plausibly write.
- A gate script with no override for its input: seed the real input, run
  `git show HEAD:<script>` from a scratch path for the Before, the edited script
  for the After, then restore.

**Re-measure at build.** The probe routes the item; the gate on the real
change lands it. §7.1 requires the After to be taken again on the actual
diff. An After that comes back `not-better` is a demotion and a false
positive for the snapshot's `fp`.

## What the figure is, per strategy

### `--stabilize`

| Lens family | Before / After figure | Usual rung |
| --- | --- | --- |
| bounty-hunter, error-handler, parity-auditor | the reproduced failure and its absence; the count of implementations of one rule that agree | `gate` (a red-then-green test) |
| code-optimizer | renders, queries, allocations, ms on one timed path | `probe` |
| ux-reviewer, visual-craft, state-coverage | states reachable vs states handled; the reproduced broken state | `gate` (a state test) or `probe` (a reproduced flow) |
| copy-auditor | strings asserting a behaviour the code no longer has, counted | `probe` |
| accessibility-checker | violations counted by the checker the repo already runs, or by axe over one page | `gate` |
| test-strategist | the population a hand-list omits vs the population the type enumerates | `gate` (seed a violation, watch it go red) |
| security-auditor, observability-auditor | a check present on N of M doors; an error swallowed on N paths | `gate` for tighten; loosen escalates regardless |
| risk-assessor | single points of failure counted; a failover exercised on a copy | `experiment` or `simulation` |

`--develop` and `--optimize` have their own figure tables, in `develop.md` and `optimize.md`.

## The contract checklist

An in-tree contract change - schema, IPC or public API, generated binding,
persisted format - is auto-accepted only when every letter holds. The card
names the first letter that fails.

- **(a) consumers enumerated by instrument** - grep for the shared symbol,
  the generated client's call sites, the migration's readers; the list is in
  the evidence; every one is updated in the same commit.
- **(b) generated artefacts regenerated** by the repo's own step, committed
  beside the change, never hand-edited.
- **(c) a contract test pins the new shape AND forbids the old** (§7.5) -
  seed the old shape and watch it go red.
- **(d) the gate is green**, asserted by exit code (§7.2).

A contract another repository consumes fails (a) by construction and is veto
2. A persisted-format change with existing data and no migration is
`irreversible`, not `contract`.

## Policy: tighten vs loosen

| Change | Escalation | Why |
| --- | --- | --- |
| adds an auth check, narrows a permission, adds an audit row, redacts a field from a log | `policy-tighten` - builds with a test | a reviewer would only ever say yes; the test is the review |
| removes or weakens a check, widens access, logs, stores or sends more, changes what is paid for | `policy-loosen` (or `irreversible` for spend) - human | the decision belongs to the owner of the data or the bill |
| swaps one check for an equivalent one | `policy-tighten` when the test proves equivalence on the same inputs; `policy-loosen` otherwise | equivalence is a claim; measure it |

## The self-correction

The snapshot carries `fp=<n>`. `scripts/coverage.mjs --next` sums it over the
repo's last five rounds and prints `strict:` at three or more without three
clean rounds since. Under strict, Lane A requires Method `gate`, every slice
reads one level lower, and a `probe` item is handed off with its figures.
