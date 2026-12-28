# The live-sessions ledger (Phase 1.5 and the end of Phase 13)

Only for a repository whose overlay names `active_runs_ledger`. Several sessions share the
checkout, and the ledger is how they see each other. Touch it twice: at the start and at the end.
Its format rules are at the top of the ledger file.

**If the overlay names `active_runs_script`, use it for both.** It picks the authoritative
`## Active` section, stamps the time, refuses a duplicate slug and ignores stale entries. `register`
writes your entry, `check` is the conflict check and its exit code is the answer, `complete` closes
your entry. With no script, edit by hand, reading and appending in ONE shell call: another session
can rewrite the file between a read and a later write.

## At the start

Declare your planned paths: this run's vault notes, the directories findings will probably touch,
the release-log files if Phase 12 will run. You will know the exact paths after Phase 6; update the
entry if the scope changes materially. The slug is the one Phase 9 uses.

- **Live conflict**: an entry marked `started`, less than 2 hours old, whose path equals, contains
  or lies inside one of yours. Overlap on the ledger file itself is expected and is not a conflict.
- **Stale** (`started`, more than 2 hours old): mention it. Never rewrite another session's entry.

On a live conflict, show the other entry and the overlapping paths, and ask:

```
Active session conflict: [<time>] <skill> - <slug>
Overlap: <paths>
  1. Abort this run.
  2. Wait while you coordinate.
  3. Proceed, accepting the merge risk.
```

No answer: ask once more, then proceed with 3 and say so.

## At the end

```bash
<active_runs_script> complete --slug <slug> --status "<status>"
```

`<status>`: `completed (commit: <short-sha>)`, `aborted (no changes)`, `aborted (user opted out)`,
or `aborted (commit failed)`. The ledger edit lands after the final commit, so it stays uncommitted
for the next session to pick up. A run that dies early leaves its entry; the next session reads it
as stale, which is the recovery path.

If the script has a `doctor` subcommand, it reports structural damage and never repairs it.
Trimming the ledger is a person's decision, because other sessions are reading it.
