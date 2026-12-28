---
name: npm-updates
description: "Review available npm package updates and find where a new release would replace or fix code this app already has. Use when the user wants to know what is new in the dependencies, plan upgrades, or look for improvements they enable."
disable-model-invocation: true
allowed-tools: Read, Grep, Glob, Bash(npm outdated*), Bash(npm view*), Bash(npm info*), WebSearch, WebFetch
argument-hint: "[category?]"
version: 1.5.0
category: workflow
memory: none
---

# NPM package updates and what they are worth here

A changelog summary is easy to get and rarely useful. This skill keeps a new feature only when it can
point at the code in this repository that the feature would replace, simplify or fix.

If `$ARGUMENTS` is given, limit the analysis to that category of package (for example "ai", "ui",
"framework", "data", "testing").

## 1. Scan

Run `npm outdated --json` in the project root (in each workspace, if there are workspaces). Use the
matching command when the lockfile belongs to pnpm or yarn.

- **It exits 1 when anything is outdated.** Read the JSON, not the exit status. Empty output with
  exit 0 means up to date.
- An entry with no `current` is not installed, so the report would describe a tree nobody runs. Ask
  for an install first.
- `wanted` is what the declared range allows; `latest` may be a major beyond it. Report both. `latest`
  can also be LOWER than what is installed, when the newest release asks for a newer Node than yours:
  `npm view <package> version engines` settles it, and "update Node" is then a finding.
- **It lists direct packages only.** The packages below them age in the lock file unseen: list them with
  `npm update --dry-run`, in every folder that has its own lock file. A linter or bundler months behind
  is often there.
- **Read every entry under `overrides` (`resolutions` in yarn, `pnpm.overrides`).** Say why it was added,
  whether the packages now ask for a safe version themselves, and whether it forces a version on a
  package that cannot use it. An override that has done its work is an update in its own right.

## 2. Choose what to research

Rank packages by how much of this app touches them: grep the import sites and count files. The
biggest version jump is the obvious pick and often the wrong one. A package imported nowhere is a
finding of its own (a candidate for removal), not something to research; first check the scripts and
config files, because tools (bundler, linter, test runner) are used there and imported nowhere.

Research major and minor updates from the top of that ranking. List patches without analysis, except
security fixes.

## 3. Read the release notes themselves

For each chosen package, find its repository (`npm view <package> repository.url`) and read the
release notes or changelog for **every** version between `current` and `latest`, not only the newest.
Record new features, deprecated and removed APIs, and security fixes, each with the version that
introduced it. If the notes cannot be found, say so; do not fill in from memory.

## 4. Tie each one to code

- **Opportunity**: names the `file:line` here that the new API would replace, simplify or fix, and
  what gets better. No such line means it is not an opportunity: list it under "new, not used here".
- **Breaking change**: names the call sites here that it breaks, or says that grep found none.

## 5. Report

1. A table: package, current, wanted, latest, files importing it, update type.
2. Opportunities ranked by value to this app: the version and feature, the `file:line`, the effect,
   the effort (low, medium, high).
3. Breaking changes, with their call sites.
4. New, not used here: one line each, so the reader sees what was set aside.
5. **What stays behind, and why**: every direct package not proposed, and the indirect ones as one line
   with their number. An update left out in silence reads as "nothing there".
6. Suggested order: patches and indirect packages, then minors, then majors, one major at a time.

## 6. Ask what to pursue

Ask which opportunities to take up. Offer an implementation plan, the patch updates, or more research
on one package. Change nothing before the answer.

**When updates are applied**, and "update the packages" already is that answer:

- Take everything in range, in each lock file. No opportunity in the code is a reason not to research
  a package, never a reason to leave it old.
- Skip a release younger than three days (`npm update --before=<date>`), except for a security fix.
- Keep a version the project pins on purpose, and name where the reason is written.
- Run the project's gate before and after, so that a failure which was already there is not blamed on
  the update. Add a production build when the bundler or a runtime package moved.
- The commit says what moved, what was held back with the reason, and which checks ran.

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
node <registry>/scripts/log-run.mjs --skill npm-updates --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"npm-updates","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
