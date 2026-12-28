---
name: cloud-dispatch
description: "Send a self-contained brief to a worker outside this session and get one branch and one pull request back for local review. Default engine: a `claude --cloud` session on Anthropic's machines, which works on branch claude/cloud-<id> and leaves a RESULT.md. It draws the same plan limits as local work (the bonus credit ended 2026-11-04), so use it when this machine is the bottleneck, not the quota. --engine key spends a lane's API key on local headless claude -p workers with budget, expiry and concurrency refusals (--lanes). Plans by default; --go launches. Also queues briefs, records lane spend, and carries templates for a nightly Managed Agents sweep. Not for a repo ahead of origin or work that needs local GPU, vault, sibling checkouts or fleet application. Invoke with /cloud-dispatch <brief.md> --repo <path> [--engine key --lane <l>] [--go], /cloud-dispatch status, /cloud-dispatch lanes, or /cloud-dispatch queue --add|--done|--list."
category: workflow
memory: none
version: 1.3.0
tags: cloud, dispatch, overflow, parallel, credits
argument-hint: "<brief.md> --repo <path> [--engine key --lane <l>] [--go] | status | lanes | queue ..."
---

# Cloud dispatch - a worker outside this session

> **A brief goes out, a branch and a pull request come back, and adopting it is a local,
> human-reviewed act.** Nothing a dispatched worker writes reaches the default branch on its own.

`<registry>` below is the ai-registry checkout this skill lives in; write it as the real path on your
machine and never commit that path. The scripts are builtins-only Node;
`node --test skills/cloud-dispatch/tests/*.mjs` pins them (Node 24 refuses a bare directory).

## 1. First: what pays for it, and is it worth it

| Engine | Runs on | Draws |
| --- | --- | --- |
| `cloud` (default) | Anthropic's machines | the claude.ai plan's usage limits, shared with every local session |
| `key` | this machine, headless `claude -p` | a lane's API key; `dispatch.mjs --lanes` shows what is left |
| Managed Agents sweep | Anthropic's machines, on a schedule | an API key |

- **The cloud engine adds no quota.** It was built to spend a promotional credit that ended on
  2026-11-04 (Help Center article 17152539; no extension published when checked 2026-12-28). **So do not
  recommend a cloud dispatch or overflow on your own: say what it draws and let the operator confirm.**
  The case for it now is that **this machine** is the limit (memory, CPU, too many local workers), or
  that the work must outlive the session. When the plan's limit is the problem, it makes it worse.
- **A lane past its `expires`, or without budget, refuses every run.** Read `--lanes` before planning
  key work. If every lane is expired, say so and stop; a new key or a new date is the operator's act.
- If a new credit appears, the operator says so. Never assume one.

The Agent tool's `isolation: "remote"` ran on the local machine when tested. It is not a third engine.

## 2. When not to use it

- **The repo is ahead of origin and the brief needs those commits.** The sync gate refuses (exit 1);
  push first. `--allow-ahead` is for the other case only (section 3).
- **The work needs this machine**: a local GPU or model, a vault, sibling checkouts under the fleet
  root, `.machine.local.json`, or fleet application. The cloud has none of them.
- **The output must not appear on a public branch.** The worker pushes its branch to origin, so on a
  public repository the branch is publication before any review.
- **The Claude GitHub App is not installed on the repository.** Then `claude --cloud` may upload a
  bundle of the local repository instead of cloning it: history of all branches plus uncommitted
  changes to tracked files, and on native Windows no file is left out for looking like a credential.
  Unpushed work leaves the machine that way. Have the operator install the app, or confirm the tree
  holds nothing private.
- **The brief needs an answer from a human mid-run.** Every escalation becomes a line in RESULT.md, and
  a question-heavy task wastes the run.

## 3. Dispatch

```
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --brief <file> --repo <path> [--model <m>] [--label <s>] [--from <skill>] [--allow-ahead] [--show-prompt] [--go]
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --status [--json]
```

- **Without `--go` it only plans**: it runs the sync gate, composes the prompt, prints the branch,
  model and prompt size, and spawns nothing. Read the plan, then add `--go`. Each run mints its own
  id, so track the id that `--go` prints, not the plan's.
- **The sync gate** (plan and `--go` alike): the origin must be GitHub; the script fetches origin and
  refuses when the default branch is ahead of it. A dirty tree only warns, and means the brief may
  name an edit the worker will not see. A composed prompt over **24000 characters** is refused.
- **`--allow-ahead`** turns the ahead refusal into a warning that lists the unpushed commits. It is
  legitimate only when the brief depends on nothing but what origin already holds; read the listed
  commits before you pass it.
- **`--go`** opens a new console window, because `claude --cloud` refuses without an interactive
  terminal, and appends one ledger row. The window closes itself once the session exists; on a failure
  it stays open for 60 seconds. Launching is Windows only; elsewhere run `claude --cloud` yourself with
  the prompt that `--show-prompt` prints.
- Default model `opus`. **Exit codes**: 0 ok, 1 refused, 2 usage or fatal.
- **Cost, measured on 2026-10-06:** about $16-17 of usage per Opus upstream-delta run of 18-19 minutes.
  The size of the delta barely moved it; the method's reading budget did. Count explicit dispatches
  yourself with `--status`; they have no cap in the script.

## 4. The landing contract, and adopting the result

Every prompt ends with a fixed contract: work on a new branch `claude/cloud-<id>` from the default
branch; never push to the default branch, force-push or merge; commit
`.cloud-runs/<id>/RESULT.md` (what was done, files changed, open questions, and a **Handoff** section
for local work); open **one** pull request titled `cloud(<id>): <label>`; and if the task cannot be
done, still push RESULT.md saying why.

**Collect** with `--status`. Each ledger row is joined with the remote: `launching`, `failed(<exit>)`
(the launcher failed), `running` (no branch yet), `branch` (pushed, no PR), `pr#<n> <state>`. `unknown`
means `gh` or origin could not be read; that is the instrument, not the run.

**Adopt locally, by hand.** The Director reviews the actual diff, never the RESULT.md summary:
`git fetch origin claude/cloud-<id>`, read RESULT.md, then read
`git diff origin/<default>...origin/claude/cloud-<id>` file by file. Then merge or close the PR. The
Handoff section is local work owed now: run it, or bank it with a return condition.

- **Generated files are regenerated, never hand-merged.** Two PRs on one bundle conflict on its index,
  rules and catalog. Merge the first; on the second's branch merge the default branch in, commit the
  merge (either side of the generated file), THEN regenerate and commit. The index stamps `changedAt`
  from history, so regenerating before the merge commit is stale. Run `build-index --check` on the
  default branch after the last merge.
- **Re-read the PR head before merging a branch you just pushed.** GitHub can keep the old head for
  about a minute; `gh api repos/<o>/<r>/pulls/<n> --jq .head.sha` must equal the sha you pushed.
- **Ledger rows in RESULT.md are appended verbatim** by the Director after the merge, lifted by script
  from the fenced block, then `upstream-check.mjs --ledger`.

## 5. Writing the brief

The worker starts with zero context: no conversation, no memory, no vault, no machine.

- **Self-contained.** State the task, the inputs, the method by reference to files in the repo, and the
  outputs, as if to a contractor who has only the clone.
- **Repo-relative paths only.** An input must exist on origin's default branch.
- **Name the output files** and what RESULT.md must report. Tell the worker to read `AGENTS.md` (or
  `CLAUDE.md`) first. The landing contract is appended for you; do not restate it.
- **Generated files last**: commit content, then regenerate, then commit the generated files.
- **Frontmatter**, simple `key: value` lines, stripped before the prompt is sent:

  ```
  ---
  cloud_ok: true          # required for queue --add; the author's claim this brief can run blind
  label: <short text>     # the PR title suffix; --label overrides
  repo: <path>            # optional local default for --repo; never reaches the worker
  from: <skill>           # which skill wrote it; --from overrides
  ---
  ```

`briefs/` holds templates that target ai-registry. Copy one to scratch, fill every `<...>` slot, delete
the slot hints, and dispatch the copy:

- [`briefs/upstream-delta.md`](briefs/upstream-delta.md) - one delta re-scan that
  `node scripts/upstream-check.mjs --due` found due.
- [`briefs/lead-corroboration.md`](briefs/lead-corroboration.md) - one bundle's inbox leads,
  corroborated or refuted with verbatim evidence.
- [`briefs/deepen-research.md`](briefs/deepen-research.md) - one deepen batch-mode worker.
- [`briefs/subject-review.md`](briefs/subject-review.md) - one pending or stale subject re-judged under
  `docs/semantic-review.md`.

## 6. The other lanes - read the reference before using one

- **`--engine key`, `--lanes`, `--lanes-init` or `--record`:** read
  `${CLAUDE_SKILL_DIR}/references/key-lane.md` first. It holds the refusals, the worker's permissions
  and why the key never sits in `ANTHROPIC_API_KEY`.
- **`queue ...`, or any skill that queues briefs for overflow:** read
  `${CLAUDE_SKILL_DIR}/references/overflow.md` first. Overflow is only useful while the cloud draws a
  different pool from the plan.
- **A nightly sweep on Managed Agents:** read [`managed/README.md`](managed/README.md) first. A
  deployment is live from the moment it is created, so it is never applied without the pause in the
  same command, and unpausing is the operator's call.

**Review is the bottleneck, not spend.** Every worker returns a pull request the Director must
diff-review. Dispatch no more than you will read.

---

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill cloud-dispatch --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"cloud-dispatch","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

- `outcome`: `shipped` (the goal landed) / `partial` / `no-op` (ran correctly, nothing to do) /
  `parked` (designed or staged, deliberately not landed) / `failed` / `aborted`.
- `difficulty`: 1 mechanical; 2 the method as written; 3 real judgment calls or one detour;
  4 dead ends, rework or an operator course-correction; 5 partial or failed on the merits.
- `effort` and `tokens-est` (the drop in the harness's remaining-token counter since the skill
  was invoked) only when your harness shows them. Never guess one.
- `result` is at most 240 characters. `comment`, at most 2000, tells a reviewer what worked,
  what the method made harder, and which instructions were wrong, missing or ignored. No
  filesystem paths or email addresses in either.
- Never read run logs during a run. They are evidence about this skill for its reviewer, and
  reading them contaminates the next measurement.

**Project learning.** Only an observation that would change a future run: one dated line under
`## Skill improvement log` in the overlay that `## Project overlay` names, as a comment if that
file is YAML, TOML or JSON. Write only into an overlay that already exists, and only when local
edits are in scope; otherwise put it in the response. Write to a memory store only when that
is authorized.

**Method learning.** Identify the installation before editing anything. Read
`.ai/registry-installation.local.json`. Verify any link's actual target. For a pinned release, a
marketplace cache, a copy or an unknown installation, report a proposal and do not edit or
relink it. For a development link, edit the registry only when that checkout is within the task's
scope, run its gates, and commit only when authorized; otherwise report a proposal.
- A lesson goes into `LESSONS.md` as `## <version used> - <YYYY-MM-DD> - <project>` with short
  bullets. Label a proposal as a proposal. Passing structural checks is not field evidence.
- Every applied change bumps the version: patch for wording, minor for a changed step, major
  for a redesign. A lesson alone needs no bump. Stamped clauses are edited in the registry's
  `docs/skill-clauses/` and re-stamped, never in one skill.
- Keep project details out of the shared method.

**Domain learning** follows `## Knowledge sync` when present. Never invent a lesson or a lead to
fill a quota.
<!-- /clause: skill-reflection -->
