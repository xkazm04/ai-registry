# Shared-resource protocol

Binding for every builder in a wave. One tree means shared mutable state, so each piece has exactly one
owner. The brief that sent you here lists this repo's Class B and Class C files; when it says "none in
this repo", believe it and do not import another project's list.

- **Your write set (Class A)** is yours alone. Edit freely.
- **Append-only registries (Class B)**: you may edit, but re-read the file immediately before each edit
  and anchor on a string unique to your change. Never rewrite one whole. The order of siblings' entries
  is not guaranteed.
- **Director-only (Class C)**: do not touch. That always includes the git index beyond the commit form
  below, the context map, session ledgers and anything generated. Report what you need (new locale keys
  as a JSON fragment, new generated types by name, a ledger line) and the Director applies it once.
- **Commits, in one step**: `git add <only your NEW files> && git commit --only <every path in this
  commit> -m '...'`. `--only` ignores whatever else is staged, so a sibling's staging cannot ride along;
  the single command keeps your new files out of the shared index for as short a time as possible. It
  takes whole files: if a registry you edited carries a sibling's line, say so in the message.
  FORBIDDEN: `git add -A` | `git add .` | `git add -u` | bare `git commit` | `git commit -a` | `git stash`
  | `git checkout <path>` | `git restore` | `git switch` | `git commit --amend` | `git add -p` / `-i` and
  `git rebase -i` (they hang this harness). When directions interleave in one file, commit by file and
  name the shared commit. An `index.lock` collision is harmless: retry, never work around it.
- **Commit messages**: bash single quotes, or a uniquely named `-F` file. Never `-m @'...'@` through the
  bash tool: bash keeps the `@` as your subject. Never double quotes around backticks or `$`: bash runs
  or expands them and silently drops the word. You cannot amend, so check with `git log --format=%s -1`.
- **Errors outside your write set**: a compile error, type error or failing test in a file you do not own
  is a sibling's half-written state. Re-run once, then report the FILE it names. Never fix or revert it.
- **Gates**: waiting on a shared build cache's lock is normal. Never end a turn on a pending gate; the end
  of your turn is read as your report.
- **Shared engine cache**: when the toolchain mutates an in-tree cache or a shared user-data folder on
  every run (a game engine's import folder), every such run goes through the wave's gate lock, which the
  brief names: a `mkdir`-atomic lock in the scratchpad, stale after about 20 minutes.
- **Temp files**: the harness scratchpad only, named with your lot id. Never the repo root, never a test
  tree, where the integration gate would run them.
- **Processes**: stop only what you started, by its own PID or port.
- **Deletion**: never `rm -rf`, and never a recursive delete on a path computed from arguments, config or
  a join. Code you write may delete only explicit FILES under the build-output dir or `os.tmpdir()`, or a
  directory it created itself AND stamped with a marker file, after resolving real paths and refusing the
  repo root, anything inside it, the source tree, home and drive roots. A scratch copy or worktree is
  removed by its own guarded helper, never by a shell `rm`. Prove each refusal in a test with fixture
  paths before the tool deletes anything real. One unguarded delete has wiped a project folder and every
  lot's uncommitted work with it.
- **Whole-tree hook**: if the pre-commit hook fails only on files outside your write set, wait a minute
  and retry once. If it still fails only on foreign files, commit with `--no-verify` and name the foreign
  file in the body and in your report. If it fails on your files, fix them.
