---
name: cx
description: "Use when a prototype or app already exists and the job is to make its user experience good, or to finish it. Walks the running product one user journey at a time: reaches each screen by the user's own steps, performs its main action, reads the stop against the user's goal and the project's design doc, and proposes at most 6 graded improvements, each with what was observed and the heuristic it serves. The owner answers once per stop, executor subagents build what was accepted, the same walk is repeated and compared, and each stop is committed. `diff [<ref>]` is the daily-sized entry: at most three stops from what changed since a ref, with no map, overlay or vault; `--no-dispatch` keeps it read-only. `complete` maps the path to the product's final output, treats the seams between screens as stops and builds what is absent. `--auto` walks the map unattended and queues l/xl items for `/cx triage`. Resumes across sessions from an Obsidian vault. Code defects belong to /explorer, structure to /architect."
argument-hint: "[next|diff [<ref>]|map|complete|screen <id>|status|replan|triage] [--auto] [--no-dispatch] [--stops N]"
category: workflow
memory: vault
contexts: tracked
version: 1.9.0
tags: cx, ux, journey, screens, review, dispatch, continuity, completion, autonomous, diff, obsidian
---
# CX

Walk the product the way its user does, one journey and one stop at a time. At every stop:
**arrive** by the user's own steps, **read** what happened against what the user came for, **hear**
the owner's expectation, **change** it through executor subagents, and **walk it again** the same
way. The journey is planned once and walked across as many sessions as it takes; the vault remembers
where you stopped, what was decided, and what the decisions taught.

Two people appear in this text. The **user** meets the product. The **owner** is the person running
this session, and the owner's answers decide.

## Project overlay

Everything one product is lives in **`.claude/cx/config.md` in the consuming repo** (tracked). The
walk runs with no overlay, since every key has a default, but say so in the Phase 0 opening line, and
never paste one product's overlay into this file.

```yaml
---
product: "<product name>"              # [repo directory name]
final_output: ""                       # what the user leaves with, e.g. "a cut they would show someone"; `complete` maps toward it  [the journey's success signal, else the product brief]
surfaces: ["tv", "phone"]              # the screens' hosts, as the owner names them  [one: "app"]
vault: ["<abs obsidian root>", ...]    # first existing wins  [<repo>/.cx]
vault_subdir: Cx                       # namespace inside the vault  [Cx]
design_doc: docs/DESIGN.md             # what every proposal is judged against  [DESIGN.md and PRODUCT.md, at the root or in docs/, whichever exist - the authority wins over a mirror (Phase 1); else none]
screens_source: docs/SCREENS.md        # where the screen inventory lives  [derived by reading the UI code]
executor: sonnet                       # subagent model for dispatch  [sonnet]
stops_per_session: 3                   # how many stops one run walks before it closes  [3]
commit_format: "cx(S<n>): <screen> - <what changed>"   # the subject shape Phase 6 commits under  [this]
---
```

| Section | What it carries | Default when absent |
|---|---|---|
| `## Journeys` | seed journeys: `persona - scenario - success signal`, one per line | derived in Phase 2 from the screen inventory and confirmed with the owner |
| `## Screens` | `id - surface - how to reach it (route, keys, state)` | derived from `screens_source`, else from the UI code |
| `## Run` | how to start the product, drive it and capture a screen (the command that yields a PNG) | the start command the repo documents or its manifest declares; say in the report what worked |
| `## Gates` | what an executed change must pass | detected from the toolchain; say what was detected |
| `## Repo law` | the design rules and code conventions a change must honor | the repo's CLAUDE.md/AGENTS.md and the design doc |
| `## Heuristics` | product-specific checks added to the list (10-foot UI, voice, a regulated flow) | the built-in list in `${CLAUDE_SKILL_DIR}/references/cx-heuristics.md` |

## Prompts

Every prompt is a numbered menu: a digit picks, **Enter** takes the default, and `1. other -> ...` is
free text. **One stop, one exchange**: show the read, take the owner's turn once, then act; never ask
two things about the same screen in a row. The owner's expectation is meant to be prose. Under
`--auto` there are no prompts until the run ends.

## Modes

| argument | does |
|---|---|
| *(none)* / `next` | resume at the first stop in `journey.md` not marked done; walk up to `stops_per_session` |
| `diff [<ref>]` | the routes and components touched since `<ref>`, read as at most 3 stops, with no map, overlay or vault needed. **Read `${CLAUDE_SKILL_DIR}/references/diff-mode.md` first** |
| `map` | build the journey map, or rebuild it after screens changed; the owner confirms before it is written |
| `complete` | for an unfinished product: map the path to its final output, grade every stop, walk the seams, and design and build an absent stop instead of deferring it. **Read `${CLAUDE_SKILL_DIR}/references/complete-mode.md` before its map** |
| `screen <id>` | jump to one stop out of order |
| *a page, route or area by name* | that one place, read as at most 3 stops: how the user arrives, the place itself, where it hands over. No map, overlay or vault needed; notes go where `diff` puts them. There is no ref: open with `cx <place> \| overlay: <path\|none> \| vault: <path\|none>` and do not rank by change |
| `status` | print the journey with each stop's state and the last three decisions; change nothing |
| `replan` | keep decisions, re-derive the stop order from the current screens |
| `triage` | walk the queue (`Cx/triage.md`) that `--auto` filled, one menu per item. **Read `${CLAUDE_SKILL_DIR}/references/auto-mode.md` first** |
| `--auto` | walk every stop unattended, in order, each closed and committed before the next; only `l`/`xl` items and the gated classes wait for a human; never pushes. Combines with `next`, `complete`, `map`/`replan` and `--stops N`. **Read `${CLAUDE_SKILL_DIR}/references/auto-mode.md` before the first stop** |
| `--no-dispatch` | stop after the briefs: nothing is built, and the report says so. With `diff` it is read-only: proposals in the response, nothing written |
| `--stops N` | override `stops_per_session` for this run |

## Constants

- **A stop is one screen in one scenario.** The same screen met in two journeys is two stops,
  because the user arrives with different intent and the read differs. In `complete` mode a **seam**
  (the handoff between two stops) is a stop too.
- **At most 6 proposals per stop**, and none is a legal outcome. A longer list is not reviewed.
- **Grade every proposal** by *impact* (`H`/`M`/`L`) and *effort* (`xs`/`s`/`m`/`l`/`xl`) as defined
  under Grading in `references/cx-heuristics.md`, and name the one heuristic it serves. A proposal
  without a heuristic is an opinion; keep it out. `l` and `xl` are where a human decides, so the
  effort grade is a routing decision and is never shaded down.
- **The owner's expectation outranks the read.** A proposal it contradicts is withdrawn and the
  disagreement recorded, not argued.
- **Done for a stop** = every accepted item landed on a repeated walk, or explicitly deferred with a
  reason; the stop note written; `journey.md` updated.

---

## Phase 0: Read the overlay, resolve the vault

Read `.claude/cx/config.md` if it exists. `VAULT` is the first `vault` candidate that exists; if none
does, fall back to `<repo>/.cx/` and **create it**. A missing vault is never a reason to abort. The
one exception is `diff`: it never creates a vault, and with none the read goes in the response.

Open with one line: which vault won, whether an overlay was found, which mode is running.

On a new vault, create what is missing from the headers in
`${CLAUDE_SKILL_DIR}/references/vault-formats.md`: `Cx/`, `Cx/stops/`, `Cx/journey.md`, `Cx/state.md`
and `Patterns/cx-preferences.md`. Don't create `Lessons/` (shared with the other vault skills).

## Phase 1: Load memory and context

Read, in order, and say in one line what was and was not found:

1. `$VAULT/Cx/state.md`, then `$VAULT/Cx/journey.md`: where the walk is.
2. The last two stop notes in `$VAULT/Cx/stops/`, so a proposal the owner declined at the previous
   screen is not made again at this one in different words.
3. `$VAULT/Patterns/cx-preferences.md`: the promoted rules; treat them as the owner's standing law.
4. The overlay's `design_doc`, and any craft notes the repo keeps for this step of the product. Every
   proposal is judged against them, never against taste. When one design file declares another the
   authority, or is a generated mirror of it, judge and cite against the authority. Citations are
   always repo-relative (`docs/DESIGN.md:<line>`).
5. The overlay's `screens_source`, else the UI code: the inventory of what exists.
6. `${CLAUDE_SKILL_DIR}/references/cx-heuristics.md`: the practitioner's list.

If `journey.md` has no stops, the mode is `map` regardless of what was asked, except `diff`, which
never builds a map.

## Phase 2: Map the journey (`map`, or a cold vault)

Derive the journeys from the overlay's `## Journeys` if present, else from the screen inventory:
for each persona the product names, the scenarios they arrive with, and the screens each scenario
crosses in order. In `complete` mode follow the map section of `references/complete-mode.md` instead.
Present the map as a numbered menu and take one answer:

```
Journey map - <product>  (<n> journeys, <m> stops)

J1  <persona> - <scenario> - success: <signal>
    1. <screen> (<surface>)  2. <screen>  3. <screen> ...
J2  ...

1. other -> edit (add / remove / reorder in free text)
2. Accept and start walking            [default]
3. Accept, walk J<k> first
4. Rebuild from the code, ignore the seed
```

A seed line that names two screens with a slash (`about / trust`, `inbox / thread`) is **two stops,
not one**: split it at map time, or one word from the owner about either screen withdraws half the
read of both.

Write `journey.md`: one stop per line, `[ ] S<n> · J<k>.<i> · <screen> (<surface>) · <what the user
is trying to do here>`. Stop ids are stable for the life of the vault; a `replan` reorders lines and
never renumbers.

## Phase 3: Arrive at a stop

Take the next stop not marked done (or the one named), start the product as `## Run` says, and
**arrive by the user's own steps**: from the previous stop, or from the scenario's entry for the first
one, with only the inputs the user has. Then **do the stop, not only look at it**: perform its primary
action, note what the screen answered and how long it stayed silent, and go back once. A resting
screenshot is evidence for layout; feedback, waiting, error states, recovery and input count only show
in the doing.

Keep the walk as a numbered list of inputs, or a small script in scratch, with the input count and any
console error or failed request. Phase 6 repeats exactly this list. Stop short of an act that leaves
the product (a payment, a message to a person, a publish) unless the target is a test account.

**When the screen cannot be reached this way, go down this ladder, stop at the first rung that works,
and put its label on the read:**

1. `walked` - the steps above.
2. `(seeded)` - the state was put there by the repo's own seeder or a test account. If only the owner
   holds the login, ask once, in the run's opening exchange; never create a real account.
3. `(deep link)` - opened by address. The state upstream steps write may be missing, so assert the
   arrival (below) and name in the `Path` line what it lacks.
4. `(from code)` - nothing renders. Two failed attempts to start the product are enough; say what
   failed. This read may claim only what code decides: the words, which states exist, what a control
   calls, what the step reads and writes, how many inputs it costs. A claim about look, weight,
   position or speed goes under `Withheld` as `needs the screen`. An item built from this read is
   recorded `landed, not seen rendered`, never as verified.

Capture into `$VAULT/Cx/stops/<id>-before.png`, **every surface the stop names**
(`<id>-before-<surface>.png`): a scenario that crosses a big screen and the phone that drives it is
walked and read on both, each with its own heuristics. A second surface mentioned in one line of the
read is a surface nobody reviewed.

**Two captures are worse than none, and both fail silently.** A page that reveals its content on
scroll photographs as empty blocks: scroll it through in steps, return to the top, then capture, and
take the fold separately, unscrolled, because the fold is what the user meets. And a screen may render
without the state it needs, or be the wrong screen: assert the arrival (a title, a test id, a known
string) before reading it.

**The owner may decline capture outright**, and that is a legal mode: record it as a standing
preference, mark the proposals `(from code)`, and never spend a turn re-asking.

Then write the **overview**, in the user's words, not the system's:

```
S<n> · <screen> · <surface>                J<k> <persona>: <scenario>       <walked | (seeded) | ...>
Arrives from   <previous stop>, wanting <the intent>
Path           <what makes that arrival real: the upstream step that wrote this state>
Sees           <the one thing the screen leads with>
Does           <the primary action, how many inputs it cost, what the screen answered>
Leaves to      <the next stop>, having <the outcome>
Risk           <the one way this stop most plausibly fails the user>
```

**Challenge the path before reading the screen**, in every mode. If the only way to this screen is
a seeded fixture, a deep link, or state that nothing upstream writes, the path does not exist yet:
the `Path` line says so, and it is the read's first finding at `H` (`the payload crosses`), not a
polish item. In the default modes it goes to the owner as a question (walk this journey in
`complete` mode, or polish knowingly) and is never polished around in silence.

**Nothing to see in the sample data?** Prepare the state the screen exists for (a broken item, an empty one, a large
one, two versions of the same data) in throwaway data, and walk that.

**Do every action and hand-over that a user repeats twice in a row**, with a different subject the second time: what the
first one leaves behind shows only then. Check the second result word for word, and by each way to start it (button, key).

## Phase 4: The read

**Start from the user's goal, not from the list.** Before any heuristic, answer three questions in a
line each:

- **Need**: what must this user know, decide or do here to get what they came for? Take it from the
  scenario, not from what the screen offers.
- **Got**: what did the walk show them knowing and doing instead? The gap is the finding.
- **Disagree**: which two things are each right alone and contradict each other? A hint and the next
  step, a count here and the same count next door, a label and what the control did, what the button
  makes permanent and what the screen said about it. Read the stop against its neighbours: the serious
  defects are usually between two screens, and neither one shows them.

**The largest gap is row 1, before any fault.** Say the question the user opens this screen with (what is wrong, what
waits, what is out of line), and look at it for five seconds: does what stands out answer it, or does the user have to
compare every item by hand? Can the user read what this screen exists to show, at the
size of their own data, without hovering, opening or scrolling for each item? Can they work through what
it reports, one after the other, without finding their place again? A read whose rows are all small
repairs has either a good stop or a missed Need: say which.

Then run the heuristics list, in this scenario, as a net for what those missed.

For each proposal record `heuristic`, `evidence` (what the walk showed: a step, a count, a measured
size, a string, a missing state), `change` (one sentence a builder can act on), `doc` (the design
doc's line, cited `<file>:<line>`, or `doc: silent`), `impact`, `effort`. No evidence you can point
at: withhold it.

**Reproduce before you table it.** Repeat the steps behind every `H` finding once from a clean start,
or find the code that causes it. The walk's own driving makes false defects: a frame taken before the
screen updated, a second device reopened between steps, an index sent one off.

```
Read of S<n> - <screen>
Need: <one line, so the owner can correct the premise before the table>

#  Impact  Effort  Heuristic                 Observed -> change
1  H       s       primary action            <what the walk showed> -> <change> (DESIGN.md:<line>)
2  M       xs      orientation               ... (doc: silent)
...

Withheld:   <proposals considered and dropped, each with its reason - "design doc says",
            "declined at S3", "did not reproduce", "needs the screen">
Left alone: <what this stop already gets right, and why - one line each, up to four>
```

A stop with nothing worth changing gets zero proposals and one sentence saying why it is right; do
not invent items to fill the table. **Left alone** is part of every read: an unnamed strength is the
thing a later stop will "improve", most of all a pattern that is right here and was a defect at a
sibling stop.

A seam or an `absent` stop is captured and read as `references/complete-mode.md` says.

## Phase 5: The owner's turn

Under `--auto` this phase is replaced by **A5 · Auto-triage** (`references/auto-mode.md`).

One prompt, then act. Expect prose: the owner's reaction to the screen and their **expectation** for
it, what it should make the user feel, know, or do.

```
Your read and expectation for S<n>? (free text)
Then triage: e.g. "1 2 4" accepts those, "3-" declines, "5~" adjusts (say how)

1. other -> free text (read, expectation, triage in any order)
2. Accept all                                            [default]
3. Accept H-impact only
4. Skip this stop
```

Reconcile: a proposal the expectation contradicts is withdrawn (recorded as `withdrawn - owner`);
an expectation that names something no proposal covers becomes a new item, graded, marked
`(owner)`. Confirm the final list in one line. Never re-argue a decline.

## Phase 6: Dispatch, then walk it again

An edit of a few lines in files other items also touch is built in this session. For every other
accepted item, write an **execution brief** into the stop note, then dispatch executor
subagents (model from the overlay's `executor`): one per independent item, in parallel, bundled when
items touch the same files. In a headless run dispatch in the foreground: background subagents die
when the session's turn ends, and their work goes with them. Each brief carries:

- the stop's overview, the walk's numbered steps, and the owner's expectation, verbatim
- the change, the heuristic and the evidence
- the design doc's relevant rules and the overlay's `## Repo law`, quoted, not referenced
- **provenance on every claim**: each quoted rule and each piece of evidence tagged
  `[VERIFIED <date>]` (measured or read this session) or `[INHERITED]` (a code comment, an earlier
  note). Executors obey quoted law, which is what makes an inherited falsehood dangerous
- acceptance: what the repeated walk must show; which gates must pass
- **measure, do not guess**: where the change rests on a width, a size, a count or a cause of slowness,
  measure first, report the numbers, and change what they say
- the constraint: **change only what the brief names**; no drive-by refactors; no paid or outward live
  call, and state what that leaves unproven; report every file touched
- the invitation: **report any claim found false, and challenge the brief's framing too**: an item
  filed under the wrong heading, an acceptance word the evidence does not support

An executor's report is evidence-shaped and partly wrong. When it returns:

1. **Run the gates yourself.** On a red gate, establish whose change made it red before acting:
   compare against the run's baseline and `git log` since the run began. In a repo with concurrent
   sessions the answer is often nobody in this run; an executor that refuses to re-baseline a gate it
   did not break is right.
2. **Diff the touched files and check each factual claim in the report.**
3. **Repeat the walk yourself**: the same numbered steps, start and data. Capture
   `$VAULT/Cx/stops/<id>-after.png`, compare input count, wait and answer with the first walk, then
   take one step on, to see that the next stop still opens as it did.
4. **Judge the acceptance line.** First ask whether it was reachable at all in this build; if no state
   can show it, record why and what was used instead. An item that fails acceptance is not landed: it
   is `deferred - failed acceptance` with the failure described.

Commit landed items **per stop, pathspec-scoped** (`git add <paths>` then `git diff --cached
--stat` in the same invocation, and check the list is only yours), message from the overlay's
`commit_format`, in the user's words. **Check the repo's commit gate before the first commit of a
run**: a repository that validates subjects has a closed list of types and `cx` is not on it. Pick a
type it accepts and write the result into the overlay's `commit_format`.

## Phase 7: Close the stop

Write `$VAULT/Cx/stops/<id>.md` in the stop-note shape of `references/vault-formats.md`.

**A second round is the good case, not rework.** The owner who sees the built screen asks for what
only the built thing could reveal. Keep the stop `[~]`, add the new items to the same note under a
dated round-2 heading with the request verbatim, dispatch, and commit against the same `S<n>`.

**Before closing, ask: did this stop change the map?** Walking a stop, and building it most of all,
can show a missing upstream step, a neighbour whose arrival is fixture-only, or a grade that was
wrong. A found stop gets a new line with the next free id. A corrected grade is marked on its journey
line, `<new>, regraded from <old> at S<m>: <evidence>`, and never silently edited.

Update `journey.md` (`[x]` done, `[~]` items open, `[-]` skipped) and rewrite `state.md`. Then:

```
Next?
1. Walk S<n+1> - <screen>                                 [default]
2. Stop here; status is saved
3. Re-read S<n> after the changes
4. status
```

Continue until `stops_per_session` stops are closed or the owner stops.

## Phase 8: Close the session

Append the run to `$VAULT/Lessons/<date>-cx.md` in the session-lesson shape of
`references/vault-formats.md`: the counts, and for every declined or withdrawn item one line on *why*
(the design doc, the owner's expectation, or a heuristic that did not fit this product).

**Pattern promotion.** A theme that appears in 3+ stop notes or lessons becomes a rule in
`$VAULT/Patterns/cx-preferences.md`, stated as the owner would state it, with the stops that earned it
linked. Phase 1 reads it and it pre-empts proposals, so the walk gets shorter as it goes.

End with the journey line-map: done / open / remaining, the stops read `(from code)`, and the next
stop by name.

## What this skill is not

Not a code sweep: `/explorer` finds defects, this finds friction. Not a redesign: proposals live
inside the design doc, and one that needs the design doc changed is raised as a question to the owner,
never enacted. Not a feature list **in the default modes**: there, a stop that needs a new capability
records it as `deferred - new feature` and moves on; `complete` mode inverts exactly this one rule and
nothing else. Reading, comparing, stepping through or handing over what the screen already holds is
not a new capability: it is the read.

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
node <registry>/scripts/log-run.mjs --skill cx --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"cx","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
