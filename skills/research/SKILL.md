---
name: research
version: 1.13.1
description: "Use when someone hands over an outside source - a video, article, spec, listicle, peer or competitor repository, named product, or pasted text - and asks what THIS repository should take from it or how it compares. Scores each idea against code read in the session, reports what the repository already does beside the real gaps, executes the accepted findings, and keeps accepted, declined and waiting ideas in a vault so the next source does not propose them again. Buckets: Code, plus any catalog (templates, credentials) the repository declares. Not for dependency upgrades: ask for those in one sentence."
argument-hint: "[source or question]"
category: ai-native
memory: vault
---
# Research

Turn an outside source into changes in the repository you are standing in. Three things separate
this from "read this and improve the project": an idea counts only once the code it touches has been
read in this session, what the repository already does is reported beside the gaps, and every
decision is kept, so a declined idea does not come back next month.

Paths like `references/x.md` below mean `${CLAUDE_SKILL_DIR}/references/x.md`.

## Project overlay

Everything specific to one repository lives in **`.claude/research/config.md` in that repository**
(tracked). **The run works with no overlay**: every key has a default. YAML frontmatter for scalars,
`##` sections for the rest:

```yaml
---
product: "<product name>"             # [the repo directory name]
stack: "<one-line stack description>" # [detected from the manifest, else "unknown"]
vault: ["<abs obsidian root>", ...]   # candidate roots, first existing wins  [<repo>/.research]
vault_subdir: ""                      # namespace inside the vault  [the root itself]
context_map: context-map.json         # file -> context authority for scoring  [context-map.json if present]
active_runs_ledger: ""                # a live-sessions ledger, if the repo keeps one  [none]
active_runs_script: ""                # script that registers and checks its entries  [none]
locale_count: 1                       # sizing multiplier for findings that add strings  [1]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Context sources` | documents Phase 1 reads for scoring, in order | `context-map.json`, then `CLAUDE.md`, `AGENTS.md` or `.claude/CLAUDE.md`; with none, the top-level structure, and every score is provisional until Phase 6 |
| `## Feature docs` | per-area product reference and how areas map to it | none: go straight to search |
| `## Buckets` | live buckets beyond Code: each catalog and the command that adds to it | Code only |
| `## Gates` | the checks an executed finding must pass | detect them; prefer one composite `check` script over a hand-picked pair, and say what you detected |
| `## Repo law` | i18n contract, design tokens, voice for user-facing copy, error handling | the repo's rules file; reuse before building |
| `## Domain notes` | what the product *is*, catalog-vs-runtime numbers, core-vs-plugin routing, settled verdicts | derive from the context sources |
| `## Release log` | the release-notes surface Phase 12 writes to | Phase 12 is skipped |
| `## Vetoes` | settled or retired things never to suggest again | memory only |

## Input

Take the source and focus from the invocation. Ask only for what is missing: the source, and the
focus (`code`, a declared bucket, or `all`, the default) when the repository declares buckets. Ask
nothing else up front.

**Delegated runs.** When the invocation already hands you the choice ("pick the best and ship it",
an unattended run), do not wait at Phase 8. Execute the top-ranked findings whose gap you read in
the code, and record `triage: delegated`. Catalog commands, and anything that cannot be undone,
still wait for a person.

## Phase 0: Overlay and vault

Read the overlay. `VAULT` is the first `vault` entry that exists as a directory; if none does, create
`<repo>/.research/` and keep it out of git. A missing vault never stops a run. If
`$VAULT/00 - Index.md` is missing, create the structure from `references/vault-notes.md`.

Open with one line: which vault, overlay or defaults, and which context sources are missing. A
missing source narrows the scoring; it never stops the run.

## Phase 1: Context and memory

1. Read the sources in scope in full: the feature map and architecture digest always, a catalog
   inventory only when its bucket is in scope. A focus that needs an absent catalog becomes `code`.
2. **Name the product's central mechanism**: the one fact about what it *is* that decides half the
   relevance calls. Take it from `## Domain notes`, or work it out and say what you concluded. A
   source about the technology that mechanism is built on is highly relevant, not off topic.
3. If the feature map or inventory is more than 30 days or 200 commits old, warn and continue.
4. Read memory: `$VAULT/Patterns/user-preferences.md`, `$VAULT/Architect/strong-patterns.md` if
   present (prefer extending a strong pattern over building beside it), the 3 newest files in
   `$VAULT/Lessons/`, and `## Vetoes`.

## Phase 1.5: Other sessions

If the overlay names `active_runs_ledger`, follow `references/active-runs.md` now and again after
Phase 13. Otherwise `git status` is the coordination surface: note uncommitted work that is not
yours, and never sweep it into your commits.

## Phase 2: Get the real source

**What a URL returns is often not the source.** Read the section of `references/ingest.md` for your
type (commands, cleanup) for anything but a plain article or pasted text.

| You were given | Read | The trap |
|---|---|---|
| A video | the captions, cleaned | delete this run's cache files as soon as the text is in context |
| An article | the article body | paywalled or refused: ask for a paste |
| The front page of a spec, standard or docs site | 2-3 substantive subpages it links to | the overview is marketing |
| A marketplace, registry or awesome-list page | the artifact in its own repository, every file of it | the listing is a fluent paraphrase, long enough to pass any word count |
| A peer repository | its tree, module READMEs and generated reference docs | the root README is marketing, and the code is too big to read |
| A product name, no URL | 3-4 searches, distilled into named principles | comparing feature lists |

**If the real source is still under 300 words, say so and stop.**

### 2.5: Define what the source only names (at most 3 web calls)

When the source leans on a tool or technique it never explains, and Phase 6 needs to know how that
works, look it up in vendor docs or its README: what it is, how it works, its integration shape. Skip
this when the source explains itself. The lookup defines terms. It does not check the speaker's
claims, and it is never a finding's source anchor. An idea found only there is marked
`(web lookup, not in source)`. List the URLs in the research note.

## Phase 3: Extract ideas

Extract 5-15 separate ideas. Each has a title (under 60 characters), a 1-2 sentence summary, a
**source anchor** (a quote of at most 20 words, or `[HH:MM:SS]`), and a tentative bucket. Mark ideas
that match a known preference against them `low_priority`.

**Read it as a checklist to fail, not a menu.** Against a mature repository, "what could we take?"
returns things already built. When the invocation asks for a comparison, and for any spec, listicle
or peer product, go principle by principle and ask "do we fail this?". Each gets one verdict:
`fail` (a finding), `catch` (already honoured, with the place), or `n/a` (a different domain).
The source is not automatically right: where the repository's answer is better, keep it and write
down why, so a later run does not reopen it.

**Look where the glamour is not.** The findings tend to come from a checklist bullet, a MUST clause,
a parameter table or an enum value, while the source's big subsystems turn out to be catches. In this
repository, look for work already decided and never wired: a command with no caller, a schema comment
or enum value describing behaviour nobody implemented.

Check `$VAULT/Patterns/descoped-reopenable.md` if it exists. When this source removes an entry's
blocker, bring that entry back as a candidate.

**Expected yield by source type.** A low count that matches its type is a good run. Never pad.

| Type | Findings | Expect |
|---|---|---|
| Engineering talk, technical interview | 3-5 | concrete critiques that map to files |
| Feature walkthrough, developer demo | 3-4 | code and catalog ideas |
| Specification, standard, RFC | 2-4, many catches | features are built, an *invariant* is not: read the MUST/SHOULD table first |
| Peer or competitor repository | 2-4, about 3 catches each | the invariants are phrased as tests; name the difference in central mechanism first, so whole chapters become `n/a` |
| Product demo, competitor walkthrough | 1-3, 5-10 catches | the catches are the result |
| Best-practices listicle | 2-4, about 3 catches each | the rule the repository deliberately breaks is a catch with a reason |
| Launch article | 1-3 | often a gated feature: shape C in Phase 8 |
| Opinion, forward-looking essay | 1-2 | small deltas |

## Phase 4: Prior decisions, then relevance

**First search the vault** (`Research/` and `Lessons/`) for each idea's key terms, before spending
evidence work on it:

- Accepted before, nothing new: one line under prior art, counted as a catch.
- Declined before: present it only as "declined in [[note]] because X. Reconsider?".
- A real difference from the earlier one: keep it, name the difference, link the note.

Then score against the feature map: **High** (clear match, obvious anchor), **Medium** (partial),
**Low** (nowhere to attach). Drop Low ideas and ideas outside the focus, and keep their titles for
the dropped list. If fewer than 2 survive, say so, write a short research note so the source is not
mined again, and go to the final summary.

Scores are provisional until Phase 6. **High requires a `file:line` you read or searched in this
session. Without one the cap is Medium, marked `unverified - keyword match only`.** The same holds
for risk words: "untested", "exposed" or "dead" in a finding needs its own evidence.

## Phase 5: Bucket

Code is always live. If the overlay declares other buckets, read `references/catalog-buckets.md`
and classify against them too.

## Phase 6: Evidence

For each surviving code idea, in this order:

1. **Host first.** Search for the infrastructure the idea would attach to (the HTTP router, the job
   runner, the middleware chain, the migrations, the place arguments are built) before the feature
   itself. One hit often turns "build X" into "add a route to X", for several findings at once.
2. **Catalog count is not runtime count.** Before a claim about size ("87 connectors", "huge prompt"),
   find how many reach one execution. If the premise needs them to be equal, the finding is wrong.
   Likewise a field with a default and no writer on the main creation path carries no information:
   check who writes it.
3. **Core or plugin.** Would a user who never touches this domain benefit? If not, it belongs in the
   plugin or feature module.
4. **An existing decision on the same material.** Before adding a cap, budget, limit or guard, search
   for one already applied there and read it. It may make the idea void, or have decided the
   opposite way (skip instead of truncate, never retry). A deliberate opposite is a catch with a
   reason, and it is reported as one.
5. **The feature itself**, then read the anchor file, about 100 lines, for the exact line. To
   confirm a host's public surface, about 30. When the map is too coarse, open the area's
   `## Feature docs` page before searching wider.
6. **An absence claim needs an uncapped search.** No `head`, no result limit, or a count. Search tools
   emit in path order, so a cap hides exactly the file you needed. If a wide search went to the
   background, read its output even after a narrower rerun. A capped result proves presence only.
7. **No gap, no finding.** It becomes a catch, with its `file:line`.

**Security escalation.** When a file that exposes HTTP, IPC, a webhook or another external surface,
or that spawns a privileged subprocess, has zero hits for `api_key|Authorization|Bearer|require_auth|
middleware|sandbox|seatbelt|seccomp|landlock`, do not file it as "no existing pattern". Raise it as a
security gap at severity `CRITICAL`, even when the source never mentions security. One exception: the
posture is a recorded decision. Then report the difference between the recorded posture and what you
measured (the bind address, the missing check), and let the user set the severity.

**Strings.** A finding that adds user-facing text is marked `i18n: required`, with the repo law's
contract and the cost across `locale_count` locales.

## Phase 7: Present

Finish verifying before you print. Order findings by value to the product against effort, and put
work that is **already built but not wired** first: its case is made and only the wiring is owed.

Group what should ship together: findings on the same file, and findings that need another's output
(`Cluster: 3 then 1`). An authentication finding and its exposure finding are always one pair, and so
are a protocol endpoint and the metadata endpoint that describes it.

```
#  Bucket   Title                             Relevance  Effort  File / Service
1  code     Add retry with backoff to proxy   High       S       {path}/api_proxy.rs
2  code     Webhook dedupe by idempotency key High       M       {path}/webhooks.rs

[1] {title}
    Source:       "{quote}" or [HH:MM:SS]
    Summary:      {2-3 sentences}
    Evidence:     {file:line read this session, or "unverified - keyword match only"}
    Check:        {what fails today and would pass after}
    Change:       {the edit and its file, or the catalog command}
    Standard:     {subject/technique, or none}
    Aligns with:  {strong pattern; omit when none}

Already here ({N}):  {idea} -> {file:line} {; ours is better because ...}
Dropped ({N}):       {idea} - {reason, a few words}
```

When catches outnumber findings, lead with them: "you already do 13 of these 15; here are the 2 you
do not" is the answer to a comparison.

## Phase 8: Triage and execute

Ask: `Which findings should I action? Numbers, "all", "none", or "ask" for a walkthrough.`

Nothing is edited, and no catalog command runs, for a finding the user did not accept. If later
checking changes an accepted or presented finding's scope, severity or shape, reprint its row and ask
again; do not carry the old answer over.

**Execute accepted code findings now, in this session.** Work handed to a later session arrives in
pieces or not at all. The only reasons to hand off: context is nearly exhausted; the work is genuinely
multi-day or needs a spec or approval that does not exist; a dependency is unavailable; or the user
asked for a plan only. "It is large" means split it into smaller commits.

| Situation | Shape |
|---|---|
| Accepted, with a file anchor | Do it, below |
| The user wants options, or there is no clear place for it | B-Design, in `references/execution-shapes.md` |
| One of the four reasons applies | B2 handoff, same file |
| It depends on a gated or unreleased product | C scaffolding, same file |
| The user only wants it recorded | Research note only |
| A catalog bucket | `references/catalog-buckets.md` |

For two or more findings, print the plan first: goal, **non-goals**, order (smallest risk first), and
for each task its anchor, change, check, and the repo-law rules it touches. Then, per task:

1. **See the check fail.** Run the test, count or request that shows the gap before you edit. If
   nothing can show it, write `unproven` in the commit body and the final summary.
2. Make the change. For a test whose point is a refusal, break the guard once and watch the test
   fail. Undo that by reversing the edit, never with `git checkout -- <file>`, which also drops the
   file's uncommitted work.
3. **Run the repository's own gate**, one composite command where it has one, and confirm it reads the
   paths you changed: a package the root config excludes has its own tests, and a fresh worktree may
   lack its dependencies. Take the exit code from the command itself, not through a pipe.
4. **On red, find out whose it is first.** Is the failing file in your diff? In a shared checkout it is
   often another session's work in progress. Report that and leave it alone.
5. Commit this task (Phase 13's form) before starting the next. Never stack a commit on a failing one.
6. Blocked: commit what is done, then hand off the rest.

## Phase 9: Research note

Write `$VAULT/Research/{YYYY-MM-DD}-{slug}.md` from the template in `references/vault-notes.md`: every
idea with its anchor, evidence and outcome, the catches, prior art linked both ways, and the commit
SHAs. It is the run's record, and it is written even when every commit failed.

## Phase 10: Learn

Do not skip this phase. It is what makes the next run better than a fresh reader.

1. Ask **once**, in one message, why each declined item was declined. The user may answer per item,
   with one reason for all, or `skip`. A delegated run has nobody to ask: record your own reasons as
   yours.
2. Put the reasons in the research note, and append a block to
   `$VAULT/Lessons/{YYYY-MM-DD}-research.md`. Sessions share that file: append with an edit, never
   rewrite it, write as late as you can, and **re-read it before the final summary**. If your block is
   gone, append it again.
3. When a decline reason has now appeared in **3 or more** runs (search the `### Decline reasons`
   blocks), ask whether to promote it to `Patterns/user-preferences.md`.
4. When the user corrected a wrong idea of how the codebase works, or you found a boundary every
   later run needs, record it in the architecture digest. If a generator rewrites that file, use the
   overlay's `## Domain notes`.
5. A finding stopped by an **external blocker** ("come back when...", "the platform cannot do this
   yet") goes to `Patterns/descoped-reopenable.md` with a concrete trigger. "Not now", "too big" and
   "we do not like this" are declines, not blockers. Remove an entry once it is actioned.

## Phase 12: Release log

Only when the overlay declares a `## Release log` and a finding was accepted: read
`references/release-log.md` in full first. Otherwise skip it and say so once. No other phase writes
those files.

## Phase 13: Leave nothing uncommitted

**Every run ends with its work committed**, because uncommitted work has been lost to a merge before.
Task commits happened in Phase 8. This phase covers what is left: a handoff, the release log, tracked
overlay or digest edits. Commits stay local; pushing is the user's decision.

1. `git status --porcelain` and `git diff --stat`. Nothing of yours left: say `No changes to commit`.
2. **Anything you did not expect** (secrets, build output, files unrelated to an accepted finding):
   show it and ask. Never include it on your own.
3. Commit named paths only, in **one command**, with the message in a file so no quoting can break it:

   ```bash
   git add <your new files> && git commit --only <every path in this commit> -F <message file>
   ```

   Never `git add -A`, `git add .` or a bare `git commit`: in a shared checkout they take another
   session's staged work.
4. **A file that was already modified before you touched it** still carries someone else's edit, and
   the command above would commit it too. Build the file as `git show HEAD:<path>` plus only your
   change, then:

   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/scoped-commit.mjs" --message-file <message file> \
     --from-head <path>=<that file> --path <other path>
   ```

   It stages in a private index, checks the set, runs the hooks and repairs the shared index in one
   call. Exit 0: committed. 1 or 2: nothing committed. 3: committed, read its `LOOK` lines. Do not
   retype its git steps by hand: a private index does not survive between two shell calls.

**Message.** `research: <source title, at most 50 characters>`, or the type the repository's commit
hook demands, with `research` as the scope. Body: the source, the accepted findings, why, the check
that proved each one, and the attribution lines your harness specifies. No file paths.

**Hooks always run.** Never `--no-verify`, `--no-gpg-sign` or `--amend`. If a hook fails, fix the cause
and commit again. If you cannot, still write the vault notes, and warn that the changes are
uncommitted and can be lost.

**Two ways to skip:** there is nothing to commit, or the user opted out (`--no-commit`, "skip
commit"). "I'll commit later" is not yet an opt-out: say once why later is risky and ask. A second no
settles it, and the summary says the work is uncommitted.

## Phase 11: Final summary (printed once, last)

```
Research run complete: {title} ({source type})

  Extracted {N}, relevant {M}, accepted {K} ({list}), declined {L} ({list})
  Already here:  {A}   {one line each: idea -> file:line}
  Waiting:       {D}   (Patterns/descoped-reopenable.md)
  Shipped:       {finding -> check that failed before and passes now | unproven} {sha}
  Not done:      {handoffs, scaffolds and deferred commands, with paths}
  Yield:         {actual vs expected for this source type}
  Notes:         {research note, lessons block (re-read: present), promoted patterns}
  Release log:   {N items | unchanged | not configured}
  Commit:        {shas | nothing to commit | user opted out | FAILED: work is uncommitted}
  Cache:         {cleaned | n/a | left at <path>}
```

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"research@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
<!-- /clause: knowledge-sync -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill research --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"research","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
