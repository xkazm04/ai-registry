# `--optimize`: deep hardening, every claim with a count

Read when the run is `--optimize`. It changes the lens order and the figure each lens owes. Everything
else is SKILL.md's.

**Deep tier:** stabilize's thirteen, plus tech-debt-tracker, dependency-auditor, devops-optimizer,
documentation-auditor, mobile-specialist. About 70% of the budget goes to hardening, debt and coverage.

**Every hardening claim has a count.** "Cleaner", "safer" or "more maintainable" with no figure is
`not-better` (pure churn), never `unmeasurable`. The counts that come back at zero are useful: they
take minutes and keep plausible non-findings off the operator's deck.

| Lens | The measurable | Not-better when |
| --- | --- | --- |
| tech-debt-tracker | duplicated sites, workaround count, lines behind an abstraction vs at its call sites | the count is the same on both sides |
| dependency-auditor | the audit line, the version delta, the gate green after the bump | the bump changes nothing the repo reaches |
| devops-optimizer | pipeline duration, step count, cache hits, a flaky job's failure rate over the last N runs | no run history exists and none can be taken |
| documentation-auditor | a rule the doc states, checked against the code it describes | the doc and the code already agree |
| mobile-specialist | a reproduced viewport at a named width; touch targets under the threshold, counted | the surface has no mobile route |
| observability-auditor | errors swallowed on N of M paths; audit rows written on N of M mutations | the record already exists elsewhere |

Logging MORE of a failure is `policy-tighten` and builds with a test. Logging, storing or sending more
user data is `policy-loosen` and goes to a human.

**Two arms must differ in one thing only.** Before timing a build, a profile or a config change, check
that no user-level or machine-level config already sets the value under test: identical figures on both
arms usually mean the change never took effect.

**A repo that emits code** (templates, generated CI, scaffolds): its own green build says nothing about
the artefact, which runs in someone else's environment. Ask what was generated and what it would do there.
