---
layer: application
type: application
subject: metric-gates
technique: ratchet-design
stack: process
status: forged
verified_on: 2026-11-30
---

# A per-file debt ratchet that merges cleanly, and 453 accepted rises in 23 days

gtai is a game repository where up to fifteen agent lanes work in parallel each night and a
morning step merges them. Lint enforces hard caps on file and function length, and a debt
ratchet holds the metrics just below those caps. Read at gtai `d8628cc7f` on 2026-11-30,
and every anchor below was re-opened at that commit. This is a process application: the
realization is the ratchet's contract and the merge procedure around it.

## Conforms: committed, bucketed, fail on rise, a drop is a note

The baseline is a committed file and the ratchet only tightens:
`tools/debt/README.md:4` "`tools/debt/baseline.json` is the committed"
`tools/debt/README.md:5` "debt can only go down."
The buckets are per file, not a global total, and the predicate is stated (own code, a
line count that matches the style checker):
`tools/debt/README.md:19` "Every metric stores per-file values"
A drop does not fail. It prints the exact command that records it, which is the technique's
severity split by direction:
`tools/debt/README.md:35` "Improvements never fail; the check prints `tighten: run node tools/debt/debt.mjs --update` when the"
A rise is recorded only by name, with a reason that is stored:
`tools/debt/README.md:49` "A deliberate increase (rare)"
`tools/debt/README.md:49` "The reason is stored with"
An advisory catches the gaming move of splitting a file just under the hard cap:
`tools/debt/README.md:37` "pattern: a file that was >= 290 lines in the baseline, now < 300 but freed fewer than 20 lines."

## Upward lesson: how a per-bucket baseline survives parallel branches

The technique says the baseline is a reviewed artifact. It does not say what happens when
two branches both edit it. This tree answers it in two parts. First, totals are never
stored as authority, so branches that tightened different files merge without conflict:
`tools/debt/README.md:41` "so two branches that tightened different files merge cleanly"
Second, a real conflict takes the looser value per bucket from both sides, keeps both
sides' reasons, and then re-measures the merged tree:
`tools/debt/README.md:52` "writes the looser of both sides per metric and file, with both sides' accepted reasons, and stages it"
`tools/debt/README.md:54` "accepted on its branch, so this raises nothing past one branch."
A bucket that still fails after that is a regression neither branch showed alone, two
lanes growing one file, and it must be fixed or accepted by name:
`tools/debt/README.md:55` "the merged tree measures worse than both sides for the files it names (two lanes grew one file)"
The rule it replaced is recorded:
`tools/debt/README.md:57` "(Taking one side, the old advice, fails the merge commit whenever the other side grew.)"
The looser-per-bucket merge raises nothing either branch had not already accepted, and the
re-measure catches the case where two allowances add up.

## Deviation: upward re-baselines are routine

The technique warns that a ratchet dies socially when upward re-baselines become routine.
Here the accepted-rise lists in the baseline hold 453 entries, dated 2026-11-06 to
2026-11-28: 298 on one metric, the line count of developer-only code, and 100 on files past
the soft cap. A typical entry:
`tools/debt/baseline.json:5` "2026-11-06: d8 chars: --order-probe measures ghost-card vs rig pairs"
The morning merge takes one reason for the whole night's integration:
`tools/README.md:477` "--debt-reason="
That makes recording rises part of every merge rather than an exception. Each entry has a
reason, so the debt stays visible as the readme intends. But with about twenty a day, the
baseline records growth more than it holds a line, and nothing reports the rate. A
per-metric count of accepted rises per week, shown beside the ratchet's verdict, would make
that trend visible where the gate is read.
