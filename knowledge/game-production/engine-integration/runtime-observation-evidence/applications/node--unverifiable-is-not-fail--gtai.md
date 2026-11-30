---
layer: application
type: application
subject: runtime-observation-evidence
technique: unverifiable-is-not-fail
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# Three outcomes on the tool shelf, and a pass for a budget nobody judged

gtai is a top-down open-city action game on a deterministic native city simulation. Its
evidence and gate tooling is Node. Read at gtai `d8628cc7f` on 2026-11-30, and every
anchor below was re-opened at that commit. The Node major is witnessed by
`README.md:95` "Node 24 and Python with" and by the CI workflow's `setup-node` pin.

The tree states the technique's vocabulary as house law. The gate implements it for
missing and foreign results. Then a written policy turns one class of unobserved budget
into a recorded PASS. That last part is the deviation.

## Conforms: the vocabulary and the gate's ordering

The tool shelf's preface states the rule and gives it an exit code:
`tools/README.md:4` "Every evidence tool here reports three outcomes, not two"
`tools/README.md:5` "Unverifiable means it ran but could not observe the thing, and it is never a pass."
`tools/README.md:8` "(nothing launched), `3` unverifiable."

The gate that reads the evidence files keeps unverifiable separate from fail and ranks it
above pass:
`tools/gate/run.mjs:62` "no result was written"
`tools/gate/run.mjs:63` "the result is for"
`tools/gate/run.mjs:68` "outcomes.includes('unverifiable') || !outcomes.length ? 'unverifiable' : 'pass'"
The `!outcomes.length` clause turns a gate that judged no kinds into unverifiable rather
than pass. That is the empty-scope rule built into the same line.

## Deviation: a contended budget is recorded as PASS

Two scenarios carry wall-clock budgets, and about fifteen lanes share one machine. When
the budget is missed while other runs are active, the runner logs the miss as contended
and retries the scenario alone once the machine is quiet. If the machine never quiets,
the runner's own header says the result is neither:
`tools/tests/run_scenarios.mjs:14` "that never quiets leaves the summary saying CONTENDED (neither PASS nor FAIL, exit unchanged)."
The wire contract has no third value, though:
`docs/data-contracts.md:28` "`status` (`pass`/`fail`)"
The success flag ignores the contended state, and the contended scenarios are counted as
passed:
`tools/tests/run_scenarios.mjs:109` "failed === 0 && settled.state !== 'failed'"
`tools/tests/run_scenarios.mjs:107` "const counts = { passed: first.ran - failed, failed, skipped: 0 };"
The gate reads only the status:
`tools/gate/run.mjs:64` "if (env.status !== 'pass')"
and the recorded gate result for a full run, whose outcome is pass, says PASS over a budget
it never judged:
`evidence/gate.json:8` "PASS scenario-tests: scenario-tests: 55 ran, CONTENDED: city_chase.nav_max_us 4946 > 2000 (10 other runs); budget not judged, the machine never went quiet in 5 min"

This is policy, not an accident. The agent instructions say it:
`AGENTS.md:60` "`CONTENDED: <metric> ...` and passes, then those scenarios are re-run alone once the machine is quiet"
`AGENTS.md:62` "summary saying CONTENDED."
Against the law that unmeasured is not a pass, a budget that was not judged is unverifiable
for that kind, and the whole gate should be unverifiable, not pass. The information
survives only as prose in a summary and as a metric the gate does not read
(`tools/tests/run_scenarios.mjs:119` "scenarioContended"). A dashboard counting PASS
lines counts this one. The fix is small: carry `contended` into the envelope as a third
status, or map it to the gate's existing unverifiable branch.

## Deviation: deferred and skipped share one value

The shelf defines unverifiable as ran-and-could-not-observe, which is the technique's
*deferred*. The gate uses the same word for a kind that never ran
(`tools/gate/run.mjs:62` "no result was written"). It also uses it for a record from another
commit, which is *stale*. A broken judge, a kind skipped on purpose and an out-of-date
file all print as one word with one exit code. The reason string tells them apart, so a
human reading the lines can separate them. A count cannot.

## Deviation: a missing engine reads as a failure

When the evidence writer cannot find the engine binary, the tests were never attempted,
yet the kind is written as a fail:
`tools/evidence/run.mjs:126` "unit = { ok: false, summary: `unit-tests: Godot not found"
`tools/evidence/run.mjs:145` "const missing = (k) => ({ ok: false"
That is the failure-shaped infrastructure the golden path warns about. With the two-value
envelope, fail is the conservative carrier. A third status would let it say *skipped:
no runtime*.
