---
name: i18n-translate
category: workflow
description: "Translate a product's locale files from its source language into other languages, or review and repair the translations it has. Use to add a language, to fill missing or still-untranslated values after source strings change, or when a translation reads machine-made. Keeps a glossary, style guides and format rules in the repo so runs stay consistent. Never edits the source copy: English wording belongs to native-copy. Invoke /i18n-translate <review|check|gaps|sync|full|new> [locale] [scope]."
argument-hint: <mode> [locale] [scope]
memory: project
contexts: tracked
listing: on
version: 1.8.0
---

# i18n-translate - copywriting-grade, context-aware localization

Make each non-source locale read as if it had been written first in that language, in the
product's voice, with the right domain terms, without breaking the format the build
enforces. Word-for-word is the failure mode.

Nothing repo-specific lives in this file. Where the catalogs are, what the placeholder syntax
is and which commands gate correctness live in the target repo's `docs/i18n/` (see
"Project overlay").

**Boundary.** This skill takes the source catalog as truth and never rewrites it. Wrong or
ambiguous source copy is filed, not fixed; when the source is English, its wording belongs to
`native-copy`. When English is a *target* here, translate it here, then run `native-copy
check` on the result if that skill is installed. Out of scope: adding source keys, logs and
telemetry, and content owned by another subsystem (email or SMS bodies outside the catalog)
unless the contract says otherwise.

## Start of every run

1. **Read `docs/i18n/contract.md`.** If it does not exist, or a run proves it wrong, read
   `${CLAUDE_SKILL_DIR}/references/setup.md` and write or correct it before translating
   anything. Do the same when a glossary, style guide or exemplar file is missing, for mode
   `new`, and when asked to put this on CI or a schedule.
2. **Read every artifact for the locales in scope** (table below) and the registry's language
   subject.
3. **Take the baseline.** Run the contract's gates and record per locale: keys, missing keys,
   values identical to the source once do-not-translate entries are removed, and each gate's
   exit code. A gate that is red before you start is reported as such. The final report shows
   the same numbers after.
4. **Fix by script what needs no judgment**, before any model pass: the quotes, dashes, spaces
   and apostrophes the style guide declares, and any house ban. Otherwise every reviewer
   spends its budget reporting the same finding. Leave syntax alone (in ICU a straight
   apostrophe is an escape character), skip locked and preserved keys, and write through the
   merge gate in `references/delegation.md`. In `check` mode only count these.

| Artifact (`docs/i18n/`) | Role |
| --- | --- |
| `contract.md` | catalog layout, format system, plural mechanism, fallback, key classes, gates, call-site lookup |
| `glossary.md` | one rendering per domain term per locale, plus the do-not-translate list; add a row whenever you decide a term |
| `style-<locale>.md` | the voice: register, casing, typography, loanwords, grammar traps, length. House choices only; rules true of the language are cited by registry ID |
| `exemplars-<locale>.md` | about 8 gold pairs, one per string class, each with why it is right. Replace a pair only when a better one ships |
| `constructions-<locale>.md` | optional: anchored rules for source-shaped sentences, where the registry has no subject for the language or the rule is house-specific |
| `source-defects.md` | defects in the SOURCE found while translating: concatenated sentences, flat strings that need plurals, hardcoded money or dates, one value carrying several claims, ambiguous copy. Grouped by class, each row naming the key |
| `review-<locale>.md` | a `## Coverage` table (namespace, keys reviewed of total, date, commit) and the queue for a native speaker |

**The registry language subject.** When `.ai/manifest.yaml` declares the `localization`
domain, resolve the registry (`registry.local`, default `../ai-registry`; `$AI_REGISTRY_DIR`
wins) and take `subjects[<language>].file` from `knowledge/localization/index.json` with a
script, verbatim. Its techniques hold rules with stable IDs (`CS-NOM`, `DE-FORMAL`,
`AR-BIDI-ISOLATE`): walk the ones for the string class in Pass A and cite their IDs in Pass B.
Use only the target language's rules: a construction rule can be wrong next door (Czech wants
a finite verb where French prefers the noun).

## Modes

- **`review <locale> [scope]`** - audit EXISTING translations and fix them: Pass B + Pass C.
  The default when a locale already exists. Optional key-prefix scope. Take namespaces with no
  `## Coverage` row first, then those whose source or locale changed since the row's commit; a
  covered, unchanged namespace is not audited again unless asked.
- **`check [locale|all] [scope]`** - read-only: the gates, the deterministic checks, the
  source-defect finder and Pass B, then a report. **Writes nothing**; proposed rows go in the
  report. Run it before deciding a refine pass is worth spending.
- **`gaps [locale|all]`** - translate values that are still verbatim source language. Where
  the contract says fallback is silent, **run `gaps` before `review`**: a polished 76% under a
  raw-English 24% is the wrong order.
- **`full <locale>`** - (re)translate every key for one locale (Pass A, B, C).
- **`sync [locale|all]`** - keys missing from the locale, plus keys whose source value CHANGED
  since the locale was last touched (`git log -1 --format=%cI <locale file>`, then diff the
  source catalog over that window; when history is ambiguous, review the whole namespace -
  siblings move together).
- **`new <locale>`** - adopt a language, then translate every key.

No locale means every non-source locale. No mode means `review`, after `gaps` where fallback
is silent. Order a `gaps`/`sync` queue by relative staleness: a key untranslated far longer
than its namespace's own rate goes first, and to `source-defects.md` if translators keep
skipping it. When the scope is larger than the session, take what end users see first
(landing, sign-up, checkout, errors, empty states), not catalog order, and **name every
namespace left**: a capped run that does not say so reads as fully synced.

## The method - three passes per namespace batch

Draft, estimate, refine: translate a batch, audit it with typed errors, rewrite only what the
audit flagged. Unanchored "look again and improve" loops measurably degrade strings that were
already right. Batch by namespace, 60-90 keys, so a surface stays coherent; never one string
at a time, never a whole file in one edit.

**Before you delegate any pass to an agent or an engine, or script a write to a catalog, read
`${CLAUDE_SKILL_DIR}/references/delegation.md`.** Agents never edit a catalog; one gated
script does. Offer a fan-out with its size (keys x locales, number of agents); do not start
one unprompted.

### Pass A - Translate

1. **Locate the use.** Find the call site (the contract says how) and read enough of the
   component to know the element (a button wants a short imperative, a heading a noun phrase,
   an error something calm and actionable), the audience, the siblings that must agree, and
   the room: German and French run 20-35% longer than English. This step finds the worst
   defects. A value concatenated as `{name} {predicate}` reads as gibberish wherever the
   translation supplied its own subject, and no string-level audit can see it.
2. **Pick the strategy.** UI chrome: concise, the platform's idiom. Body, marketing, empty
   states: transcreate, carrying feeling and rhythm. Legal and consent: precise. Status and
   errors: plain.
3. **Apply glossary, style guide, exemplars.** Write toward the gold pairs. Keep the frame
   terse: a one-line persona beats a long brief.
4. **Preserve the format skeleton** as the contract defines it: placeholders byte-identical,
   plural branches expanded or frozen, `select` case names, tags, HTML and emoji kept. Move
   placeholders to where the target grammar wants them.
5. Skip dead keys when the contract has a dead-key check.

### Pass B - Estimate (typed MQM audit)

Fresh eyes on the batch, or on the existing catalog in `review`. Emit zero or more typed
errors per key, never a holistic score:
`key · quoted span · category · severity · anchor · fix`.

- **accuracy** - mistranslation, omission, addition; wrong meaning in context.
- **terminology** - glossary term ignored, one concept rendered two ways, or a brand or
  do-not-translate term rendered wrong. Goes to the glossary owner, not a translator.
- **fluency** - grammar, calque or source word order, register break.
- **style** - reads translated rather than written; misses the exemplars' voice.
- **locale-convention** - Title Case aped from the source, wrong quote glyphs, missing NBSP,
  wrong or missing plural handling per the contract.
- **format** - lost or renamed placeholder, brace imbalance, translated syntax keyword or
  `select` case name, changed tag. Always **critical**.
- **length** - visibly longer than the source in a tight control.
- **untranslated** - source text left in the target. (Queues before 1.7.0 say
  `leftover-source`.)

Use no other category: a rule file is the anchor, never the category.

Severity: **critical** (wrong meaning, format break, legal or consent distortion), **major** (a
native speaker would stumble), **minor** (polish). Critical is a release rule, not a bigger
weight: it blocks, it is never summed. A defect of the source or of the code is not a
translation category: route it to `source-defects.md`.

**Every finding cites an anchor**: a glossary row, a rule ID, a style-guide line, an exemplar,
the contract, a call-site length budget; for **accuracy**, the quoted source span and the call
site that fixes its meaning. Before Pass C, count the findings with no anchor, drop them or
queue them for a native, and report the number. When a pass comes back clean on strings that
still read translated, the missing piece is a rule to cite, not another pass: add the rule,
then audit again. A native rejection that no rule explains is a new rule. Propose it to the
registry subject unless it is house-specific.

**Find source defects mechanically too**
(`copy-quality-gates/source-defects-from-cross-language-agreement`). Group the deterministic-check failures by source
key; a key failing in **two or more locales** (counting only locales where the check applies,
never a pseudo-locale) is a source row, filed before any target is fixed. For what that leaves,
two models translating the same key differently is a weaker signal
(`translation-quality-measurement/context-sufficiency-signals`): classify each flag as a source
gap, a term choice or an engine error before filing it, because on one catalog three in four were
not the source's. A run that reports zero source defects over thousands of keys did not look.

### Pass C - Refine (gated)

- Rewrite **only** keys with a **critical** or **major** error, feeding the error records into
  the rewrite. Re-check what you changed.
- **Minor**-only keys: apply the fix if mechanical (typography, casing); otherwise leave and
  note.
- Clean keys: **do not touch.** Churn on already-good strings is regression.
- Ambiguous strings (a pun, a domain term with no settled equivalent, a legal phrase): apply
  your best version AND record it in `review-<locale>.md` with its error record. The user is
  not a native reviewer by default.

## House decisions go to the user in one table

Where the catalog already splits on a term or a register, or a change would touch many reviewed
keys, that is one ruling, not many findings. Park it: apply it nowhere until it is ruled,
because a half-swept term is worse than the split it replaces. (A term nobody has rendered yet
needs no ruling: decide it and add the glossary row.) At the end, put the parked choices in one table: the concept, the options, how often
each occurs in the catalog, and your recommendation. Sweep after the ruling and record it in
the glossary. Only what needs native ears goes to `review-<locale>.md`.

## Guardrails

- **Don't clobber good human translations.** In `review`, `sync` and `gaps` change only what
  is wrong or missing; a wholesale overwrite of a reviewed catalog needs the user's OK first.
- **Count before you rule.** A glossary row, a word an authority recommends, or a convention
  an agent reports from a few files can be absent from a coherent catalog. Count occurrences
  over the whole catalog first; if the catalog wins, fix the row and say so in it.
- **Look for a catalog duplicated outside the catalog** (a scoring rubric or schema pinned
  byte-identical by a test). The contract names any such file.
- **Read the gate's exit code, not its tail.** `npm test | tail -5` reports `tail`'s status.
- **File hygiene**: UTF-8 with real diacritics, the source's key order, the file's own
  indentation. Numbers, dates and currency stay placeholders for the runtime formatter.
- **Known non-levers.** Back-translation as a quality gate (fluent mistranslations round-trip
  cleanly), holistic 1-10 scoring, long translation briefs, extra refine loops without new
  anchors.

## Finish

In `check` mode only the gates and the report apply - nothing is written.

- [ ] Every gate in the contract passes, including post-edit build steps (a missed
      chunk-split or codegen ships a no-op).
- [ ] New term and voice decisions are in the glossary and style guide; the contract is
      corrected if the run proved it stale.
- [ ] `review-<locale>.md` has its `## Coverage` rows and its native queue;
      `source-defects.md` has the new rows, and the user has seen them.
- [ ] After a fan-out: consolidation and the adversarial check ran, and their rulings
      (including every "no sweep" and why) are in the glossary.
- [ ] Report: the baseline table before and after, keys audited / translated / fixed by
      severity, findings dropped for no anchor, coverage actually reached, the house-decision
      table, and what was left.

## Project overlay

The overlay is the directory **`docs/i18n/`** in the consuming repo (tracked). There is no
separate config file: `contract.md` carries the keys.

| Key / file | What it carries | Default when absent |
| --- | --- | --- |
| `contract.md` | the engineering facts, gates and key classes | written first, from code (`references/setup.md`) |
| `contract.md` `## Artifacts` | other paths for the files below | the names in the table above |
| `glossary.md`, `style-<locale>.md`, `exemplars-<locale>.md` | terms, voice, gold pairs | bootstrapped before translating |
| `review-<locale>.md` `## Coverage` | what was audited, when, at which commit | every namespace counts as never reviewed |
| `contract.md` `## Skill improvement log` | dated project-lane observations (Skill Reflection) | created on first entry |

ARGUMENTS: `<mode> [locale] [scope]` - e.g. `review cs pipeline.controlCenter`, `check all`,
`gaps all`, `full de`, `sync all`, `new pl`.

---

<!-- clause: knowledge-sync v3 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/knowledge-sync.md; edit the template, then re-stamp -->
## Knowledge sync

Judge every item this skill proposes against the standard the repo subscribes to, so that one run does not undo what the last one fixed.

**Find the standard.** Read `.ai/manifest.yaml` once: `registry.local` (default `../ai-registry`; `$AI_REGISTRY_DIR` wins) and `knowledge.domains`. No registry declared: skip this section and write `registry: none` in the run header. Otherwise use both doors for each context in scope, because the map does not cover new code:
- `.ai/registry-map.json` pairs each context with its subjects and a state (`unknown`, `conformant`, `deviation`, `not-applicable`) that `/conform` fills in. If it is missing while `context-map.json` exists, build it once with `node <registry>/scripts/build-registry-map.mjs --project <slug>`, always with `--project`, and commit it.
- `node <registry>/scripts/registry-query.mjs "<the decision in plain words>"`, or the `registry_query` tool, finds what governs code that sits in no context and any subject the map did not pair. Never open `knowledge/<domain>/index.json`; it is far too large.

**Read before you propose.** Open the golden path (`registry-query.mjs --subject <slug>`, then `--read <path>`) and the techniques whose `use_when` matches what you are about to decide. Every item then names the technique it serves or violates, `standard: <subject>/<technique>`, or `standard: none` when nothing governs it. A pair marked `deviation` is a pre-approved item with its fix described. A pair marked `conformant` is a regression guard on anything you change there. Never lower the standard to fit the code, and never present a technique's number as a rule: the technique carries the rule, its application carries the measurement.

**Log the read.** `--subject` and `--read` log themselves when run from the task's checkout. If you read a document another way, or this run found code that breaks a technique, append one line per SUBJECT to `.ai/consults.jsonl` in the task's MAIN checkout (never a disposable worktree) before the run's first commit: `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":null}`. `deviations` is how many places the repo falls short of that subject now, and the newest line replaces the count before it. So write a number only for a subject the map does not pair with this repo; for the rest leave `null`, because `/conform` owns the count. A line naming two subjects is not counted. Bare slugs, never paths.

**Send back what a LANDED fix taught.** When a change you made and verified would help an unrelated team, or broke a technique's rule against real code, or does it better than the golden path, append one line to `.ai/registry-leads.jsonl`: `{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z - one sentence>","because":"<what this run measured or broke and fixed>","confidence":"low|medium|high","from":"i18n-translate@<version>"}`. Only from code you changed, never from a fix you only proposed. A lead starts a review in the registry and changes nothing by itself. Say in the report whether you filed one, and name the contexts you touched so `/conform` can judge them again.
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
node <registry>/scripts/log-run.mjs --skill i18n-translate --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"i18n-translate","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
