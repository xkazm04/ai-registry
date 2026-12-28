# Lessons - i18n-translate

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets. Merged from every copy of this skill on 2026-08-22 when it moved into the registry lane.

## 1.1.0 - 2026-08-24 - ai-registry (design session)

- **Language mastery moved out of the repos and into the knowledge lane.** The
  per-repo `constructions-<locale>.md` idea (anchored rules with IDs, minted by
  reviews) proved to be transplantable language knowledge wearing a repo-local
  coat: every project shipping Czech rebuilt `CS-FORMAL` from the same Microsoft
  guide. A `localization` bundle now carries one subject per language (13 at
  launch, covering the fleet's locales), techniques holding the anchored rules —
  kp's CS-/DE-/FR- IDs preserved verbatim so existing review records keep
  resolving. v1.2 adds the registry subject as the sixth anchor source and
  shrinks the repo style guide to house deltas. New-rule flow inverts: a native
  rejection with no ID is now an upstream proposal to the bundle by default,
  repo-local only when genuinely house-specific.

## 1.0 - 2026-08-12 - kp

First run of this skill at full scale: 6,399 keys × 4 locales, a source-copy
rewrite (a no-em-dash house rule), a full MQM review, and 65 agents across five
workflows. Everything below is generalizable; the repo-specific half went into
kp's `docs/i18n/contract.md`.

- **A parallel fan-out ALWAYS needs a terminology consolidation pass.** Twelve
  individually careful reviewers on disjoint namespaces still left `JD` as both
  *inzerát* and *popis pozice* in Czech and split *floor* between *hranice* and
  the glossary's *práh*. The method said "batch by namespace" and stopped there.
  v1.1 makes the consolidation pass part of the method.
- **Detect drift mechanically, rule on it with judgment.** Glossary term present
  in the source value + canonical rendering absent in the locale = a *candidate*.
  Stem-match diacritics-folded or inflection buries you. ~1,400 candidates gave
  ~75 real fixes; the agents' best output was reasoned "no sweep" verdicts. A
  script must never rewrite from this signal.
- **The glossary can be the thing that is wrong.** Two German rows named words
  with ZERO occurrences in the catalog (*Spitzenkandidat/in*, *Eingang*) while
  the catalog consistently used *Favorit* and *Erfassung*. The skill treated the
  glossary as authoritative; it is a hypothesis until counted.
- **Coverage is self-reported and it will be short.** First-pass agents covered
  4,868 of 5,478 keys (88.9%) while reporting success. Asking for a `reviewed`
  count, comparing it to the batch size, and re-running the short batches took
  it to 97.3%. Regenerate the re-run's inputs from the CURRENT catalog or the
  second pass reverts the first pass.
- **The merge script is a gate, not a pipe.** Refusing to write unless every
  value ICU-compiles and keeps the source's exact placeholder set caught real
  breakage before it shipped, and made a 3,700-value rewrite safe. Sparse
  patches (changed keys/locales only) beat full-catalog returns for review
  passes.
- **Check the catalog round-trips through your writer before scripting.** All
  four message catalogs round-tripped byte-exactly through
  `JSON.stringify(o,null,2)+"\n"`; a sibling scoring JSON did NOT and had to be
  edited surgically.
- **Read exit codes, not tails.** `npm run test:unit | tail -4` returns `tail`'s
  status. I reported a green suite twice while it was failing, and the repo's
  pre-push hook caught what I had missed. Same trap with `npx tsc | head`.
- **Source-language strings can live outside the catalog.** `messages/en.json`
  `rubric.*` was a duplicate of a Python-shared scoring JSON, pinned identical
  by a test. Rewriting source copy broke it.
- **The best findings came from reading call sites, not strings.** The highest
  severity defect of the run was `{candidateName} {predicate}` concatenation
  where the German and French values supplied their own subjects, rendering
  "Anna Nováková der Interviewer wurde gebrieft". No string-level audit finds
  that; the method's "locate the use" step is the load-bearing one and deserves
  its emphasis.
- **Source defects need a durable home.** 291 of them surfaced. A chat message
  scrolls away; `source-defects.md` is now a first-class artifact.

### Redesign proposal (NOT applied in 1.1)

The three-pass loop (draft → estimate → refine) is per-batch and locale-blind:
each agent sees its own slice only. Everything expensive in this run came from
*cross-batch* invariants (one term app-wide, one register per surface, sibling
keys agreeing). A 2.0 might restructure around **concept-first batching** —
group keys by the domain concept they mention rather than by namespace, so one
agent owns every string that says "intake" everywhere — with namespace passes
only for register and length. That would make the consolidation pass largely
unnecessary instead of bolting it on. Not attempted here because it needs a
concept index the artifacts do not yet carry.

## 1.3.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.4.0 - 2026-09-14 - ai-registry (wave 3 of the localization market harvest)

- **Refinements inside the three-pass loop, driven by the wave-2 localization techniques; no field run behind them yet.** 1.5.0 is a proposal-grade method change: each item cites a forged technique, and none has been measured on a catalog under this skill.
- **What changed and why.** Pass A gains a declared request contract (`prompt-context-contract`) because delegated translation was carrying ad-hoc prose, with derivable fields left to the writer and examples inlined as instructions. Per-language rules now reach an engine through a map resolved exact, then regional, then base; without that order a regional variant silently gets no rules. Contract §6 swaps the single "do-not-translate" flag for four key classes plus a pre-prompt classifier and an identity assertion (`non-translatable-value-classification`): one flag cannot say whether a key was meant to be copied, dropped or defended.
- **The central writer** gains identity tokens and per-item failure memory (`serialization-transport-safety`), and batching groups near-identical sources first, so the divergence the consolidation pass cleaned up afterwards is prevented upstream.
- **The source-defect register** now has a mechanical finder (failures in two or more locales route to the source) and a relative-staleness queue order (`source-defects-from-cross-language-agreement`). Before this it filled only when someone happened to notice.
- **New read-only `check` mode**, added rather than renamed, because the skill is linked into live fleet sessions; `review` still means "audit and write". Engine quality from reviewer corrections, register as a locale modifier and pseudo-locale readiness each landed as a pointer, not a restatement.
- Compressed the Pass A, consolidation, coverage and guardrail prose to hold the body near its line budget; no rule was removed.

## 1.7.0 - 2026-10-22 - kp (read-only replay of the native-review queues, intake apply-etoss-1022)

- **Measured on a real catalog, not proposed.** kp's three native-review queues hold 533 findings in three formats: 43 key|note, 79 with severity, and 411 with a Pass B category. Owner routing without reading the note went from 0 of 122 to 411 of 411. 400 of the 411 sat in a published MQM top-level slot.
- **Two category defects, both fixed in 1.7.0.** `leftover-source` merged two owners. 3 of its 4 rows were do-not-translate or brand-term calls for the glossary owner, not translator work. It is now `untranslated` (MQM accuracy), and a wrong brand term is terminology. Reviewers also invented `construction`, which is the Czech rule artifact's name, and `other`. Pass B now forbids categories outside the list: a rule artifact is the anchor, never the category.
- **The anchor rule would have dropped accuracy.** Only 4 of 40 accuracy rows named a rule artifact. The rest cited the English span and the call site, which is the right anchor for a meaning error, but the anchor list did not name it. It does now.
- **Critical was already a release rule.** All 4 critical rows were uncategorized. 3 were source or code defects that reached the source-defect register. Pass C gates on them, and nothing in the skill sums severities. 1.7.0 says so explicitly, so a later scoring step cannot turn critical into a weight.
- Still open: 87 of 139 style rows cite no anchor. A typed category with no anchor is still taste, just better filed. Return when a review run under 1.7.0 can be recounted.

## 1.7.0 - 2026-12-28 - ai-registry

Text review against this file and the localization records of three consumers. No field run behind it; the new steps are unmeasured.

- **A consumer kept eight method lessons that never came upstream.** systedo-case wrote them in its own `docs/i18n/lessons-i18n.md` after a full-catalog sweep. Four were missing here: fix typography by script before any model pass (4,741 strings, no model); take argument names from the parser, because a `{word}` regex rejects correct plural expansions; put one adversarial reviewer per locale on the merged patch (178 of 1,297 changes held back); and a clean audit of strings that still read translated means a missing rule, not a missing pass.
- **There was no coverage memory.** Consumers logged coverage in ad hoc sections, one of them in a separate `progress.md`. `review-<locale>.md` now opens with a coverage table and `review` picks from it.
- **House decisions had no route to the user.** kp holds 533 queue rows addressed to a native speaker; systedo-case put its parked terms in one table with counts and had them ruled in one day. That table is now part of the method.
- **Merge gate:** compares `select` case names (translated ones fall through to `other` in silence) and refuses locked and preserved keys.
- **"The mode CI runs" was wrong for `check`.** It is a model run. CI gets the deterministic gates of the contract.
- Contract discovery and bootstrapping moved to `references/setup.md`, engines and fan-out to `references/delegation.md`. The own body went from about 7,300 to 3,800 tokens. The overlay section names `docs/i18n/`, which is what the skill always read.
- Not taken: the concept-first redesign proposed under 1.0. No run has tested it.
