# Friend evidence matching

Read before judging earlier branches (Phase 0, step 2) and before Phase 1a. How sibling records become
a seed (deviations) and a filter (the rejection set) without matching too much or too little.

## Where to read

- Gitignored evidence (backlog digest, sweep history, local run logs) exists only in the **main
  checkout**. Read it there, or it looks absent.
- Tracked evidence (`.ai/registry-map.json`, `.ai/directions/ledger.jsonl`) is read from
  `<base_branch>`, so it matches the code being changed.
- What this loop owes outside the vault (`.ai/consults.jsonl`, `.ai/registry-leads.jsonl`, the run log)
  is written in the main checkout. Some repos track the consults log.

## Judging earlier friend branches

A branch or session belongs to this area when its slug, the part between `worktree-friend-` and the
trailing `-HHMMSS`, starts with the area name (singular and plural folded) or names a context in scope,
or when its session note's `Area:` does. Add branches named in `Friend/sessions/*.md` that no longer
exist.

- **shipped**: merged into `<base_branch>`; or deleted, and its last recorded commit is an ancestor
  (`git merge-base --is-ancestor <sha> <base_branch>`); or deleted, and a cycle title from its note
  appears in `git log <base_branch> --since=<session date> --fixed-strings --grep "<title>"` (a squash or
  rebase merge).
- **soft reject**: unmerged with its last commit over 14 days old, or deleted with no shipped signal.
  Its titles are skipped this session. They never enter `passes.md`: no person said no.
- **pending**: unmerged and younger than 14 days. No verdict.

None at all: `merges: none yet`.

## Registry deviations

1. Pairs = the `subjects[]` with `state: "deviation"` of each context in scope.
2. Drop pairs whose own `stale` is `true`. The map's top-level `staleSubjects` is not a per-pair verdict.
3. Drop pairs the rejection set matches. Only then rank (`confidence`: strong before probable, then
   `score`) and keep 5. Ranking first lets rejected pairs crowd out every live one.
4. A pair names no technique. Read the subject's golden path, then its techniques' `use_when`, and take
   the one the pair's `evidence` matches: `standard: <subject>/<technique>`.

## The rejection set

| Source | Match on | Effect |
| --- | --- | --- |
| `.ai/directions/ledger.jsonl` `declined` | subject without its bundle prefix (`software-engineering/x` = `x`) plus the direction slug from `proposal` | that direction is never proposed again; others on the subject stay open |
| ledger `deferred` | same | blocked until its return condition holds |
| ledger `accepted` | same | in flight until its work is merged into `<base_branch>` (the proposal's branch merged, or `.ai/applied.jsonl` records it), then it expires. A row never bans a whole subject |
| `Friend/passes.md`, `$VAULT/Explorer/passes.md` | every section whose name contains the area or a sub-area, then title and one-line What | hard drop |
| scan-sweep backlog digest (`backlogDigest` in `.claude/scan-sweep/config.md`, default `.personas/backlog-digest.json`), `titles.rejected` | title or a close synonym | hard drop |
| the same digest, `titles.accepted` and `titles.pending` | title | in flight, do not duplicate |
| `/perfect` direction notes (`<its vault>/directions/*.md`, vault in `.claude/perfect/config.md`) with `status: rejected` or `dropped` | slug plus a context in scope | hard drop |
| `.claude/scan-history/scan-sweep.jsonl`, rows with `strategy: "develop"` under 14 days old | context in scope | capability was just added there, do not redo it |
| earlier friend branches, soft reject | cycle title | skipped this session, not banned |

Count drops per source for the `Evidence:` header.
