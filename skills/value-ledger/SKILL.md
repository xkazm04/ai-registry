---
name: value-ledger
description: "Rank a product's work by what it is worth to the user instead of by what a code scan found. Models value per user journey from the UAT Characters a repo already has: time and money saved against doing the job without the product, plus risk avoided, with buying gates kept separate. Use when a backlog needs an order, when choosing which journey to invest in next, or when KPIs are being proposed from code alone. Produces a ranked ledger normalized to a reference journey = 100, how firm each rank is when a guessed input is wrong, and one recommendation: which journey to move, by which lever. Scores a list of backlog items in the same units, zeros visible. Needs uat/characters. Modeled figures promote to measured when a real tenant walks the journey. Invoke with /value-ledger [init|run|score|promote|status] [args]."
version: 0.5.0
category: workflow
memory: project
argument-hint: "init|run|score|promote|status [args]"
tags: value, kpi, journeys, characters, prioritization, roadmap, agent-motivation
---

# Value ledger - what a journey is worth, from the user's side

A code scan can only propose work on what the code already does. What predicts whether anyone
pays is the USER's economics: what the job costs them without the product, what it costs with it,
how often they do it, whether they can reach the surface, and what goes wrong when the job is done
badly. The Characters of a `/uat` overlay already declare much of that. This skill turns it into a
ranking and a recommendation.

**A modeled value is a modeled value, never a forecast.** Say it once per run.

## Before you start

- **No Characters** (`uat/characters/` is missing or empty): stop and say so. Offer `/uat init`.
  Never invent a Character to have something to model: a bet that cannot produce one is a bet with
  no user.
- **No `assumptions.md`**: run `init` first.

## The model

Two axes and a gate, in separate columns. None is ever folded into another.

```
value(journey, Character) = time_money_saved + risk_avoided        [per period]

time_money_saved = frequency x reach x (cost_without - cost_with)
                   cost = minutes at the Character's loaded rate, plus direct money

risk_avoided     = bad_events x reach x risk_reduction x cost_of_bad
                   bad_events = how often per period the bad outcome could happen
                   (hires, not interviews), so it is often not the same as frequency

gate             = yes or no per segment: can this buyer buy at all without it?
                   Contributes 0 to the number; decides whether the segment is reachable.
                   NEVER priced as a fine.
```

**Why risk is its own axis.** A time-only model prices every differentiator that saves no minutes
(defensible reasoning, an audit trail) at zero, and points at copying the competitor's time saver.
On the first product modeled, adding the risk axis kept the order of the journeys and changed what was
worth building.

**Past the abandon threshold the value is 0.** When the modeled with-app cost is higher than the
point where the Character says they give up, that journey is worth nothing to them. It is not
discounted, and it is not negative.

**No currency in the output.** Money lives only in the assumptions, where it can be argued. The
ledger is normalized: a reader who sees "77" argues about priority, a reader who sees "890 a month"
argues about a forecast nobody made.

**UX and code quality are not a third axis.** UX moves reach and the with-app cost. A quality item
is worth what it protects: value of the journeys x P(regression it prevents) x share of the period
they would be broken. Most quality work scores low here, and that is correct: it shows WHERE quality
work pays. Cheap hygiene does not need this justification; expensive quality work does.

## Inputs (all from the repo, none invented)

| Input | Source |
| --- | --- |
| Minutes without the product, abandon threshold | `<uat>/characters/*.md`, the motivation section |
| Volume per period | the Character's own volume line if it has one, else the operator. Usually the largest uncertainty: ask for a `## Volume` line to be added when a Character is next updated |
| Journeys and the Characters they serve | `<uat>/journeys/*.md` |
| Reach | the latest `/uat` verdict per journey: L2-verified 0.9, L1-pass 0.8, L1-conditional 0.6, L1-fail or a missing fixture 0.3. Name the run it came from |
| Rates, cost of a bad outcome, risk reduction | `assumptions.md`. **Operator-owned, never silently defaulted** |
| Competitor journeys (optional) | a teardown document |

A missing number makes the row `unmodeled`, naming what is missing. Never fill it in.

## Procedure

**`init`** creates `<uat>/value/` with `assumptions.md` (every number the Characters do not carry,
each with a one-line reason, a `source:`, and a low and high the operator would not be surprised
by) and an empty `ledger.md`. Ask the operator for the numbers. Do not proceed on defaults.

**`run [journeys...]`**

1. For each journey and each Character it serves, collect the inputs above. The with-app cost is
   what the current product plausibly delivers, not the Character's target; say which you used, and
   read the surface before you claim it.
2. State the bad outcome the journey affects, how often it could happen, how much the product
   reduces it, and on what basis.
3. Write the figures to `runs/<date>.json` and compute. **Do not do this arithmetic in prose**: a run
   done by hand left reach out of the risk axis, so its risk figures were 40 to 70 percent too high.

   ```
   node ${CLAUDE_SKILL_DIR}/scripts/ledger.mjs --inputs <uat>/value/runs/<date>.json
   ```

   The header of that script documents the file. Write a number the Character declares directly, and
   every other number as `"$<assumption>"`, so that one estimate used in five rows moves in all five.
   The script tests each operator estimate at its low and high, or at half and double, and says
   whether the rank holds.
4. Give each row a confidence: high when every input was declared or measured, low when the inputs
   it is most sensitive to are estimates, medium between.
5. A journey whose surface does not exist gets `"built": false`: value 0 today, with an `if built`
   figure beside it. Only such rows carry that figure, and never compare it with a shipped row as if
   both existed.
6. If a teardown exists, walk the SAME Character through the competitor's journey. Record a
   direction and a reason per axis, never a number.
7. Compare with the previous run: which rank moved, and which input moved it.
8. Write `ledger.md` in the shape below.

**`score <item | backlog file>`** answers, per item: which journeys it touches, what it moves
(`reach`, `minutes_with`, `risk_reduction`) and by how much, and what that is worth. Put the items in
a JSON file and pass it as `--items`. Return one ranked table with **every item, zeros included**. An
item that touches no journey scores 0 and says so; that is the result, not a failure. List items you
could not size separately, with the question that would size them. The script tests each item's place
like a journey's rank, and says how much of the first item's estimated effect has to come true for it to
stay first: print both beside the table.

**Asked to build as well?** Build the first item when its place holds. When it does not, first make the
cheapest check that settles it (read the code, run the product, one question) and build what is first then.
Say which numbers are your own estimates, and that the owner has confirmed none of them.

**`promote <journey>`**: a real tenant walked the journey. Put the measured with-app cost and reach
beside the modeled ones, never over them, and set `state: measured`. The first tenant validates the
MODEL, one journey at a time: apply the gap you found as a caution to every other row.

**`status`**: the ledger, its date, which rows are measured, which Characters are unmodeled, and
when the assumptions last changed. Changes nothing.

## Output: `ledger.md`

The first screen is the decision, the table is its evidence:

```
# Value ledger - <product>, <date>

**Move next:** <journey>, by <reach | with-app cost | risk>: <the concrete change>. Worth about <n>.
**Instead of:** <the obvious pick, e.g. the top of the scan backlog or the biggest time saver>, worth <n>, because <reason>.
**Drop or defer:** <items or journeys that score about 0>.
**Verify first:** <the one assumption the ranking hangs on>, by <the cheapest way to check it>.

| # | journey | value | time | risk | gate | reach | dominant | if built | most sensitive to | rank holds | conf | state |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | shortlist | 100 | 73 | 27 | - | 0.7 | time | - | hires (86 to 127) | yes | medium | modeled |
| 2 | interview prep | 60 | 21 | 39 | sealed record (regulated) | 0.6 | risk | - | hires (40 to 99) | yes | low | modeled |

Reference journey = 100, per month. Unmodeled: <journey (missing input)>.
```

Below it, a per-Character breakdown. When the top two ranks do not hold, "Move next" is the check
that would settle them, not a build.

## Where the ledger feeds

It sits UPSTREAM of code-derived KPIs. A KPI worth adopting is one derived from a journey row
("minutes saved on shortlisting per recruiter-week"), so that a customer would recognize it as worth
paying for. Feed those into `/project-populate`'s KPI lane. `/kpi-sim` checks the VALUES of KPIs
already adopted; it does not decide which deserve adopting. An owner of the product, human or agent,
can be asked "which journey's value did you move this cycle?" and scored on the same rows.

## Project overlay

`.claude/value-ledger/config.md` in the consuming repo:

| Key | Default | Meaning |
| --- | --- | --- |
| `uatRoot` | `uat/` | Where Characters and journeys live |
| `valueRoot` | `uat/value/` | Where `assumptions.md`, `ledger.md` and `runs/` live |
| `referenceJourney` | highest value | The row normalized to 100 |
| `period` | `month` | The period every figure is per |
| `competitorTeardown` | none | A document for the competitor walk |
| `## Skill improvement log` | none | Dated lines from earlier runs; read them first |

The skill runs on these defaults. The assumptions are the one thing it will not default, because
those numbers are the operator's claim, not the model's.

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
node <registry>/scripts/log-run.mjs --skill value-ledger --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"value-ledger","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
