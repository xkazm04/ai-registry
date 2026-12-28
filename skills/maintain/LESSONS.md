## 1.0.0 - 2026-09-10 - ascent

- The first field batch found repeated tokenization inside pairwise clustering. Reusing per-call token sets preserved 20 saved outputs and reduced a synthetic 200-item benchmark median from 408.7 ms to 3.5 ms. This demonstrates one local improvement, not a universal net-benefit guarantee or production latency measurement.
- A source map can identify a context while only a subset of its files was inspected. Keep the actual read set and uninspected disciplines visible; a successful batch does not certify the whole context.
- Git-excluding evidence does not exclude it from a project's lint discovery. A local CommonJS benchmark triggered the application's import-style rule; preserving it as an evidence transcript restored validation without changing lint policy.

## 1.1.1 - 2026-12-28 - ai-registry

Text review. No field run of the new version; it was checked against the state one 1.0.0 run left in a
connected repository (7 batches, all committed).

- **Five of those seven batches were logged as gate repairs, and one raised a line-count ceiling.** The
  method forbade weakening checks but did not name ceilings, baselines, exceptions or snapshots. It now
  does, and it reports gate-only repairs apart from improvements.
- **Selection had no instrument.** "Highest demonstrated benefit" left the pick to taste, and the obvious
  pick is the longest file. The method now ranks by how many fix commits touched a file. In one
  repository the fourth longest file was absent from the ten most fixed.
- **`coverage.json` was written with a byte-order mark**, which JSON parsers reject, and status-only
  journal rows left out most required fields. The method now says no BOM, allows short status rows, and
  tells readers to fold rows by run and batch.
- The measure and its value go into the journal before the edit, and are taken again the same way after.
- Provenance moved to `references/disciplines.md`. The body grew slightly and stays under 3k tokens
  without the shared clauses.

## 1.2.0 - 2026-12-28 - pof

Blind comparison on one context, same commit and same working rules: four skills against two runs of the plain sentence
"find and fix the most important problems in this area". Two judges who did not know the makers scored real, working changes.
Plain: 15 and 13 points, 10 and 10 points, at $7.15 and $4.90 list price. This skill: 4 and 4 points, $5.98, no new defect.

- **Clean, safe and of little value to the user.** Three of its four batches were a memory leak nobody met, dead code and a stale problem record: 829 lines removed for 4 points. It fixed the everyday fault too, but more thinly than the others. The product was started once, at call 85 of 91. Changed: step 2 of the run loop uses the context first and puts the default path before clean-up.
- The history command needs `git --literal-pathspecs` when a path holds `[brackets]`; otherwise they are read as a pattern. Changed: the command in step 2.
- From another group of the same comparison: one of the two skills that beat the plain sentence did it by leaving a guard behind nearly every fix. This skill had no such rule. Changed: one sentence where a fix is built.
