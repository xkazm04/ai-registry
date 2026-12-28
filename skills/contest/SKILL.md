---
name: contest
description: "Design contest between CLI agent seats (claude, codex, grok, agy, muse): each builds several genuinely different variants of one idea in its own workspace, blinded, and the owner picks. Use when the problem is open and the owner wants range - a new surface, metaphor, landing page, architecture or concept with no agreed shape - not to polish a design already chosen, or to find what to build in a broad area (/hackathon). Runs /contest \"<idea>\" [--participants engine:model@effort,...]; --landing for a dominant landing page, --ideas for a board of drawn ideas, --report for design reports instead of UI. An optional cross-family panel scores blind, a reveal, refine or fuse round follows a shortlist, promotion holds the port to the winner's look and to code quality, and wrap archives the field; winners and patterns persist in a vault. Steps: init|run|collect|judge|reveal|router|verdict|refine|fuse|wrap|status <id>."
category: workflow
memory: vault
version: 1.17.0
tags: contest, prototyping, ui, landing, multi-model, blind-judging, vault
argument-hint: "\"<idea>\" [--landing|--ideas|--report] [--participants engine:model@effort,...] | init|run|collect|judge|reveal|router|verdict|refine|fuse|wrap|status <id>"
---

# Contest - several seats, several ideas each, one owner

> One model given one brief returns its first good idea. Several models given the same brief, each
> forced to bring different answers, return a field. `/contest` runs that field: **participants
> build in isolation, the review is blind, the owner decides, the vault remembers why.** Every
> contest quotes the ledger of what won before, so the floor rises.

Everything mechanical runs through one file-backed instrument, `<skill>/scripts/contest.mjs` (Node,
builtins only; `<skill>` is `${CLAUDE_SKILL_DIR}`). Run it from the consuming repo's root. Each step is
idempotent: a killed session resumes by re-running the same command.

## Roles

- **Host** - the session running this skill. Frames the brief, stages the data, runs the
  seats, does the visual pass, recommends, writes the vault. The host never builds an entry
  and never scores one it can identify, except in its own visual verdict, where it says so (step 6).
- **Participants** - CLI agent seats named as `engine:model@effort[#label]` (`claude:opus@xhigh`,
  `grok:grok-4.6@high`, `codex:gpt-5.6-sol@high`, `agy:gemini-3.8-flash@medium`). `agy` is the
  Antigravity CLI that replaced the Gemini CLI; its model slugs carry the effort, so the engine
  completes `gemini-3.8-flash` + `@medium` to `gemini-3.8-flash-medium` (see `agy models`). `muse` is Meta's Muse Code
  (`muse:muse-wonder-1.0@high`), run as `muse exec --yolo` through its PowerShell launcher on Windows. Each gets its own workspace holding only
  `PARTICIPANT.md` and `data/`, runs headless with the operator's user configuration excluded,
  and must leave exactly N variant directories behind.
- **Judges** - optional CLI seats that read the blinded copies. They see code and notes, not pixels.
- **Owner** - the person. The winner is their call, and their review outranks the panel and the host.

## When not to run a contest

A contest buys **range**: several minds answering an open problem in ways the owner had not
thought of. It is the wrong tool, and an expensive one, when the answer's shape is already chosen:

- **Evolving or fine-tuning a chosen winner**, element by element -> change those elements in the
  product (with `/prototype` where the repo has it). One seat asked for "the winner with the notes,
  plus five evolutions" returned six near-identical pages, and the owner called it not worth the
  spending.
- **One fixed direction** the owner already named -> build it.
- **A broad area with no idea yet** -> `/hackathon`.
- **A deliverable that is committed app code** -> worktrees of the real app. The arena, the blinding
  and the router all assume a variant that opens from disk.

## Which kind

Decide it before step 1 and read the host notes for it. A plain UI contest needs none of these files.

| Kind | Flag | Read before step 1 |
|---|---|---|
| UI prototype, tool surface, dashboard | none | - |
| landing or representative page | `--landing` | `<skill>/references/kind-landing.md` |
| ideas judged by reading and looking (sketches, episodes, ads) | `--ideas` | `<skill>/references/kind-ideas.md` |
| a report: architecture, business case, game pitch, article | `--report` | `<skill>/references/kind-report.md` |

The full form runs steps 0 to 7 and stops for the owner; 7 to 10 follow the verdict. The step form
(`/contest <step> <id>`) drives one step and is what a resumed session uses.

## 0. What is still open, overlay, vault

```
node <skill>/scripts/contest.mjs status        # no --id: every round in this arena still waiting for a decision
```

**Settle before you start.** Most recorded runs end at "waiting for the owner", and half of the contests
that read as undecided had in fact been decided in conversation. Show the owner the waiting rounds
in one line each and ask for the ones they can answer now: a winner, "take X from Y", or "stop
there". Record each answer (step 7) before a new contest on the same surface. If they decline, go on.

`init` reads `.claude/contest/config.md` (see **Project overlay**): vault, seats, panel, ceilings and
Taste. Check its printout, because a wrong line here is silent later: the vault path, `prior
patterns quoted` (0 in a vault that has had winners means the path is wrong), and `[from: overlay]`
seats, whose model names go stale. Make sure `.contest/` is git-ignored in the consuming repo before
the first run: entries are large and belong to no commit.

## 1. Frame the brief

A contest is only as good as its brief. Write `BRIEF.md` (a scratch file; `init` copies it)
with, in this order and in plain prose:

1. **The idea** in two or three sentences - what is being prototyped and for whom.
2. **The material** - what the prototype must handle, with the real scale ("471 subjects,
   3,200 techniques in a three-level hierarchy", not "a lot of data").
3. **The wow** - what a stranger should feel in the first three seconds, and the one thing that
   must never break (readability, latency, a legal constraint).
4. **Freedoms** - what the participant may choose (framework or none, artifact type, palette).
5. **Hard constraints** - opens from disk, no build step, offline-capable, size cap, licence, sizes.

**A creative brief does not pre-shape the answers.** Every constraint the host adds removes range,
so in a first round add only the material, the honesty rules and the hard runtime limits. Do not:

- fix the variants' shapes ("v1 = the current page evolved, v2 = ..."). The one exception is a
  successor slot, for one variant at most, when the owner's complaint is a fault such as legibility;
- list example axes or directions - a menu is built back verbatim;
- demand port-ready code (tokens once, state tables, one keymap). That belongs to a round after a
  verdict, where the shape is already chosen.

**Name the range you want when the subject is an existing surface.** "Preserve the layout" returned the
same components; "invent new objects" left the product's style. Say what is fixed, what is open, and
the band between.

**Stage the material** under a directory the host owns (`--data <dir>`). This is most of the host's
work and decides most runs; a prototype on invented data scores as empty.

- Real data in a form a static page can load: `<name>.js` setting a global, plus the same as `.json`,
  and a `SCHEMA.md` that names every field and says what is synthetic, stale or absent. Never stage
  personal content; stage its shape. When the real data is smaller than the scale the design must
  survive, add a marked synthetic set at that scale.
- For an existing surface: screenshots of it now, its measured faults, and the product's real tokens.
- **Parse every staged file before `init`.** A stylesheet cut mid-rule once reached six variants.
- **Look for the anchor.** Seats open on the first row of a list, name things after your token names,
  and all build on the one rich file. Shuffle lists; say in the brief when the evidence has one centre.
- **If the brief names a hard content constraint, build its number now** ("every title in full", "no
  text under 12 px"), run it on the current surface to see it fail, and use it in step 6.

## 2. Init

```
node <skill>/scripts/contest.mjs init --id <slug> --title "<title>" --brief BRIEF.md [--data <dir>] \
  [--participants <specs>] [--landing|--ideas|--report] [--review panel|owner] [--variants 3] \
  [--timeout-min 60] [--offline] [--deliverable <file>] [--vault <root>] [--vault-subdir <name>]
```

`--review owner` tells the seats a person decides, with no panel. Pass it unless the owner wants the
panel: the default promises the seats a blind panel. `--offline` replaces the CDN line. With no seats
named by the call, the kind or the overlay, `init` seats the UI roster,
`claude:claude-sonnet-5-5@max,claude:claude-opus-5-5@xhigh`; name seats from different families when
range matters more than polish, because same-family seats converge.

**When a variant is not a page that opens from disk** (a README and its SVGs, a document rendered by a
staged tool), pass `--deliverable <file>`: Markdown with any of `## Layout`, `## Entry`, `## Data` and
`## Test`, each replacing that line of the seat brief. `index.html` stays the page the owner, the
router and `wrap` open, so `## Entry` must say how it is produced. When the artefact renders inside
someone else's frame, stage that frame.

`init` writes each seat's `PARTICIPANT.md`: the idea, the deliverable contract, the rubric, the overlay's
Taste, and the vault's winning patterns as ideas already solved. **Read one before you run.** If a
sentence would surprise the owner, fix the brief and re-init with `--force`; do not patch workspaces.

**Tell the owner the price before you spend it.** One seat building three variants has reported about
$1 to $22 at `high` and $5 to $36 at `xhigh` or `max`, in 10 to 70 minutes; some CLIs report no price.

## 3. Run

```
node <skill>/scripts/contest.mjs run --id <slug> [--only <participant-id>] [--force]
```

All seats run concurrently, each under the ceiling, each cut off from the operator's own rules, plugins
and memory. **It blocks for up to the whole ceiling, so start it as a background task**, or detached when
the machine is short of memory: background shells are reaped under pressure, and every seat dies with
them. Probe a seat you have not used on this machine with a one-line file write first. A host with its
own seat queue uses `plan` (see `<skill>/references/panel.md`).

A seat's record is `runs/<id>/record.json`: outcome, wall, turns, the CLI's reported cost. Anything but
`completed` is not a score:

| `status` shows | What happened | Do |
|---|---|---|
| `seat-limit` | the subscription is exhausted | after the reset, `run --only <id>`; or collect what exists |
| `timed-out` | the ceiling | collect what exists, and say so |
| `errored` | read `runs/<id>/stderr.log`; under a second means a flag or a login, not the brief | fix, rerun |
| `started, no record` | still running, or the host died | if no seat process is alive, re-run the same command |
| `completed`, 0 variants | an infrastructure failure | read `stderr.log`, rerun with `--force` |

A cut-off seat continues over its own partial work, so its total wall is longer than the others': say so
in the report. **Never rerun a seat that delivered, to get a better draw**; that is selection, not
measurement.

## 4. Collect

```
node <skill>/scripts/contest.mjs collect --id <slug> [--keep-names]
```

It validates every workspace, assigns blind letters, copies each variant to
`judging/entries/<letter>/` with signatures **redacted**, and writes `gallery.html` (unblinded, for the
host) and `router.html` (blinded, for the owner). A vendor or model word that the brief or `data/` uses
is subject matter and is kept, except where a seat signs with it ("built with X").

**Open one redaction per entry before anyone sees the copies.** The output names the files. A redacted
word inside code breaks the page, and that is the instrument's fault, not the seat's. If the hits are
subject matter, re-run with `--keep-names`; it is remembered for this contest and its rounds.

**Check the field's divergence before the owner sees it.** Open every variant's first screen side
by side and name each one's layout skeleton (what fills the screen, what is largest, where detail
opens). If more than half of the field shares one skeleton, say so in the report before the
router link, name the variants that are one idea, and offer a reveal round or a rerun with a
cleaner brief. Do not present a field of variations as a field of ideas.

**Hand the owner the router, never the gallery or the scoreboard**, which name the seats, and do not name
seats beside findings in chat before the owner has opened it.

## 5. Judge - only with a panel

When the owner wants one, read `<skill>/references/panel.md` before you pick judges. Without one, go on:
a verdict does not need a panel. Say in the report that no code reader saw the field.

## 6. The host's visual pass

The owner will look at pixels, so the host looks at **every** variant first, before any judge is
launched: a browser and judge seats loading the same page at once once produced a false `broken`.

```
node <skill>/scripts/visual-pass.mjs .contest/arena/<id> [--widths 1280x800,1920x1080] [--drive drive.json] \
  [--titles titles.json] [--keys "j,Enter,Escape"] [--browser <chrome.exe>]
```

It needs Playwright for Node in the consuming repo (`visual-pass.py` is the Python twin, without
`--drive`). Per variant and width it writes screenshots under `runs/visual/` and `report.json`: page
errors, the smallest text a user must read, the share under 12 px, clipped and hidden text, page overflow.

**The load frame is one state; the brief named others.** The neutral probe usually changes nothing.
Write a drive file that takes each variant to every page, level, dataset and failure state the brief
names, and shoots each one (step syntax is in the script's header):

```json
{ "*": ["press:Enter", "shot:level-1"], "B/2": ["role:button=Open run", "wait:800", "shot:run"] }
```

A step that fails is a finding about the variant or about your step: check which. Add 390x844 when the
page may be opened on a phone. If you drive a browser another way, save images as
`runs/visual/<letter>-<n>-<what>.png`, never under `judging/`: `wrap` finds them by that prefix, and a
judge must never see the host's eyes.

Then **read the images**, because the numbers miss an unreadable badge and a hidden fade. Do not relay a
seat's own claim ("raised to 12 px", "round-trips cleanly"): measure it or drive it. With a panel, write
your scores on its schema to `runs/verdict-host-visual.json` (`judge: "host-visual"`) **before** reading
the panel's verdicts, say that you know who made what, and run `aggregate --id <slug>`.

## 7. Decide - the owner's step, and where a session usually ends

Give the owner a packet they can answer in one message:

1. The router link, and whether the field holds several ideas or a few.
2. **One line per variant: its structural bet, what it costs to use every day, and its worst defect.**
   Not the ranking of means. The owner has rarely picked the host's or the panel's top score; they pick
   the structure they want to build on, and on a work surface the most practical one.
3. Your pick with its reason and, when it is another one, the variant a team could most easily extend.
4. The answers that close it: *a winner* / *a baseline plus named parts of others* / *a shortlist with a
   sentence each* / *stop there*.

If the owner is not there, the session ends here. Finish it: write that packet to
`<arena>/<id>/OWNER.md` with the command each answer maps to, log the run as `parked`, and say in the
last line that the contest is waiting and `status` will list it.

**Before you record a key, say back its concept name** ("A/2 = The Light Table?"). Owners also write seat
and variant ids, letters change between rounds, and one full round was built on the wrong variant.

```
node <skill>/scripts/contest.mjs verdict --id <slug> --winner B/2 [--runner-up A/1] \
  --note "<why, in the owner's words>" [--pattern "slug|statement|evidence[|A/2|seen]"]... [--design <file>]
```

| The owner says | Record with | Closes it? |
|---|---|---|
| one variant wins | `--winner B/2` | yes |
| one design fuses several, and it is the decision | `--combine A/2,B/3 --design <doc>` | yes |
| no winner, stop | `--close "<their reason>"` | yes |
| these few, improved; or a baseline plus parts | `--shortlist A/1,C/3`, then read `<skill>/references/rounds.md` | **no**: it stays open until a round is decided |

`contest.json` is the only place a contest's state lives, and only its keys `winner`, `combined` and
`closed` mean settled. Shipping the winner, a commit, or telling the owner "done" touches none of them.
**Record the verdict in the same turn the owner gives it.** Never `--close` on your own judgement.
A corrected verdict takes `--force`; it replaces this contest's ledger lines and keeps the earlier record.

`verdict` unblinds, writes the vault note and index, and updates `Patterns.md` (read
`<skill>/references/vault-schema.md` before you edit any of them by hand). Curate with `--pattern`:
*why the winner won, phrased so it transfers to a different dataset*. Three strong patterns beat ten
restatements of the rubric. End a pattern with the variant it comes from, or `seen` for a defect or an
idea that lost: only then does the ledger not credit it as a win.

## 7b. Another round

Read `<skill>/references/rounds.md` before you act on a shortlist, a fusion or a reveal. In short:
`reveal` lets each seat see the field, keep one variant and argue for it; `refine` gives each shortlisted
variant its own seat; `fuse` puts one or more seats on one baseline with the parts the owner named.

## 8. Report

Say, in this order: the winner and its concept, or that the owner has not decided; the runner-up; the
owner's words; the seats' wall time and reported cost (the CLI's figure, never an invoice); which seats
did not complete and why; who reviewed (panel and any self-preference, or none); the patterns written to
the ledger; and the path of the winning artefact. A winner is promoted into a product by a separate,
reviewed change - never by copying it out of the arena inside this run.

## 9. Promote - hold the port to the winner

**A winner is chosen from pixels and ported from memory, and the port is where the win is lost.** The
first promotion measured passed every gate its product had and carried 69 computed-style deviations from
the winner, including all three properties the owner had chosen it for. A port is a rebuild, not a
copy, and it is held to two contracts. Read both files before the first ported line:

- **`<skill>/references/promotion.md`** - fidelity. The parity table (what the current surface does that
  the winner omits, what the winner fakes), the winner's style contract at **0 deviations** with no
  tolerance ever widened, every interaction the owner named **driven** in a browser against what the
  product writes, then the live product.
- **`<skill>/references/port-quality.md`** - code quality and performance. The winner's code inventoried,
  the structure designed first, gates at zero for new code and each proven red once, tokens and
  components extracted, budgets by count, the old code deleted in the same change.

A promotion exits only when both hold; "it compiles and the tests pass" is not a promotion. Before you
finish, run `status --id <slug>` and record the verdict if nobody has: promotion is the step most
likely to happen without one.

## 10. Wrap - archive the field, keep the winner

```
node <skill>/scripts/contest.mjs wrap --id <slug>            # dry run: what goes, what stays, bytes
node <skill>/scripts/contest.mjs wrap --id <slug> --apply [--lessons <file|text>]
```

Every decided contest ends with this step. It works on the whole family (first round, reveal and later
rounds) and refuses (exit 3, naming the round) while any last round is undecided, so a wrap that succeeds
is also the proof that the verdict was recorded. It keeps every variant as notes, page text and
screenshots under `archive/`, the decision, the run records and the **winner's source**
(`--release-winner` after the promotion), and removes the rest. **No screenshot, no deletion**: a variant
without one keeps its source until the visual pass has run. Read the dry run before `--apply`. The full
contract, and `wrap --close` for a family the owner ended, are in `<skill>/references/wrap.md`.

## Project overlay

Everything one repository is lives in **`.claude/contest/config.md`** (tracked). The contest
runs with no overlay at all; `init` says when defaults are in force. The call beats the kind's preset,
the preset beats the overlay, the overlay beats the default. YAML frontmatter for scalars, `##`
sections for prose. Keys (default in brackets):

```yaml
---
vault: ["<abs obsidian root>", ...]   # candidate roots, first existing wins  [<repo>/.contest]
vault_subdir: Contest                 # namespace inside the vault  [Contest]
arena: .contest/arena                 # where contests and entries live, git-ignored  [.contest/arena]
participants: ""                      # default seats when the call and the kind name none  [the UI roster]
judges: ""                            # default panel  [none - the call must name them]
review: ""                            # panel | owner  [panel]
variants: 3                           # per participant  [3]
timeout_min: 60                       # per seat  [60]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Engines` | where a CLI lives when it is not on PATH: `CONTEST_CLAUDE_BIN`, `CONTEST_CODEX_BIN`, `CONTEST_GROK_BIN` values for the shell that starts `run` | PATH lookup, then each CLI's usual per-user folder; an npm shim resolves to its entry script |
| `## Data` | how this repo stages material for a brief (which script builds the snapshot, what it must include) | none - the host stages by hand and says how |
| `## Taste` | what the owner wants judged harder here; `init` adds it to the brief. `## Taste - UI contests` and `## Taste - design contests` reach only their own kind | none |
| `## Skill improvement log` | dated lines from the reflection clause | empty |

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill contest --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"contest","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
