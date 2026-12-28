# Lessons - native-copy

Append-only reflection lane. One entry per run that taught something. Format:
`## <version used> - <YYYY-MM-DD> - <project>` followed by `- ` bullets.

## 1.0.0 - 2026-09-14 - ai-registry

- **The first real catalog found the rule set's false positives, not its defects.** A read-only run against an 8,540-string US catalog produced 163 findings, and about 46 were wrong: "analyses" (the US noun plural) read as the UK verb, "Czech Labour Office" (a proper name) read as UK spelling, 30 of 33 "actual(ly)" hits were the native "real(ly)" sense, "robust" was a statistics term, and "simply" meant "merely". Each rule now carries the narrowing and a negative control named after the incident. A wordlist rule is not done until it has met a catalog it did not come from.
- **Rich-text placeholders manufacture defects when deleted.** An empty ICU tag (`<path></path>`, filled at the call site) stripped to nothing left a double space that EN-SPACING reported as an error. Expansion now samples empty tags like placeholders.
- **The dossier's measured defect had already been fixed upstream the same day.** The em dash the fleet dossier located inside a catalog array was gone by the time the checker ran (0 em dashes in the raw file, confirmed by a separate raw count, not by the checker). Zero findings from a gate is only evidence when a second instrument agrees.

## 1.1.0 - 2026-09-14 - ai-registry

- **A whole-file rewrite of the rule module silently dropped three invisible characters.** The mask blank U+E000 and two no-break spaces did not survive being read back and rewritten, so masking became deletion and every offset after a URL or accepted term shifted. The paired run on the eight fleet trees went from 73 errors to 529 on one catalog (455 new) before a single rule had changed; only the before/after comparison exposed it, not the unit tests (62 of 63 still passed). Non-printing characters in a checker are now `\u` escapes, and a rewrite is followed by a code-point diff against HEAD.
- **Eight new rules met eight real catalogs: 152 findings, 148 of them one word.** EN-DIALECT-LEXIS flagged "CV" in every string of a hiring product whose market says CV. A vocabulary form is a catalog-wide ruling, so the rule now reports each form once per file with the count. One real false positive ("Advance warning" as a feature label) became a guard. Three rules had zero hits on every tree, which proves nothing about their recall.
- **Existing-rule findings were compared finding by finding, not by count.** Before and after matched exactly on all eight trees (rule, severity, file, key, offset, span), which is what "new 0" cannot show by itself: a count can hold while a finding moves.

## 1.2.0 - 2026-09-14 - personas-web

- **The veto's first field run suppressed 4 findings, and all 4 were the veto's own defects.** An anchored review of personas-web's money-page copy ran three reviewers' findings through `copy-check.mjs --veto`; the suppressions hid two findings that 2 of 3 reviewers agreed on. A filter's suppressions are findings about the filter until a human has read them - "counts" is the column to open first, not to report.
- **V-SYNONYM-SWAP read a retained word as a swap.** Span "just a complete agent platform", fix "just an agent platform": the fix deletes the empty claim and keeps "just", and the veto saw a "just" group word in the fix. A swap now needs a flagged word to leave the fix AND a synonym the span did not hold to arrive (fixed in 1.2.1).
- **V-SHAPE rejected every finding on a key-less unit.** The meta description in `src/lib/seo.ts` is a module constant, extracted with an empty key, so no finding on it could pass under any key. A key-less unit is now named by file and line (both required, and only key-less records match, so it cannot route around a locked key); a finding naming no unit is still rejected (fixed in 1.2.1). The seeded-shape tests were built from records that all had keys - a fixture set drawn from one extractor path certified the veto blind to the other.

## 1.2.1 - 2026-09-14 - personas-web

- **The review mixed truth into language quality.** Of 28 agreed findings on the money pages, 17 were escalated, 10 of them claims no EN-* rule can decide (tier names across pages, "nothing is ever sent to the cloud", an unsourced 94% test result, "Claude CLI" for a renamed product). The owner ruled on all of them in one line and said they are a fact-check notice, not translation or copy quality. Counted as findings they inflated the escalation list and the agreement figures of a review whose purpose is nativeness. Claims now go to a separate fact-check notice outside every count (1.3.0).
- **Applying the rulings showed why the notice must list keys, not topics.** "No tiers" reached 14 locale files, a dead `pricing.*` block nothing rendered, a decorative SVG painting three prices, the FAQ JSON-LD, and guide bodies whose "Builder tier" may name an interface mode rather than a plan. A topic-level note would have been applied to the visible cards only.

## 1.4.3 - 2026-12-28 - ai-registry

Text review against this file, the scripts and five wired consumers. No field run behind it.

- **Setup left the default path.** `init` and `wire` run once per repository, and their text was loaded on every `check`. They are now `references/setup.md`; the rule-record fields moved to `references/rule-records.md`. The own body went from about 4,800 to 3,000 tokens.
- **Read the suppressed list first is now a step.** The 1.2.0 lesson said so, and step 4 of `review` still told the agent to work only from `kept`.
- **"Those locales inherit the fix" was wrong.** Existing translations go stale when the English changes. The skill now lists the changed keys and names `/i18n-translate sync`.
- **The hook snippet only printed the skip line.** It had no branch that ran the checker. It is now one complete block, the shape the wired consumers had to write themselves.
- **The documented `--changed` base order was short.** The checker also tries `COPY_CHECK_BASE`, `origin/master` and `master`. `--baseline ignore` was missing from the table.
- The fact-check notice now asks for every key that carries a claim, not a topic (1.2.1 lesson).

## 1.5.0 - 2026-12-28 - pof

Blind comparison on one marketing site, same commit: this skill against the plain sentence "fix the English copy on this site".
Two judges who did not know the makers: 5 and 4 points for this skill ($10.48), 9 and 8 for the plain run ($5.76).

- **The project had no contract, and the run declared UK English from the look of the text. The owner had chosen US English for every project months before.** It turned correct American words British and wrote "the site is written in British English" into a shared memory file, which would have steered every later run. The plain run looked for a decision and found it. Changed: "No contract" under Modes, and step 3 of `init`.
- Three readers and a two-of-three rule gave careful edits (54 lines), but the largest fault, 77 words in the wrong variant, was never on the table because the contract said they were right. A panel cannot see past its contract.
- The judges wanted six of its edits on top of the plain version: slips in grammar and sense that only slow reading finds.
