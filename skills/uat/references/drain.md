# `drain`: turn a run into decisions

Run it after every `run` and `recertify`. The findings table is the smaller half of what a run bought;
the voices, strengths and near-misses are the rest.

Read **everything** in the run (default: the latest): each Character's report including the first-person
sections, `SUMMARY.md`, `findings.json`, `coverage.json`, the journals, and the `recertify.md` of any run
already drained. Write one analysis document with exactly three sections.

**1. Confirmed and fixed.** Finding, fix, `resolved-verified`, `ceiling`. Reference only, but the ceilings
feed section 2. If the run left these in prose, rebuild them and note the miss in section 3.

**2. Design opportunities.** Each cites a quoted voice or a finding id, gives an honest cost and value,
and gets one disposition:

| Disposition | For |
|---|---|
| `build` | a concrete entry in the repository's backlog |
| `concept-doc` | real design questions remain |
| `method-commitment` | the Character asked for a change in how the team works: a standing rule with a trigger ("every release re-runs journey X") |
| `decline-with-reason` | recorded here **and** in the backlog, so it needs new evidence to come back |

Rank in this order, before impact arithmetic:

1. **Recurrence**: raised by an earlier drain and still unbuilt. It has now cost this person trust twice.
2. **Convergence**: several Characters, independently.
3. **Escalation in the voice**: when the first-person section is harsher than the row, rank by the voice.
   "A tool that says it holds nothing when it holds plenty teaches me to ignore it" is a trust finding,
   whatever its row says.

**3. Lessons about the method.** Blind spots, environment drift, what each level uniquely caught. **Fix an
overlay or driver defect in this same change.** One that is only written down is paid for again.

## Rules

- **No invented needs.** No citation, no entry.
- **A root cause is a hypothesis** until checked against the failing sessions' stored artifacts
  (transcripts, rows, logs), not against the prompt or the code. Label it `hypothesis` until then.
- **Opposite verdicts on the same evidence are a finding, never an average.** Look for the narrower claim
  both accept, and keep the arithmetic of whoever engaged the mechanism. What remains is usually a
  decision about which segment the product is for: `concept-doc`, unless evidence settles it.
- **Strengths become constraints** on the build items ("any edit control must keep the provenance chip").
- Work another workstream owns is recorded as covered elsewhere, never entered twice.
- **A shipped item is not done at merge.** It returns through `recertify`, against the criteria of the
  Character who raised it. A built concept gets a journey.

**Homes.** Read `## Drain homes` in `uat/README.md`. If it is missing, use
`docs/product/uat-insights/<run-id>.md` and `docs/BACKLOG.md`, and write the section in the same change.

## Keeping the store small

Text is the record; pixels are working evidence. Never delete `.md`, `.json` or text captures. Delete
screenshots nothing cites at any time (match on the stem, since reports cite `shot.{png,text.txt}`), and
cited ones once a newer run of that journey exists. Every prune writes `PRUNED.md` in the run saying what
went and why.

From the third run on, keep a small script that builds a history from every `findings.json`: id, the runs
it appeared in, resolution, ceiling. That turns "was this raised before?" into a lookup, which is what
makes `recurrence` real. Generate it, never write it by hand, and classify honestly: a strength is not
open, free text in `resolution` is `unstamped`, and a run whose backlog closed elsewhere is `archived`.
