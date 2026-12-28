# Judging the pool and composing the scope

The caller session is the judge. It wrote no proposal, but it belongs to one model family among
the seats, and judges favour their own family (two judges, each ranking its own family first,
agreed at only rho = 0.50). Three habits keep the verdict honest:

1. **Read `pool.md`, not `pool.json`, until the scope is written.** pool.md hides which seat
   wrote what and lists the proposals in mixed order. When you need to know how many seats
   agree, ask `tiger.mjs agree`, which answers in counts.
2. **Verify before you value.** A claim about the current code is checked in the code before it
   counts. The anchor check only proves that the lines exist: seats have cited real lines for
   test files, renderers and features that were not there.
3. **Peer scores are a second opinion, not a vote.** A proposal you rank high and peers rank low
   (or the reverse) needs a sentence saying why you overrule them.

## Step 1 - triage every proposal

For each proposal, one row in `verdict.md`:

| field | how |
|---|---|
| `premise` | `true` / `false` / `partly`: what the proposal says the code does today, read at its anchors. Check **the input its own mechanism consumes**, not the data's surface (that most records have a history says nothing about the one field the rule reads). A `false` premise drops the proposal unless the idea survives the correction. |
| `already` | the capability, or most of it, already exists (cite where) -> drop or shrink. |
| `value` | 1-5: how much more valuable the area becomes for its users, judged against the dossier's jobs. |
| `confidence` | 1-5: observed evidence > prior art > reasoning > hope. |
| `effort` | the seat's S/M/L, corrected if the code says otherwise. |
| `fit` | does it build on what the area does well, or bolt on something unrelated? Replacing the area, or generic hygiene that unlocks no named value move, is out of scope. |
| `verify` | is the check observable, and can it fail? Rewrite it if not; drop the proposal if it cannot be. |

Score = value x confidence / effort weight (S 1, M 1.6, L 2.5). The score sorts; it does not
decide. A `leap` with value 5 and confidence 2 stays in the field: its job is to be seen by the
person, not to win on arithmetic.

A premise check that uncovers a live defect is a result of its own: note it for `build.md`'s
defect rule even when the proposal is dropped.

## Step 2 - cluster and count agreement

Group proposals that make the same move. The best-specified member leads; fold in the others'
sharpest details. Fuse two clusters that are halves of one design, and say so. Write the
clusters to `verdict.json` as `items: { "C1": [lead, ...members] }`, then run
`tiger.mjs agree --run <run>`:

- **`seats`** counts seats that reached the move alone, in round 1. A round-2 fusion has read the
  pool, so it is listed apart and is not agreement.
- **`labs`** separates 2 seats of one lab from 2 labs. The second is the stronger evidence.
- **`leads come from 1 of 2 labs`** is the family bias showing. Re-read each cluster that has a
  member from elsewhere once more, and keep the lead only if you can name what it specifies that
  the other member does not. Say in the report that the leads were one-sided.
- **Ids in no item** each need a drop reason or a backlog line.

Agreement says the idea is good. It does not say the person wants it now: the strongest
agreement of one run was not approved. Present it, do not presume it.

**When every seat converged on modest moves, suspect the dossier, not the seats.** Sharpen its
"Why this area" and "Known limits", then run round 1 again with `--force` (without it, seats
that completed are skipped), `pool`, and round 2. The old round 2 is set aside for you. Do this
rather than ship a timid scope.

## Step 3 - compose the scope

Not the top N rows but a coherent set of moves with a one-sentence thesis ("turn X from a tool
you consult into one that acts on its own findings"). `scope.md`, in this order:

- **Roster:** the seats that answered, the seats that did not and why, and `single-family` when
  one lab is left.
- **Thesis.**
- **4-12 items.** Each: title, the outcome in the user's words, anchors, effort, the check,
  source ids, `n seats / m labs`, and dependencies. Order by dependency, then by score. Mark the
  **core** (the thesis fails without it), **supporting** (amplifies the core) and **leaps**
  (bold, optional, still specified well enough to build).
- **Left out:** one line each with the reason, including any high-scoring proposal you dropped.

## Step 4 - the approval gate (multi-select)

One multi-select question per tier; the question tool takes up to 4 questions of up to 4 options,
so split a tier that is larger. Core first, its options in build order. Label: the title (5 words
or fewer if the tool truncates). Description: outcome, effort, the check, and the agreement when
more than one seat reached it. "Other" lets the person add or reshape an item.

With no interactive person (headless, delegated), stop at `scope.md` and report its path.

## verdict.json

`items` is written in step 2, the rest after the person chose, `landed*` after the build. Ids are
pool ids, all members of a cluster included; the first id of an item is its lead.

```json
{
  "items": { "C1": ["P03", "P14"], "C2": ["P09"], "L1": ["P05"] },
  "kept": ["P03", "P09", "P14", "P05"],
  "approved": ["P03", "P09", "P14"],
  "approved_items": ["C1", "C2"],
  "landed": ["P03", "P14"],
  "landed_items": ["C1"],
  "dropped": { "P07": "false premise: retry already exists at src/a.ts:40" },
  "thesis": "one sentence",
  "judge": "<your model id>"
}
```
