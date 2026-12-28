---
name: agent-guidance-bootstrap
description: "Create or refresh a repo's AGENTS.md so an agent joining the codebase gets commands, architecture and constraints without guessing. Use on a repo with no agent guidance, or when the existing file has gone stale."
category: ai-native
memory: none
version: 0.10.0
tags: agents-md, onboarding, context, conventions
argument-hint: "[project-root]"
---

# Agent guidance bootstrap

An agent with no repo context works out the same facts every session, gets some of them wrong, and
writes code that does not match the house style. An `AGENTS.md` at the repo root fixes that, but
every line of it is paid for in every future session. So the job is not to describe the repo. It is
to write down **what an agent would get wrong without being told**.

## Before writing anything: gather evidence

Never write guidance from assumption. Collect, in this order:

0. **The guidance that is already here.** `AGENTS.md`, `CLAUDE.md`, `.claude/CLAUDE.md`,
   `.cursorrules`, `CONTRIBUTING.md`: read each in full before writing a line. Whichever already
   carries real content is the canonical file (see the content rules); this run either refreshes it
   or points at it.
1. **Commands that actually exist.** `package.json` scripts, `Makefile` targets, `justfile`,
   `pyproject.toml`, `Cargo.toml`, the CI workflow. If CI runs it, it is real. Run each one you will
   write down and note how it behaves: needs a service, needs an env var, takes minutes, watches
   forever. Never run one that deploys, publishes, migrates a shared database or spends money; read
   it instead, and mark the line as not run.
2. **Entry points.** Where execution starts: the server bootstrap, the CLI main, the route root.
3. **Conventions the code already keeps.** Read 5 to 10 recent commits and 3 representative source
   files. Whatever is consistent is the convention, whether or not anyone wrote it down.
4. **The things that would be expensive to get wrong.** Generated files, vendored code, the public
   API surface, anything security-sensitive.
5. **What has already gone wrong.** Recent reverts and fix-of-a-fix commits, review comments that
   repeat, workarounds with a comment. A rule that answers a real mistake is the most useful line in
   the file.

If you cannot find a fact, leave a `TODO:` marker. A confident wrong command is worse than a visible
gap, because the next agent will run it.

## The admission test

Every line passes both questions, or it stays out:

1. **Would an agent miss it?** It can list the tree, search the code and read the README. A directory
   listing, a summary per file and a framework overview fail here, and generated overviews of that
   kind have been measured to raise cost without raising success. A folder earns a line only when its
   name misleads or when code that belongs there keeps landing elsewhere.
2. **Would it act differently, and worse, without the line?** "Write tests" and "keep functions
   small" fail here.

A rule that a linter, a type check or a hook already enforces becomes one line that names the gate.

## The file

Under 200 lines, and shorter is better. Leave out a section with nothing to say.

```
# <repo name>

<One or two sentences: what this is and who uses it.>

## Commands
- Install: <cmd>
- Test: <cmd>          # the one command that proves a change; <how to run a single test>
- Lint: <cmd>
- Typecheck: <cmd>
- Build: <cmd>
- Run locally: <cmd>   # <what it needs first: a service, an env var>

## Architecture
- Entry points: <path> (<what happens there>)
- <only a dir whose role its name does not say>/ - <what it owns>
- Data flow: <request -> ... -> response, in one line>

## Verify after every change
1. <test cmd>
2. <typecheck cmd>
3. <build cmd, if the repo has one>
Do not report a change as done before these pass.

## Constraints (never break these)
- <generated or vendored paths that must not be hand-edited, and what rewrites them>
- <public API or schema that needs a migration, not an edit>
- <security rules: where secrets come from, what must never be committed>

## Conventions
- <commit format>
- <test location and naming>
- <error handling and logging pattern>
- <a choice already rejected: "we use X, not Y, because Z">

## A good change looks like
- <link to, or three lines describing, one exemplary recent commit or PR>
```

## Rules for the content

- **Capabilities, not tools.** Write `Test: npm test`, not "we use vitest". The command survives a
  migration; the tool name does not.
- **Every claim checkable.** If a line cannot be verified by running something or opening a named
  file, it does not belong.
- **Rules with reasons.** "Do not edit `src/generated/`, it is rewritten by the codegen step" is
  followed; "follow best practices" is not.
- **No counts and no dates that drift.** Name the file or command that knows the number.
- **One file, one root, and the incumbent keeps the crown.** If the repo already carries a guidance
  file with real content, **that file stays canonical** and the file you are adding becomes the
  one-line pointer to it. Never demote a populated `CLAUDE.md` to a pointer in order to promote a
  fresh `AGENTS.md`: every measured run that did so dropped rules nobody noticed were gone. Only when
  both files carry content does merging arise, and then the older, more-referenced one is canonical.
- **The pointer must be in the form the reader resolves.** A pointer written for a human, "see
  AGENTS.md" in prose or the bare filename, delivers nothing to an agent that does not decide to open
  it. Three topologies are valid, and each has one check:
  - `AGENTS.md` canonical, no `CLAUDE.md` anywhere on the path: harnesses that read `AGENTS.md`
    natively serve it directly. Check that no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md`
    exists at or above the root, because any one of them suppresses it.
  - `AGENTS.md` canonical and a `CLAUDE.md` also needed: the `CLAUDE.md` carries the line
    `@AGENTS.md` (an import, not a sentence), with anything Claude-specific below it.
  - `CLAUDE.md` canonical: `AGENTS.md` is a pointer for other tools, says that `CLAUDE.md` is
    canonical, links it, and restates nothing.
  Two populated files with neither importing the other is a fork, and in the common harness the
  second file never loads at all. Adding an `AGENTS.md` beside a populated `CLAUDE.md` does not
  "enable native support"; fold its content into the canonical file instead.
- **Demotion is no-loss.** Before a file becomes a pointer, every rule in it appears in the canonical
  file: same meaning, same specificity. A rule you deliberately leave out is named in the report as
  dropped, with the reason. Check by listing the demoted file's rules and ticking each one off
  against the canonical file; "the content was similar" is not the check.
- **Generated blocks are neither edited nor deleted.** A block between stamped markers
  (`<!-- personas:context-map:start -->` ... `:end`, or any tool's equivalent) belongs to the command
  that writes it. Leave it byte-for-byte, and carry it with its file. If its content is stale, say so
  **outside** the block, one line above or below it, and name the command that regenerates it.

## Prove it before you land it

1. **Every command in the file ran in this session**, or its line says why it could not.
2. **It loads.** From the repo root, ask a fresh session something only the file answers, with no
   tools, so that it cannot go and look:

   ```
   claude -p "Without opening any file: <question>. Answer 'unknown' if your loaded instructions do not say." --tools "" --no-session-persistence
   ```

   Ask one question per section you care most about (a constraint, the verify command). If every
   answer is "unknown", the file did not reach the session: check the topology, and whether this
   folder has been trusted in the CLI yet. No CLI: check the topology by hand and say that loading was
   not tested.
3. **It earns its length.** Read it once more as the agent that pays for it, and cut each line that
   fails the admission test.

Report: the file and its line count, each command with its result, the load answers, every `TODO`,
and any rule dropped with the reason.

## Landing it

The guidance file is the deliverable, and an uncommitted deliverable is a draft. Commit it as one
`docs(agents): <file> for <repo>` commit, naming the guidance files by explicit path
(`git add <new files>`, then `git commit -m "..." -- <paths>`), so that other uncommitted work stays
out. Say so if there was any. Commit on the current branch; do not push. If the task forbids
committing, say plainly that the file is written but uncommitted.

## Refresh mode

Stale guidance is worse than none, because it is trusted. Run a refresh when the build commands
change, when a top-level directory is added or removed, and when a constraint is added. A refresh is
not "read the file and improve it"; it is a diff against evidence you derive again:

1. **Re-derive the evidence** exactly as above. Do this before re-reading the file, or the file will
   tell you what to look for.
2. **Diff line by line.** Mark each line of the existing file **confirmed** (the evidence says the
   same thing), **stale** (the evidence contradicts it), or **unverifiable** (nothing in the repo can
   settle it).
3. **Run every command** in the Commands section, with the same exception as above. One that fails is
   stale, not an aside; any failure takes the whole file's credibility with it.
4. **Fix the stale lines in place** and leave everything else alone. Reformatting a file to look like
   the template is churn. Generated blocks are exempt from every step. A confirmed line that fails the
   admission test is a proposal in the report, not a cut.
5. **Report the counts**: N confirmed, N fixed, N unverifiable (each named).

Two results are valid and neither is a proposal: **no drift** (nothing changed, nothing committed, and
the report says what was checked), or **drift found and fixed**, committed. Drift found and only
*proposed* is a failed refresh.

## Related

- Practice `agent-guidance` (D1): the starter file this skill fills in.
- `ci-gate-check`: the Commands section, executed.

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
node <registry>/scripts/log-run.mjs --skill agent-guidance-bootstrap --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"agent-guidance-bootstrap","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
