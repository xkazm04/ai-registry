# Lane `simulation` - values before there is traffic

A product that has not shipped needs pillars to know what to measure, and has no traffic to measure. A
target invented to fill the field looks like evidence and is not. In this lane representative
characters walk the KPI-bound journeys over the code, producing values tagged `local` or `test`,
never `production`, plus target proposals researched from comparable products with citations.

**Offer it when** an adopted KPI is a value or outcome pillar with no measurement path today. **Skip
it** when every adopted KPI already measures cleanly or the lane is out of scope, and say which.

1. **Check that `/kpi-sim` resolves in this repo.** It is a separate skill and most repositories do
   not have it. If it is missing, report the lane as blocked, name the skill to install, and stop
   here: a snapshot with no runner is litter.
2. **Adopt first.** The simulation measures adopted KPIs only and ignores `proposed` ones.
3. **Say what it will cost and get a yes.** It is the longest phase in this skill.
4. `POST /dev-tools/kpi-sim/prepare` `{"project_id":"<id>"}` writes `kpi-sim/snapshot.json`. Only the
   app may produce it. Run it after the last KPI decision: the snapshot is a copy.
5. Run `/kpi-sim run` (add `--l2` only if the operator wants the live app driven as well). It writes
   `kpi-sim/runs/<id>/result.json`.
6. `POST /dev-tools/kpi-sim/ingest` `{"project_id":"<id>"}` takes the newest run not yet ingested
   (`run_dir` names another). A run is refused the second time. The answer counts measurements,
   proposals and findings, and `skipped` lists every row the validator refused: report it, never as
   a clean ingest.
7. Report what landed, and say **out loud** that the values are simulated and which environment they
   carry. A simulated number reported as a real one is the worst outcome available here.

If the simulation declines to measure something, that is a correct answer: real traffic and revenue
can only be researched into a target proposal.
