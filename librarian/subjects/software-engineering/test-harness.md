---
subject: test-harness
domain: software-engineering
last_touched: 2026-12-12
dry_streak: 0
---

# test-harness

First touch: [[2026-09-01-openwiki-v050]] — the OpenWiki v0.5.0 delta re-scan.
Class: EXTENDS.

## State

10 -> 11 techniques, 4 -> 5 applications. One golden-path amendment, additive,
no paragraph rewritten.

The subject was thorough on everything about the **tests** — partitioning,
fidelity rungs, fixture economics, isolation, flake lifecycle, long-lane
certification — and owned nothing about the **population a harness report is
defined over**, even though its own opening sentence names that concern
("the harness decides which facts get checked"). That is the missing-stage
shape: a decision left to a tool default, or to a hand-written list, because no
technique sits where it is made.

## The finding, and where it attached

The lane-health section opened with an enumeration — *"Two failure modes destroy
a harness's authority, and both are silent"* — and both named are failures of
the tests: a lane that has never been green, and a flaky test deleted instead of
quarantined. The third is a failure of the **denominator**, and it hides better
than either, because nothing is red, nothing is flaky, and the arithmetic is
correct. A coverage gate scoped to the directories the suite already covers
reports honestly on those and says nothing at all about the rest of the tree.

`gate-scope-is-not-report-scope` is the technique. Its own contribution beyond
the source is the **duality**: scoping the gate is *right* — a threshold over a
large untested surface is red from day one and gets deleted — and the mistake is
letting one include list serve both consumers. The gate's scope may be
hand-maintained; the report's must be derived from the tree, because its whole
function is to show what nobody has thought about yet.

## Boundary recorded

`docs-sync/checked-vs-skipped-denominators` is the nearest prior art in the
corpus and is a **different failure**, stated on both sides rather than linked.
That technique fixes arithmetic over a work set the report set out to evaluate —
checked, failed, skipped — where the enumeration is right and the summing is
wrong. Here the summing is fine and the **enumeration** is the defect: the file
was never in the set at all, so it is not skipped, and no third state recovers
it.

## Measured (2026-09-01)

Two Node trees, full suites, both arms:

| | arm A (shipped scoped include) | arm B (whole tree) | `src/` files |
| --- | --- | --- | --- |
| codebase 1 | 5 files, 95.74% lines | 1,171 files, 4.32% | 1,156 |
| codebase 2 | 175 files, 58.54% | 1,529 files, 68.98% | 1,529 |

The second is the instructive arm and it cuts against the obvious reading: 68.98%
means the suite is genuinely broad and the scoped report was *understating* the
project. What the scope hid is a population — 490 files at 0%, none previously
visible. Both shipped; neither gate weakened.

## 2026-11-06 - shift-rust ([[2026-11-06-rust-craft]])

`a-test-helper-is-a-fork-of-the-driver` is new, top of the attention list. A sibling landed `proved-off-the-path` minutes before this write, and the two were separated by a test: there the walk finds no call, here it finds one and the setup differs. Scored with +1 risk for the overlap. The fork was measured on own schema; the remedy is one tree's unlanded plan, unmeasured. Seam: a fixture on the shipped chain whose project comment already names the gap, read only.

## Open leads (banked, with return conditions)

- **Fail closed on the adversarial race, absorb the platform's benign drift.**
  One fingerprinter in the source rejects a TOCTOU symlink swap and tolerates a
  platform's inconsistent file-identity reporting. `platform-quirk-absorption`
  owns absorption for pre-execution harness failures; this is the same decision
  made inside production code, and the discriminator between absorbing and
  failing closed is written nowhere. Home contested with
  `readiness-passports/fingerprint-provenance`, which is why it is banked.
  **Return on a second sighting in a different bundle.**

## Honest limits (2026-09-01)

- The whole-tree number is a **report, not a gate**. Nothing fails when it
  drops, and a reader watching only CI status will not see it move. Promoting it
  to a threshold needs a second floor neither codebase has adopted, and that is
  deliberately the wrong first step — the number exists to be looked at before
  anyone knows what floor is honest.
- The exclusion-carries-an-obligation half of the technique is argued from the
  source's practice and from two trees' comments, and is **not measured**.
  Nobody has counted how fast a hand-maintained include list falls behind its
  tree. Return condition: a project where the list has been in place long enough
  for the drift to be a number.

## 2026-09-02 - intake [[2026-09-02-sentry-self-hosted]]

Class: EXTENDS. `flake-lifecycle` § Detected gained "Same code means same inputs" - a suite
whose inputs float by design measures the world; its scheduled transitions go to a currency
ledger, never the flake register. **Unapplied**: no fleet project has such a lane; both
scheduled Rust lanes pin the toolchain and say why in a comment that is the amendment's own
discriminator ("a certification judged by a floating toolchain would attribute a compiler's
change to the product"). Return when a project tracks a moving upstream by design. No
application written - no arms.


## 2026-09-02 — intake, [[2026-09-02-monai]] (second run on this subject today; the sibling's diff was in `flake-lifecycle`, this one is in `platform-quirk-absorption` — no shared file, no lock needed)

**Amended** `platform-quirk-absorption` with the quirk that survives main: a numerics
mode with an override outside the code (an accelerator's reduced-precision default, a
container image's environment layer, a runtime default that flipped between versions).
The flag is not the mode — env and driver override it at load — so the runner probes the
*effective* mode by computing a small fixed operation in the reduced and the reference
type, publishes the deviation as the tolerance every numeric assertion reads, and prints
it in the run header. The boundary test gained its refinement: pre-main quirks are the
runner's if they would bite zero tests; post-main quirks are the runner's if no test
caused them and every test of their kind pays them. Source: a framework's test helper
that does exactly this (a 1024-square product in double versus single, threshold 0.001,
"~2 digits less precision, ~8x faster"), beside a doc listing three override layers for
one precision flag. Corroboration: the corpus's own `gate-sees-target` and
`probe-the-grant-not-the-config` (same doctrine, permission domain); zero fetches.

**Applied** at mode `simulation`, verdict **`not-better`**, over three real tolerance
sites in two connected native-code services (billionth assertions on a trend fit, a
two-tenths assertion on a decay, an epsilon-padded ratio guard): the substrate has no
mode — general-purpose double, no accelerator, no contraction flag — so the probe
publishes a constant. The condition is written as the amendment's closing paragraph.
Falsifier: a lane moved to an accelerator or a fast-math build profile.

### 2026-09-03 - `/intake`, from a vendor's official MCP server monorepo

Gained `recorded-interaction-fixtures`. Source: [[2026-09-03-microsoft-mcp]].

A hole rather than a seam, and established by a counted grep rather than a guess: zero
files anywhere under `knowledge/` mention a test proxy, record/playback, cassettes or
sanitizers-at-rest, against a subject already holding eleven techniques. The corpus could
price a database fixture and could not price a recorded API.

Three things make it a technique rather than plumbing. The seam belongs in the
*production* transport factory, below every client library's retry and serialization
layers - which inverts the usual contract so that correct dependency injection becomes
the precondition for recordability, a code-review-visible property. The sanitizer and the
matcher are a fidelity dial whose halves pull opposite ways: every sanitizer weakens the
recording to protect a secret, every matcher relaxation weakens the assertion to buy
stability, and a suite's real strength is the intersection of what was not sanitized with
what is still matched. And the freshness debt is this subject's own vicious-green failure
in a form `fixture-economics` does not cover - that technique requires a template to name
its rebuild, and a recording names only where it is stored, never the service version it
captured, so playback certifies yesterday's service indefinitely with a green board.

Placed beside `fixture-economics` in the golden path's own staleness paragraph, since it
is the one fixture class whose rebuild is not a script this repository can run.

**Contended.** A sibling `/intake` run held this subject and had already declared two
techniques in the golden path. The edit was made under the `content` lock with the file
re-read inside it, and only this run's line appended - the append that would otherwise
have deleted two of theirs.

## 2026-09-03 — `/intake` over a doctrine corpus ([[2026-09-03-rusttraining]])

+2 techniques, +2 amendments.

- **`dynamic-verifier-classes`** — verifiers partition by *how they observe*, not
  by what they claim to find. One family re-executes the program's own semantic
  representation and stops dead where the program leaves it (foreign code,
  syscalls, device I/O); the other observes emitted machine code and knows none of
  the source language's rules. The boundary that defeats the first is where the
  second's findings concentrate, so a project running only one is unverified
  exactly at its foreign-code seam.
- **`verification-inherits-driver-reach`** — a dynamic verifier is a lens on an
  execution, not a property of a program. Two numbers must travel together or
  either overstates. This is `test-input-generation.md:52-63`'s rule for
  *generators*, applied where the driver is a hand-written suite.

Both landed here rather than in a new runtime-verification subject, argued: the
golden path already draws the boundary ("the harness builds the machines;
quality-gates decides which doors they guard"), and the verifier-family claim is
the fidelity ladder's proxy argument applied to the *observer* instead of the
subject. Recorded as a lead if the lane outgrows the harness.

Amendments: `isolation-lanes` (instruments that rewrite the artifact contend for
the same rewrite; the composed failure reads as a product defect) and
`gate-scope-is-not-report-scope` (it owned the *denominator* half of coverage
honesty and lacked the *criterion* half; the mandatory inversion is that gating on
the strictest criterion measures compiler-synthesized decisions the source never
wrote).
## 2026-09-03 - `/intake` kube-rs (run `intake-kube-0903`, intake 2.3.1, Opus workers)

Application `rust--suite-partitioning` against a control-plane client library@1.89: unit / integration-behind-a-feature / e2e-behind-a-live-cluster, the ladder in its contributing guide (heading at line 86, MUST rules 98-103, least-powerful rule 105). The same ladder became the practice `least-powerful-test-first`.

## 2026-09-03 - intake `intake-chatterino2` (2.3.2)

New technique `approval-snapshots-with-guarded-update` (expected files re-approved only
behind an explicit switch that a CI job asserts off; the authoring-time counterpart of
`oracle-frozen-during-repair` in quality-gates). Applied as an experiment on a fleet
project with snapshot tests and no gate: 17 of 17 snapshot commits also changed source,
verdict unmeasurable with the instrument named (a pre-commit or CI check for marker-less
re-approvals). The `cpp--` application records the source's compile-time switch and the
integrity test that asserts it off; a `node--` application carries the measurement.

## 2026-09-04 — `/intake` over an appliance firmware (jetkvm)

+1 technique, +1 application (`node`). `far-side-oracle`: when the product's
entire claim is an effect on a system it does not own — a remote-control
appliance, a provisioner, a driver presenting a virtual peripheral, a browser
automation library — `live-app-harness`'s readback loop is a tautology. It can
confirm the product *emitted* something; whether anything *arrived* is a fact that
exists only on the far side.

The source deploys a dependency-free daemon onto the controlled host, built for
that host's architecture in its own module, pushed and health-checked by the lane
itself, reporting kernel substrate (raw input events, USB enumeration, the mount
table) rather than the product's vocabulary — an oracle that speaks the product's
language agrees with its bugs. Absence skips rather than fails, because whether a
second machine exists is an environment property.

The lane is also where the resource claims live: its leak test asserts a
**derived** budget (per-rebind cost × permitted rebinds + steady-state allowance,
three named constants) rather than zero growth, which is `count-carries-predicate`
arriving through a door this subject had not used. Unapplied — no authorized
fleet tree has the seam; the one project that drives a system it does not own
already reads far-side filesystem state and skips-not-fails, and lacks only the
deployed runtime agent.

## 2026-09-06 - /intake run (praisonai)

- New technique `derived-selection-must-be-measured`. `suite-partitioning` rules
  that membership is by **location, not annotation**, and names the forgotten-tag
  failure. This is the arrangement where nobody writes a tag at all: membership
  **derived by the harness from the file's text**, then composed with filter
  expressions written elsewhere. Source instance, three defensible steps - a regex
  over the whole file assigns a provider tag to every item in it; any provider tag
  implies `network`; every pipeline expression carries `not network` - producing
  `7 collected / 7 deselected / 0 selected`, with **4 of the 7 failing when
  actually executed**.
- **The half that generalizes is the diagnostic rule**, and it is where the
  source's own audit went wrong: the audit named the visible clause, and removing
  that clause left the count at zero because a different clause did it alone. **A
  clause consistent with the observed zero is not the cause until removing it moves
  the count.** A fix built on the audit would have shipped, been reviewed, been
  merged, and changed nothing.
- Second rule, additive to the subject's existing counting discipline: **a lane
  declares a floor on what it must select**, because every common runner exits
  green when a filter matches nothing.
- No fleet seam. The fleet's projects define test lanes explicitly rather than by
  content derivation, so the population is absent rather than unmeasured - the
  application is against the source tree only.
[[2026-09-06-ace-step-1-5]] (intake, research-model release) added
`constraint-injection-for-unreachable-tiers`: override the capacity *probe*, not
the resolved tier and not the consumers, so the real adaptation logic runs against
a number it cannot distinguish from a true reading - and make the per-rung sweep a
named mode whose table is the artifact. The honest limit is stated in the
technique: an overridden probe constrains a number, not the resource, so it proves
the decision logic and nothing about genuine exhaustion. `adaptive-fidelity-tiers`
holds the runtime side of the same ladder and rejects declared capability
wholesale; this subject holds the case where injecting a false declaration is the
instrument. Contention note: `praisonai` (run 2026-09-06) landed
`derived-selection-must-be-measured` in this golden path in the same hour; both
hunks coexist and were staged separately.

### 2026-09-17 - `/harvest backlog` wave 3, one technique + one application

`unreached-decisions-pin-nothing`, from [[2026-08-31-anydoc]], [[2026-09-07-gbrain]] and [[2026-08-31-knip]]. The subject owned the population question (`out-of-graph-artifacts`) and the reach of an observing instrument (`verification-inherits-driver-reach`); what was missing is the single named decision that never ran because the test arranged its own unreachability - a poisoned dependency, a seeded cache, an older copy on the search path, an outer check ahead of the mutated input. The probe is the contribution: mutate the code the file *claims* to pin rather than the code it reaches, because a negative control chosen from the reachable side certifies the producer that answered. Measured on a real locale crossing (1 of 4 mutations caught, then 4 of 4) and shipped. **Correction to a member's claim:** the anydoc note says four instances each have a binding test passing against the wrong artifact; re-verified at its pinned commit, all four are the repository's own defences (a root-only test invocation with a comment on why, an offline install plus a cwd-shadowing warning, five agreed declaration sites, a generated version guard). The corroboration value stands; the direction does not.

### 2026-09-25 - `/intake` D4 pass on [[2026-09-16-modernweb-web]], one amendment + one application

D4 (immutable sessions inside a mutable manager) had already landed on 2026-09-17 as backlog `3-026`, inside `configuration-axes-cross-the-ladder`. The 2026-09-16 note's untriaged table had never been updated, and that stale table is what sent this pass back to the source. Re-read at `43bbf041`, the source added a boundary on the ownership paragraph: it holds only where immutability is **enforced**. Two instances. On the reader side, the source's own coverage path deep-clones because a merging library mutated nested per-session objects across watch-mode runs. On the writer side, a fleet evaluation harness declares its bundle immutable and re-gathers it in place, beside a scorecard that pins nothing. The writer-token half (compare `(run, status)` before a derived write) is `client-state/async-race-guards` and was not duplicated. Applied as an `experiment` on personas: 0 of 14 archived bundles were ever re-gathered, so the verdict is `unmeasurable` with the replay script named. Boundary with `backend-platform/data-pipeline-semantics/self-describing-data-envelopes/batch-vs-instance-copy-policy`, which owns the per-type copy table; this subject owns only what "immutable" must mean for run evidence.

## 2026-10-02 - /intake run (open Rust agent-loop crate), one technique, applied

Source: [[2026-10-02-yoagent]]. Gained `mutation-lane-with-a-triaged-baseline` (23 to 24 techniques in the golden path); one
source-tree application and one fleet application.

- No mutation technique existed; `unreached-decisions-pin-nothing` is the manual reach probe, and the new technique
  says a mutation run is that probe run by a machine. Lane shape from the source: weekly, non-blocking, scope declared,
  tool version pinned, build cost fixed before frequency, sampled baseline that names its sample, four-bin triage kept in a
  document, and a repeated shard loss read as a defect in the work (mutants that loop and allocate kill the host before
  the tool's timeout).
- **Applied (code, `better`, ab-paired).** Tracklight pricing module: 84 mutants, 7 missed; two real gaps, one under a
  test named for its rule and answered by a stored row before the rule was consulted. Two tests committed in the project
  (7a56d61, not pushed), both mutants caught, 296 tests green. Detection depends on test scope (two survivors caught only
  under workspace tests).
- Open: a second module run that finds a comparable gap would justify a scheduled lane in a fleet project.


## 2026-10-06 - [[2026-10-06-microsoft-mcp-v2]]

Upstream delta re-scan. `dotnet--recorded-interaction-fixtures` re-pinned to
`b7533190` (SDK `10.0.401`; the configurator's anchors moved; `assets.json` count 42 -> 45).
The handler and sanitizer base class are byte-identical across the window. Added to the
application: #3824 stretches the client's own timeouts in playback (HttpClient 11 min,
SDK per-try 10 min), because a timeout that fires sends a request the recording lacks.
Technique unchanged. The "two clocks" boundary (zero the recording's wait, push the
client's timeout out of reach) is banked untriaged at GAIN 1 in the source note.

## 2026-10-07 - lead ruled by cloud run 261007-9865da

- **L160 COVERED.** "A regression test for a plan-dependent ordering bug must be falsifiable
  against the fix, not against a repeated read" is already the first bullet of
  `negative-control-tests` under "A regression test's control is its own fix", including the
  no-op-repair case. The lead is the incident that bullet was written from. No edit.

2026-10-23 (intake-firetv-inbox-1023, [[2026-10-23-firetv-inbox-harvest]]): new technique assert-the-schedule-not-the-stopwatch (in-flight counts, start barriers, per-fixture clocks). Unapplied, no seam in 10 node trees. Banked: unreached-decisions-pin-nothing gains the overlay-key-that-names-nothing case (row 22). Catches: row 4 (capability-detection), row 18 (secret-scanning-architecture). Row 60 re-homed as a lead under live-system-demo-film.

2026-11-06 (shift-skillkits, [[2026-11-06-agent-skill-kits]]): new technique proved-off-the-path, net +3 at the shift's raised threshold, on a home contested with dead-code (which owns 'tests are not entries') and agent-instruction-files. The twin of a model-run procedure carries it, from two authors; the guard half links out. Census of skills/: no instance, unmeasurable. If a later reader finds the unreached-decisions sentence sufficient, fold this back into it.

## 2026-11-08 - /harvest backlog 2-022 ([[2026-09-04-agentic-testing]], /shift filler)

New technique `viable-rate-belongs-to-the-target`. One generation pipeline spanned roughly one
viable test in five to four in five across three language ecosystems, so a generator's
viable-output rate describes the generator and the target together and a pilot's figure does
not forecast another lane. The step: define viable before any run (including a negative control,
so a test that cannot fail does not count), measure each target lane separately, decide against
a threshold derived from local review cost and set before the trial, and treat any explanation
for a low lane as a hypothesis checked on the local rejects. The source's causal gloss (setup
cost) stays out: it was the relay's, not the measurement's. Blind-ab, better: two probes at real
mixed-language trees (a desktop app with a frontend, a wrapper-launched native backend and
scripted tooling; a game repository with engine C++ and script tools). Neither arm had the golden
path, which says nothing on generators. Draft arm 10 and 10 against baseline 7 and 6 on a rubric
written before the arms; a planted plan-around-the-pilot control scored 0. The baseline already
refused to transfer the rate (C1 2 and 1); the lift was the pre-set local threshold, the can-fail
predicate and not importing the cause. Weakest point: one draw per arm and a same-family judge,
and the rubric's criteria track the draft's steps, so the verdict is provisional.

## 2026-11-10 - /deepen --loop 3, round 1 (run `filler-deepen-20261110`, deepen 1.5.0, /shift filler)

Dispatched by the librarian scan (80 points, 20 consumer deviations from a 26-day-old installation signal). Local maps read first: 76 deviation verdicts, all stale against this subject's later moves, so each group was re-read against today's text and three were re-checked in the trees. Lanes: blind training-data first, counter-evidence over runner and framework docs, a published mutation-at-scale study, scheduling theory. No vendor-set fact is stated in the subject, so the volatile lane had nothing to re-source.

- **Absolute refuted (technique + golden path):** "every runner in common use exits successfully when a filter matches nothing". Several mainstream runners refuse a whole invocation that selected nothing (a dedicated exit status, a fail-when-none-found default). The rule (declare a floor) stands and is better motivated: the refusal is whole-invocation only, so a lane at zero inside a larger run, or a pipeline that whitelists the no-tests status, still goes green.
- **Rule conditioned (`gate-scope-is-not-report-scope`):** "enumerate it from that source and assert the count" admitted a literal length pin on the hand list as compliant; a fleet guard does exactly that under a comment claiming it catches additions elsewhere. Now: compare the derived set with the list; a literal count is not that comparison. Blind and deviation lanes converged.
- **Needs-scope amendments:** `mutation-lane-with-a-triaged-baseline` gains the per-change advisory half (diff-scoped mutation surfaced in review, never a block; it does not replace the scheduled baseline). `history-driven-partitioning`'s "within a few percent of optimal" holds with many tests per worker, loosening toward a third over optimal with a handful.
- **Cross-link:** `fixture-economics` now says rollback-per-test is a build-once option of its own, priced by `data-access/repo-testing`, not the shared-fixture disease. Golden path's technique list names the in-test population defect so a reader routed by the golden path finds it (13 of 76 deviations).
- **Confirmed untouched:** retry-records-first-failure as flake measurement; never split by count (already predicated); build once and copy. Declined: the "thousand times the price" figure (rhetoric under a rule that holds without it); a randomized-order technique (owned remedy is per-test isolation).
- **Deviation groups (11):** all owned; population-over-hand-list 13, unreached decisions 22, two hand-written copies across a wire 14, structural pins 7, fixture order and data 6, rebuild per test 5, always-healthy fakes 5, stopwatch 3, zero-selected green 3, unowned skip 1, lease scope 1. One live project defect noted for the map: an "every machine" test in one tree walks 7 of 8 machine definitions today.
- **Applied:** simulation for the conditioned rule over three fleet sites, better (2 distinguished, 1 neutral). The diff-scoped mutation half is `unapplied`; return: a fleet project schedules the mutation lane and opens changes against mutated modules.
- **Cross-subject proposal (data-access/repo-testing):** "deferred constraints never fire" under rollback-per-test needs a scope; a mature framework binding checks deferrable constraints at the end of each test. Not edited here (not this run's subject).
- **Banked:** change-derived test selection with a full-run safety net (return: a fleet commit lane over budget and a proposal to run only affected tests).
- **Saturation:** not dry (one absolute refuted, one rule conditioned, two scoped). dry_streak 0.
- **Impact:** map regeneration and project map commits not run from this filler seat; owed to the supervisor.

### Round 2 (probe round, same run)

Training-data-first probes over ten claims round 1 did not touch; web only where the probe doubted. **Not dry.** `dynamic-verifier-classes` (and its golden-path echo) said the machine-code verifier family "crosses every boundary": true of a simulator, not of compiler-inserted checks, which see only what was rebuilt under them, and whose initialisation and race checkers report falsely on uninstrumented objects (checker docs opened). Now "crosses every boundary it is shown", and the cheap variant on the routine lane certifies the foreign side only where the lane rebuilt it, naming what it did not. Applied: `unapplied` (no fleet lane runs either verifier family; a bounded search found none). Confirmed by probe: seven claims, two via sibling techniques. Banked: the interpreting verifier's slowdown figure (the paper's PDF refused; return when readable or measured on a fleet suite). dry_streak stays 0.

### Round 3 (final probe round, same run)

**Not dry.** `platform-quirk-absorption`: "pure double-precision arithmetic gives the same digits on every machine" holds only inside the exactly rounded operations in a fixed order; a platform math library's transcendentals are not correctly rounded and an optimized linear-algebra library picks kernel per processor and summation order per thread count (library manuals opened). `verification-inherits-driver-reach`: an exhaustive checker's bound includes its own preemption cap and the orderings its model covers (checker docs). `far-side-oracle`: the skip-on-absence is right everywhere except the lane scheduled on the hardware, which declares the requirement mandatory with a floor (corpus-internal contradiction with `failure-not-empty-success`). Applied: two `unapplied` rows (no fleet lane on either seam; the rust platform-quirk application's `not-better` premise should be re-read for math-library and linear-algebra calls when its tree is reachable). Declined: "an accelerator driver" enabling reduced precision is a framework setting, rule unchanged. dry_streak stays 0 (three non-dry rounds). Loop ended at its cap of 3, not at saturation.

## 2026-11-11 - /harvest backlog 8-025 ([[2026-08-31-claude-of-tanks-geometry-gate]], /shift filler)

New technique `capture-contract`, better, blind-ab, plus a paragraph after the live-app
rung and an index bullet: when a gate or critic sees the product only through captures,
the product owes the capture a declared contract (a readiness signal it sets per view,
declared views all captured, no clock, randomness, input or live data in capture mode,
zero console errors), and a breach fails the build.

Probe from a fleet game-tooling app's real generated visual gate (click a module, wait
800 ms, screenshot, pixel diff against a baseline, console errors recorded but only error
boundaries, blank screens and page errors fail). Arm A nearest technique plus draft, arm B
nearest technique alone, 3 runs each, no tools, target and floor written first, one blind
judge per probe with a planted reference and bad answer. Target (A minus B over readiness,
determinism, console errors and full view coverage, of 18) >= 3: A 18, B 15, met exactly,
and the whole margin is the console-error clause (A 3, B 0): both arms already replace the
fixed wait with a product-set signal, demand a deterministic capture mode and fail the
unreachable view. Floor (an alert snapshot of a live status page must not be frozen):
6 of 6 in both arms. Controls held. Weakest point: the margin sits on one clause and equals
the target. Not applied: the fleet gate was not changed (build width 0). Return: that gate
making console errors fatal, or a second visual gate in the fleet.

## 2026-12-08 - `/shift` cluster tests-that-catch-bugs

Held: `fault-kinds-earn-their-place`, from [[2026-12-08-cargo-mutants]], at 2/0/2. The convergence point was struck, reasons and
return condition in the source note. The draft is summarised there.

Two small edits. `mutation-lane-with-a-triaged-baseline` counts a hang as detected, while a game-production technique
leaves hangs out of its score. They answer different questions (would the suite notice, against what can one comparison
see), and each now says so in prose. The yoagent application names the sharding flag its spread depends on. Its
`verified_on` did not move, because only the workflow was re-read.

## 2026-12-12 - `/harvest backlog` 9-077 ([[2026-08-31-omniroute]] untriaged row 2)

New technique `the-off-state-is-pinned-twice`. Measured by experiment on three real refusal tests in
this registry's own scripts (build-fleet-map, fleet-use-when, converge). Each suite was cut into
declared-outcome-only, untouched-only and both, then run against two seeded regressions:
mutate-then-refuse, and a silent exit 0. All nine versions were green on unmutated code. Declared-only
caught 3 of 6 (only the silent ones), untouched-only caught 3 of 6 (only mutate-then-refuse), and both
caught 6 of 6. The default-off half rests on those same three incidents, which reached a mutating
default through an unrecognised argument. One repair made the mode explicit; the two generators kept
write-by-default and now refuse unknown arguments. The technique names both repairs.
