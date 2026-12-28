# Driving lens-scan from outside, and the trust ladder

Read when a script, an app or another agent has to start lens-scan runs, when a caller uses `execute --auto`, and before
any `decide --machine`, `triage --machine` or `veto`. A session that was itself started headless does not need this file: its
rules are in SKILL.md, "When nobody is watching".

## `drive.mjs`, the caller's door

The store is the whole interface, and `<skill>/scripts/drive.mjs` is the way in. It decides from the store what needs a
run, starts one `claude -p` per run with permissions skipped, and prints one JSON summary:

```
node <skill>/scripts/drive.mjs status    --lens <id|all> --root <product repo>
node <skill>/scripts/drive.mjs cover     --lens <id|all> --root <repo> [--features a,b | --retry] [--stale] [--no-propose] [--dry]
node <skill>/scripts/drive.mjs execute   --lens <id|all> --root <repo> [--approve-proposed --by operator:<name> | --auto [--start technical=n,product=m] [--max-size XS..XL]] [--ids a,b] [--base <ref>] [--dry]
node <skill>/scripts/drive.mjs propagate --lens <id> --root <repo> [--ids <upgrade,...> | --standard house:<subject>/<line>] [--dry]
node <skill>/scripts/drive.mjs triage    --ids a,b --decision accept|rework|descope|reopen --by operator:<name> [--note t] --root <repo>
node <skill>/scripts/drive.mjs compare   --pack k-des-3 | --ids a,b --root <repo>
node <skill>/scripts/drive.mjs release   --id rel-<version> [--finish] --root <repo> [--dry]
```

`--dry` prints the plan and starts nothing: use it before a first real run. Common flags: `--model`, `--timeout-min`. An
unknown flag is refused. Exit 0 when every run is `done`, 1 when a run failed or was refused, 2 for bad input. The product
needs a store and an app-structure already; a first `/lens-scan measure` in the repo makes both.

- **`status`** costs no model call: per feature, the metrics still `unmeasured`, `unmeasurable` (a done run covered it and
  wrote nothing) and `stale` (older than the context map the structure was built over), plus the lens's backlog by status. A
  feature the lens does not apply to is counted as `not_applicable`, not as a gap.
- **`cover`** runs `measure` only over the features with gaps, in chunks (a lens with a conform step: its budget per chunk),
  then one `propose`. `--features a,b` measures exactly those, whatever their state. `--retry` re-runs `unmeasurable` ones:
  only when the method or the overlay changed.
- **`execute`** builds the lens's approved items into a pack, never main. `--approve-proposed --by <kind:name>` approves its
  `proposed` items first: the flag is the person's decision and `decided_by` records who, so a caller passes it only when the
  person it acts for asked for the backlog to be built. With `--ids`, a named `rework` item is rebuilt as a new attempt.
- **`execute --auto`** is the ladder below end to end: `decide --machine` on the predicted `proposed` items, the runs, then
  `triage --machine` on what was built. The summary lists `machine_decided`, `machine_skipped`, `machine_triaged` and
  `waits_for_triage`. `--start` passes the overlay's `trust_start`, `--max-size` its `auto_max_size`. It never creates or
  ships a release.
- **`propagate`** starts one session per landed (`done`) `baseline-upgrade`; a named one that is not `done` is refused,
  because the house rule it would judge against has not landed.
- **`triage`** and **`compare`** are the store's own verbs, with no model call. `--by` is the person the caller acts for; a
  caller never triages on its own judgement. `reopen` undoes a person's call: the item goes back to the status it left. The
  store refuses it once the item's release left draft, or when a rework was already rebuilt.
- **`release`** is done when the release reads `pr-open` (cut) or `tagged` (`--finish`). The caller creates it first
  (`store.mjs release-create`, `release-add`; [version suggestion](release.md#version-suggestion-for-callers-such-as-bp)).
  There is no `--landed` here: run `/lens-scan release --id rel-<version> --landed` in a session.
- **`--lens all`** (status, cover, execute) is every enabled lens with a scan method, each feature read once per run; the
  summary names `skipped_lenses`.
- **Timeouts**: 90 min for a measure or propagate, 30 min per item (at least 90) for an execute, 60 min for a release. A
  session that dies leaves its run closed `aborted` and a `building` release set `failed`; its half-built items are cut-off
  items, which the next execute reconciles.
- **The CLI** is `LENS_SCAN_CLAUDE_BIN`, else `BP_CLAUDE_BIN`, else `claude` (a `.mjs` path runs on this Node), so a caller
  with its own session queue points it at that queue's shim.

An app may skip `drive.mjs` and start `claude -p` in the product repo itself, with the prompt as the only input and
`BP_JOB_ID` in the environment (the run's note then starts `bp-job:<id>`, which is how the app finds its run):

```
/lens-scan measure --lens <id|all> [--scope <feature-slug,feature-slug,...>]
/lens-scan propose --lens <id|all>
/lens-scan execute --proposals <id,id,...> [--base <ref>]
/lens-scan release --id rel-<version> [--finish]
/lens-scan onboard "<description>" --draft-only     # a lens chat, with --resume per turn
/lens-scan directed --lens <id> [--scope a,b]       # then a newline and the FOCUS-NOTE fence (directed.md)
```

## The trust ladder

The contract's ladder (SKILL.md, "Finding contract") is enforced by `store.mjs`, never by a prompt: a level you believe or
are told is not a level. **The store computes each slice's level from its own history** (slice =
`<category>|<lens>|<risk_class>|<size>`). `store.mjs trust [--slice <key>]` prints the slices with level, ceiling, agreement
and reason, and the transition events.

- **Start:** `technical` L2, `product` L0 (no category: L0). The overlay's `trust_start` can only lower them.
- **Earn:** up one level when the predicted verdicts agree with the human verdicts on >= 90 % of the slice's last 20
  human-decided items (min 20) since its last transition. A `defer`, and a reversed machine decision, count as
  disagreements. A person's triage of a machine-decided build is a human verdict too: `accept` agrees, `rework` or `descope`
  disagrees (a `skill:*` conflict rework and the machine's own triage are no one's verdict).
- **Lose:** down one level on a person's reversal of a machine decision (a veto, a decision over a vetoed item, a descope of
  a machine approval, a rework, descope or reopen of a machine accept) and on a landed item's proof re-measured `not-better`.
- **Ceilings:** L1 for `secret`, `authz`, `money` and every `product` slice; **L2 for everything else. L3 does not exist
  here**: a release, a PR into main, is always a person's (`release-create --by` refuses `machine:*`).

| Level | What the machine may do here | Door |
|---|---|---|
| L1 | record the predicted verdict as the decision, `decided_by machine:lens-scan`, with a 24 h veto window | `decide --machine --ids ...` (refused per item below L1, for `defer` and unpredicted items) |
| L2 | build a machine-approved technical item into a pack, and accept it ONLY when its proof is `better` with a `red` control, its `gates` all exited 0 and its after is not `stacked` | `drive.mjs execute --auto`, then `triage --machine --ids ...` |

A machine-approved item outside an L2 technical slice is never built by a headless execute: it waits for a person. Neither is
a `band: reserve` item, or one sized above `auto_max_size` (default `M`): `decide --machine` does not decide them. A built item
whose proof falls short waits for a person's triage like any other.

**The veto.** Inside the window a person may take back a machine decision: `store.mjs veto --id <p> --by <kind:name> --reason
<t>`, or a review UI writing the same row (`status = 'proposed'`, `decision_note = 'veto: <reason>'`). The slice is demoted, and
the machine never decides a vetoed item again. After the window a person reverses through `triage --decision descope`.
