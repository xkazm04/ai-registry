# Lane `contexts` - map, repair, export

Read [bridge.md](bridge.md) first: `$B`, `AUTH` and `JSON` below come from its block, in the same
shell call.

## 1. Look before you scan

- **Is the database empty while the repo has a map?** A project registered recently holds zero
  contexts, and the `context-map.json` in the repo is history from an earlier record or another
  tool. The export writes what the DATABASE holds, not a merge, so on a fresh record a
  whole-repo sweep is safe and a **partial sweep is destructive**: everything outside the scanned
  subtrees leaves the file. One partial sweep took a map from 670 covered files to 203. If the
  database count is far below the file's, you owe a full sweep.
- **Is the map declared?** A committed `context-map.json` with `"declared": true` at the top level
  is the project's own statement. A scan reads it instead of exploring, and the export refuses to
  overwrite it (400). Do not sweep: propose edits to that file.
- Otherwise **the database is the authority**. A file that disagrees with it is a stale export
  or another tool's artifact.
- Note whether `context-map.json` and `CLAUDE.md` are clean in git now; step 5 needs it.

## 2. Sweep by subtree

**A whole-tree scan silently under-maps anything beyond a few hundred files.** Contexts reach the
database only as messages parsed from one session's output, so that session runs out of room and
stops, and the result looks exactly like success. On a repo of about 4,400 files one whole-tree
pass mapped 9% and reported completion; the same tree swept by subtree reached 89%. A whole-tree
rescan also deletes every unpinned context it does not re-emit.

1. Partition into subtrees of about 50 to 500 source files (feature or module directories). For an
   under-covered map, take them from the instrument's unmapped list. Show the operator the
   partition before spending tokens, and save it in `Sweep.md`.
2. **Keep the partition disjoint: `subtree` is a path prefix.** A scan replaces the contexts that
   lie entirely inside its scope, so scanning a parent after its children swaps the fine map for a
   coarse one. Scan leftover small directories one by one, or leave them unmapped and say so. Never
   reach for the parent to sweep up a tail.
3. Launch 3 to 4 at a time; the guard is per scope, so they do not block each other.

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/scan-codebase" \
  -d '{"project_id":"<id>","root_path":".","subtree":"src/features/agents"}'
curl -s "${AUTH[@]}" "$B/dev-tools/scan-status/<scan_id>"
```

`root_path` must be the registered root or a directory inside it; `"."` is the normal case.
Incremental is the same route with `"delta_mode": true` and no `subtree`. It is refused when the
app has no file-hash cache for the project: sweep the subtrees instead of accepting a full rescan.

**Read these lines on every scan:**

- `[Coverage] Mapped N of M ... (P%)` - under 90% means that subtree did not finish: split it and
  re-run. Slightly over 100% is normal; several hundred percent means it claimed documents or
  untracked files, which `prune-nonsource-contexts` removes.
- `[Warning] N context(s) span the ... boundary` - older contexts that cross your partition were
  left in place and now share files with the new ones. Step 4 retires them.
- `[Skipped] Context ... every path was generated or non-source` - the files are outside what a
  context may own. It may own hand-written code (`rs ts tsx js jsx mjs cjs py go java kt swift c cpp
  cc h hpp cs rb php scala lua ex exs vue svelte sql css scss`), not vendored, generated or locale
  trees, dot-directories, or `json md toml yaml`. Documents count only in a repo with fewer than 20
  code files.
- `[Milestone] Reconciled context links: N restored, M dropped` - features and KPIs are re-attached
  by context name. Dropped ones need `kpi-rebind` (step 4).

## 3. Measure the whole

Run `map-coverage.mjs` again on a fresh `GET /dev-tools/contexts/<id>`. Trust this number over the
per-scan ones: several faults in this pipeline were invisible per scan and obvious in the total.
Re-scan what it still lists as unmapped, or name it in the report with the reason.

## 4. Repair

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/dedupe-context-groups"    -d '{"project_id":"<id>"}'
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/prune-nonsource-contexts" -d '{"project_id":"<id>"}'
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/merge-context-groups" \
  -d '{"project_id":"<id>","delete_empty":true,"merges":[{"from":"Execution & Quality Data","into":"Execution Engine"}]}'
```

- `dedupe-context-groups` moves contexts, then deletes the empty twin: free on a clean map.
- `prune-nonsource-contexts` keeps code paths only. **Never run it on a repo with fewer than 20
  code files**: there the documents are the map.
- `merge-context-groups` takes explicit pairs. A large sweep adds overlapping groups, and the
  overlap is semantic, so you pick the pairs, at the end. Unknown names come back in
  `unknown_pairs`.
- **`dedupe-contexts` loses files.** It keeps the pinned or oldest row of each name and deletes the
  others without merging their paths. Run it only for names the instrument marks `identical
  files`. For `DIFFERENT files`, re-scan the smallest subtree that holds both.
- **Micro-contexts** (averages far below 10 files): `consolidate-contexts` with `"dry_run": true`
  returns a merge plan toward 10 to 30 files that keeps KPIs and features attached. Show the plan,
  then run it without `dry_run`.

**Retiring a context** (`retire-contexts` `{"project_id","context_ids":[...]}`) deletes rows for
good and unbinds what points at them. Candidates are the ones the instrument lists as "every file
also owned elsewhere". For each: find KPIs bound to it (`GET /dev-tools/kpis/<id>`), re-point them to
the context that now owns those files (`kpi-rebind` `{"kpi_id","context_id"}`), then retire, then
re-measure. Two contexts can each be redundant because of the other, so never retire the list in
one call. A context whose files have no other owner is not superseded: keep it, whatever its age.

## 5. Export and commit

Repairs change the database and leave the exported files stale, and those files tell every agent in
the repo how to scope its edits. So export last:

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/export-context-map" -d '{"project_id":"<id>"}'
```

It rewrites `context-map.json` and the generated block in `CLAUDE.md`. In a repo that has only
`AGENTS.md` it creates a `CLAUDE.md`: say so, and leave that file uncommitted for the operator to
decide.

When both files were clean before the export and the repo tracks them, commit them by path. If
`CLAUDE.md` already held someone else's edits, leave it out and report it.

```sh
git commit -m "chore(context-map): rebuild" -- context-map.json CLAUDE.md
```

## 6. Re-register with the registry

The registry map is a join over the context map you just rewrote. Resolve the registry root
(`.ai/manifest.yaml` -> `registry.local`, default `../ai-registry`; `$AI_REGISTRY_DIR` wins). With no
registry declared, skip this step and say so.

```sh
node <registry>/scripts/build-registry-map.mjs --project <slug>
node <registry>/scripts/build-registry-map.mjs --project <slug> --churn
```

The first rewrites `.ai/registry-map.json`, carrying every verdict forward. The second prints only
the churn report. Show it to the operator as is: `orphanedVerdicts` (a deleted context's verdicts
are kept under `orphans[]`; `/conform` or `/straighten` adopts or drops them, never delete them by
hand), `renamedContexts` (verdicts carried under `renamedFrom`) and `arrivedContexts` (never judged;
`/conform` picks them after its stale pairs). Then commit the map and nothing else:

```sh
git commit -m "chore(registry-map): rebuild after context-map rebuild" -- .ai/registry-map.json
```

Never `git add -A` here. Skip the commit only when the rebuilt map is byte-identical to the committed
one, and say so.
