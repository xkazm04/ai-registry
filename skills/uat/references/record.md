# The run record

Two JSON files per run, `findings.json` and `coverage.json`. Prose reports explain them and never
replace them: the drain, the recertification and the history all read the JSON.

Each walker writes `<character>--<journey>.findings.json` and `<character>--<journey>.coverage.json`
beside its report. Then (`<skill>` is this skill's directory, the parent of `references/`):

```bash
node "<skill>/scripts/check-run.mjs" uat/runs/<id> --assemble   # once, after L1: merge, then check
node "<skill>/scripts/check-run.mjs" uat/runs/<id>              # after LC, L2 and every later change
```

LC and L2 rows go straight into the two merged files. Until those levels have run, the check lists them
as planned with no verdict, which is correct.

Exit 0: complete. Exit 1: violations, listed. Exit 2: unreadable. Run it on the commit the run
examined, because it opens every `file:line`. Fix the record, or do the missing work. Do not soften a
row to silence it.

## coverage.json: what was judged, and what was not

```json
{
  "planned":  [{ "character": "petra", "journey": "shortlist", "levels": ["L1", "L2"] }],
  "criteria": [{ "character": "petra", "journey": "shortlist", "level": "L2",
                 "criterion": "each reason cites a fact from that CV",
                 "state": "pass", "evidence": ["shots/arm1-end.text.txt"] },
               { "character": "petra", "journey": "shortlist", "level": "L2",
                 "criterion": "an ingested job ranks too",
                 "state": "not_evaluated", "reason": "the seed has no ingested job; add one through the import API" }],
  "verdicts": [{ "character": "petra", "journey": "shortlist", "level": "L2", "verdict": "L2-conditional" }]
}
```

- `planned` is written **before** the run, so that a dropped journey, or a walker that never reported,
  can be seen.
- One row per scored criterion and per item in the journey's definition of done, at each level run.
- `state`: `pass`, `fail` or `not_evaluated`. LC adds `not_provoked` and `not_evaluable`. Only `pass`
  and `fail` count as evaluated. Everything else needs a `reason` that says what would close it.
- `verdict`: `L1-pass`, `L1-conditional`, `L1-fail`, the same for `LC` and `L2`, or `not-run` with a
  `reason`.
- An L1 criterion that only the live product can settle is `not_evaluated` with that reason. It becomes
  an L2 question. **L2-pass needs every criterion evaluated.** Otherwise the verdict is `L2-conditional`.

## findings.json: an array of

```
{ id, journey, character, cert_level, type, severity, impact, dimension, title, expected, got,
  evidence[], code_check, verdict, resolution, ceiling, recurrence, suggested_acceptance }
```

- `cert_level`: `L1` (theoretical), `LC` (conversation, simulated), `L2` (live), `L1+L2` (raised at L1,
  confirmed live).
- `type`: `missing-feature | quality-gap | broken-flow | confusion | trust`, or `strength` for something
  worth protecting. A strength carries no severity, verdict or resolution.
- `dimension`: `completion | effort | clarity | trust | missing | time-saved | senior-quality`
- `severity`: `blocker | major | minor | polish`, **derived from `impact`**. Paste this line into every
  walker's brief: parallel walkers otherwise invent their own scales.
- `impact`: `{ frequency, reachability, trust_erosion }`, each `low | med | high`. Rank by it. A "major"
  this Character cannot reach today ranks below a "minor" they hit on every run.
- `evidence[]`: L1 needs a `file:line`. LC needs `transcript:<run>/<conversation>#<turn>`. L2 needs a
  capture that exists (screenshot, text, accessibility tree or journal), with the words quoted.
- `code_check`: `confirmed-absent | present-but-missed | present-broken | by-design | n-a`
- `verdict`: `confirmed | refuted | uncertain`, one of the three words. Explanations go in `got`.
  Record refutations too: they stop the next run from paying for the same ghost.
- `resolution`: `open | fixed | resolved-verified | regressed | by-design | accepted`. **`fixed` means
  the code landed. `resolved-verified` means a live capture shows this Character can reach it and it
  unblocks the job.** Only `recertify`, or an L2 pass, sets it.
- `ceiling`: required on `resolved-verified` and `by-design`. It names what this person still cannot do.
- `recurrence`: how many run-and-drain cycles have raised this gap while it stayed unbuilt. First time
  is 1.
- `l2_priority`: on an L1 finding, the question the live run must answer **and the environment it
  needs** (keys absent, a plan tier, a locale, a flag off).
- `scope_note`: the product says on screen that this part is a demo or not built.

**Carry earlier findings forward.** A run that re-checks findings from an earlier run writes those ids
into its own `findings.json`, with `resolution` and `ceiling`. "The loop closed" in prose loses the
ceilings, and the drain is built from them.

**Re-score what the live run changed.** When L2 widens or narrows a finding, update `impact` and
`severity` and keep the old values as `impact_l1` and `severity_l1`.
