# Lane `kpis` - propose, ground, triage, wire

Read [bridge.md](bridge.md) first. This lane is Phases 3 and 4.

## Which shape

- **Project pass** (`scan-kpis` with only `project_id`): up to 8 KPIs across the product, for the
  few that are genuinely global. Run it **once**, first, when no KPIs exist.
- **Context sweep** (the same route with `context_id`): up to 4 KPIs for ONE subsystem. Everything
  after the global pass, over many sessions.

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/scan-kpis" -d '{"project_id":"<id>","context_id":"<ctx>"}'
curl -s "${AUTH[@]}" "$B/dev-tools/kpi-scan-status/<scan_id>"
curl -s "${AUTH[@]}" "$B/dev-tools/kpis/<project_id>?status=proposed"
```

A launch is refused while its queue is full: 10 untriaged proposals for a project pass, 4 on THAT
context for a context scan. Triage first; one unreviewed subsystem never blocks the others.

## Before the first proposal

1. **Learn what the operator steers by.** Read the doctrine in `Decisions.md`. If there is none, ask
   once: *before launch there is no traffic, so do you want outcome targets we cannot measure yet,
   or completion and failure rates we can measure now?* Write the answer there. In one sweep the
   default taste matched the operator on 33% of the first proposals and on 90% after this was known.
2. **Ask once which review mode this run uses.**
   - **`manual`** (default): every context's proposals go through the operator.
   - **`calibrated`**: for a large map. Manual for the first **20 contexts**, while you record per
     proposal whether the decision matched the recommendation you stated BEFORE the answer. At 20,
     report the agreement rate. **At 90% or more, offer `auto`** and switch only when they accept.
     Below that, stay manual and say which kinds you misjudged.
   - **`auto`**: you decide on your own recommendation. Only when the operator names it. Drop back
     to manual the moment they ask or a batch smells wrong.

   Keep one line per context in `Sweep.md`: `recommended / operator kept / match`, with `auto` in the
   operator column in auto mode. Never restate a recommendation after the answer to improve the
   score.

## The sweep

1. **Check the map covers the code** (`map-coverage.mjs`). A sweep over an unfinished map spends
   sessions on the wrong list; offer the `contexts` lane first.
2. **Rank the uncovered contexts** and take the next batch (default 5): what would matter if it
   broke, by user-facing path, files owned, and findings or errors it already carries. Say the
   ranking out loud so the operator can reorder it before you spend tokens. Contexts that own no
   user outcome (type modules, primitives, chrome) can be written off as "none" without a scan.
3. For each context: scan, poll, read the proposed queue back, ground, triage, **write the note and
   update `Sweep.md`**, then the next one.

## Ground each proposal before presenting it

For every proposal, establish in the current code how it would really be measured: the table and
column, the event, the command. One reader agent per proposal, launched together, is the good use of
subagents here. This changed the decision on 6 of 9 proposals in one batch. Then judge, in this
order:

1. **Would this number change what the team works on?** A metric a CI gate already enforces cannot;
   it restates a rule. Recommend rejection, however cleanly it measures. The most common failure of a
   KPI set is numbers about the *repository* (coverage, bundle size) instead of whether the product
   works for the person using it. If a whole batch is like that, say so and offer to reject it and
   re-scan.
2. **Can it be measured, and how?** A *value* KPI that cannot be measured today is often still worth
   adopting where the operator steers by outcomes: the pillar must be named before anything can move
   toward it. A *technical* one that cannot is noise.
3. **Is it already covered?** Two contexts propose the same metric often. Compare with the active set,
   not only within the context.

**Decide a family once.** Scans repeat shapes: "live data rate", "X adoption rate", "A-to-B handoff",
"export rate". The third time one appears, ask for one policy for the family, record it in
`Decisions.md` and apply it.

## Triage

Present a context's proposals as ONE multi-select: the operator keeps any subset, **including none**.
Never nudge toward adopting something to make a context look covered. For the project pass, walk the
proposals in waves of **four**: name, what it measures, the target, and how it would be measured in
this repo. Ask per KPI: **adopt**, **adopt with a different target**, **reject** or **defer**.
Recommend one, with the reason in a clause. Do not re-litigate a decided KPI. "Yes to all" means the
proposals are too vague to judge: say so and offer to reject the batch.

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/kpi-decision" -d '{"kpi_id":"<id>","status":"active","target_value":95}'
```

`status` is `active` (adopted), `archived` (rejected), `paused` (deferred) or `proposed`;
`target_value` is optional. One call per KPI as the answer arrives. Anything not kept in a context is
archived in the same pass, so its queue is empty.

**When you adopt a KPI whose measurement the grounding proved wrong, fix the row in the same pass.**
Otherwise its only record of how to measure it is a fiction.

```bash
curl -s "${AUTH[@]}" "${JSON[@]}" -X POST "$B/dev-tools/kpi-update" \
  -d '{"kpi_id":"<id>","description":"...","measure_kind":"codebase","measure_config":{"cmd":"...","parse":"regex:(\\d+)"},"baseline_value":25}'
```

Omitted fields stay as they are. It accepts `name`, `description`, `category`
(`technical|traffic|value|quality`), `measure_kind` (`codebase|connector|manual|derived`),
`measure_config`, `unit`, `direction` (`up|down`), `cadence` (`manual|daily|weekly`), `tier`
(`north_star|primary|supporting`), `baseline_value` and `needed_connector`. `rationale` cannot be set.
Deleting a KPI belongs in the app.

The note:

```markdown
# <context name>
group: <group> - files: <n> - scanned: <date>
verdict: <adopted N | none - reason>

## Kept
- <KPI name> - target <n><unit> - <one line on why> - measured by <what the code has>

## Rejected
- <KPI name> - <the operator's reason, in their words where you have them>
```

## The headline tier

Three sweeps reached 65, 82 and 327 active KPIs, and no team steers by that many. At the end of the
sweep, or whenever the active set passes 20, propose at most 10 for the headline: the ones where a
move changes what someone does tomorrow. Put the list to the operator, then set `tier` with
`kpi-update`: `north_star` or `primary` for those, `supporting` for the rest. Do not delete the rest;
they explain a headline number when it moves.

## Phase 4 - wire the adopted KPIs

A KPI with no measurement path is a number someone must remember to update, so it stops being true
within a month. Read the connector metadata in the brief (standalone: ask what the project uses).

- Name the **exact** binding: which connector, which KPI, which metric. Never "you could wire this up
  to error tracking".
- Where the wiring is a repo change (an emitted event, a timestamp column, a query, a CI step that
  records a number), propose it as concrete work and execute what the operator accepts, under the
  repo's own gates.
- Where it is a credential binding inside Personas, name it as a follow-up on the passport wall. You
  cannot bind credentials from here.
- With no monitoring at all, name the single addition that would unlock the most adopted KPIs. One
  specific recommendation beats a survey.
