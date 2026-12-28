---
name: scan-sweep
description: "Standing quality loop over a whole repository: walks the context map one area at a time, reads each area once, judges it through every scan lens, and lands what it can PROVE as atomic commits. Use for a hardening milestone, an even bug / UI / performance sweep, or to work down a scan backlog. No arguments = STABILIZE, least-covered context first, with a per-context lens-coverage ledger. Every finding climbs an evidence ladder (gate > probe > experiment > simulation): a measured better is built where trust allows, not-better is rejected with its figures, unmeasured work goes to an A/B wave of workers with a seeded red control, and only a direction, an XL, an irreversible change, a loosened policy or an operator-only act waits for a human. --develop new capability; --optimize deep hardening; --challenge two critic-graded hard builds per context; --moonshot L/XL ideas over the whole map; --maintain timed upkeep that keeps behavior and proves each batch lowered a cost; --ideas-only no code; --coverage pick list; --backlogs / --ab-only / --handoff list, drain or file what earlier passes left open. For one sitting on one area use explorer; for measured, human-approved packs use lens-scan."
argument-hint: "[--stabilize|--develop|--optimize|--challenge|--moonshot|--maintain] [--cohort N] [--riders N] [--group <name>] [--until-covered] [--go] [--one <context>] [--depth N] [--ideas-only] [--lenses k1,k2] [--coverage] [--backlogs] [--ab] [--ab-only] [--workers N] [--handoff]"
category: workflow
contexts: tracked
memory: project
version: 4.18.0
tags: sweep, quality, stabilization, backlog, coverage, registry, atomic-commits
---
# Context Sweep

A long-running sweep that owns a repository's quality loop. It takes one context at a time,
reads its code once, judges it through every lens, and lands what it can prove. Reading is the
expensive part: depth stays inside the context, and breadth comes from the loop returning to
the next least-covered one, never from skimming.

## Route: what this invocation runs, and what to read first

Files are under `${CLAUDE_SKILL_DIR}/references/`. Read one when its row applies, not before.

| Invocation | What runs | Read first |
| --- | --- | --- |
| none, or `--stabilize` | the loop: §0 to §10, round after round | nothing more |
| `--one <context>` | one round on that context (N = 24), then §9.1 | nothing more |
| `--develop` | the loop, tuned to new capability | `develop.md` |
| `--optimize` | the loop, tuned to deep hardening | `optimize.md` |
| `--challenge [--cohort N] [--riders N] [--group g] [--until-covered] [--go]` | the proving ground, on its own procedure | `challenge.md`, all of it |
| `--maintain [run\|status\|queue <request>\|reflect] [<context>] [--minutes N] [--max-batches N] [--dry-run]` | timed upkeep that changes no behavior: batches that each prove a lower cost, resumed from `.ai/maintain/` | `maintain.md`, all of it |
| `--moonshot [--group <name>]`, or one concern asked for across the whole repository | a pass over the map instead of a context | `whole-map.md` |
| `--lenses k1,k2` | the loop with exactly those lenses | nothing more |
| `--ideas-only` | §0 to §6 and §8 to §10; no code changes, snapshot `mode: "ideas"` | `emit.md` at the end |
| `--ab` (`--workers N`, default 4) | the loop, plus a Lane B wave after each round's Lane A commits | `ab-lane.md` before dispatch |
| `--ab-only` | no scan: drain the existing Lane B backlog | `ab-lane.md` |
| `--handoff` | no scan: file every open backlog into Approvals, oldest first | `emit.md` |
| `--backlogs` | §0's notice, then stop | nothing more |
| `--coverage` | §0's notice, then `scripts/coverage.mjs` (`--all`, `--json`), then stop | nothing more |

| When this happens | Read |
| --- | --- |
| you dispatch round-agents, another session shares the checkout, or the run is headless | `director.md`, before the first dispatch or edit |
| a gate is red on files you did not touch, exits non-zero on a count that fell, or cannot run here; or the suite itself runs `git` | `gates.md` |
| the first round closes, and again before the session ends | `emit.md` |
| you are about to write `unmeasurable`, or the fix changes a contract or a policy | `evidence.md` |

**The loop.** Pick a context, sweep it, land what is proved, record it, say which context comes
next, and go again until the operator stops the session or every context has been swept. A
round's commits and snapshot are down before the next context is chosen, so an interrupted loop
loses only the round in flight. Announce every boundary:
`── Round <n>: <context> (lens coverage <a>/<total>, last swept <age>) ──`.

`<registry>` is `registry.local` in `.ai/manifest.yaml`, else `$AI_REGISTRY_DIR`, else
`../ai-registry`. `<run dir>` is `.claude/scan-sweep/<run id>/` with `<run id>` =
`sweep-<YYYYMMDD>-<n>`; it is run output, never committed.

## Strategies: at most one

**`--stabilize` (default)** makes what exists solid. Deep tier: bounty-hunter, parity-auditor,
error-handler, observability-auditor, risk-assessor, code-optimizer, ux-reviewer, visual-craft,
state-coverage, copy-auditor, accessibility-checker, test-strategist, security-auditor. About 80%
of the budget goes to defects, broken or unpolished UI states, and measured performance problems.
Feature ideas and architecture proposals are recorded, never built.

**The context's kind reorders the deep tier, under every strategy.** For a `test`, `config`, `api`
or `data` context (the map's `category`, or what the files plainly are) lead with test-strategist,
state-coverage, parity-auditor, observability-auditor and risk-assessor, and move the market lenses
to the tail: they find nothing real there.

Name the strategy in the round header and the snapshot.

## 0. Open backlogs: tell the operator FIRST

Before the round header, before any code is read, under every invocation: say what earlier passes
left unworked. New findings on top of an unworked backlog are the most expensive way to be
reminded of it. Look in all of these, and report `none` where it is none:

1. The register (overlay `openBacklogs`): every row with `status: "open"`.
2. The outbox (overlay `memoryOutbox`): `"type":"finding"` lines mean the last pass was never ingested.
3. The digest (overlay `backlogDigest`): its `pending` count.
4. Sweep history: rows with `mode: "ideas"`, or a note naming held findings, newer than the last
   `mode: "resolve"` row for that scope.
5. Stray files: `.claude/scan-sweep/*/findings.jsonl`, `**/scan-sweep-*/all-findings.jsonl` and
   `**/scan-sweep-*/findings/*.jsonl` in the repo's scratch locations. One with no register row gets one now.
6. The hand-off queue: `node <registry>/scripts/personas-door.mjs status` counts cards filed while the app
   was down (`spool.ideas`, and `ideasHeld` for near-duplicates). It covers every repo on the machine; its
   `sync` verb files them once the app is up.

```
OPEN BACKLOG  <strategy> wave of <date> (<age>) - <open> of <total> findings unworked
              <path> - <built> built, <declined> declined, <descoped> descoped
              tiers: <n> ready to build, <n> need a contract/policy review, <n> need a direction call
```

Then offer: **work it down** (route it through §5 like a fresh round), **hand it to Approvals**
(`--handoff`), **keep sweeping**, or **close it** (row `closed` with the reason). Attended: ask.
Unattended: repeat the notice at the top of each round report and carry on.

- Count from the findings file and the result files beside it. A row's own numbers go stale.
- A missing file is reported (`file is gone`), never dropped in silence.
- Open titles join §2's never-re-propose list.
- Older than 14 days: offer hand-off or deletion, do not carry it again.
- A row whose note says a hand-off was owed is retried first, without asking.

## 1. Scope the round

1. **Pick.** `node ${CLAUDE_SKILL_DIR}/scripts/coverage.mjs --next`: never swept first, in map
   order; else fewest lenses ever applied; else oldest sweep. It also prints carried items owed and
   the `strict:` state (§5). It does not read the overlay, so skip a `neverSweep` context yourself
   (`--json` lists the queue in `rows`). Put the reason in the header: rotation must be auditable.
2. **Refresh a stale map.** When the map's `provenance.git_commit` is behind `HEAD`, run
   `node <registry>/scripts/personas-door.mjs contexts refresh --dry-run` and read what it removes:
   it drops every entry that is not a tracked file, so a map that lists directories would be emptied.
   Then run it for real, and re-judge only the contexts it flags (`contexts plan`, read,
   `contexts apply --file patch.json --tokens-est <n>`). Files it reports `unassigned` belong to no
   context and are never swept: say how many. None of this may block the run.
3. **Check the tree.** `git status --porcelain -- <the context's paths>`. Some files mid-edit by
   someone else: sweep the rest, name the excluded files, and call the round partial by design. Files
   being deleted or moved away: the context is being retired, so pick another. Repeat this before
   each commit. An unconcluded merge (`git rev-parse -q --verify MERGE_HEAD`) allows no pathspec
   commit at all: build one fix at most, leave it in the tree, and mark the round degraded.
4. **Size it.** Under about 10 files or 200 lines, sweep it together with its small siblings of the
   same group as one round, or run the matched tier only and say so.

Stay inside the context's declared paths for the whole round.

## 2. Load shared awareness, before reading code

- **Decision memory.** Once per run: `node <registry>/scripts/personas-door.mjs contexts sync`.
  Then per context: `node ${CLAUDE_SKILL_DIR}/scripts/door.mjs decisions --repo <root> --context
  <name> --limit 50` (`--lens <id>` narrows). Pass the context's NAME, never its map id. The reply
  holds each decision's `verdict` and `reason`; every `predicted_verdict` leans on them (§4.12).
  `widened: true` means it answered for the project: quote only decisions whose context or lens match.
  Exit 3 (app down) or 4 (repo not registered): fall back to the digest. Header, one of:
  `memory: <n> in context, <m> project-wide` / `memory: project-wide (<reason>)` /
  `memory: digest only (<reason>)` / `memory: none (<reason>)`.
- **Never re-propose** a title that is pending, accepted or rejected in those decisions, the digest
  or an open backlog, nor a rephrasing of it. A rejected title is a durable human "no". With neither
  door nor digest, the local files are the list: the register's findings files, the reserve, the
  history. Then every `predicted_why` is `no precedent (door unreachable, digest absent)`.
- **Trust.** `door.mjs trust --repo <root> > <run dir>/trust.json`. Keep the file even when it says
  `reachable: false`; §5's ladder reads it. Header: slices whose level changed, or
  `trust: door unreachable - category start levels`.
- **Reserve and carries.** `.claude/scan-sweep/reserve/<context>.jsonl` holds the last round's
  over-cap findings. Re-verify each, drop what no longer holds and say so; the rest compete for this
  round's slots, and this round's reserve replaces the file. A `carry` item was approved and not built: it is built first.
- **Outbox headroom.** Count its lines and finding lines now. Ingest stops at 200 lines and 30
  findings, and only the app drains it. Under one round of headroom, say so before scanning.
- **Hard gates.** `.claude/conventions.json`, the overlay's `gates` and every declared ratchet. A fix
  that would violate one is a defect you are about to introduce. A rule that names a shared helper is
  telling you what to write.
- **The registry**, when this repo consumes one: §6.

## 3. Pick the lens package

`--lenses` uses exactly those keys. Otherwise the package is every lens in `references/lenses.md`
except the `Group: challenge` pair: the strategy's deep tier first, then lenses whose `Match` hits
the context, then the rest as a lighter pass. Within a tier, never-applied lenses (absent from the
context's prior `lens_keys`) go first. List deep / matched / remaining in the header.

Copy lens keys verbatim. An invented key earns no coverage and no autonomy (`rank.mjs` names them).

Lenses are the instrument; registry knowledge sharpens them. Each lens reads the governing
techniques that touch its concern, judges against them, and names the technique in the finding.
`registry-conformance` is the only lens whose findings are the deviations themselves.

## 4. Survey, then judge

1. **Take the gates' baseline first**, once per session for whole-repo gates. Run each gate the round
   will rely on against the untouched tree, status asserted (§7.2), and read what it loaded: config,
   root directory, the tests it selected, the languages it covers. Write down which are red.
   - A gate red on committed code is a finding of this round. Decide which: someone else's broken tree
     (say so), wrong code (this context's: fix it as an item), or a wrong gate (often the round's best
     item). Re-run it once before believing it. If every bucket moved by the same factor, the population
     changed, not the code. What a linter lists line by line is not restated as findings.
   - A gate that can reach the network or spend money must refuse that from inside the test tree.
   - A gate that cannot see this context's language verifies nothing here. Say that; do not report it green.
2. **Use the product, then read the context.** When a person uses this context (a page, a command, a file it
   writes), start the product the repo's own way, on a private port with throwaway data, and do the two or three
   things its owner comes here to do. Take the default path first. Before opening source, write down what was
   wrong, missing, stale, slow or unclear: each is a candidate like any other. If it cannot be started after two tries,
   put `product: not run (<why>)` in the header and trace the default path in the code, from the click to the
   effect and back to the screen. Then read and collect evidence. Form no verdicts while reading. For every
   finding note whether the default path reaches it: that is most of `impact`.
3. **Walk the package sequentially.** No lens and no tier has a cap: write down every verified finding.
   Zero from one lens is a valid result. **An anchor is `<path>:<line>` with the path as
   `git ls-files` prints it**, in findings, evidence, commit bodies and the report alike.
4. **Find generously, build conservatively.** §5 decides how much is built; the finding budget only
   decides how much the operator can see. Ranked slots per round: N = 16, 24 with `--one`, or `--depth` /
   overlay `depth`. Lifetime cap: 40 ranked findings per context, reserve not counted; use the smaller.

   ```
   node ${CLAUDE_SKILL_DIR}/scripts/rank.mjs --file <run dir>/findings.jsonl --cap <N> \
     --trust <run dir>/trust.json --out <run dir>/ranked.jsonl \
     [--start technical=<n>,product=<n>] [--frozen <p1,p2>] [--strict] [--tokens <lens=n,...>] [--skipped <lens,...>]
   ```

   Each lens with a finding gets one ranked slot, its MVP; the other slots go by score; the rest is
   `band: reserve`, which is written to `.claude/scan-sweep/reserve/<context>.jsonl` and handed off, never
   dropped. **Nothing is built before `rank.mjs` has run**, and only `band: ranked` lines are built. An
   instrument that takes a Before may be written and run earlier, under `<run dir>/instruments/`; it is
   committed only with the item it serves. The fix waits for the ranking. Something better met while building is
   appended to `findings.jsonl` and ranked again before it is built.
5. **Score both sides.** `confidence` is the word `low`, `medium` or `high`, never a number. `impact` 1-10 is the gain a user or developer would notice,
   times how often they meet it: 7 or more only for what ordinary use meets when nothing failed. What shows only after a
   failure, with a second server or after a slip gets 5 at most, unless work, money or a secret is really lost there.
   `risk` 1-10 is the
   danger of MAKING the change plus its churn, never the severity of the defect. A claim that something
   is dead or unused must carry its repo-wide zero-consumer grep. A migration the repo declares as
   fix-as-you-touch is in scope for files you already read, never in bulk.
6. **Hunt in this order.** On a swept codebase, greps for defect shapes come back empty; stop that
   battery at the second clean result. What still hits:
   - **What the main result depends on.** Name the one thing this context makes for its user (an answer, a page, a
     number). List every input a good one needs, and check at the last place before use that each arrives: what the
     prompt, query or call really holds, not what the code above it knew. Then follow the result back out: where can it
     be cut, dropped, relabelled or left on an old page? A step that passes only an id is the first suspect.
   - **What a write destroys.** For each write to stored data: call it with one field and read the whole row back. What it
     was not told to change must still be there. Do the same with the exact call that the product's own advice, repair text
     or tool guide tells people to make. Then let two writers meet: what does the second erase that it never read? A loss
     that nothing can restore outranks a wrong label.
   - **A rule or value that nothing honours.** Read comments, docstrings and docs as a spec and check
     that the code keeps each promise: "so X cannot drift", "used to ... now ...", a count stated in
     prose, a claim about another file (which may also describe a defect since fixed). A computed field,
     return value or reason code with no reader is the same defect; start with those whose docstring
     claims a purpose.
   - **Pairs.** One rule, two implementations, only one fixed: client and server validation, a gate and
     its debit, an abstraction and its un-migrated call sites. Grep the shared symbol, outside the
     context's paths too, and diff the call sites. Read what both sites CALL before calling it a defect.
7. **Interrogate every hand-maintained list and every source-scanning check.** What enumerates the
   ground truth, and is the test derived from that or from the list? Does the matcher accept every legal
   form? Which files did the scan actually open? And for each function extracted so that it could be
   tested: who supplies its arguments in production, and is THAT pinned anywhere?
8. **Check the yield before declaring.** Ten files or more should give 10 to 16 findings. Under 8 is a
   signal about your pass: do one more, open the two largest files you skimmed, and point the three
   never-applied lenses at something specific. A clean round is a claim: say which files you read in
   full, and which hypotheses you traced and why each failed.
9. **Coverage is earned by pointing a lens at a named artefact**: a file read, a grep run, a hypothesis
   traced. As each lens finishes, append one line to `<run dir>/coverage.jsonl`:
   `{"lens":"<key>","context":"<context>","findings":<n>,"checked":["<file, grep or hypothesis>"]}` or
   `{"lens":"<key>","context":"<context>","no_surface":"<reason>"}`. An empty `checked`, or no surface,
   earns no credit. If a whole tier reports nothing, name three things in it you checked. The ledger
   (§10) and the coverage node (§9) are rendered from this file, never recalled.
10. **Every finding uses one card form**, because an operator decides from it at a glance and a cheaper
    model builds from it alone. `title`: at most 80 characters. `evidence`: separate from the body, the
    exact lines, grep output or count. `body`: these `## ` sections, in this order, no others:

    ```markdown
    ## Summary
    What is wrong or missing, and where. One or two sentences, no reasoning.
    ## Description
    What the code does today, why that is a defect, what "fixed" looks like, the technique it violates. `file:line` per claim.
    ## Flow
    - the steps that expose it, or the build steps of a proposal
    ## Expected impact
    Who notices, what changes, how it would be measured, what could break.
    ## Evaluation
    Claim: quality | performance | resilience | user | other - <what it promises>
    Before: <the measurement today>
    After: <the same measurement under the change>
    Method: gate | test-only | probe | experiment | simulation - <what you did, and why the rung above was out of reach>
    Result: better | not-better | unmeasurable
    Gate: none | contract | policy-tighten | policy-loosen | irreversible | architecture | direction
    ```

11. **Claim what you can observe.** A missing input, a wrong label, a lost line is the defect, and its presence before and
    absence after is a `probe`. Whether the outcome gets better (a wiser answer, a happier user) goes into the body as not
    proven; it does not make the finding `unmeasurable`, and it does not lower its `confidence`.
    **Climb the ladder before writing `unmeasurable`.** Highest reachable rung first: **`gate`** (a test
    or gate that goes red then green), **`probe`** (the same figure on a small real sample, both sides),
    **`experiment`** (the same inputs run twice through a harness that ships nothing), **`simulation`**
    (three real cases from this tree or its history, walked under both). `better` = better on the
    claimed dimension and not worse on another. `not-better` = rejected, with its figures; pure churn
    measures the same twice, so it is not-better. **When only an S-sized instrument (a test, a counter, a
    fixture) stands between a claim and its figure, build the instrument first.** For "X is dropped when
    it fails Y", the Before is what Y really rejects, taken from the library, not from its name.
    A guard or parity test that passes on today's tree is `Method: test-only`: its red is the seeded
    drift, recorded as `control_seed`, and it needs `control: red` to claim `better`.
12. **Fields.** Append each finding to `<run dir>/findings.jsonl` the moment it is verified, never at the
    end: a killed round must leave its judgement on disk. Keys are `## Finding contract`'s, plus
    `context`, `title`, `body`, `evidence`, `size`, `result`, `method`, `gate`. Unknown = omitted, never
    `0` or `""`. Rules this skill adds:
    - `category` is the lens's `Category:` line. You may move technical to product, never back; the
      scripts clamp it.
    - `confidence`: `high` = evidence re-read now AND reproduced or measured; `medium` = re-read now;
      `low` = inferred.
    - Only the scripts write `score`, `score_parts`, `band`, `mvp`. You may set `mvp_rule: "override"` with `mvp_why`.
    - `predicted_verdict` is your own call before any human sees the card. `predicted_why` quotes the
      closest precedent's reason, or says `no precedent`. `predicted_by` = `scan-sweep@<version>:<model id>`.
    - `subject_key`: the one thing the fix edits: `symbol:<name>`, `test:<path>` or `file:<path>`.
    - `lane: "C"` on every Lane C card, whatever its gate says.
    - `note`: a remark about the run ("gate unrunnable on host: ..."). Never put it in the title or at the
      head of the body: shared opening lines make the door match unrelated cards as duplicates.

## 5. Routing: three lanes, evidence decides

Check in the order C, A, B. `not-better` is not a lane: it leaves with both figures.

Sizes: **XS** one line, no new file. **S** one file and one mechanism, plus its test. **M** a few files, a
normal PR. **L** a new module or migrated seam inside one context. **XL** spans contexts, or edits the context map.

### Lane C: a human decides (checked first)

It applies when the implementation REQUIRES it, not when the finding mentions it. Importance is not an
escalation, and a feature inside declared scope with a passing test is coverage.

- **direction**: a capability the context's declared scope does not name (the manifest's `scope`, else the map entry).
- **architecture**: every XL, and any change to what the product IS. Not "a file outside my paths".
- **irreversible**: deletes user data, rewrites stored history, has no rollback, or changes what is paid for.
- **policy-loosen**: weakens a security, privacy or audit check, widens access, or stores or sends more.
  Its mirror `policy-tighten` is Lane A when a test pins it.
- **A contract with consumers outside this tree**, or whose consumers you cannot enumerate.
- **An operator-only act**: say which act and whose hands.
- **`unmeasurable` after a real Lane B attempt**, naming the instrument that could not be built.

### Lane A: build now (checked second)

All of: `Result: better` with `Method: gate` or `probe` (or `test-only` with its red control) taken on both
sides; `Gate: none`, `policy-tighten` with a test, or an in-tree `contract` that meets letters (a) to (d) in
`evidence.md`; XS, S, or M with risk 3 or less; every file inside this round's paths; a gate that can see it,
built first and seeded red if it did not exist; `band: ranked`; and `lane_a_ok: true` from `rank.mjs`.
One the round cannot get to is written `disposition: carry` and is built first next time.

**Deleting dead code is always Lane A on a grep probe**: Before = the repo-wide grep of the symbol (name the
command), After = `grep: 0 hits after` plus a green typecheck or build, control = restore the export and see it found
again. A grep that cannot see every consumer (string-built imports, reflection, config, another repository) makes it
a `contract`.

**The deletion check.** Before any commit that deletes a symbol, a file or a test, search the open cards for it:
`grep -rn "<symbol>" .claude/scan-sweep/`, and Approvals (works with the app down):

```sh
node <registry>/scripts/personas-door.mjs sql "SELECT id, project_id, status, title FROM dev_ideas WHERE status IN ('pending','accepted') AND (title LIKE '%<symbol>%' OR description LIKE '%<symbol>%')"
```

A hit from this project refuses the deletion until that card is decided.

### Lane B: build both arms, measure, keep or throw (takes the rest)

`better` by `experiment` or `simulation` only; `unmeasurable` with a named S or M instrument; M with risk 4 or more, or L; a file outside
this round's paths; an in-tree contract without a verifier; a carry that lacks its instrument twice. A worker
in a worktree measures both arms with one instrument and seeds the control red; the director merges `better`
and throws `not-better`. `ab-lane.md` is the contract. Every B card names its `instrument`, or it cannot be drained.

Lane B runs only with `--ab` or `--ab-only`. **Without it the pile only grows, so say its size every round.**
Past half the run's Lane A count, or 25 cards, put the choice in the next header: drain now or keep sweeping
(ask when attended). In a loop, first give each open card to the round that owns its file: an `out-of-scope`
fix is an ordinary Lane A item there, and this is the cheapest drain there is.

### The autonomy ladder: how far the machine may go

Levels belong to slices (`<category>|<lens>|<risk_class>|<size>`) and are computed by Personas from its own
decision history. This skill reads them, never claims one. `rank.mjs --trust` writes `level`, `lane_a_ok`, `auto_decide`.

| Level | What happens |
| --- | --- |
| 2 or more | Lane A and Lane B are open to the item |
| 1 | handed off with `auto_decide: true`; the door records the predicted verdict with a 24 h veto |
| 0 | handed off; the human decides |

- Start: `technical` 2, `product` 0. So **a product lens's finding (ux-reviewer, visual-craft, copy-auditor and
  the market lenses) is measured and handed off, not built, until its slice has earned level 2.** Say this in the
  header when the deep tier is mostly product. A human accept in Approvals opens the item at any level (`--ab-only`).
- **Attended: ask for the largest one before you build anything.** When the open item with the highest `impact` waits for
  a human, put it to the person now: what is wrong, the smallest slice that can be undone, what it costs, your
  recommendation. A yes in the session is a human accept: build it first, with its proof. A round that files its largest
  finding and builds the small ones has spent itself on the wrong half. Unattended, it leads the report.
- The overlay's `autonomy.start.*` may only lower a start; `autonomy.frozen` pins slices at 0.
- Door unreachable: start levels apply, and `auto_decide` is only asked.
- `secret`, `authz` and `money` never pass level 1. A Lane C or `contract` card, and anything that leaves the
  system, never carries `auto_decide`.
- **Strict mode.** Three false positives in the last five rounds (`coverage.mjs --next` prints `strict:`; pass
  `--strict` on): every slice reads one level lower and Lane A needs `Method: gate`, until three clean rounds. A
  false positive is a Lane A item that failed its gate at build, or a Lane B Before that did not reproduce.

### Vetoes, over every route

1. **It touches a file outside this context's paths**: Lane B, or the round that owns the file. Not a veto: a doc,
   test, locale entry or generated file the fix cannot land without. The test is whether a repo gate goes red
   without it. Build it, and name the extra path in the commit body.
2. **No gate can verify it and none can be built at S or M**: do not commit a belief; Lane B tries first. Ask
   whether the durable half of the claim (who calls what) can be checked in source even when behaviour cannot.
3. **A foreign session's in-flight file**: wait, and say so on the card.
4. **A ratchet its own site would breach**: measure the headroom. If the fix fits, build it and write the
   headroom in the body. If not, Lane C naming the gate and the overshoot. Never shrink a fix to slip through.

Unattended: Lane A builds, Lane B runs only with `--ab`, Lane C waits, nothing asks. The human backlog holds what
only a human can decide; a backlog of approved, unbuilt items is a sweep that stopped one step early.

## 6. The registry: knowledge in, leads out

Skip this when `.ai/manifest.yaml` declares no registry.

**Read, before judging.** `.ai/registry-map.json` joins contexts to subjects. Check the joined names against
what the context does before opening them: the join is lexical, and a homonym ("fleet", "connect") governs
nothing (report it as a bad join in the map). For a wrong, weak or missing join, ask `registry_query` (or `node <registry>/scripts/registry-query.mjs
"<the decision>"`) and open only the hit it names; never open a bundle's `index.json`. Then read the golden path
and the techniques whose `use_when` matches. The map's `paths` are a 12-path sample: the round's file list comes
from the context map. Header: `registry: <domain>/<subject>` / `declared, weakly mapped` / `declared, unmapped` / `none`.

- A technique that states an ORDER of work can veto an easy fix: an S that must follow an M is not an S yet.
- **Before committing a fix that is a policy decision** (an allow or deny list, a retry rule, a validation
  boundary, a redaction), query for the technique that governs that SHAPE. It is a different lookup.
- **Log the consult before the round's first commit**, or the commit check counts the read as missed:
  one line in `.ai/consults.jsonl`,
  `{"ts":"<ISO>","bundle":"<domain>","subjects":["<slug>"],"techniques":["<slug>"],"deviations":<n>}`.

**Write, after a fix LANDS.** A lead must be general (an unrelated team would meet it), rule-shaped ("when X, do Y,
because Z"), new (you searched the corpus for it) and earned (from code you changed and verified). Most rounds
file none, and zero after checking is a good result. Append to `.ai/registry-leads.jsonl`:

```json
{"ts":"<ISO>","bundle":"<domain>","nearest":"<subject-slug or null>","kind":"technique|application|subject","claim":"<when X, do Y, because Z>","because":"<what this run measured or fixed>","confidence":"low|medium|high","from":"scan-sweep@<version>"}
```

A sweep originates a lead; it never edits a bundle. Say in the report that you filed one, or none.

## 7. Execution: land the Lane A list

Carried items first, then by reward. One finding at a time, never pushed.

1. **One atomic commit per finding.** Fix, verify, commit, then start the next. Re-measure the After on the real
   change and put that figure in the body. `not-better` on the real change is a demotion and a false positive.
2. **Assert every gate's own exit code.** A pipe returns the last command's status (`| tail`, `| grep`), and
   `; echo $?` prints a failure and commits anyway. Run gates in this shape, with the commit as the last link:

   ```sh
   LOG=$(mktemp); gate() { "$@" > "$LOG" 2>&1; rc=$?; tail -5 "$LOG"; echo "exit $rc: $*"; return $rc; }
   gate <gate 1> && gate <gate 2> && git commit -F <message file> -- <paths>
   ```

   - The gate list is typecheck, lint, the overlay's `gates` and every declared ratchet, plus **the tests that own
     the change**: the changed file's own sibling suite, every test naming a changed symbol
     (`git grep -l <symbol> -- <test globs>`), and the repo's source-scanning guards. A guard usually lives outside
     the folder it guards.
   - A filtered run that matched zero tests passed nothing: read the count.
   - A composite script stops at its first red stage. Run the skipped stages on their own.
   - A gate you could not run did not pass: say so and mark the round degraded.
3. **Commit by path**: `git commit -F <file> -- <paths>`. A bare commit after `git add` takes whatever a sibling
   session staged. For a new file, `git add -N -- <path>` first. Then read `git show --stat HEAD`: the files are
   yours, and the line counts match the change (a whole-file rewrite is a line-ending flip). Never `git add -A`,
   never `git stash`, never reset another session's work. Subject: `<type>(<context>): <title>`, with the type that
   fits the change (`fix`, `test`, `docs`, `refactor`, `perf`, `chore`); the body names the lens. Figures and shas
   in bodies, ledgers and reports are copied from output, never from memory.
4. **A fix that outgrows its size is demoted, not forced.** An S that needs a third file or a shared surface is
   reverted and re-emitted at its honest size. Not if the extra file is a coupled one (veto 1).
5. **A contract or source-guard test that pins the OLD expression fails on a real fix.** Strengthen it in the same
   commit: pin the new expression and forbid the old.
6. **Prove every gate you write or edit by seeding what it looks for.** Check the seed landed (assert the file
   changed), then that the run is RED on the right assertion; a green seeded run means the case cannot tell the
   two apart. Seed each surface alone. When the fix extracts a function, seed the CALL SITE and keep one case that
   goes through it: a test of the function alone passes while the caller ignores it.
   To see red on old code, put back the one source file (`git show HEAD:<file>`), keep the new test, run, restore.
   **A fault that is one of a shape ships with what refuses the next one**: a type, a lint rule or a test over every
   site, in the same commit. Without one, say in the body that nothing holds it.
7. **A source-scanning check strips comments before it matches**, with a scanner that knows strings; prose about a
   rule satisfies a naive matcher. Write any text with a backslash or `${` using the file tool, never a heredoc or `-e`.
8. **Caches, toolchains and scratch worktrees go to the OS temp directory.** Before the round's last commit,
   `git status --porcelain` shows only files you meant to touch.

## 8. Report each round

1. `Method: full (context, strategy, lenses evaluated)`, `partial by design (<excluded files>)` or `DEGRADED: <what
   was skipped and why>`. A degraded sweep reported as complete is worse than none. Then the `registry:`, `memory:`
   and `trust:` lines.
2. The per-lens table `rank.mjs` printed, with its ranked / reserve line. Skipped lenses are listed with a reason and
   never read as zero findings; lenses with no surface are listed apart. `tokens` only when the harness shows it.
3. Shipped: `fixed  <title> - <sha> - <After, re-measured>`. Rejected: `<title> - <Before> vs <After>`. Then the
   carried and handed-off cards in §4.10's form, with scores, predicted verdict and the escalation or failed rung.
4. Totals: built (of which carried), rejected, open by lane, false positives, leads, lenses evaluated and lenses
   without surface, the context's trend (`12 -> 7 -> 5 findings`), `Lane B open: <n> (this round +<k>) - drain with
   /scan-sweep --ab-only`, and the next context. The closing report leads with the open pile, not the built count.

## 9. Emit, then hand off

`emit.md` holds the outbox lines, the register row and the hand-off. What binds everywhere:

- A BUILT finding is a progress node, never a `finding`. A `not-better` is never emitted.
- Findings left anywhere but Approvals or the outbox get a register row, so §0 can find them.
- **9.1 A run does not end with findings in repo files.** Before the session reports done, everything still open
  (Lane C, undrained Lane B, unreached carries, every reserve) goes to Personas Approvals through
  `scripts/approvals.mjs`. A source file is deleted only when that exits 0. Overlay `handoff: off` keeps the register instead.

## 10. Persist a snapshot

One line per round in `.claude/scan-history/scan-sweep.jsonl`:

```json
{"at":"<ISO-8601>","scope":"<context>","mode":"resolve|ideas","strategy":"stabilize|develop|optimize","run_id":"<run id>","lens_keys":["<key>"],"lens_no_surface":["<key>"],"lens_skipped":["<key>"],"lenses":<n>,"findings":<n>,"ranked":<n>,"reserve":<n>,"fixed":<n>,"auto":"<accepted>/<rejected>/<escalated>","lanes":"A:<n>/B:<n>/C:<n>","ab":"<better>/<not-better>/<unmeasurable>/<fp>/<demoted>","superseded":<n>,"fp":<n>,"carried":<n>,"moot":<n>,"escalations":<n>,"leads":<n>,"degraded":<bool>,"note":"<<=80 chars>"}
```

- `lens_keys` holds only lenses with a non-empty `checked` in `coverage.jsonl`. The picker reads it, so a false key
  hides a gap for good. `moot` counts fixes whose file was retired afterwards.
- **Commit the row**: in the round's last fix commit, or alone as `chore(<context>): scan-sweep round <n> ledger`.
- **When the ledger is git-ignored** (`git check-ignore -q --no-index` on it exits 0), append to the MAIN checkout's
  file, never a worktree's, and read it with `coverage.mjs --history <path>`. Main checkout = the parent of
  `git rev-parse --path-format=absolute --git-common-dir`. Say `ledger: untracked, main checkout`. Do not un-ignore it.
- With a Lane B wave, write `ab` and `lanes` from `ab.jsonl` after every worker has returned (`abTally` in
  `scripts/filing.mjs`). Until then the round has no row, not a zero row.
- A lost ledger is rebuilt with `coverage.mjs --rebuild-from-git [--since <date>]`, then `--write`; never by hand.

## Project overlay

`.claude/scan-sweep/config.md` in the consuming repo. Everything below has a default, so the skill runs without it.

| Key | Default | Meaning |
| --- | --- | --- |
| `contextMap` | `context-map.json` | The contexts the loop walks. If a newer root map also exists, say so in the header. |
| `gates` | `.claude/conventions.json`, else the manifest's capabilities | Verification commands per surface. |
| `depth` | 16, or 24 with `--one` | Ranked slots per round. |
| `neverSweep` | none | Contexts the loop skips (generated, vendored). |
| `memoryOutbox` | `.personas/memory-outbox.jsonl` | Where progress and coverage lines go. |
| `backlogDigest` | `.personas/backlog-digest.json` | Titles never to re-propose. |
| `openBacklogs` | `.claude/scan-history/open-backlogs.jsonl` | The register §0 reads. |
| `handoff` | `on` | §9.1. `off` where no Personas is installed. |
| `autonomy.start.technical`, `autonomy.start.product` | `2`, `0` | Start levels; may only be lowered. Pass to `rank.mjs --start`. |
| `autonomy.frozen` | none | Slice patterns (`*` per part) pinned at 0. Pass to `rank.mjs --frozen`. |
| `ratchets`, `structuralTests`, `regen`, `env` | see `director.md` | What a director runs after each merge, and the environment for every gate. |
| `challenge.*` | see `challenge.md` | Cohort, wave size, shared surfaces, integration gate, worktrees. |
| `ab.workerModel` | `sonnet` | The Lane B worker model. |

---

<!-- clause: finding-contract v1 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/finding-contract.md; edit the template, then re-stamp -->
## Finding contract

This skill is one of three backlog scanners (`scan-sweep` -> Personas, `lens-scan` -> bp, Dowser ->
Jira) that share ONE finding contract, `scan-finding/1`. Each store keeps its own column names and
casing; the meaning, the scales, the score formula and the absent-value rule are this text, and a
consumer never recomputes what the producer stored. Standards: codebase-scanning (ranked, disclosed
truncation), scoring-rubrics (a stored score with its breakdown; unmeasured is never zero),
hitl-approval (a gate on anything visible outside the system; severity ladder).

**Fields every finding carries** (canonical snake_case keys; a store maps them 1:1):

| Key | Type | Meaning |
|---|---|---|
| `lens` | string | the dimension that found it (lens id). Never collapsed into a source/origin. |
| `category` | `technical` \| `product` | technical = the codebase's own quality (bugs, perf, reliability, security, debt, docs drift, a11y); product = what users get (features, UX direction, copy, pricing). Decides the autonomy start level. **A finding's category is its lens's declared default; a judge may move it technical -> product, never product -> technical** - the store clamps a product lens's finding to `product` and reports it clamped, so relabelling cannot skip the human gate. |
| `impact` | int 1-10 | defects: how bad if left (10 = data loss, breach, outage on a main path); opportunities: value if done. |
| `impact_why` | string <=200 | the one-line reason for the number. |
| `confidence` | `low` \| `medium` \| `high` | high = quoted evidence re-read in the current tree AND reproduced or measured; medium = quoted evidence re-read; low = inference. |
| `effort` | int 1-10 | build effort. When only a size is known: XS=1, S=2, M=4, L=7, XL=10. |
| `risk` | int 1-10 | risk of MAKING THE CHANGE (blast radius x irreversibility), never the severity. A low/medium/high blast maps to 2/5/8. |
| `score` | number, 1 decimal | `scan-score/1` below. Stored by the producer; consumers sort by it. |
| `score_parts` | object | `{impact, confidence_w, effort_div, risk_factor, formula:"scan-score/1"}` - the breakdown ships with the number. |
| `band` | `ranked` \| `reserve` | `reserve` = found, verified, scored, but over the run's cap. Filed, not discarded. |
| `mvp` | bool | true on exactly one finding per lens per run: that lens's top finding. |
| `mvp_rule` | `top-score` \| `override` | `override` only with `mvp_why`. |
| `mvp_why` | string <=200 | required when `mvp_rule = override`. |
| `predicted_verdict` | `accept` \| `reject` \| `defer` | the model's verdict, recorded BEFORE any human sees the item (shadow mode). |
| `predicted_why` | string <=300 | names the precedent it leaned on when one exists. |
| `predicted_by` | string | `<skill>@<version>:<model>`. |
| `proof` | object | when a change was built: `{metric, method, unit, before, after, verdict: better|not-better|inconclusive, control: red|absent, control_value, base_sha, head_sha}`. `control_value` (the instrument's reading on the seeded control) is required when `control = red` - without it a red control is an unverifiable claim. |

**Absent-value rule.** Unknown is never `0` and never `""`. JSON wire: omit the key. SQL: `NULL`.
A finding missing `impact` or `effort` has no `score`, ranks after every scored finding, and shows
"unscored" - never a zero.

**`scan-score/1`** (one formula in all three systems; a change is `scan-score/2`, never an edit):

```
confidence_w = {low: 0.5, medium: 0.75, high: 0.95}[confidence]   (absent -> 0.5)
effort_div   = 1 + (effort - 1) / 9                                (1.0 .. 2.0)
risk_factor  = 1 - (risk - 1) / 20                                 (absent -> 0.75)
score        = round1( 10 * impact * confidence_w / effort_div * risk_factor )
```

Range about 1.4-95. Impact leads: effort at most halves a score, so a trivial impact-3 fix (28.5)
never outranks an impact-8 medium-confidence M (40.5); a high-risk change keeps at least 55 % of
its value. Reference values for every implementation's test: `(10,high,1,1) = 95.0`,
`(8,medium,4,3) = 40.5`, `(3,high,1,1) = 28.5`, `(5,low,10,10) = 6.9` (half-up rounding: `Math.round(x * 10) / 10`).

**Coverage: every lens, nothing paid-for discarded.** A sweep reads each unit once and judges it
through EVERY enabled lens. Slot allocation for a run cap N: (1) each lens with >=1 verified finding
gets one ranked slot, its MVP; (2) the remaining slots go by `score` across lenses; (3) everything
else verified is `band: reserve`. The run report prints, per lens: ranked/reserve counts, the MVP's
title and score, and tokens when the harness shows them (omitted otherwise). A lens that could not
run is reported skipped, never as zero findings.

**Autonomy ladder** (per project x slice, slice key = `<category>|<lens>|<risk_class>|<size>` as one
string, an absent part written `-`; `risk_class` is lens-scan's vocabulary
`secret|authz|money|data|llm|perf|reliability|ux|debt`). **The gate lives in the store, not in the
prompt:** the system that records decisions computes each slice's level from its own decision
history and refuses a machine decision above it; a scanner's claim of a level is never trusted.

| Level | The machine may | Proof |
|---|---|---|
| L0 propose | file; the human decides | - |
| L1 auto-triage | record its predicted verdict as the decision, `decided_by: machine:<skill>`, with a 24 h veto window shown on the item | precedent quoted |
| L2 auto-build | build in a branch/pack/worktree and land ONLY a `proof.verdict = better` with `control = red` | before/after, same method, red control |
| L3 auto-merge | merge an L2 `better` to the base without a human | as L2 + gates green |

- **Start:** `category: technical` starts at L2, `product` at L0. A project overlay may lower either.
- **Earn:** a slice moves up one level when its predicted verdicts agree with the human verdicts on
  >= 90 % of its last 20 human-decided items (min 20; a reversed machine decision counts as a disagreement).
- **Lose:** a slice drops one level, and its window resets, on any human reversal of a machine decision
  inside or after the veto window, or any landed change whose proof is later re-measured `not-better`.
- **Ceilings:** `secret|authz|money` never above L1; anything that leaves the system (a Jira issue, a
  message, a publish) is never machine-decided - the human click stays. A scanner that may not write
  into the scanned repo (Dowser) has no L2/L3: its ceiling is L1.
- **Every transition is an append-only event** `{slice, from, to, reason, agreement, n, at}`, shown
  to the human beside the slice's current level.
- **Memory feeds the verdict:** before predicting, the scanner reads the project's recorded decisions
  for the same context and lens - verdict, reason, note - and quotes the closest one in `predicted_why`.
  Titles alone are not memory.
<!-- contract: scan-finding/1 - copied byte-for-byte into dowser/docs/contracts/scan-finding-1.md -->
<!-- /clause: finding-contract -->

<!-- clause: skill-reflection v7 - stamped by scripts/apply-skill-clauses.mjs from docs/skill-clauses/skill-reflection.md; edit the template, then re-stamp -->
## Skill Reflection

Do this after the work. A run that went as the method describes has no lesson, and that is a
valid result. Nothing here grants permission to edit another repository, send data, commit
or publish.

**Run log.** Every run that started work writes ONE line, failed and aborted runs included.
Read-only info modes and runs cancelled before any work write none. When a registry checkout
is reachable (`registry.local` in `.ai/manifest.yaml`):

```sh
node <registry>/scripts/log-run.mjs --skill scan-sweep --outcome <o> --difficulty <1-5> \
  --provider <claude|openai|xai|qwen|google|other> --model <your model id> [--effort <level>] \
  [--tokens-est <n>] --result "<one sentence>" --comment "<self-reflection>"
```

It appends to the gitignored `.ai/skill-runs.local.jsonl` in the task's MAIN checkout, also when
run from a linked worktree, and never writes into the registry. Without the script, append the
line there yourself (`git rev-parse --git-common-dir`, minus `/.git`, is the main checkout):
`{"ts":"<ISO, UTC Z>","skill":"scan-sweep","outcome":…,"difficulty":…,"provider":…,"model":…,"effort":…|null,"tokensEst":…|null,"result":…,"comment":…}`.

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
