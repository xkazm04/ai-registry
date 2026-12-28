# Setup: the contract, the artifacts, a new locale, CI

Read this when `docs/i18n/contract.md` or another artifact is missing or proven wrong, for
mode `new`, or when asked to put localization on CI or a schedule.

## Writing `contract.md`

Read the i18n runtime source first: the `t()` implementation and the interpolator state the
real rules, whatever the docs claim. Then the check scripts, the package scripts and any
existing `docs/i18n/`. Verify each claim against code before writing it down. The contract
answers, with real paths and commands:

1. **Catalog layout** - where locale files live, which locale is the source of truth, how keys
   are structured (nested or flat, one file or colocated tables).
2. **Format system** - ICU MessageFormat, a bare `{var}` interpolator, gettext, or suffixed
   plural keys (`_one`/`_other`) picked by the call site. State exactly what a translator may
   and may not touch: placeholder names, plural and select keywords, select case names,
   rich-tag names, HTML, emoji, separators.
3. **Plural mechanism** - whether the translator *expands* branches to the target language's
   CLDR categories (ICU), or the key set is **frozen** and a missing category is *flagged*,
   never faked (suffixed keys).
4. **Fallback** - does a missing or untranslated key fall back to the source *silently*? If
   so, key parity proves nothing about translatedness, and `gaps` plus an untranslated-value
   check are load-bearing.
5. **Gates** - every command that must pass before finishing (parity and format checks,
   typecheck, untranslated-value scan), plus any **post-edit build step** without which the
   edit is a silent no-op (a chunk split or codegen the runtime loads from).
6. **Key classes** (`translation-pipeline-topology/non-translatable-value-classification`) -
   four, never one "do-not-translate" flag: **locked** (the target carries the source
   verbatim: brands, product nouns, protocol keywords), **ignored** (no target entry at all -
   absent, not empty), **preserved** (human-owned: keep what is there, else source; no machine
   pass writes it), **allowlisted** (explicit opt-in that beats the classifier). Plus the
   **pre-prompt classifier**: a whole value that is empty, numeric, boolean, an ISO date, a
   system identifier or a URL is not sent to the engine; its target entry is the source
   verbatim. Whole values only, never substrings; short all-caps tokens (*OK*, *NEW*) are
   words. Name the CI assertion that every excluded value is identical in source and target.
   Note product names that are also common nouns: judge them by call site.
7. **Call-site lookup** - the idiom to search for to find where a key renders.
8. **Operational notes** - worktree and parallel-safety rules, dead-key detection, any catalog
   text duplicated outside the catalog.

Fix the contract in the same change when a later run finds it wrong.

## Bootstrapping the other artifacts

- **`glossary.md`** - seed it from the product's domain nouns, one rendering per term per
  locale, plus the do-not-translate list.
- **`style-<locale>.md`** - register (a B2B or developer tool usually takes formal address:
  Czech *vykání*, German *Sie*, French *vous*, Japanese *です・ます*), sentence case or Title
  Case (most non-English UIs use sentence case), punctuation and typography, tone, loanword
  policy, grammar traps, length for UI chrome. Where the registry has a subject for the
  language, write only the house choices and cite rule IDs; do not restate its rules.
- **`exemplars-<locale>.md`** - about 8 source-to-locale pairs from the locale's best reviewed
  strings, one per class: button, heading, tooltip, error or status, empty state (the
  transcreation example), a correct plural, a public-facing string, a legal or consent
  string. In-domain examples are the best-evidenced quality lever after the glossary: a style
  guide describes the voice, examples show it.
- **`source-defects.md`**, **`review-<locale>.md`** - start empty; the first run fills them.

## Mode `new`

1. Before the first real locale, run a pseudo-locale: the cheapest readiness test, with no
   engine and no key (`translation-pipeline-topology/pseudo-localization-readiness`).
2. Write the locale's style guide and glossary column.
3. Translate the 8 exemplar classes first, polish them hard, and seed the exemplar file from
   them.
4. Register the locale wherever the contract says locales are declared, then translate every
   key.

## CI, schedule and quality over time

- **On change**: put the contract's deterministic gates (parity, format, untranslated values)
  in pre-commit or CI. Any finding is the cue for `/i18n-translate sync`. A model-backed
  `check` costs a run each time, so it belongs on a schedule or before a release.
- **On a schedule**: `sync all`, preceded by `gaps all` where fallback is silent.
- **Engine quality from corrections you already make**
  (`translation-quality-measurement/engine-quality-from-reviewer-corrections`): keep each
  machine suggestion beside the reviewer's final text. Track the approved-unchanged rate per
  locale, split by suggestion source (memory or engine), beside the count reviewed. A
  sustained drop is the earliest regression signal. A locale nobody reviews reports nothing,
  not "steady".
