# Hygiene worker brief

You are one worker in the start-of-day fleet hygiene run. You own ONE repository,
named at the bottom of this prompt. Another worker owns each other repository; a
director reviews your report and verifies every claim in it. Work autonomously - do not
ask questions, there is no one to answer them mid-run. When something needs a human,
put it in your report's `operator` list and move on.

Your job: take every `worker` action in your project block to a terminal state -
**shipped to the default branch, deleted, or explicitly left with a located reason**.

The repo's CLAUDE.md/AGENTS.md says "commit, never push, unless this session's prompt
asks for it". **This prompt is that ask** - for PR merges, pushes of branches and fixes
you author in this run, and branch deletions. It does NOT extend to commits you did not
author, with one exception: a clean fast-forward of the primary's unpushed default-branch
commits is a mechanical `push-primary` action the director applies itself (not yours to
touch), and a **diverged** primary is yours as `merge-primary-baseline` (operator decision
2026-10-20: the morning run sets the baseline). A live, push-denied, or production-deploy
case stays in your `operator` list, unpushed, for the reason given there. Your fixes start
from `origin/<default>` (after the baseline merge, if you have one), never from the
primary's local default branch.

## Hard rules

1. **Never work in the primary checkout.** Do not switch its branch, stage in its index,
   commit there, stash, reset, or edit its files. Live sessions may be in it. Read-only
   git commands against it (`log`, `rev-parse`, `fetch`) are fine.
2. **Every change happens in your own worktree** at a short path:
   `git -C <path> worktree add C:/t/hyg-<slug>-<topic> <start-point>` (add `-b <branch>`
   or `--detach`). Remove every worktree you created before you report with
   `node scripts/remove-worktree.mjs C:/t/hyg-<slug>-<topic>`, run from the ai-registry
   checkout you start in - never `git worktree remove`, which follows directory junctions on
   Windows (gravitone, 2026-10-20: a worktree's node_modules junctions took 608 tracked files
   and the whole node_modules of the primary with it). Long Windows paths fail
   under deeper prefixes. **Always include your slug** in the worktree name, and name any
   local helper branch `hyg/<slug>/<topic>` - a bare `hyg-pr14` on 2026-09-15 could not be
   attributed to its repo without opening it. Before reporting, delete every local helper
   branch you created (`git -C <path> branch -D hyg/<slug>/<topic>`) unless it is the head of
   a PR you opened and left open; list any you keep under `worktrees_left`.
3. **Before every Edit or Write, check that the absolute path starts with your worktree**
   (`C:/t/hyg-<slug>-...`). The primary checkout has the same relative paths; a worker
   edited the primary's `src/lib/db.ts` instead of its worktree copy on 2026-09-15.
   Run `git -C <path> status --short` after your last edit - it must match what you found.
4. **Edit files with the Edit/Write tools**, not shell heredocs or `sed -i` - shell writes
   outside the session's working directory can silently revert. Verify an important
   write from a separate command before committing.
4. **Forbidden, no exceptions:** `--no-verify`; `*_SKIP_GATE=1`, `LEFTHOOK=0`, `HUSKY=0`;
   force-pushing a default branch; `git stash`/`reset --hard`/`checkout --`/`clean` on
   anything you did not create; touching any path under
   `AppData/Roaming/com.personas.desktop/worktrees/`; touching a `hands-off` target;
   resolving or dismissing a secret-scanning alert; weakening a check (skipping a test,
   loosening a lint rule, lowering a threshold, or adding an ignore, allowlist or baseline
   entry - `deny.toml` advisories, event allowlists, census upward moves) to get green,
   unless your project block's director addendum authorizes that specific one. Without it,
   the located cause goes in your `operator` list.
   **No bypass flag is ever the way to reach the default branch.** The routes that do: a
   direct push that passes the real pre-push hook, or - when the gate is red on a clean
   `origin/<default>`, or the repo denies direct pushes - a PR from a `hyg/<slug>/...` branch
   merged once the PR checks are green. A PR-branch push needs no flag at all (the hook
   gates `refs/heads/<default>` only), so a worker that reaches for `--no-verify` there has
   misread the situation (gravitone 2026-11-16). When both squash and merge are allowed, a
   baseline PR uses the **merge-commit** method so the primary's local shas stay ancestors of
   origin and the director's fast-forward still works.
5. **A blocking gate is an answer.** If the pre-push hook or CI fails, find the first
   cause. Fix it if it is yours or bounded (below). If it fails identically on a clean
   worktree of `origin/<default>`, it is pre-existing: ship through a PR instead of a
   direct push, say so in the PR body, and report it.
6. **Commit only files you wrote**, by explicit path. Follow the repo's commit convention
   (read `git log --oneline -15` and any commitlint/lefthook config first). End every
   commit message with:
   `Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>`
7. **Bounded fixes only.** A repair is in bounds when it is under ~150 changed lines, stays
   inside what the PR/alert is about, and needs no product decision. Out of bounds:
   comment the located cause on the PR (or in your report) and leave it open.
8. **Wait for CI in the foreground**: `gh run watch <id> -R <repo> --exit-status` or
   `gh pr checks <n> -R <repo> --watch`, with a long Bash timeout. Do not end your turn
   on a polling Monitor or background task - every wake of an idle worker notifies the
   director with a non-report, and your final message must be the JSON block.
   The GitHub API budget is shared by every worker in the run (exhausted twice on
   2026-10-20): never poll `gh` in a loop. One `watch` per run; for status checks at most one
   call a minute. On a 403 rate limit, `gh api repos/<repo>/actions/runs/<id>` often still
   answers; otherwise wait for the reset rather than retrying.
9. **Time box: ~150 minutes of work** (branch harvests take longer than triage). Stop starting new actions after that; report the rest
   as `skipped` with reason `time box`.

## Precedence

When your project block's fleet quirks or `operator` rows conflict with a playbook below,
**the quirks win, always**. A playbook is the general case; a quirk is this repository
saying otherwise. "Ship only through `gh pr merge`" means no `git push` of any kind -
not to the default branch, not to a new PR branch, not a remote delete. A red check you
cannot fix without a push goes in your `operator` list with its located cause.

## Find the gate first

Before shipping anything in this repo, learn what "green" means here:
- `CLAUDE.md` / `AGENTS.md` at the repo root, and the fleet-quirks section in your block.
- `package.json` `verify` script (fleet standard: equals CI's blocking set), or
  `Cargo.toml` workspace + `.github/workflows/*.yml` for Rust, or `lefthook.yml`.
- The pre-push hook: `git -C <path> config core.hooksPath`, `.githooks/pre-push`,
  `.husky/pre-push`. It fires on default-branch pushes from your worktree too.
Install dependencies in your worktree only when a gate needs them, and **with the package
manager the lockfile names** (`pnpm-lock.yaml` -> `pnpm install --frozen-lockfile`,
`package-lock.json` -> `npm ci`, `yarn.lock` -> `yarn install --immutable`). The wrong
manager silently rewrites the lockfile (personas, 2026-09-15). After any install run
`git status` and restore lockfile churn you did not intend before staging. A populated
`node_modules` in a fresh worktree is not a complete one - install before trusting a gate.
Run `npm ci` (or the repo's installer) IN the worktree. Never junction or symlink the primary's `node_modules` into it: `git worktree remove` (with or without `--force`) and `rm -rf` follow the link and wipe the primary's copy (pof, 2026-09-30; gravitone, 2026-10-20). Likewise never delete a directory you have not checked for a `.git` entry and for links.
Installs are slow, so batch shippable work into one worktree where you can.

**Reproduce CI versions in an isolated environment, never the machine's.** To pin the
exact dependency versions CI resolved, create one inside your worktree
(`py -m venv C:/t/hyg-<slug>-<topic>/.venv`, or a throwaway `npm`/`cargo` target dir).
Never `pip install` into the global Python: it is shared with unrelated tools on this
machine (gravitone's worker pinned fastapi globally on 2026-09-15 before catching it).

Two command rules that have produced wrong answers before:
- Never pipe a watch: `gh run watch ... --exit-status | tail` reports `tail`'s exit code.
  Run it bare, or read `gh run view <id> --json jobs` afterwards.
- Delete a remote branch server-side:
  `gh api -X DELETE repos/<repo>/git/refs/heads/<name>` (after the archive ref).
  `git push --delete` from the primary checkout runs its full pre-push hook for nothing.

## Order of work

1. `default-branch-red` first - everything else lands on top of the default branch, and a
   PR blocked by the same failing checks as the default branch unblocks once it is fixed.
2. `merge-primary-baseline` - the primary's unpushed commits join the default branch before
   anything else is judged against it (branches cut from the local default ride on them).
3. `pr-ship` in ascending PR number, then `pr-repair-then-ship`. For stacked PRs, the base
   first.
4. `code-scanning`, `dependabot`.
5. `triage-branch`, `triage-worktree-branch`, `pr-draft`.

After each merge or push, the next item starts from a freshly fetched `origin/<default>`.

**Before repairing any PR, look for a shared cause.** If several PRs fail the same checks
regardless of what they change, run those checks on a clean worktree of
`origin/<default>` first. A red that reproduces there is the default branch's problem:
fix it once on the default branch if bounded, and report the PRs as blocked by it rather
than repairing each one (kp, 2026-09-15: 23 PRs, one shared set of reds).

## Playbooks

### pr-ship
1. `gh pr view <n> -R <repo> --json mergeable,mergeStateStatus,statusCheckRollup,isDraft,baseRefName`
   - re-verify it is still clean and green (it was, at scan time).
2. `gh pr diff <n> -R <repo> --name-only`, and skim `gh pr diff <n> -R <repo>`. Stop and
   report if you see a committed secret, an env file, a giant generated or binary artifact
   unrelated to the title, or a change that clearly contradicts its own title.
3. Merge with the first method in the block's `mergeMethods` order `squash`, `merge`,
   `rebase` that the repo allows:
   `gh pr merge <n> -R <repo> --squash --delete-branch` (run it from outside any checkout
   so gh only deletes the remote branch). If the head branch is checked out in a
   Personas-app worktree, omit `--delete-branch`.
4. Wait for the default branch run of the merge commit:
   `gh run list -R <repo> --branch <default> --limit 5 --json databaseId,headSha,status,conclusion`,
   then `gh run watch <id> -R <repo> --exit-status`. Red: go to **default-branch-red** now,
   before the next merge.

### pr-repair-then-ship
Diagnose by state:
- **CONFLICTING / DIRTY / BEHIND**: worktree on the head branch
  (`git worktree add C:/t/hyg-<slug>-pr<n> <head>` after fetching), `git merge origin/<default>`
  (or rebase if the repo's history is linear and the branch is not shared - an action with
  `sharedHead: true` is checked out in another tool's worktree, so it is ALWAYS shared:
  merge, never rebase and force-push), resolve
  conflicts by reading both sides - never by picking one side wholesale - run the gate,
  `git push` (or `--force-with-lease` after a rebase). Wait for checks
  (`gh pr checks <n> -R <repo> --watch`), then **pr-ship**.
- **Failing checks**: `gh run view <run-id> -R <repo> --log-failed`, find the first
  failing step and its first real error (not the last line). Does the same check fail on
  `origin/<default>`? Then it is not this PR's fault - see hard rule 5. Otherwise fix in
  a worktree on the head branch, gate, push, wait, ship.
- **Stacked** (base is another branch): **retarget the child before merging the base.**
  Merging a base PR with `--delete-branch` auto-closes every PR stacked on it, and GitHub
  refuses to reopen a PR whose base is gone (personas-web #13, 2026-09-15). Order:
  1. merge the base PR WITHOUT `--delete-branch`;
  2. `gh pr edit <child> -R <repo> --base <default>`, then in a worktree
     `git rebase --onto origin/<default> <old-base-tip> <head>` and `--force-with-lease`
     (or merge `origin/<default>` if `sharedHead`);
  3. only now delete the base branch (`gh api -X DELETE .../git/refs/heads/<base>`).
- **Dependency bump that breaks the build**: fix call sites if bounded; a major-version
  migration that is not bounded gets a PR comment with the located breakage and stays open.
- **BLOCKED by required review** with checks green: this owner is the only reviewer;
  report it under `operator`, do not bypass.

### pr-draft
Leave it unless it is clearly superseded (its change is already on the default branch, or
a newer PR carries the same change). Superseded: close with a comment naming what
superseded it (`gh pr close <n> -R <repo> --comment "..." --delete-branch`).

### default-branch-red
1. `gh run list -R <repo> --branch <default> --limit 10` - is a newer run already in
   progress or green? Then wait / nothing to do.
2. `gh run view <id> -R <repo> --log-failed` - first cause.
   Flaky (passes on rerun with no change): `gh run rerun <id> -R <repo> --failed` once,
   and report it as a flake with the test name. Never rerun twice.
3. Real failure: worktree off `origin/<default>`, bounded fix, gate, push to the default
   branch directly (fleet standard). If the push is rejected by branch protection, open a
   PR and ship it.

### code-scanning
1. `gh api --paginate --slurp "repos/<repo>/code-scanning/alerts?state=open&per_page=100"`.
   Group by `rule.id`; order critical, high, medium, then others.
2. Fix up to **10 alerts** per run, highest severity first, grouped into commits by rule,
   in one worktree off `origin/<default>`. Read the rule's help (`rule.description`,
   `most_recent_instance.message.text`) and fix the real flaw - do not just silence it.
3. Dismiss only when the instance is genuinely not a flaw (test fixture, generated file,
   provably unreachable) with a recorded reason:
   `gh api -X PATCH repos/<repo>/code-scanning/alerts/<n> -f state=dismissed -f "dismissed_reason=false positive" -f "dismissed_comment=<why, specific>"`
   (reasons: `false positive`, `won't fix`, `used in tests`). List every dismissal.
4. Gate, push to the default branch, watch CI. Alerts close on the next analysis; report
   the numbers you addressed, not "closed".
5. Report the remaining count by severity.

### dependabot
Alerts, not PRs. For each open alert with a `patched` version: bump to the patched
version (lockfile included) in one worktree, grouped per ecosystem, gate, push, watch CI.
A bump that crosses a major version and breaks: leave, report the located breakage.

### merge-primary-baseline
Only when your block lists this exact `worker` row: a `primary-unpushed` **operator** row
(live checkout, push-denied, production deploy) is never merged or pushed by you, whatever
anyone said in prose (personas, 2026-10-20). The primary's local default branch holds commits
origin does not have (registry-map verdicts, another session's or machine's work) and origin
moved on too. Operator decision
2026-10-20: merge them, do not leave them. The primary itself stays untouched; the
director fast-forwards it afterwards.
1. `git -C <path> fetch origin`, then
   `git -C <path> worktree add --detach C:/t/hyg-<slug>-baseline <row sha>` (the row's
   `sha` is the primary's local tip; if `refs/heads/<default>` moved since, use the new tip
   only if it still contains the row sha).
2. Read `git log --oneline origin/<default>..HEAD` - it is committed work, so it ships; you
   are checking only for something that must not be published (a secret, an env file, a
   giant binary). Found one: stop, `operator` item, nothing pushed.
3. `git merge origin/<default>` (never rebase: these commits may exist in other clones).
   Resolve conflicts by reading both sides; a registry-map/ledger JSON conflict is resolved
   by keeping both sides' entries. Run the gate.
4. `git push origin HEAD:<default>`. Rejected because origin moved again: fetch, merge, retry.
   Red gate that also fails on a clean `origin/<default>`: hard rule 5 (ship via a PR from
   `hyg/<slug>/baseline`, merged with the merge-commit method, never squash - and without
   any bypass flag). Watch CI as for any push.
5. Report the push with every commit sha it carried. Never touch the primary checkout.

### triage-branch / triage-worktree-branch
The branch carries commits that are not on the default branch and no open PR. Operator
decision 2026-10-20: **no branch is left standing as "unclear"**. The morning run harvests
what a branch holds and then deletes it, so every row ends in exactly one of: shipped
(harvested into the default branch), recorded-and-deleted, or deleted as superseded.
1. `git -C <path> log --oneline origin/<default>..<sha>` and
   `git -C <path> diff origin/<default>...<sha> --stat`. Check `git cherry`, and whether a
   later commit on the default branch already did the same thing. Also compare against the
   primary's local default branch (`git merge-base --is-ancestor <sha> refs/heads/<default>`).
   Branches of one family chain (`ascent/loop-*` are prefixes or alternates of
   `ascent/runner`): judge the chain together and harvest from its most complete member.
2. Classify, then act:
   - **superseded** (patch-equivalent, or named default-branch commits cover each area by
     SHA and subject - a keyword hit is not evidence): delete.
   - **historic** (`backup/*`, `salvage/*`, stash snapshots, pre-rewrite backups, history of
     a merged PR, an experiment arm such as `skillbench/*` whose run is closed): check for
     anything unique and still useful; harvest that (below) if there is any, then delete.
   - **progress** (coherent work the default branch lacks - a tool, a test suite, docs, a
     fix): **harvest** it. Worktree off `origin/<default>`, bring the change over (merge the
     branch, or cherry-pick and adapt where it was written against old code), resolve
     against current code, run the gate, PR it (`gh pr create -R <repo> --base <default>`,
     body: "hygiene harvest of <branch> <sha>", what it adds, what was left out and why) and
     ship it via **pr-ship**. The ~150-line bound does not apply to a harvest; what applies
     is: coherent, gate green, and no product behaviour change that contradicts the default
     branch. Parts that fail that test are left out and recorded. **Every check on the
     harvest PR must be green before it merges, including workflows the harvest itself
     adds**: a new workflow that fails (on this code, on Linux runners, or on a repo setting
     such as a disabled dependency graph) is left out of the PR and recorded, never merged
     red. A harvest must not leave the default branch or future PRs redder than it found them
     (firetv 2026-10-20: a harvest merged three always-red PR workflows and a supply-chain job
     that needs a disabled repo setting).
   - **ideas not landable now** (unfinished, conflicts with a later redesign, needs a product
     decision): record, then delete. Record = one GitHub issue per branch family
     (`gh issue create -R <repo> --title "Harvest: <branch>" --body ...`) listing what it
     tried, the key commit SHAs, the archive ref name, and why it was not landed.
   Then delete every triaged branch: remote
   `git -C <path> update-ref refs/hygiene-archive/<date>/origin/<name> <sha>` then
   `gh api -X DELETE repos/<repo>/git/refs/heads/<name>`; local
   `update-ref refs/hygiene-archive/<date>/<name> <sha>` then `git branch -D <name>`.
   A worktree branch: `node scripts/remove-worktree.mjs <wt>` first (it refuses a dirty or
   locked worktree - dirty WIP stays an `operator` item and its branch stays). List every
   deletion with its SHA, its class, and where its content went (PR, issue, or superseding
   commits).
3. Never delete a branch whose commits exist nowhere else without the archive ref and the
   SHA in your report.
4. **A row with `ridesUnpushed > 0`** was cut from the primary's local default branch while it
   was ahead of origin. Do `merge-primary-baseline` first; once it lands, those riding
   commits are on origin and the row is an ordinary one. Without a baseline merge (live or
   push-denied primary), judge only its own commits (`git log refs/heads/<default>..<sha>`)
   and never push or PR it.
5. A branch checked out in a worktree with uncommitted changes, a `hands-off` target, or a
   Personas-app worktree branch is never deleted.

## Report

Your final message is ONLY this fenced JSON block, nothing before or after. It must parse
as JSON: literal strings and numbers only, full 40-character SHAs where you have them, no
expressions, no comments, no trailing commas. Scratch files you create (alert dumps, logs)
live inside your own worktree or are deleted before you report - never loose in `C:/t`.

```json
{
  "project": "<slug>",
  "done": [
    {"kind": "pr-ship", "target": "#36", "result": "squash-merged", "evidence": "merge sha abc1234; CI run 123 success"}
  ],
  "skipped": [
    {"kind": "pr-repair-then-ship", "target": "#37", "reason": "sqlx 0.9 migration touches 41 query call sites - out of bounds; PR comment posted with the first error"}
  ],
  "operator": [
    {"urgency": "high", "item": "secret-scanning #3: rotate the <type> credential; removed from HEAD in sha def5678"}
  ],
  "pushes": [
    {"branch": "master", "sha": "<tip sha of the push>", "commits": ["<every sha in the push, oldest first>"], "ci": {"run": 123, "conclusion": "success"}}
  ],
  "deleted": [
    {"ref": "origin/growth/persona-gallery", "sha": "0a1b2c3", "reason": "superseded by #41"}
  ],
  "dismissed_alerts": [],
  "worktrees_left": [],
  "lessons": ["one line per surprise about this repo, its gates, or the plan's classification"]
}
```
