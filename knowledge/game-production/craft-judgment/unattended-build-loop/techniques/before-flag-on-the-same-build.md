---
layer: technique
type: technique
subject: unattended-build-loop
technique: before-flag-on-the-same-build
status: forged
laws: [no-gate-self-certifies, structural-proof-is-never-sufficient, refuse-rather-than-destroy]
shared_with: []
use_when: [an unattended lane makes changes a person will judge by look or feel, the owner reviews a night's work in one sitting, deciding what an integration step may do without a person present]
---

# A before flag on the same build

The concern: an unattended lane changes how the game looks or feels, and no automated
gate can decide whether the change is better. A person decides, usually the owner, usually
in one sitting the next morning, across many changes. That verdict is only as good as the
comparison behind it. Comparing the new behaviour to memory, or to an older build that
differs in everything else that landed since, asks the person to remove the confounds by
eye. So every such change ships with its own control arm: a switch that restores the old
behaviour on the same build, and a capture of both arms at the same moment of the same
run.

This is not the systems-canon technique behaviour-ships-flagged-off-then-one-re-pin. That
technique keeps recorded digests readable when a rule change moves them. This one gives a
human judge a control arm. The flag here usually defaults to the new behaviour and
restores the old one on request. That is the opposite default, because the person judges
the new version as it would ship.

## Procedure

**1. Give every judged change a before switch.** A launch flag, a data value or a version
row that restores the previous behaviour in the same binary. It is not a branch and not an
older build: those differ in other changes too, and the person cannot tell which
difference they are seeing. A change with no meaningful before, such as a plain bug fix,
says so in words ("none: a defect"), so an empty cell is never read as an oversight.

**2. Capture both arms at the same tick on the same seed.** On a deterministic simulation
the same tick of the same seeded run is the same situation, so the only difference between
the frames is the change. Put both arms side by side in one capture. Name the capture with
the tick range, the scale and the view, so a reader knows exactly what was compared. A
before/after taken from two separate play sessions shows two situations and proves
nothing about the change.

**3. Report per item: the change, its switch, its capture.** The lane's report is a table
that lets the judge open each capture and, if unconvinced, run the build with the switch
off. The lane does not report an item as accepted. It reports that the item is built and
has a control. Acceptance is not the lane's to give.

**4. Integrate in a fixed order and stop at the first red.** The step that merges the
night's lanes runs its steps in a declared order: merge each lane, ratchets, builds, gates,
captures. It stops at the first failure and says what to do, and it can resume from there.
It never continues past a red to produce a green-looking end state.

**5. Make publishing impossible for the integration step, not merely forbidden.** Route
every version-control call through a short allowlist of verbs. The publishing verb, branch
switching and hard resets fail before the call is made. An instruction not to publish is
a request. A tool that cannot publish is a guarantee, and publishing is the owner's act
once the verdicts are in.

**6. Record the owner's verdict as a dated decision line, per item or per lane.** Kept as
built, kept with a change, or reverted. The verdict line, not the lane's report, decides
what stays. Kept items keep their before switches until a later dated decision retires
them. The capture and the switch are the evidence the verdict was given against, and
removing them early loses the ability to revisit it.

## Decision rules

- **When a change also moves a recorded digest**, run the re-pin discipline as well. This
  technique gives a person a control. It does not explain a moved golden.
- **When no verdict arrives**, the item stays built and unjudged. It does not become
  accepted because the night ended or because the build is green. A blanket approval
  covers what it names. Record what it covered.
- **When a change replaces an asset rather than code**, the before is the previous asset
  kept selectable by version for as long as the verdict is open, not a deleted file to be
  dug out of history.
- **When switches pile up**, retire them by decision once the verdict has stood for a
  release. A permanent switch is a second rule set nobody tests.
- **When a change cannot be isolated behind a switch**, because it is entangled with
  another change in the same files, land them one after another, each with its own switch.
  Do not hand the judge one capture that shows two changes.

## When not to use

Do not use it for changes a mechanical oracle decides. A test, a parity check or a budget
judges those, and a human control arm adds review cost without adding evidence. Do not use
it for work nobody will look at before it ships. The switch then only adds code. Ask
instead why a perceptual change is shipping without a judge.
