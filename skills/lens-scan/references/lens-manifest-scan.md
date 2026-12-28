# The lens manifest `scan` block - how lens-scan measures a lens with no built-in method

Read before measuring any lens with a scan block (alone or inside `--lens all`), and before
drafting one. `<skill>` is the skill's directory. The types are the blueprint's (bp,
`lens-manifest/1`), restated name for name; `scripts/structure.mjs` enforces them here.

## The types

```ts
type LensScan = LensScanJudgement | LensScanSteps;            // LensManifest.scan?

interface LensScanJudgement {
  method: 'judgement';
  instructions: string;      // what to look for, in the author's words
}
interface LensScanSteps {
  method: 'steps';
  steps: LensScanStep[];     // 1..8 steps, run in order by lens-scan measure
}
type LensScanStep =
  | { kind: 'script'; run: string; yields: string[] }
  | { kind: 'skill'; skill: 'conform'; args?: string; budget?: number }
  | { kind: 'judgement'; instructions: string };
```

A lens's **metric fields** are its `fields[]` entries with a `metric` block and a numeric
`type` (`integer`, `number`, `percent`, `money`). Every reading of the lens fills one of
them, and only them. `node <skill>/scripts/structure.mjs lens --id <lens>` prints the method, the
instructions or the steps, and those fields with their `unit`.

## Which lenses use it

- `development`, `security`, `design` and `performance` keep their built-in methods
  ([metrics.md](metrics.md); performance's are the overlay's `## Probes` and `bundle_stats`);
  a scan block on them is ignored and the `lens` output says so.
- `business`, `operations`, `quality` are built-in ids **without** a built-in method: their
  manifest's scan block measures them exactly as it measures a project lens. Without one they
  are refused, as any lens with nothing to measure it.
- Every project lens (`com.<org>.<name>`) and temporary lens (`tmp.<kebab>`) with a scan block.

Refused before run-start (`structure.mjs lens` exits 1; headless: `lens-scan refused: <why>`):
no scan block; a steps list that is empty or longer than 8; a step of an unknown kind; a
`script` step without `run` or whose `yields` names a field that is not a metric field; a
`skill` step naming anything but `conform` - `step skill <x> is not allowed`. Stop and say so;
never improvise a method. A lens with a scan block needs none of scan-sweep's files.

## `judgement`

Per feature in scope:

1. `activity --kind reading --feature <f> --lens <lens>`, and read the feature's code footprint
   once: the files its contexts list in the map's code tree (a directory entry means its tracked
   files). A file outside the footprint that the feature plainly runs may be read and cited; say
   `outside the map` in the evidence, so the context map gets fixed.
2. Judge the files against `scan.instructions`, and only that: the instructions are the whole
   lens. Each site you count has `file:line`, one per distinct case. A site two features share is
   counted once, in the feature that owns it.
3. **Touched** (the feature has something the instructions look for): one measurement per listed
   field, `--method judgement --evidence "<file:line, ...>" --commit-sha <HEAD>` (`measure --json`
   for several), unit from the field. A field you cannot judge gets no row. If the map's facet for
   this lens says `applicable: false`, clear it first:
   `structure.mjs facet --feature <f> --lens <lens> --applicable true`.
4. **No impact** (not "zero problems", but "the question does not arise here"): write **no**
   reading, and record it on the map instead:
   `structure.mjs facet --feature <f> --lens <lens> --applicable false --reason "<why, one line>"`,
   plus `activity --kind note --text "no impact: <reason>"`. The feature reads `na` in that lens.
   A feature that has the thing and none of the bad cases is touched and gets its `0`s.

The facet command edits that facet only, atomically, and phase 1 keeps it. Judgement numbers on
an author's instructions drift with the reader: same instructions, same counting unit, and a run
note when either changed since the last measurement.

## `steps`

The steps run **in order, inside one measure run** (one `run-start`, one `run-end`). Each
step writes an activity `note` naming itself before it starts. A step that fails writes an
`error` activity and the remaining steps still run; the run ends `failed` (with the failed
steps in its note) when no step wrote anything, else `done` with them named in the report.

### `script`

```
node <skill>/scripts/steps.mjs run --lens <id> --step <i> --run-id <run> [--scope a,b]
```

`steps.mjs` (its header is the full reference) replaces the placeholders, runs the command
through the shell with cwd = the product root and a 10 minute cap, and records its stdout.

| Placeholder | Becomes |
| --- | --- |
| `{root}` | the product root |
| `{structure}` | the app-structure.json path (absolute) |
| `{registry}` | the ai-registry checkout: `$AI_REGISTRY_DIR`, else `registry.local` from `<root>/.ai/manifest.yaml`, else `../ai-registry` beside the product. **None of them a directory: the step is skipped** with the note "no registry checkout" and measures nothing. |
| `{features}` | the scoped feature slugs, comma-separated; empty when the run covers every feature |

Values go in as they are: quote a path placeholder in `run` (`"{root}"`).

Stdout is JSON rows - an array, or an object holding `rows`:

```ts
{ feature: string; metric?: string; value?: number; evidence?: string; applicable?: boolean; reason?: string }
```

| Row | What lens-scan does |
| --- | --- |
| feature outside the scope | ignored (counted in the summary, never written) |
| `applicable: false` + `reason` | `facet --applicable false --reason` on the map; no reading |
| metric in `yields`, a metric field, finite value | a measurement: method `static`, unit = the field's `unit`, evidence = the row's (else the step's `run`), `commit_sha` = the product root's HEAD |
| metric not in `yields`, not a metric field, value not a number, `applicable:false` without a reason | **refused**: a `note` activity naming the row and why; never a row |

A feature that gets a measurement while its facet says `applicable: false` is cleared back to
applicable. A command that exits non-zero, times out or prints something that is not rows
fails the step: an `error` activity, nothing written, `steps.mjs` exits 1.

### `skill`

Only `conform`. The measuring session runs `/conform` itself, headless, with the
step's `args` and `--budget <budget>` (conform's own default, 3-6 pairs, when absent), then
continues with the next step. conform writes verdicts into `.ai/registry-map.json`; it writes
no measurement. That is why the registry lens composes `script -> skill -> script`: the
second script re-reads the map conform just changed. The session never runs any other skill
from a step and never asks conform to edit the registry.

- **With a feature scope, the budget goes to the scope first**: one `/conform <context> --budget 1`
  per scoped feature that has no judged pair yet (its `primary_context`, else its first context
  with a mapped pair), and only what is left as conform picks. Within a feature, prefer the pair
  whose precondition fits the code over the one with the highest lexical score.
- When conform is not loaded in this session, read `<registry>/skills/conform/SKILL.md` and follow it.
- A map rebuilt since the last run may have orphaned its verdicts. Let conform adopt them before it
  judges anything new, or the series silently loses verdicts already paid for.
- When the product's rules forbid the commit conform asks for, leave the map uncommitted and say so.

### `judgement`

As a judgement lens, with this step's `instructions`, filling the lens's metric fields that
use `method: 'judgement'` in their metric block. A judgement step after a script step may
read what the script wrote (the store's `latest`), never overwrite it with a second number
for the same metric in the same run.

## Units

Every measure write takes `unit` from the manifest field, never free text: `steps.mjs`
copies it, `harness.py` copies it from the map, a judgement reading passes `--unit` from the
`lens` output, and `footprint.mjs` keeps a `UNITS` table that must equal the built-in
manifests' units. A field with no `unit` is written with none. This is what keeps one metric
one series across runs (on pof, `depCount` was once written as `deps` and once as `packages`).

## An example

The registry lens bp's validation onboarded (`tests/fixtures/registry-lens.manifest.json`
holds a shorter copy the tests run):

```json
"scan": { "method": "steps", "steps": [
  { "kind": "script", "run": "node \"{registry}/scripts/registry-lens.mjs\" --project <slug> --path \"{root}\" --structure \"{structure}\" --json",
    "yields": ["registered", "topicsMapped", "judgedPct", "conformantPct", "deviations", "staleVerdicts", "leadsFiled", "leadsLanded", "appliedBetter"] },
  { "kind": "skill", "skill": "conform", "budget": 6 },
  { "kind": "script", "run": "node \"{registry}/scripts/registry-lens.mjs\" --project <slug> --path \"{root}\" --structure \"{structure}\" --json",
    "yields": ["registered", "topicsMapped", "judgedPct", "conformantPct", "deviations", "staleVerdicts", "leadsFiled", "leadsLanded", "appliedBetter"] }
] }
```
