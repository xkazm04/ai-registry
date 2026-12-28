---
name: native-copy
description: "Write, check or fix a product's ENGLISH copy: i18n source strings, hardcoded JSX text, MDX pages. Use when user-facing English is added, edited or reviewed, when a page needs copy, or when English reads translated or generated. Gates spelling variant, dashes and case against a declared contract, and reviews wording against cited EN-* rules. English only: every other language belongs to i18n-translate. Invoke /native-copy <init|check|review|write|wire> [scope]."
category: workflow
memory: project
listing: on
version: 1.6.0
tags: english, copy, microcopy, lint, gate, review
argument-hint: "<init|check|review|write|wire> [--changed | scope | page]"
---

# native-copy - English web copy that reads as written, not rendered

Most failing English copy is grammatical. It fails on collocation, information order,
register per surface, mixed variants, and patterns a human editor would cut regardless of
who wrote them. Three instruments of rising cost hold it to a declared standard: a
**contract** (what this product declared), a **mechanical checker** (what a regex can prove,
gated), and an **anchored review** (judgment, cited).

**Boundary.** This skill owns the English text, whatever language the product was first
written in. Every other locale belongs to `i18n-translate`, which takes its source catalog as
truth. When a fix here changes an English string that already has translations, those
translations are now stale: list the keys in the report and name `/i18n-translate sync` as
the follow-up. Do not edit the other locales here.

Also out of scope: persuasion strategy (page structure, positioning, proof policy, keywords,
brand voice), where this skill flags the wording of a vague claim and defers its sourcing;
and logs, telemetry and developer-facing errors.

## The knowledge it runs on (resolve, never hardcode)

The language rules live in the registry's `localization` bundle: subject `english` (rule IDs
`EN-*`) and subject `copy-quality-gates` (the pipeline each mode below follows).

Resolve the registry as `.ai/manifest.yaml` `registry.local` (default `../ai-registry`;
`$AI_REGISTRY_DIR` wins). Take `subjects[<slug>].file` from
`knowledge/localization/index.json` with a short script, verbatim: bundles are nested, so
never build a path from a slug. The techniques sit in `techniques/` beside that file. If the
registry or a subject is missing, say so in the run header (`registry: english subject
unavailable`) and run only the mechanical checker, whose rules are built in. Never invent
rule text.

## The instrument: `scripts/copy-check.mjs`

Node builtins only; run from the project root.

| invocation | does |
| --- | --- |
| `copy-check.mjs` | lint every string the contract's sources hold (`--all`) |
| `copy-check.mjs --changed [--base <ref>]` | lint only strings changed against the merge-base with `<ref>` (default: `$COPY_CHECK_BASE`, then `origin/main`, `main`, `origin/master`, `master`), plus staged, unstaged and untracked files; a JSON catalog is diffed key by key |
| `copy-check.mjs --baseline write` / `ignore` | record current findings as fingerprints (the ratchet) / check as if no baseline existed |
| `copy-check.mjs --init [--write] [--source <glob>=<kind>]` | count conventions, print a proposed contract; writes only with `--write`, never over an existing one |
| `copy-check.mjs --strings` | print exactly the strings the rules would see (coverage audit) |
| `copy-check.mjs --veto <findings.json> [--registry <dir>]` | run a model review's findings through the deterministic veto layer; prints kept and suppressed findings as JSON, writes nothing |
| `copy-check.mjs --list-rules [--registry <dir>]` | the rules with status, kind, scope and counted precision; exits 1 if one is missing from the `english` subject (drift) |
| `--all-findings` | also list baselined errors and warnings; by default a run lists only NEW errors and counts the rest |
| `--json`, `--errors-only`, `--limit <n>`, `--contract <path>`, `--root <dir>` | output and location |

Exit `0` ok; `1` new error-severity findings not in the baseline, or an unreadable source
file; `2` the checker or its config failed, naming which - never a reason to edit copy. Every
finding prints as `file:line key — EN-ID (kind) message — "span"`, and the last line states
coverage:
`checked N strings (F fragments) in M files from S sources; X unreadable; errors E (new E2), warnings W`.

A green result with a coverage line that does not match the catalog is not green.
[references/contract.md](references/contract.md) holds the contract schema, extraction per
source kind and baseline semantics: read it before editing the contract or when coverage
looks wrong.

## Modes

With no mode: `check --changed` if a contract exists, else `init`.

**No contract: find what the owner already chose, before you count or edit.** Look, in this order, at the
repo's instructions and style notes; the contracts of the owner's other projects
(`docs/i18n/copy-contract.json` in sibling checkouts, or in the projects a registry lists); any recorded
owner decision you can read, such as memory notes. The first one that names a variant or a dash rule is
the standard here too. A count of the existing text says what was written, never what was chosen. When all
are silent and nobody can answer, fix only what is wrong in both US and UK English, leave the words that
differ, report the variant as the open decision, and write no variant into a shared note or guide.

### `init` and `wire` - one-time setup

`init` counts the catalog, lets the user declare its English, and records existing debt as a
baseline. `wire` puts the checker on the push hook. Read
`${CLAUDE_SKILL_DIR}/references/setup.md` before running either, and do nothing from memory:
the order of its steps is what keeps old debt from blocking and new debt from passing.

### `check [--changed]` - the mechanical gate

Run `copy-check.mjs` (whole catalog) or `copy-check.mjs --changed` (the diff). Report the
coverage line verbatim and the findings grouped by rule. For each error: fix it if the fix is
mechanical and the span is unambiguous (spelling to the declared variant, spacing, a banned
dash to colon/comma/full stop by sense); otherwise list it with the suggested fix. Warnings
are candidates, not defects - each pattern has legitimate uses; confirm in `review` before
rewriting. Re-run until exit 0 and say what remained baselined.

Gate the diff; audit the whole on a schedule and whenever the contract or the checker version
changes.

### `review <scope>` - anchored judgment

`<scope>` is a key prefix, a file, or a page. Read
`${CLAUDE_SKILL_DIR}/references/review-checklist.md` first: it holds the questions, the
record format, the reviewer's inputs and the calibration.

1. Run `check` on the scope first; review never re-litigates a mechanical finding.
2. Build binary checklist questions from the `english` subject's technique files for the rules
   this string class can trigger.
3. Review in a **fresh context** - a subagent that did not write the copy, a different model
   family when one is available - given only the strings with keys and call-site role, the
   contract, the termbase, the exemplars and the checklist.
4. Keep only findings shaped `key · span · EN-ID · MQM path · severity · minimal fix`. Save
   them as JSON and run `copy-check.mjs --veto <file>`. **Read the suppressed list before the
   kept one**: a finding that two reviewers agree on and the veto dropped is a defect in the
   veto until you have shown otherwise. Report it and carry the finding by hand. Work from the
   `kept` list otherwise; report `given`, `kept` and `counts`. Bulk sweeps keep findings
   reported by 2 of 3 independent samples.
5. Repair once, on flagged spans only; re-run `check`; re-review the repaired strings once.
   Repair stability (findings on repaired text, flip-backs) must be zero; new findings on
   untouched text are panel recall, not a failed repair. A string that flips back freezes and
   goes to a human.
6. Report strings given, strings judged, findings by severity, fixes applied, and what is
   queued for a human (money pages always are). **Language only.** Whether a claim is true
   (a feature, a price or plan, a privacy promise, a test result, a product name the product
   no longer uses) is not a language finding: list it after the report as a short
   **fact-check notice**, one line per key that carries the claim, counted in no finding,
   agreement, repair or escalation total.

### `write <page|section>` - brief first, English first

1. **Before drafting**, load: the contract; the termbase (`terms`, plus any glossary); 3-5
   exemplars of this surface from the best reviewed copy, plus 2-3 annotated anti-exemplars if
   the team has them; and a **brief** - audience, surface, register, the one job of the page,
   and a **fact sheet** that is the only permitted source of claims. No brief and fact sheet,
   no page copy: ask for them or draft them for approval.
2. Keep the writer's context short and positive: the brief, the exemplars, about ten
   verifiable constraints. Do not paste forbidden-word lists into the writer's prompt -
   the checker holds them.
3. **Draft English from the brief**, not by rendering source-language prose. If a source
   page exists, use it for facts only; translation carries over sentence shape and noun
   density. Transcreate persuasive strings (headline, tagline, CTA) from intent; keep
   functional strings literal.
4. Write the strings into the project's catalog shape, then `check --changed`, then `review`
   on the new keys. Clean strings stay untouched; repair flagged spans once.
5. Report which claims came from which fact-sheet line; a claim with no line is removed.

## Guardrails

- **Detectors never gate.** No finding rests on an "AI-written" score or a model's "sounds
  generated" verdict, and no finding alleges authorship. A finding names a text property and
  a span a human editor would cut regardless of who wrote it.
- **Count before blocking.** A rule blocks only after its precision is counted on this
  catalog; new rules enter as warnings. Promote a warning to an error only when its existing
  occurrences are zero.
- **Coverage is counted, not claimed.** Quote the checker's coverage line in every report. If
  a source kind is not extracted (a string built at runtime, a CMS), say so.
- **Clean strings stay untouched.** No drive-by rephrasing in `check`, `review` or `write`.
- **A vocabulary finding is fixed by removing the empty claim**, not by renaming the word.
- **The contract is the authority for choices; the subject is the authority for language.**
  A house ruling that overrides a subject rule is recorded with its reason, not silently
  applied.
- **An agent never uses `--no-verify` to pass this gate.** A deliberate exception goes into
  the baseline in its own commit whose message says why.

Before promoting a warning, turning a rule off, or changing a rule in the checker, read
`${CLAUDE_SKILL_DIR}/references/rule-records.md` and the rule's own row in
[references/rules.md](references/rules.md).

## Project overlay

Per-repo facts live in **`.claude/native-copy/config.md`** in the consuming repo (tracked).
The skill runs with no overlay; when a default is in force, say so in the report.

| Key / section | What it carries | Default when absent |
| --- | --- | --- |
| `## Contract` | path of the copy contract | `docs/i18n/copy-contract.json` |
| `## Style guide` | path of the house English style guide | `docs/i18n/style-en.md` |
| `## Termbase` | glossary file beyond `terms` in the contract | `docs/i18n/glossary.md` if present, else the contract's `terms` |
| `## Exemplars` | reviewed voice exemplars per surface | `docs/i18n/exemplars-en.md` if present; else ask for 3-5 before `write` |
| `## Money pages` | keys, files or routes that always get 100% review and a human | home, pricing, sign-up, checkout, auth and payment errors, transactional email |
| `## Base ref` | ref `--changed` diffs against | the checker's own order (table above) |
| `## Review model` | how the fresh-context reviewer is run (subagent, other model family) | a fresh subagent that did not write the copy |
| `## Installed path` | where the skill's scripts sit in this repo, for `wire` | `.claude/skills/native-copy` |
| `## Skill improvement log` | dated project-lane observations (Skill Reflection) | created on first entry |

ARGUMENTS: `<mode> [scope]` - e.g. `init`, `check --changed`, `review landing.hero`,
`write pricing page`, `wire`.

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
node <registry>/scripts/log-run.mjs --skill native-copy --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"native-copy","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
