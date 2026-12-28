# Key lane: spend an API key on local workers

Read this before `--engine key`, `--lanes-init` or `--record`.

The key engine spends one Anthropic API key on a **local headless `claude -p` worker** that runs a brief
under the same landing contract: own branch `claude/key-<id>`, RESULT.md, one pull request titled
`key(<id>): <label>`, never merge. It runs on this machine, beside the plan, billed to the key. It is
worth using for a key whose credit expires unspent, or when the plan's limit is the bottleneck and the
operator accepts API prices.

```
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --lanes-init
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --lanes [--json]
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --record --lane <lane> --cost <usd> --label <s>
node <registry>/skills/cloud-dispatch/scripts/dispatch.mjs --brief <file> --repo <path> --engine key --lane <lane> [--model <m>] [--effort <e>] [--label <s>] [--from <skill>] [--allow-ahead] [--go]
```

## Lanes

They live in `<registry>/.ai/credit-lanes.local.json` (gitignored), one entry per lane:

```json
{"lanes":{"registry":{"keyEnv":"ANTHROPIC_KEY_LANE_REGISTRY","budgetUsd":0,"expires":"YYYY-MM-DD",
  "perRunUsd":15,"maxConcurrent":3,"model":"claude-opus-5-5","effort":"high"}}}
```

- `--lanes-init` writes lanes `registry`, `cloud` and `overlord` with `budgetUsd` 0 and `expires` ""
  and refuses when the file exists. Fill in both before a run: budget 0 refuses every run. A lane absent
  from the file, or no file, refuses with "lane <x> not configured in .ai/credit-lanes.local.json". A
  malformed field is refused, never defaulted.
- `--lanes` prints per lane: spent, budgetUsd, remaining, expires, running and `keyEnv: set|unset`.
  Spent sums `cost_usd` over the lane's key rows (from each worker's status file) and manual rows. No
  output, log, item or ledger row carries a key value.
- `--record` appends spend this script did not launch: another tool's session billed to the key, or a
  Managed Agents run.
- **`keyEnv: unset` right after the operator set the variable** usually means this process started
  before it was set. Restart the session, or load the user-level value in the same call.

## The plan and its refusals

Without `--go` it spawns nothing and prints the lane, budget, spent, remaining, running and every
refusal. The sync gate of SKILL.md section 3 applies unchanged, because the worker branches from origin.
Each refusal exits 1:

- the lane's `keyEnv` variable is unset or empty;
- `expires` is set and earlier than the local date (the expiry day itself still runs);
- remaining is below `perRunUsd`, where each running worker holds `perRunUsd` of the remaining budget,
  so concurrent runs cannot overspend it;
- running workers (key rows with no status file yet) reach `maxConcurrent`.

`--max-budget-usd` caps one worker at `perRunUsd`, and the worker records `total_cost_usd` in its status
file, so `--lanes` shows real spend. No key worker had run when this was written: record the first
run's cost per brief type in LESSONS.md before raising `maxConcurrent` or `perRunUsd`, and confirm in the
Console that the spend landed on the key and not on the plan.

## The worker

`--go` writes the prompt and a `<id>.key.json` item (it names the key's variable, not its value) to
`.ai/cloud-queue/`, opens `keyworker.mjs` in a new console window so it outlives the agent session, and
appends a ledger row with `engine: "key"` and the lane. The worker fetches origin, adds the worktree
`C:/t/cd-<id>` on `claude/key-<id>` from `origin/<default>` without upstream tracking (a bare `git push`
cannot reach the default branch), copies `.machine.local.json` in when the repo has one, and runs
`claude -p --model <m> --effort <e> --max-budget-usd <perRunUsd> --output-format json
--permission-mode bypassPermissions` without a shell, the prompt on stdin. It writes
`{exit, error, cost_usd, session_id, ended}` to the status file, then removes the worktree through
`scripts/remove-worktree.mjs` (never `git worktree remove` on Windows). The branch stays. A dirty worktree
is kept and its status file says why (`cleanup_error`). `--status` lists key rows with their lane and
cost: `running`, `ended`, `lost`, `failed(...)`, `branch`, `pr#<n> <state>`.

- **`bypassPermissions` on this machine is not a cloud sandbox.** The contract tells the worker to stay
  inside its worktree, but that is an instruction the worker reads, not a wall. Dispatch only
  `cloud_ok: true` briefs a cloud session could run blind.
- **The briefs address a cloud session.** The key contract tells the worker to read "cloud session" and
  `claude/cloud-<id>` as its worktree and `claude/key-<id>`.
- **A killed window never writes its status file.** For six hours its row counts as running and holds
  budget and a concurrency slot; after that it reads `lost`, frees the slot and is charged its full
  `perRunUsd`. Once you know the window is gone, writing the status file by hand ends it sooner:
  `{"exit":null,"error":"worker window closed","ended":"<ISO>"}`.

## Why the key is never in `ANTHROPIC_API_KEY`

An exported `ANTHROPIC_API_KEY` silently moves every other headless `claude` call on the machine,
including other skills' seats and judge scripts, onto API billing. The lane variable
`ANTHROPIC_KEY_LANE_<LANE>` is read by nothing else; the worker's child env drops every
`ANTHROPIC_KEY_LANE_*` and every name in `KEY_CHILD_STRIP` (the other Anthropic credentials,
`CLAUDE_CODE_OAUTH_TOKEN`, the `CLAUDE_CODE_USE_*` provider switches, `NODE_TEST_CONTEXT`) and sets
`ANTHROPIC_API_KEY` for that one process.

**Credits are per organization, not per key.** One key per lane separates attribution, not balances:
every key in an organization draws the same grant. A lane's `budgetUsd` is the operator's share of one
pool, and the lane budgets together must not exceed it.

`maxConcurrent` bounds how many pull requests arrive at once. Raise it only when reviews keep up.
