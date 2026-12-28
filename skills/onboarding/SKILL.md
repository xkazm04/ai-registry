---
name: onboarding
description: "Take a fresh clone of an app repo to a running, honestly-labelled install in one conversation: probe runtime deps, ask which connector capabilities the operator wants, collect keys into .env.local without ever echoing a secret, verify by booting the app, and hand back a capability matrix with three honest states per group (works / degraded with a stated fallback / hidden). Runs on generic defaults with no configuration (probe node, git and the Claude CLI; read .env.example; boot the dev script) and reads project specifics from .claude/onboarding/config.md. Invoke with /onboarding (full run), /onboarding <group> (one capability group), or /onboarding check (doctor pass, no questions)."
category: workflow
memory: project
listing: on
version: 0.7.0
tags: onboarding, setup, env, secrets, capability-matrix, doctor, fresh-clone
argument-hint: "[<group>|check]"
---

# Onboarding - resolve every dependency, honestly

Someone cloned this repo and wants it running. Walk them from the clone to a booted app whose
capability story matches reality: every feature is ON, or LIMITED with a stated reason and the exact
variable that lifts it, or HIDDEN because that is its designed keyless behavior. You are done when
the app answered a request and the matrix says only what you saw.

Hard rules, before anything else:

- **Never invent a command.** Commands come from the repo's own manifests (`package.json` scripts,
  `requirements.txt`, `Makefile`, `.env.example`) and from the project overlay. If the overlay names
  a command that is gone from the repo, trust the repo, not the overlay, and say so.
- **Never echo a secret.** Write a pasted key to the env file and refer to it afterwards only as
  `<set>`. Never store keys in memory files, never put them in a commit, never print them back, not
  even partially, not even to confirm.
- **The env file is merged, never overwritten.** Preserve every existing line. Never change a
  variable that already has a value without asking first.
- **"Not configured" is a real outcome.** A keyless path is a product property, not a failure. Offer
  it in every group and say exactly what it means for the feature.
- **Do not block on what the user can skip.** Any group can be answered "later": record it in the
  matrix with the exact variables and the command that finishes it alone.
- **No machine paths in what you write.** Everything you create or edit resolves relative to the
  repo, except where the overlay says a variable must hold an absolute path (then derive it from the
  repo's location on this machine, and say why).

## Project overlay

Read `.claude/onboarding/config.md` in the consuming repo at the start of every run. **The skill
runs with no overlay present**, on the defaults below. Scalars (default in brackets):

```yaml
---
app: "<product name>"            # how to address the app in questions and the matrix  [repo directory name]
env_file: .env.local             # where keys are written, relative to the repo root  [.env.local]
env_example: .env.example        # the commented template merged from when env_file is new  [.env.example if present]
boot: "npm run dev"              # the boot-verify command  [npm run dev; else the manifest's obvious dev/start script]
boot_success: "GET / -> 200"     # the signal that boot worked: a probe and its expected answer  [any 2xx/3xx on the served root]
docs: ""                         # a repo doc explaining the install design, offered as further reading  [none]
---
```

Its `##` sections carry install modes, prerequisites, capability groups, the zero-key path, setup
helpers, the boot recipe, env notes, matrix rows, the repo's own setup check, and a
`## Skill improvement log`. Read `${CLAUDE_SKILL_DIR}/references/overlay.md` when you draft an
overlay, or when a section is missing and the steps below do not give its default. An overlay with
other keys is still the repo's own account: use what it says, and name what you could not place.

**The repo's own doctor wins.** When the repo ships a doctor, preflight or setup-check command (the
overlay's `## Setup check`, or an obvious script), run it before your own probes and take its
verdicts. Fill only the gaps, and never restate its findings from a document.

Every capability group declares what happens **without** it, as exactly one of three:

- `fallback:` the feature still runs, on a stated cheaper path. Matrix state: degraded.
- `hidden:` the feature removes itself rather than erroring. Matrix state: hidden, by design.
- `hard-required:` the feature fails loudly without the key and says which one. Matrix state: off,
  with the variable named.

## Step 0 - mode

One question: "How will this install run?" Present the overlay's modes, or the generic three:

| option | consequences |
| --- | --- |
| Developer laptop (just me) | open dev defaults are fine; recommend but do not require the repo's auth/secret variables |
| Self-host for a team | apply the overlay's team-mode requirements (auth secrets, public base URL, absolute data paths); still run the local flow so the env file ends up right |
| Just evaluating | fastest path: skip every key group, boot keyless, show whatever the zero-key path promises; print the matrix so they know what keys would unlock |

The mode shapes every later recommendation. Say so when it does.

## Step 1 - runtime probe

Probe everything in the overlay's prerequisites table and report one row per tool: ok / FAIL / not
found, with the version found. Fix what is fixable (install dependencies, run codegen), name what is
not. Print the table even when all is green. Always probe, overlay or not:

1. `node --version`, or the runtime the manifests imply, against the overlay's minimum or the
   manifest's `engines` field.
2. `git --version`.
3. The package install, if the dependency directory is absent. The lockfile names the package
   manager; do not install with another one.
4. Claude Code CLI: `claude --version`; if present, a logged-in smoke with a short timeout:

   ```sh
   claude -p "say ok" --output-format json
   ```

   Present and logged in means an LLM engine exists with no key to collect. Absent is NOT a failure:
   say what the repo does instead.
5. Conditional probes (`docker --version`, a local model server, cloud CLIs) only if a later group
   choice needs them.

## Step 2 - capability groups

Walk the overlay's groups. Without an overlay, derive them from `.env.example`: one `llm-engine`
group (the Claude CLI if step 1 found it logged in, a local model server or a provider key if the
example names one, or none), then one group per remaining cluster of keys, with the honesty text
taken from the example file's comments. Before you state what a missing key does, open the code that
reads it: a comment is a claim. No example file: list the env NAMES the code reads and group those.

Ask in batches of at most 4 questions, and phrase every option as a trade: what you GET and what
stays LIMITED. "None / later" is always present and never shamed. For each group the user picks:

- Collect the keys, only long enough to write them.
- Run the group's **helper** script if one is declared and the user agrees. Prefer a helper that
  writes ids back into the env file itself over asking the user to copy them.
- Note the group's `verify` probe for step 4.

For each group answered "later", record the exact variables and the group slug.

## Step 3 - write the env file

- **Check that git will not take it, before a secret goes in.** `git ls-files -- <env_file>` must
  print nothing and `git check-ignore <env_file>` must print the file. If it is tracked or not
  ignored, stop and say so: propose the `.gitignore` line, and write no secret until it holds.
- If the env file does not exist, start from the relevant lines of the example file and keep the
  comments of the variables you set.
- Merge per the hard rules.
- Generate any secret the overlay's env notes offer to generate: locally, written directly, never
  echoed.
- Apply the mode's requirements from step 0.
- A variable inlined at build time (`NEXT_PUBLIC_`, `VITE_` and their like) reaches the browser and
  cannot reach a client bundle that is already built. Say so when it applies, and never put a secret
  in one.

## Step 4 - verify by booting

1. Run the pre-boot gate (typecheck, codegen) if the overlay declares one or the manifest has an
   obvious one.
2. Note whether a server for this repo is already running. It holds the old environment: tell the
   user to restart it, and never kill a process you did not start.
3. Boot with the overlay's `boot` command, in the background. **Read the real port from the boot
   output or the overlay's port discipline**; never assume a default port.
4. Probe `boot_success` against the live port, and check that the answer comes from this app and not
   from another server on that port.
5. Run each configured group's `verify` probe. **Read-only probes only**: verifying must not spend
   money or place live calls. Report ready, broken and absent as three different facts, and give the
   reason for "broken".
6. **If it does not boot**, work from the first error, not the last. Fix what this machine caused (a
   missing install, a wrong runtime version, a taken port, a missing variable). A defect in the code
   is reported with its `file:line`, not patched as part of onboarding. After two failed fixes for
   the same error, stop and show it.
7. Stop the server you started, or say that it is still running and on which port.

## Step 5 - the capability matrix

Print one table, from the overlay's matrix rows or the groups. It must never out-promise the
product, and it lists only what a probe or the code showed:

| feature | state | why | to change |
| --- | --- | --- | --- |
| (zero-key floor) | on | needs nothing | - |
| (per group) | on / degraded (fallback named) / hidden (by design) / off (variable named) | the group's keys and mode, and what was checked | `/onboarding <group>` |

A group whose key is set but whose probe did not run is "set, not verified", never "on". Never a bare
"not working". Close with what the zero-key path already gives them, the next thing worth setting
first, where onboarding continues inside the app if the overlay names it, and that any group answered
"later" can be run alone.

If no overlay existed, offer to draft one from what this run learned. The draft is the operator's to
review and commit; do not commit it yourself.

## Re-entry

- `/onboarding <group>`: steps 2-5 for that group only.
- `/onboarding check`: steps 1 and 4-5 with no questions, a doctor pass that only reports and changes
  no file.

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
node <registry>/scripts/log-run.mjs --skill onboarding --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"onboarding","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
