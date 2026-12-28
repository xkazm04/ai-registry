# Census mode - measure the two-way gap

Read this before a `census`, before changing a census brief, and never for `stabilize` or `optimize`.

Parts get rebuilt where a golden path exists (inbound), and parts forged in projects never reach the
registry (outbound). A census measures both. **It is read-only: no build, branch, PR, or registry-map
write.** It repairs nothing. It spans days, so every step resumes from disk.

**Forecast before you propose it.** Measured on one project of 2,615 source files: 145M Codex input
tokens to read it (about 1.3M per chunk of up to 30 files), 36M to adjudicate and 83M to judge, about
90% of it cached, plus a Director audit of 30 to 50 parts by hand.

**Pilot before the fleet.** The first census of a brief version runs steps 1 to 5 on one project, and the
fleet waits for its audit to pass. Audit misses as well as false claims: for each sampled context, also
open its largest part and ask whether a `consumes` verdict hides a missed rule. One context's relation
can flip between two identical runs, so treat a single verdict as a sample.

`<skill>`, `<registry>` and `<runs>` are defined in SKILL.md.

## 1. Tree and snapshot

- **To read:** a detached worktree per project, at the local base tip when that is ahead of the remote
  (unpushed work is real code), otherwise at `origin/<base>`. Never read a working tree: sibling work in
  progress is not the project. No dependency install is needed.
- **To collect and judge:** a plain copy of the same commit that no cleanup will remove, for example
  `git -C <tree> archive --format=tar HEAD | tar -xf - -C ~/.daybreak/snapshots/<slug>-<sha>`. Judging
  runs for hours after the read; a worktree removed by another session in that time makes every judge
  answer from an empty folder. Record slug-to-snapshot in `<runs>/<date>/roots.json`.

## 2. Read

`node <skill>/scripts/census-run.mjs census --slug <slug> --tree <tree> --runs <runs>/<date> --registry <registry> --map <checkout>/.ai/registry-map.json --slots <n>`,
as a background command. **Scope comes from `git ls-files`, never from registry-map paths, which are
capped at 12 per context.** The map only names nearby standards. It writes a manifest of bounded chunks,
skips any chunk already `done`, and governs by live RAM: it always keeps 8 GB free, so `--slots` is the only
limit the handshake can change here.

## 3. Collect

`node <skill>/scripts/census.mjs collect --runs <runs>/<date>/census --roots <runs>/<date>/roots.json --out <runs>/<date>/census.json`.
A part whose quote is not in the cited file is dropped, a `consumes` with no standard and no shared part
is refused, and coverage is measured from what Codex's commands actually returned. **Under 90% of
in-scope files read fails the pilot, however clean the run looks.**

## 4. Test the judges, then judge

The scripts fill five briefs beside this file: `census-brief.md` for the read, then `adjudicate-brief.md`,
`rejudge-brief.md`, `confirm-brief.md` and `settle-brief.md` for the judges.

**Before spending on a changed brief or model, score it on the golden set**:
`census.mjs golden-census --golden <skill>/evals/planted/golden.json,~/.daybreak/golden/golden.json --out <g>`,
then `census-run.mjs judge` on `<g>` into its own run dir, with roots naming each project's pinned
snapshot and `planted`, then `census.mjs golden-score`. Run it three times fresh and pass all three judged
files to `--census a,b,c`: the gate reads their pooled score and refuses fewer than three runs, because
identical runs pass or fail by chance. `evals/planted/` holds small files whose right answer is known by
construction. `--effort high` on `judge` cost 1.36x medium for the same score.

Then `census-run.mjs judge --census <file> --roots <roots> --runs <runs>/<date> --registry <registry> --out <file>`,
as a background command. It resumes from the last saved stage:

1. merge duplicate rows;
2. adjudicate each `no-standard` against a search of the whole registry;
3. rejudge each `reinvents` for scope, responsibility and consequence, with the broken rule quoted from
   the standard and the line where the harmful input originates quoted from the code;
4. confirm each `consumes` that names a standard, with a quoted rule and a line of code;
5. judge each upheld accusation a second time, in a different batch. Only agreement keeps it, and code
   checks that its trigger line exists;
6. a third judge reads each `unverified` part with both earlier arguments. It may clear the part, backed
   the same way; it never makes an accusation, and `unsure` stays unverified.

What cannot be backed or was contested becomes `unverified`; a standard that does not apply makes the part
`not-governed`. If a stage stops with "code root missing", delete that stage's directory, restore the
root and run the same command again.

## 5. Audit and gate

`census.mjs sample --census <file> --per-relation 10 --salt <run> --exclude <golden.json> --out <sample>`,
with a salt no earlier audit used; `--exclude` keeps out rows the briefs were tuned on. The Director opens
each sampled part in the code, judges whether its `relation` is right, and writes
`{"<id>":"agree"|"disagree"}`. Then `census.mjs gate --census <file> --audit <audit> --golden <score>`
requires: at least 30 audited, at least 8 each of `reinvents` and `consumes`; at most 20% wrong overall,
15% on `reinvents`, 25% on `consumes`, 30% on `unverified`; and a golden score of at least 85% with 90%
inbound precision. Exit 0 is a pass and every failure is named. **Do not move the bar after seeing a
result.** A failed census files no leads and writes no ledger record, so the project still ranks as never
censused.

After each audit add the rows to the golden set with `golden-add`. A disagreement needs the right answer
in `--truth`; a borderline row, agreed or not, records its set of acceptable answers there too. A changed
answer counts only toward later runs. An answer belongs to the claim that was audited, not to the part: a
part cleared against one standard may still break another.

## 6. Report, leads, record

- **Report.** `census.mjs report --census <file> --audit <audit>` writes `Daybreak/census/<date>.md`:
  per-project inbound, outbound, local and unverified, plus shared-part candidates (the same kind and
  stack in 3 or more projects). The outbound count is not a backlog: most of it is local code the
  registry should not absorb.
- **Leads.** The Director verifies the strongest outbound parts against the code, at most 5 per project,
  and appends them to that project's `.ai/registry-leads.jsonl` with `"from":"daybreak@<version> census"`
  and `"because"` saying the code was read and not changed. This is a labeled exception to
  `## Knowledge sync`, which admits only lessons from landed fixes; `/intake` still decides what survives.
- **Record.** One ledger line per project with `"strategy":"census"`. Remove the worktrees.

**Verdicts stay out of the maps.** Census judgments are not written to `.ai/registry-map.json`; those
belong to `/conform`. Promoting them is a later decision, made with the audited error rate in hand.
