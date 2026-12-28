# Several judges, one writer

Read this when you were dispatched as one of several judges, or before you split a run across
several. The map is one JSON file, so two writers lose verdicts. Judges write run files; one
session merges them.

## If you are a judge

- Judge the pairs you were given with sections 2 and 3 of the skill. Your brief replaces
  section 1: do not pick other pairs. If a pair you were given is already settled (`triage.mjs
  --context <id> --subject <slug>` says so), decline it with that reason instead of judging it again.
- **Write one file and nothing else**: `.ai/conform-runs/<worker-id>.json`, whole, in one write,
  in the shape section 4 shows. Do not touch the map, `.ai/conform-detail.json` or
  `.ai/consults.jsonl`. Do not commit, stage, stash or switch branches.
- Do not put a digest or a revision in the file. The merger stamps both.
- Every pair you were given appears in `pairs[]` or in `declined[]` with a reason. "Uncertain" is
  a decline, not a verdict.
- A subject the map does not pair goes in `declined[]` with `"context": null` and the context you
  think owns it in `reason`. The merger never adds a pair.
- Put demand lines in the run file, one object per subject:
  `"consults": [{ "ts": "<ISO>", "bundle": "<name>", "subjects": ["<slug>"], "techniques": ["<slug>"], "deviations": <n> }]`,
  where `<n>` is the subject's `deviation` count in the map once your verdicts are in.
- Name every scratch file after your worker id. Workers can share one scratch folder, and a
  generic name gets overwritten between your write and your read.
- A `registryProposal` on a pair, one sentence, is how a finding about the standard travels.

## If you dispatch the judges

1. Run `triage.mjs` first, and deal only `rejudge`, `recheck` and `unjudged` pairs. Restamps and
   declines are yours: they need no judge. Keep all pairs of one subject with one judge.
2. Each judge keeps the 3-6 pair budget. More judges, not longer lists.
3. State your premise as a guess to be tested, and say that refusing a pair or splitting a shared
   cause is a first-class result. A judge told only to find deviations will find them.
4. When they are done, print one cited line per file and read it. A line that does not say what
   the evidence claims takes that file out of the merge.
5. Merge once, as the only writer, naming the files:
   `node <registry>/scripts/merge-conform-runs.mjs <repo-root> --dry --only <a>.json,<b>.json`,
   then the same without `--dry`. Exit 3 means another merge holds the lock: wait, never delete
   the lock.
6. Missing pairs, orphans and the commit are yours (section 4).

## The run result, only when the dispatcher asks for one

A program that dispatched you may want an `rkb-run-result/1` file. Every key below is required and
no other key is accepted. `exit` is a number: 0 ran, 1 violations, 2 could not run, 3 contended.
`outcome` is `landed`, `declined`, `idled`, `contended`, `dispatched` or `held`, never a map state.
`verdicts` stays empty: the map holds the verdicts. A positive `counts.declined` needs reasons in
`declined[]`. Paths are relative to the project.

```json
{ "schema": "rkb-run-result/1", "run_id": "conform-2026-01-31-1", "skill": "conform",
  "skill_version": "1.9.0", "mode": "named", "domain": null,
  "started_at": "2026-01-31T10:00:00Z", "ended_at": "2026-01-31T10:20:00Z", "exit": 0,
  "counts": { "dispatched": 0, "landed": 1, "declined": 1, "idled": 0, "contended": 0 },
  "subjects": [{ "id": "rate-limiting", "at": "2026-01-31", "engine": "conform", "outcome": "landed",
    "points_before": null, "points_after": null }],
  "verdicts": [], "files": [".ai/registry-map.json"],
  "commits": [{ "sha": "0123abc", "branch": "main", "pathspec": ".ai/registry-map.json" }],
  "pr": null, "declined": [{ "subject": "job-coordination", "reason": "the context owns no file" }],
  "failure_signature": null, "notes": "one line, at most 280 characters" }
```

`mode` is `named`, `stale`, `arrived` or `unknown`. Write it through the registry's helper, which
refuses a bad draft: `node <registry>/scripts/lib/run-result.mjs write <draft.json> --root .
--path .ai/conform-runs/<run_id>.json`.
