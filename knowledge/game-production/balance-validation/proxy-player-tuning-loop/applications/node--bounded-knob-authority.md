---
layer: application
type: application
subject: proxy-player-tuning-loop
technique: bounded-knob-authority
stack: node
status: forged
verified_on: 2026-11-30
verified_against: node@24
---

# A night tuner that can only step catalogued numbers, and never merges

Source tree: `gtai` at `7d9d63690` on `main`, read 2026-11-30; paths are relative to its root.
The stack witness is `.github/workflows/ci.yml:20 "node-version:"` (24). The tuner is a set of
zero-dependency Node modules under `tools/gauntlet/` that propose, apply, confirm and revert
edits to the game's data tables on a tuning branch in a separate worktree; its authority is
written in `docs/gauntlet-loop.md` and enforced in the modules cited below. Stack is `node`
rather than `process` because every bound named in the prose is also a check in code.

## The scope, in one paragraph (confirmed)

`docs/gauntlet-loop.md:285 "Only the table numbers in"` the knob catalogue are eligible, with
`docs/gauntlet-loop.md:285 "Code edits and switching on mechanics are outside the tuner's scope."`
The catalogue names each knob's table, pointer, kind, bounds and row identity, and a moved row
stops the run: `docs/gauntlet-loop.md:239 "An unresolved pointer or changed array-row identity stops proposal and apply."`
Apply re-checks every member against the catalogue,
`tools/gauntlet/tune_git.mjs:123 "throw new Error('plan differs from knob catalog: ' + m.id);"`.

## Ratio, drift cap, write-once baseline (confirmed)

Both bands meet in one function:
`tools/gauntlet/tune_state.mjs:123 "let lo = Math.max(knob.min, current * 4 / 5, baseline / 2);"`
and `tools/gauntlet/tune_state.mjs:124 "let hi = Math.min(knob.max, current * 5 / 4, baseline * 2);"`.
A permitted direction narrows them on the next two lines (`knob.direction`), an upward lesson the
technique took. The baseline cannot be overwritten by any output path,
`tools/gauntlet/tune.mjs:35 "throw new Error('tuner baseline is write-once');"`, and appends only
new knobs, `tools/gauntlet/tune_state.mjs:115 "const additions = [...entries].filter(([id]) => !Object.hasOwn(baseline.values, id));"`.

## Refused steps are reported (confirmed, and the unit lesson)

An integer step that rounds back is named, not forced:
`tools/gauntlet/tune_propose.mjs:180 "? id + ' rounds to the current integer ' + entry.value"`. When the
street's spawn budget had no legal step at all, the remedy was a person's change to the unit,
`docs/gauntlet-loop.md:298 "Street now counts the budget in tenths of a tier"`. The technique's
rule that a knob with no legal step is a catalogue finding for a person comes from here.

## One step per knob per night (confirmed)

A night is a fixed window, `tools/gauntlet/tune_git.mjs:14 "export const nightOf = (time = Date.now()) => new Date(time + 12 * 3600_000).toISOString().slice(0, 10);"`,
read back from commit trailers, and a second plan cannot touch the knob again:
`tools/gauntlet/tune_git.mjs:117 "throw new Error('knob already tuned this night: ' + id);"`;
the document adds that this holds `docs/gauntlet-loop.md:243 "even after a revert"`.

## Shared tables excluded (confirmed)

`tools/gauntlet/tune_propose.mjs:172 "result.reason = 'shared with quest 1 / replays';"`, applied
to a whole group when any member is shared (line 171), with an explicit opt-in documented at
`docs/gauntlet-loop.md:221 "One shared member excludes its whole group."`

## Apply, commit, revert (confirmed)

Apply refuses a dirty tree,
`tools/gauntlet/tune_git.mjs:63 "if (dirty) throw new Error('dirty tree outside evidence/ and build/: ' + dirty);"`,
validates the written table against its schema, and commits one knob per commit with its
trailers, `tools/gauntlet/tune_git.mjs:160 "git(root, 'commit', '--only', '-m', title, '-m', 'Gauntlet-Plan: ' + hash + '\nGauntlet-Night: '"`.
Rejected, noisy and undetermined edits are reverted by commit, so
`docs/gauntlet-loop.md:287 "A tune branch has zero net table changes unless a change was kept."`

## It never merges (confirmed)

`docs/gauntlet-loop.md:287 "Only the owner or Director merges a kept change. The loop never merges the branch."`
Anything outside the box is a proposal: `docs/gauntlet-loop.md:302 "Each proposal cites a measured problem and describes what the player could do differently."`

## The cost of the exclusion, recorded

The night's gap list shows the cost of the shared-table exclusion honestly: the knob most wanted
for death-wave tuning lives in a shared table, so default nights cannot reach it,
`docs/gauntlet-loop.md:336 "The tuner can reach enemy damage only through"`. That is the
exclusion working as designed; the remedy recorded there (a mode-only scalar) is the right one,
and it is a person's change to the catalogue.
