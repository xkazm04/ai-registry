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
