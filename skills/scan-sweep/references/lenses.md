# Scan lenses — reference for /scan-sweep

One section per lens. **`Match`** decides the matched tier: test the pattern against the context's name,
description, keywords, tech stack, API surface and file paths, when no `--lenses` was passed.

**`Category`** is the finding's default `category`: technical = the codebase's own quality, product = what users get. You
may move a `technical` lens's finding to `product`, never the reverse: a product lens's finding is `product` even when it is
a crash. The category picks the autonomy start, so a relabel would skip the human gate. `scripts/filing.mjs` and
`scripts/rank.mjs` clamp such a card and report it.

## code-optimizer — Code Optimizer ⚡

Group: technical
Category: technical
Match: `/performance|render|bundle|query|slow|cache|optim/i`

Work done more often, or on more data, than the result needs: a query per row, a list that loads everything to show ten, a render that fires on unrelated state, one value computed on both sides of a call. Name the path, how often it runs, and the count or time today. Speed without a measured path is not a finding.

## security-auditor — Security Auditor 🔒

Group: technical
Category: technical
Match: `/auth|login|token|secret|password|credential|session|encrypt|permission/i`

For every entry point in the context, say who may call it and where that is checked. The finding is the one door of N without the check: a route, a verb, a background job, an export. Then follow untrusted input to where it is executed, rendered, stored or logged, and follow each secret to every place it is printed.

## architecture-analyst — Architecture Analyst 🏗️

Group: technical
Category: technical
Match: `/architect|module|component|layer|service|pattern|coupling|abstract/i`

Which ordinary change to this context costs the most files, and why? Look for a rule that lives in several modules, a layer that reaches around another, a module almost every change must edit. Count the sites.

## test-strategist — Test Strategist 🧪

Group: technical
Category: technical
Match: `/test|spec|coverage|mock|assert|e2e|integration|unit/i`

What could break here with every test still green? Compare the list a test enumerates by hand with what the code defines (routes, enum members, handlers). Look for tests that assert a mock, a constant or their own fixture, and for the branch nobody seeds.

## dependency-auditor — Dependency Auditor 📦

Group: technical
Category: technical
Match: `/package|dependency|import|library|version|npm|cargo/i`

What the context imports: a package nothing reaches, two packages for one job, a version with a known advisory on a path this code runs, a lockfile that disagrees with its manifest.

## ux-reviewer — UX Reviewer 🎨

Group: user
Category: product
Match: `/ui|ux|component|page|view|form|modal|button|layout|style/i`

Walk each flow the context serves, as the person using it. Count steps, dead ends, actions with no feedback, input lost on an error or a back step, and destructive actions with no way back.

## accessibility-checker — Accessibility Checker ♿

Group: user
Category: technical
Match: `/a11y|accessibility|aria|wcag|screen.?reader|keyboard|contrast/i`

Can each control be reached, named and operated without a pointer, and does focus land somewhere sensible when a dialog opens, closes or fails? Take the count from the repo's own checker, or axe over one page. A label that exists and says the wrong thing is only found by reading.

## mobile-specialist — Mobile Specialist 📱

Group: user
Category: technical
Match: `/mobile|responsive|viewport|touch|swipe|tablet/i`

Each surface at a narrow width and under touch: what overflows, what needs hover, what is too small to hit, what the on-screen keyboard covers. Name the width.

## error-handler — Error Handler 🚨

Group: user
Category: technical
Match: `/error|exception|catch|boundary|fallback|retry|toast|alert/i`

For each failure this code can meet: who is told, what is retried, and what state is left behind. The finding is a catch that swallows, a retry of something that can never succeed or is not safe to repeat, a half-written change with no undo, one error reported as another.

## onboarding-designer — Onboarding Designer 🎯

Group: user
Category: product
Match: `/onboard|wizard|setup|welcome|tutorial|getting.?started/i`

The first run with nothing set up. Which step fails, or stays silent, when a key, a permission or any data is missing, and how many steps come before the first useful result?

## feature-scout — Feature Scout 🔭

Group: business
Category: product
Match: `/feature|roadmap|missing|todo|placeholder|future/i`

What the data or the code already supports and no surface offers, and flows that stop one step short of what the user came for. Name the line of declared scope it serves.

## monetization-advisor — Monetization Advisor 💰

Group: business
Category: product
Match: `/billing|payment|subscription|plan|pricing|tier|premium/i`

Where the product charges or limits: a limit that is not enforced, a paid action that is not metered, a plan difference no user can see. A change to what is paid for is always a person's.

## analytics-planner — Analytics Planner 📊

Group: business
Category: product
Match: `/analytics|tracking|event|metric|telemetry|log/i`

Which decision about this area cannot be made today because nothing records it? Then the reverse: events nobody reads, and events whose fields do not say what happened.

## documentation-auditor — Documentation Auditor 📝

Group: business
Category: technical
Match: `/doc|readme|comment|api.?doc|jsdoc|guide/i`

Each rule, path, flag, count and example the docs state, checked against the code. A wrong sentence costs more than a missing one.

## growth-hacker — Growth Hacker 🚀

Group: business
Category: product
Match: `/share|referral|invite|social|viral|notification/i`

The moment a user has a result worth showing to someone else, and what stops them. No surface when the context has no user-visible result.

## tech-debt-tracker — Tech Debt Tracker 🏦

Group: mastermind
Category: technical
Match: `/debt|legacy|workaround|hack|deprecated|fixme|todo/i`

Workarounds whose reason has gone, two ways of doing one thing with a migration that stopped halfway, and code kept alive only by its own tests. Give the count of sites.

## innovation-catalyst — Innovation Catalyst 💡

Group: mastermind
Category: product
Match: `/ai|ml|machine.?learn|llm|agent|automat|innovat/i`

One thing here done by hand, by a fixed rule or by guesswork that the stack already in this repo could do better, with the benchmark that would show it. No benchmark, no card.

## risk-assessor — Risk Assessor ⚠️

Group: mastermind
Category: technical
Match: `/risk|single.?point|scale|failover|backup|disaster|recovery/i`

What has exactly one copy, one provider or no restore path, and what happens on the day it fails or doubles in size. Exercise the failover on a copy when there is one.

## integration-planner — Integration Planner 🔗

Group: mastermind
Category: product
Match: `/api|webhook|integration|sync|external|third.?party|oauth/i`

Each call across a boundary: what happens on a timeout, a duplicate delivery, a changed field, an expired credential. Then who consumes what this context exposes.

## devops-optimizer — DevOps Optimizer 🔧

Group: mastermind
Category: technical
Match: `/ci|cd|deploy|docker|pipeline|build|monitor|infra/i`

Minutes, flakes and manual steps between a commit and production. Read the pipeline's own run history: a step that never fails, a cache that never hits, a gate that is skipped.

## bounty-hunter — Bounty Hunter 🏴‍☠️

Group: technical
Category: technical
Match: `/exploit|vulnerab|race.?condition|edge.?case|logic.?flaw|inconsisten|data.?leak|bounty/i`

Scans for exploitable bugs, logic flaws, and edge cases that qualify for bug bounty programs — pricing anomalies, data inconsistencies, rule violations, race conditions, and UI/logic mismatches

Anchor examples:
- Pricing calculation errors
- Race conditions in state updates
- Inconsistent validation rules
- Edge cases in boundary logic
- Data leaks between user contexts

## business-strategist — Business Strategist 💼

Group: business
Category: product
Match: `/business.?value|monetiz|conversion|retention|competitor|workflow.?friction|revenue|value.?prop/i`

Finds pure business-value opportunities: monetization, conversion, user retention, missing features competitors have, pricing/packaging surfaces, and workflow friction that costs users money or time. Thinks like a product manager, not an engineer — proposes WHAT to build for value, not refactors.

Anchor examples:
- Add usage-based billing tier
- Reduce onboarding drop-off step
- Export reports customers ask for
- Surface ROI metrics on dashboard

## visual-craft — Visual Craft 🖌️

Group: user
Category: product
Match: `/ui|design|layout|component|style|token|theme|typography|spacing|css|tailwind|chrome|panel|card/i`

Judges how a surface LOOKS against the design system it belongs to — the half `ux-reviewer` does not own. Hierarchy that does not rank (two things at one weight when one is the point), spacing off the scale, an ad-hoc color/border/radius where a semantic token exists, sibling surfaces whose chrome disagrees, a control whose size or prominence misstates its consequence. The test is not "is this pretty" but "does this obey the system the rest of the product obeys, and does its emphasis match its importance" — both of which are checkable against the repo's own tokens and its neighbouring surfaces

Anchor examples:
- Ad-hoc color where a semantic token exists
- Two sibling panels with different card chrome
- A destructive action styled identically to a benign one

## state-coverage — State Coverage 🕳️

Group: user
Category: technical
Match: `/state|empty|loading|skeleton|fallback|offline|first.?run|quota|limit|degraded|error|retry/i`

Which distinct runtime states produce this one observable value? Take each thing a caller can see (a screen, a return value, a count, a status, a log line) and list the states behind it: empty, first run, loading, partial, error, unauthorized, over quota, degraded dependency, stale, never returned. Any two that a caller would act on differently and cannot tell apart are the finding. The usual failure is not a crash: it reads as though nothing is wrong. This applies to a library or a backend as much as to a screen

Anchor examples:
- An empty list that renders as a successful screen
- A load failure indistinguishable from no data
- A spinner with no timeout and no failure state
- An unreadable file reported as an absent one
- A blank credential reported as ready

## copy-auditor — Copy Auditor ✍️

Group: user
Category: product
Match: `/copy|label|message|text|wording|microcopy|tooltip|placeholder|error|notice|empty/i`

Reads the words the product says to a person, as code that ships to a human. Three defects in descending cost: copy asserting a behaviour the code no longer has — a stale capability claim is worse than silence, because a reader trusts it and acts on it; a message that MISDIRECTS, naming a cause that is not this one or prescribing a remedy that cannot help (a transient write failure reported as "not found" tells the user to stop when they should retry); and terminology that drifts between two surfaces for one concept. Treat a wrong sentence with the seriousness of a wrong branch

Anchor examples:
- UI copy describing a mechanism that was removed
- "Not found" for a write that actually failed
- Two names for one concept across sibling panels

## observability-auditor — Observability Auditor 🔭

Group: technical
Category: technical
Match: `/log|audit|trace|metric|telemetry|monitor|debug|catch|swallow|silent|record/i`

Asks the operator's question: when this goes wrong unattended, what will exist afterwards to say so? Hunts swallowed errors (an empty catch on a path whose failure changes an outcome), privileged or irreversible acts with no audit row, a failure path that returns BEFORE the record its success path writes — so the outcome most needing evidence is the one that leaves none — and counters that only reconcile when everything worked. Distinct from `analytics-planner`, which measures the product: this asks whether a FAILURE leaves a trace

Anchor examples:
- A catch that discards the only signal of a failure
- A privileged mutation with no audit row
- A failure path that skips the history write its success path makes

## parity-auditor — Parity Auditor ⚖️

Group: technical
Category: technical
Match: `/valid|gate|guard|sync|mirror|client|server|dual|sibling|normal|both|pair/i`

Hunts ONE rule with TWO implementations where only one was fixed — the class that survives every other lens, because each site reads correct in isolation and only the pair is wrong. Client validation against server; a gate against the debit it guards; a normalizer applied on every read and not on the write; two verbs of one route enforcing different contracts; a doc's stated rule against the code. The method is inverted from the other lenses: do not grep for a defect shape, grep for the SHARED SYMBOL and diff its call sites. On a codebase already swept a few times this is the highest-yield lens in the package, and the signal to stop a given grep is the SECOND clean result, not the fifth

Anchor examples:
- A normalizer on every read and none on the write
- Two verbs of one route, only one shape-checking its input
- A required argument passed at two of nine call sites

## registry-conformance — Registry Conformance 📚

Group: technical
Category: technical
Match: `/registry|golden.?path|technique|convention|standard|doctrine|ai-registry/i`

Compares the code against the organization's AI-registry knowledge (golden paths, techniques, applications) that governs this context and turns each named deviation into a backlog item carrying the technique it violates and the prescribed fix. Only meaningful when the repo declares a registry; otherwise reports nothing

Anchor examples:
- Adopt the registry's stale-response guard technique
- Replace hand-rolled retry with the governed pattern
- Record a deviation the standard names

## architecture-challenger — Architecture Challenger 🧗

Group: challenge
Category: technical
Match: none — runs only under `--challenge` (slot A), never in another strategy's package, and does not count toward the coverage denominator

Names the ONE structural move that would stop this context being the reason something else is hard, and argues it from the tree. Not a smell list and not "reduce coupling": a specific seam with its cost counted — the rule implemented twice that should be one module, the synchronous path that should be a job, the hand-maintained list that should be derived from its ground truth, the state machine hiding in booleans, the store call leaking through three layers. The card is M or L, carries a declared write set and 3-8 behaviour cases a builder writes as failing tests first. A move whose benefit cannot be written as cases is not a card yet

Anchor examples:
- Collapse two implementations of one rule into one module with a contract test
- Replace a boolean cluster with an explicit state machine and its transition table
- Derive a hand-maintained registry from the ground truth it mirrors

## ux-elevation — UX Elevation 🪜

Group: challenge
Category: product
Match: none — runs only under `--challenge` (slot B), never in another strategy's package, and does not count toward the coverage denominator

The experience LEAP, not a polish: the flow that takes five steps and should take one, the decision a user makes blind although the app already holds the data, the surface that reports a state it should let you act on, the missing mode (compare, bulk, undo, preview, resume). Judged from the user's job, then grounded in the code that would carry it — the data is already there, or the card says where it comes from. The acceptance cases are the logic under the surface (the state it enters, the action it enables, the call it makes) plus one journey where the repo can drive a browser. Both themes, all locales and the repo's design system bind the build exactly as they bind any other UI change

Anchor examples:
- Turn a read-only status panel into the place the next action is taken
- Add a compare mode over records the user today opens one at a time
- Put the evidence behind a score next to the score, where the decision is made

<!-- Lenses 1-23 were generated from personas' scan_agents.toml by
     scripts/skills/scan-agents-to-skills.mjs; that generator lives in the Personas repo and writes
     into ITS tree, never into this one, so THIS FILE IS THE SOURCE for /scan-sweep and is edited by
     hand. Adding a lens here does not reach the Personas app's own scanner — mirror it into that
     TOML if the two should agree. -->
