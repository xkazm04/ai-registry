# Rule records - what each field means, and how to change a rule

Every rule in `scripts/lib/rules.mjs` is a record, and [rules.md](rules.md) is generated from
it (`copy-check.mjs --rules-md`; a test fails when it is stale). The registry techniques
behind this shape are `severity-as-declared-data` and `format-aware-check-catalog` in the
`copy-quality-gates` subject.

- **`kind`** - the issue type (terminology, mistranslation, grammar, style, register,
  locale-convention, typography, markup, whitespace, redundancy, regionalism,
  inclusive-language, usage), printed on every finding.
- **`precision`** - `{ value, sample, date, note }`: the accepted share the last time someone
  counted. `null` means nobody has; a null is honest, an invented number is not.
- **`guards`** - the known false positives as `{ pattern, reason, seen, example }`. An
  executable pattern suppresses matches in the checker and vetoes model findings citing the
  same rule; every guard's example is a negative control the tests run.
- **`status`** - `on` or `temp_off`. `temp_off` retires a noisy rule without deleting it: it
  keeps its guards, examples and tests and never fires, whatever the contract says. Deleting a
  rule loses the false positives it was taught.
- **`priority`** - resolves overlaps: **one span, one finding**. When a phrase rule claims a
  span, a lower-ranked word-level warning on the same span is dropped (rank is severity, then
  priority, then length), so a puffery word inside a cliche or a hedge inside a participle tail
  raises one alert. An error is never dropped, and typography never competes with wording.
- **`examples`** - a positive fixture and a negative control per rule, run for every rule by
  enumeration: a rule cannot ship untested.

New rules enter as `warn` with at least one guard. The fingerprint (`rule|file|key|sha1(text)`)
ignores message, kind and anchor, so metadata changes never invalidate a project's baseline.

## Before a change to the checker lands

The checker is the registry's source. Edit it there, never in an installed copy.

- **Compare on real catalogs, finding by finding.** Run the old and the new checker with
  `--json --baseline ignore` over at least one consumer's catalog and compare rule, severity,
  file, key and span. A count can hold while a finding moves, and unit tests can pass while
  every offset shifts.
- **A wordlist rule is not done until it has met a catalog it did not come from.** Turn each
  false hit into a guard with its example.
- **A vocabulary form is a ruling for the whole catalog**, so report each form once per file
  with its count instead of once per string.
- **Write non-printing characters as `\u` escapes.** After rewriting a source file, compare its
  code points with the committed version: a private-use mask or a no-break space can vanish in
  a rewrite and nothing in the diff shows it.
- **Zero hits on every catalog proves nothing about recall.** Leave its `precision` at `null`.
