# Lens map - four measured lenses over the scan-sweep lens prose

Read before the judgement pass of a built-in lens. A lens-scan lens is a **measurement lens**:
it owns metric keys (see [metrics.md](metrics.md)). The judging prose - what to look
for, what a defect is - is scan-sweep's, by reference:
[scan-sweep lenses](../../scan-sweep/references/lenses.md). Read the sections named
below for the lens in scope, and only those.

| Lens | scan-sweep lenses it reads | Metrics their findings feed |
| --- | --- | --- |
| `development` | `code-optimizer`, `architecture-analyst`, `test-strategist`, `dependency-auditor`, `tech-debt-tracker`, `risk-assessor`, `devops-optimizer` | `dupSites`, `standardsPct`; context for `loc`, `depCount`, `testRatioPct`, `p50Ms`, `p95Ms` proposals |
| `security` | `security-auditor` | `findingsCritical`, `findingsHigh`, `findingsMedium`, `findingsLow`, `standardsPct`; false-positive review of `secretHits`, `unsafeSinks` |
| `design` (the UI/UX lens) | `ux-reviewer`, `accessibility-checker`, `mobile-specialist`, `error-handler`, `visual-craft` | `undesignedStates`, `standardsPct`; context for `axeViolations`, `rawLiterals`, `minTextPx`, `consoleErrors` proposals |
| `performance` | `code-optimizer` (render, bundle and query findings only) | none: every metric is probed or static ([metrics.md](metrics.md#performance)); context for `bundleKb`, `startupMs`, `interactionP95Ms`, `frameP95Ms`, `memoryMb` proposals |

Every other scan-sweep lens is **out of scope** (product, growth, docs, onboarding, the
challenge lenses, registry-conformance as a lens: `coverage` rows record conformance here). A finding outside the map is not stored as a metric; if
it matters, name it in the report for another skill.

## Lens categories

A finding's scan-finding/1 `category` is its lens's **declared default**; the judge may move
a finding technical -> product, never product -> technical (the category picks the autonomy
start: technical L2, product L0). `store.mjs propose` clamps a `technical` finding of a
`product` lens to `product` and answers `clamped: true`. Declarations, first hit wins:

1. the lens manifest's own `category` (`technical` | `product`) in the app-structure beside
   the store - how a project or temporary lens declares itself;
2. this table, for the built-in lenses (parsed by the store; keep the shape `| \`id\` | category |`):

| Lens | Category |
| --- | --- |
| `business` | product |
| `design` | technical |
| `development` | technical |
| `operations` | technical |
| `performance` | technical |
| `quality` | technical |
| `security` | technical |

3. **default: `technical`** for a lens neither declares - no clamp, the judge's category
   stands (the pre-1.13 behaviour). Declare a product lens to close the gate on it.

`design` is technical because most of what it measures is the build's own quality (axe
violations, undesigned states, raw literals); a UX-direction finding is moved to `product`
by the judge. A finding with no category stays without one (L0); the store does not fill
it from the lens.

## Lenses with a scan block

Any other lens in the map is measured by its manifest's scan block and reads **no** scan-sweep
lens ([lens-manifest-scan.md](lens-manifest-scan.md)). The lenses in the first table keep their
methods even when their manifest carries one.

## How a judgement becomes a number

1. Read the feature's files once (scan-sweep's rule: reading is the expensive part).
2. Judge through each mapped lens, with the governing techniques and house lines from
   phase 0 in hand.
3. Each finding is a site with `file:line`. Count sites per metric key as the catalog
   defines it; the evidence column lists them.
4. Each technique or house line judged becomes one `coverage` row for the feature.
5. Write the counts with `method: judgement`. A lens that found nothing writes `0` for
   the counts it judged - that is a measurement - and nothing for counts it did not
   judge.

Judgement numbers drift with the reader. Keep them comparable:

- same lens sections, same counting rule, same house lines, and a run note when any changed;
- start from the feature's previous readings and their evidence (`latest --feature <f>`): re-verify
  each cited site at HEAD, then look for new ones. Say which moves are the code's and which are a
  site the last reader missed;
- **judge the standards the last run judged** (`store.mjs coverage-list --feature <f>`), then add
  any new one on purpose and say so in the run's note. `standardsPct` moves with the set of
  standards as much as with the code;
- `coverage` keeps one row per feature and standard, with no lens column. Judge each standard under
  one lens and open its evidence with that lens: `[security] src/api/x.ts:12`.
