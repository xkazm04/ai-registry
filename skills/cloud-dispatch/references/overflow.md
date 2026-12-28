# Queue and overflow

Read this before queueing a brief or installing the hook.

**Arm it only while a cloud session draws a different pool from the local plan.** That was true of the
promotional credit, which ended on 2026-11-04. Without such a credit, a cloud session counts against
the same limit that just stopped the local one, so overflow ships work that cannot run. Then: do not
install the hook, remove it if `~/.claude/settings.json` still has it, and use the queue only as a list
of briefs that may be dispatched by hand. The operator re-arms it when a new credit exists.

## Why it is prepared beforehand

A seat limit blocks every session on the seat at once, so overflow cannot be a decision a session makes
when it hits the wall. It is prepared beforehand and fired by the harness.

```
node <registry>/skills/cloud-dispatch/scripts/queue.mjs --add <brief> --repo <path> --from <skill> [--allow-ahead]
node <registry>/skills/cloud-dispatch/scripts/queue.mjs --done <id>
node <registry>/skills/cloud-dispatch/scripts/queue.mjs --list [--json]
node <registry>/skills/cloud-dispatch/scripts/overflow.mjs      # StopFailure hook; reads stdin JSON
```

1. **Before dispatching each local worker**, write its brief as a cloud-eligible file with
   `cloud_ok: true` and `queue.mjs --add` it. `--add` refuses a brief without `cloud_ok: true`.
   `--allow-ahead` stores `allow_ahead: true` on the item and the hook passes it through; the rule for
   using it is the one in SKILL.md section 3.
2. **When the local worker returns**, `queue.mjs --done <id>`. A done item never ships.
3. **When the seat hits its limit**, Claude Code fires `StopFailure` with `error: "rate_limit"`;
   `overflow.mjs` ships the still-`queued` items oldest first through the same dispatch path, at most
   **6 per local calendar day per machine** (counted from the ledger's overflow rows). A refused item
   (its repo went ahead of origin) is marked `refused` with the reason and does not count against the
   cap. An item whose `git fetch origin` failed stays `queued` and is listed as `deferred`; the next
   stop retries it. Any other event or error does nothing. The hook always exits 0, so read
   `overflow.log.jsonl` to learn what it did.
4. **After the limit resets**, `queue.mjs --list` before resuming. An item marked `dispatched` belongs
   to the cloud now: discard its local worker's partial output and wait for the PR, or two versions of
   one worker come back. An item still `queued` resumes locally.

The queue is machine-wide, not per session: the hook ships whatever any session queued.

## Installing the hook

In USER scope, `~/.claude/settings.json`, merged into any `hooks` block already there. It is not
installed automatically; the operator adds it:

```json
{ "hooks": { "StopFailure": [ { "hooks": [ { "type": "command",
  "command": "node <registry>/skills/cloud-dispatch/scripts/overflow.mjs" } ] } ] } }
```

## One checkout, one state

The ledger and the queue live in the checkout the script resolves to (`AI_REGISTRY_DIR`, else the
directory the real script file sits in): `<registry>/.ai/cloud-dispatch.local.jsonl` and
`<registry>/.ai/cloud-queue/` (items, prompt and status files, `overflow.log.jsonl`), both gitignored.
Call `queue.mjs` through the same `<registry>` path the hook names. Queued from a registry worktree, an
item lands in that worktree's `.ai/` and the hook never sees it.

Keep a queued brief's file on disk until its item is `done` or `dispatched`; the queue stores its
absolute path, not its text.
