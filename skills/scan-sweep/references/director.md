# Sharing a checkout: siblings, round-agents, headless runs

Read before the first dispatch, or before the first edit when another session works in the same checkout.

## Another session shares this checkout

- Edit only inside your context's paths, their tests, and the generated files the repo makes you regenerate for
  those edits.
- Commit by path (SKILL.md §7.3). Never `git add -A`, `.` or `-u`; never `git stash` (the stash is one list for every
  worktree); never reset, restore or reformat a file you did not write.
- **One file, two authors.** `git diff -- <file>` shows hunks that are not yours, and a pathspec commit would take
  them all. Commit through a private index instead (registry technique `concurrent-vcs/isolated-index-commits`):

  ```sh
  ( export GIT_INDEX_FILE="$(mktemp -u)"; git read-tree HEAD
    git apply --cached <your hunks>.patch && git commit -F <message file>; rm -f "$GIT_INDEX_FILE" )
  git show --name-status HEAD
  ```

  Seed a fresh index for every commit: a reused one reverts your previous commit.
  The shared index is now one commit behind for that file. If nobody has it staged, `git reset -q -- <file>` refreshes that
  entry and leaves the working copy alone.
- **A file several sessions write** (locale bundles, generated types, checksum manifests): edit, regenerate and commit
  at once. Keep the commit small, but never smaller than what keeps the committed tree compiling: a shared type goes in
  with every caller it breaks.
- **A commit hook that stashes or reformats** (lint-staged and similar) can erase a sibling's unstaged edits. Run its
  commands on your own files first, so the hook has nothing to change.
- A peer on your branch is someone to talk to: ask whose dirty paths are whose, and offer a window between rounds.

## Director-run fan-out: one session hands rounds to round-agents

**Before the wave**

- A wave is at most 4 contexts that share no write path. A context whose files another session holds goes to a later
  wave. Small contexts are paired: one pair, one round, one agent.
- **Read what you assign.** For each assigned spec, ask whether the code after it would admit, grant, store or send more
  than today. If so it is a `policy-loosen` and waits for a human, whoever wrote the card.
- **One brief for the whole wave.** It holds: the gate commands verbatim, with the config they load; §7.2's gate-and-commit
  shape; the pathspec commit including the new-file form; "a red whole-tree gate is probably not yours, prove it"; the
  commit type rule (§7.3), not one fixed prefix; lens keys copied from `lenses.md`; the never-touch list; the files to
  write; the reply shape. When a round finds a gate wrong, correct the brief: a rule told to one agent binds one agent.

**Who writes what**

- The director owns every shared file: the snapshot ledger, the register, the outbox, consults, leads and every ratchet
  baseline. Round-agents return those lines in the reply.
- Each agent writes its own `findings.jsonl` and `coverage.jsonl`, one line the moment a finding is verified or a lens is
  done. The reply is a summary of the files, never the only copy.
- An agent runs no formatter and no generator over the whole tree, no end-to-end suite, no dev server, nothing that
  touches the network. The director runs the slow gates once, when the loop closes.
- For an agent, a ratchet that FELL is a pass: it reports `ratchet: <file> <key> <old> -> <new>` and leaves the baseline.
  One exception, and the brief must name it: a commit hook that would block the commit. Then the agent lowers exactly
  that key to exactly the count its change produced, in the same commit, and says so.

**Two rounds, one subject**

- Agents rank with `rank.mjs --siblings <the other rounds' findings.jsonl, comma-separated>`. A finding whose
  `subject_key` a sibling already holds is dropped and listed under `duplicates`.
- The deletion check in SKILL.md §5 also covers the sibling rounds' `findings.jsonl`. A hit refuses the deletion: the item
  is demoted with the card's id named, and waits for that card's decision.

**While it runs**

- **Never end your turn with a round-agent running.** Wait for every completion first. Under `claude -p` the harness
  stops live subagents 10 minutes after the last turn; `CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0` makes it wait. That
  setting is the backstop, not the rule.
- A stalled agent is resumed, not replaced: tell it what it already committed and what is left. A second agent on the
  same context rebuilds committed work and fights the first for the files.
- **Do not relay a claim you have not checked.** Re-run an agent's "the red is foreign" and its headline count yourself.

**After every merge, and again on each wave's combined tree, before the next wave**

1. The full offline gate, each part its own run, exit asserted. Related tests are the touched surfaces' tests plus the
   overlay's `structuralTests`, whatever was touched: a boundary test fails on files it does not live beside.
2. Every command in the overlay's `ratchets`. One that rose goes back to the agent whose files caused it. One that fell:
   lower it in its own commit (`gates.md`), whose body names the merge and item that caused it.
3. Every command in `regen` (none: say `regen: none declared`), then `git status --porcelain` prints nothing. A file that
   comes out dirty is a missed regen: commit it as `chore(<context>): regen <file> after <merge sha>`. Every other gate
   can be green over a stale generated file.
4. **Re-run each deletion's grep on the combined tree.** Another agent may have added a consumer since.
5. After the wave's Lane B is merged or rejected, one commit with the wave's ledger rows:
   `chore(scan-sweep): wave <n> ledger`.

## Overlay keys only a director reads

| Key | Default | Meaning |
| --- | --- | --- |
| `ratchets` | the count gate in `gates`, if any | Every count or boundary gate, one command each. |
| `structuralTests` | none | The directory of repo-wide source-scanning tests, added to every merge's test scope. |
| `regen` | none | Commands that rebuild generated files. |
| `env` | none | Variables exported before every gate and in every brief, e.g. a cache directory outside the tree. |
