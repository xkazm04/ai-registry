# Build phases - P8 hardening, P9 UX, and filing a sweep finding

Read this after GATE 2 approved items, before the first build. `<lens-scan>` is the `dir`
that `siblings.mjs` printed for lens-scan. The one part used earlier, in P4, is the last
section.

## P8 - Hardening batches

Approved tier 0 first, then tier 1, one lens at a time:

```
/lens-scan execute --lens <lens> --proposals <approved ids of that lens and tier>
```

Each run builds a pack branch (never main) and records before and after evidence. A
`work-item` has no metric: it is built against the acceptance criteria in its body and the
gates, and its evidence is the gate output. Packs are cut **per lens**, so one approved batch
becomes several branches from the same base.

### Gate the combination

1. In a scratch worktree, cherry-pick every pack of the batch onto the base.
2. Resolve conflicts by keeping both sides. Never drop a pack's change to make another apply.
3. Run the full gates on that combined head and compare with `.ai/takeover/test-baseline.txt`.

Packs that are each green can fail together. A test that mocks a module without the export
another pack added fails only on the combined head. Fix such a failure there, in a separate
commit that names both packs.

### The batch gate

Show each pack, its items done or failed with evidence, the combined head's gate results, the
conflicts you resolved, and every **deploy-order** step the item commits name (an env var to
set before a migration, a view to create before the code ships). The operator triages each item
(accept / rework / descope) in the bp review UI or through:

```
node <lens-scan>/scripts/drive.mjs triage --ids <a,b> --decision accept|rework|descope --by operator:<name> --root <repo>
```

### Landing

Ship the accepted items with `/lens-scan release`, or, when the run worked on a clone, replay
the combined head onto the real default branch. That branch keeps moving during a takeover, so
rebase onto its current head, re-run the gates there, and fast-forward only when the operator
says so. Never push without asking.

## P9 - UX track (parallel with P8)

On its own branch, so the two tracks never write the same files at the same time:

1. A design harness: lens-scan's `## Harness` overlay section (start command, base URL, a
   route per feature), so every route can be reached headless.
2. Screenshots of every route, light and dark, phone and desktop, recorded as before shots
   (`store.mjs shot`). Open one per theme before you trust them. Seed the theme in the format
   the app reads (a persisted store usually wants JSON, not the bare name; a wrong seed
   silently falls back to another theme), and dismiss the consent banner that would cover the
   bottom of every shot.
3. `/perfect` on the shortlisted screens: its loop proposes, the operator gates, its builders
   build.
4. **Prove each change in the after shots.** A viewport shot misses a change below the fold,
   and an identical before and after pair proves nothing. For each change take a full-page or
   element-scoped shot that shows it, and look at it before the gate.

A P9 change that touches a file a P8 pack touches waits for that pack's release.

## File a sweep finding

A `/scan-sweep` finding the lenses missed enters the store as a work item. The store accepts a
proposal only into a running run, so open one, file every finding, and close it. `run-start`
prints the run id.

```
node <lens-scan>/scripts/store.mjs --db <repo>/.ai/lens-scan/scan.db run-start --phase propose --lenses security --note "scan-sweep second opinion"
node <lens-scan>/scripts/store.mjs --db <repo>/.ai/lens-scan/scan.db propose --run <run id> --feature <slug> --lens security --title "<title>" --body-file <file with evidence and acceptance criteria> --kind work-item --origin sweep --external-ref sweep:<context>/<n> --tier <0-3> --risk-class <c>
node <lens-scan>/scripts/store.mjs --db <repo>/.ai/lens-scan/scan.db run-end --run <run id> --status done
```

A duplicate `--external-ref` is refused with the id of the existing item: rank that one
instead of filing again.
