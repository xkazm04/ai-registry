# Boot steps, audit lenses, the journey lens, and the CP0 questions

Read this before `/ship-loop boot` or `/ship-loop audit`. When journeys are declared, the journey lens section is also used at every gate.

## Boot steps

1. Archive everything in `.claude/ship-loop/` except `config.md` to `.claude/ship-loop/archive-<slug>/`.
2. Profile the stack. If `config.md` is absent, draft it: gate commands from the repo's scripts and manifests, the default dimensions, and the conventions CLAUDE.md or AGENTS.md already state. Run the gate once and record the result as the baseline, failures included. A failure that was there at boot is never blamed on a milestone.
3. If journeys are declared, run the journey lens on each one first: ledger rows and tagged items.
4. Fan out the audit lenses, one read-only subagent per lens. Re-open the `file:line` of every gap that will land in the top 10 yourself before you write it down; a lens overstates more often than it invents. Drop what does not hold and say how many you dropped.
5. Merge gaps that name the same cause into one item, rank by impact, and seed `backlog.md` and `state.md`.
6. CP0: present the ledger (if any), the scorecard and the backlog, then ask the four questions below.

## The default lenses (read-only subagents, one per lens, fanned out in parallel)

Each lens returns: a 🟢🟡🔴 verdict for its dimension(s) · top 3-6 gaps with `file:line` evidence · one strength worth protecting. Findings are impact-ranked (frequency × reachability × cost), not by the severity word. Scope each lens tightly for a large codebase — "verdict + top gaps + evidence, **do not fix anything**, be concise" — and hand it the repo's context map (when one exists) to target files.

| Lens | Feeds | Inspects |
|---|---|---|
| **functional** | dim 2 (+ spot-checks dim 1) | Do modules/pipelines/commands actually *produce* (not stubs)? Are documented capabilities real? Honesty of claims vs docs and README. |
| **tests** | dim 3 (+ e2e coverage feeding dim 4) | Suite green? Meaningful coverage of stores/lib/API, load-bearing paths; skipped or disabled tests and why. |
| **uat / e2e** | dim 4 | Deterministic e2e status; which journeys are walked; whether a `uat/` overlay exists and how stale its certification is. Full UAT runs are backlog items, not lens work. |
| **value-capture / trust surface** | dim 5 | Billing, tiering, packaging, licensing, install/update path — or, re-pointed by the overlay, the product's real value surface (data contracts, acceptance ladders, bridge integrity, ground-truth derivation). |
| **security** | dim 6 | Auth boundary and route gating; secrets never logged/committed; file/script/spawn paths that can't traverse or exec arbitrary input; storage integrity; no secret in prompts or artifacts. |
| **ux** | dim 7 | Shared primitives reused (not hand-rolled); a11y floor (status not hue-only, text-size floor, focus ring); reduced motion; loading/empty/error states; theme variants. |
| **architecture-ops** | dims 1, 8 | Build health; module registries and store/persist patterns; docs in sync with code; CI story; scripts/hooks; release/deploy/signing/updater path; migrations; mid-refactor state. |
| **value-market** | dim 9 (or the ledger) | Is the tooling genuinely useful vs alternatives? Where is the defensible moat? Production-reality checklist → `value-case.md`. With journeys declared, this lens is replaced by the journey lens. |

The overlay's `Lenses` section may add lenses (e.g. a bridge-integrity lens for a product with an external engine) or rename these; the mapping to dimensions must stay explicit.

## The journey lens (only when the overlay declares value journeys)

Run per journey at boot and re-judged at every checkpoint:

1. Walk the journey end-to-end as its **owner persona** (the overlay names one per journey; reuse `uat/characters/*` when the repo has a UAT overlay) against the *current code*, not the docs.
2. Ask one question: "can they complete the loop today, honestly?"
3. Light: 🔴 broken/absent · 🟡 runs but a load-bearing step is missing, dishonest, or manual · 🟢 runs end-to-end, evidence-backed, tested.
4. Write the one sentence that says what the journey can and cannot do today, the **next slice** (the smallest change that moves the light), and the backlog items that slice needs (tagged with the journey).

A milestone that touches a journey re-judges its light at the gate. A milestone that neither moves nor protects a light should say so in the journal.

## CP0 - the four questions (one at a time, single-keystroke answerable)

Adapt the options to the product; these are the shapes that worked:

1. **Ship bar — what does *done* mean?** e.g. "internal tool that reliably drives my loop" / "shareable dev tool others could run" / "distributable beta: a colleague can install + auto-update" / "public product path". With journeys declared, default: every light 🟢.
2. **Cadence** — *milestone* (batch 3-8 items → full gate → check in) / *continuous* (autonomous until the ship bar; stop only for product decisions that can't be auto-decided) / *per-item* check-ins.
3. **Milestone 1 cluster** — which theme or journey first (e.g. build/refactor green first · tests & e2e · the product's trust surface · product decisions · journey J1's next slice).
4. **UAT depth** — deterministic e2e only (each gate) / e2e + a live spot check / full character-driven UAT run (if a `/uat` overlay is adopted).

Then confirm the drafted `config.md` (gates order, dimension names, conventions). If the user does not answer: provisional defaults in `decisions.md`, marked for re-asking; proceed only with reversible work that decides nothing.
