---
layer: application
type: application
subject: quality-gates
technique: gate-liveness
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# A gate that cannot pass by stopping: found against completed, the trailer as the census

third-life, a desktop game-making tool, gates every landing through `tl check`, a
Node gate engine under `devx/lib/gate/` that runs shell selftests, Node test runs and
engine checks as steps. Anchors were resolved on 2026-11-30 at HEAD `e80533f4`. The
Node major is witnessed by `foreman/package.json:7` ">=24".

## The incident the rule was written against

The project's gate-honesty page opens with the false green this technique exists to
refuse, told as the repository's own fault: a landing reported green on 214 of 373
tests because a disk-space watcher killed the test run and the script counted what had
passed (`docs/GATE-HONESTY.md:5` "a watcher stopped the test run when the disk fell under a floor").
Every test that ran had passed. The run was not a pass, and nothing in the old step
contract could say so: a count of passed tests has no denominator.

## Conforms: three outcomes, and a count that must equal its own census

The step contract adds the denominator. A counted step reports **found** (the units its
run discovered) and **completed** (the units carried to a verdict), and the engine fails
the step on found zero or on any gap between them, whatever the step's own `ok` claims
(`devx/lib/gate/engine.mjs:7` "the engine FAILS the step on found == 0 or completed != found, whatever `ok` says.").
The rule is enforced in one place, `countProblem` (`devx/lib/gate/counts.mjs:58` "found 0 units: nothing was checked"),
so no step can opt out by forgetting to check its own numbers.

Could-not-run is a separate exit, not folded into pass: a missing engine binary, missing
dependencies, a busy machine or an external kill sets `notRun`, and the gate exits 2 when
nothing failed and something could not run
(`docs/GATE-HONESTY.md:20` "The gate exits **2** when nothing failed and something could not run").
The engine's verdict line computes that routing directly
(`devx/lib/gate/engine.mjs:102` "exit: failed ? 1 : notRun.length ? 2 : 0").
That green authorizes a landing, so by the technique's discriminator could-not-run belongs
on the fail side of pass, and it is.

The disk floor that caused the incident was demoted from an actor to a reporter: it
prints a warning and never kills or skips (`docs/GATE-HONESTY.md:29` "The disk floor **says, never stops**").
The instrument that produced the false green no longer has the power to produce one.

## Upward lesson: the denominator comes from the thing that ran, not from the reader

A found/completed pair is only as honest as the source of *found*. If the gate derives
found by counting the case lines it saw, a run killed halfway reports found 40, completed
40, and passes the equality check it was built to enforce. The project takes found from
the script's own **trailer**, a last line the script prints as its very last act, naming
how many cases it ran (`devx/lib/gate/counts.mjs:43` "found = N + M from the trailer (what the script itself ran); completed = the case lines we saw.").
When the trailer is absent, the run was cut short, and the counter manufactures the gap
on purpose: found is what was seen plus one unknown, so completed is always below found
and the step fails (`devx/lib/gate/counts.mjs:49` "found: passed + failed + 1").

The consequence worth carrying upward: **exit status zero without the trailer is still
cut short.** The shared script runner passes a step only when the exit is zero, the
trailer is present, nothing cut it and no case failed
(`devx/lib/gate/godot-step.mjs:21` "r.code === 0 && c.trailer && !cut && c.failed === 0"),
and otherwise names the cause in the detail
(`devx/lib/gate/godot-step.mjs:24` "stopped before its trailer line").
The Node test runner gets the same treatment from its summary block: a run that never
printed its totals is reported as no summary and counts zero found
(`devx/lib/gate/counts.mjs:14` "summary:false means the run never printed its totals: it was stopped before the end.").

The general form for the technique: a liveness census must be **written by the checked
process at its end**, and its absence is a finding. A census computed by the reader from
whatever output arrived inherits every truncation it is supposed to detect.

## Where it is narrower than the standard

The trailer convention binds the scripts that follow it. A new shell selftest that prints
case lines but no trailer is failed, which is the safe direction. What is not asserted is
that the trailer is printed at the script's end: the pattern is matched anywhere in the
output, and the trailer's own numbers are the script's word about how many cases it meant
to run. A script whose cases are skipped by a branch that never increments its counters
reports a smaller N, and only the count-drop comparison against the last green run
(`devx/lib/gate/drops.mjs:36` "fewer units than before") stands between that and a pass. "The very last act" is a convention every script keeps
by hand, the kind of unasserted structural premise the technique's derived-scope section
asks to have checked in the same run.
