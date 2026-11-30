---
layer: technique
type: technique
subject: unattended-build-loop
technique: merge-candidate-verified-with-control
status: forged
laws: [no-gate-self-certifies, one-authority-per-quantity, refuse-rather-than-destroy]
shared_with: []
use_when: [several builders work in parallel on slices of one product, a slice passes its own checks and breaks a sibling after it lands, deciding whether a failing test after a merge is this slice's fault]
---

# Verify the merge candidate, and attribute with a control

Parallel builders are the only way an unattended loop gets wide, and they break the
recovery story the loop relies on: a hard rewind cannot coexist with interleaved writers.
This technique keeps damage out of the integrated state instead of rewinding after it.
Each builder owns a disjoint slice of the product, its slice is verified **as part of the
whole it is about to join** before anything lands, and when a sibling's test goes red on
that candidate a control run decides whose fault it is. The neighbour technique,
rollback-to-last-green, recovers after damage reached the tree; this one is the merge
discipline that lets a wide loop rarely need it.

## The procedure

1. **Give every slice a declared file scope before it is built, and keep the scopes
   disjoint.** The scope is the unit of ownership. Two slices that may both write one file
   are not parallel work; they are a race whose loser is chosen by timing.
2. **Merge only what lies inside the scope.** A builder that writes outside its scope has
   those files dropped and the drop recorded against the slice, by name. Silently merging
   them hands one slice another slice's ownership; silently discarding them hides that the
   builder misunderstood its brief.
3. **Shared files have no builder.** The manifest, the registry, the index every slice
   must appear in: no slice's scope may include them. The orchestrator composes each one
   from the job's own identity plus the contribution blocks of the slices merged so far.
   A file that every slice must edit is where parallel builders overwrite each other's
   registrations, last writer wins, and nothing fails until the missing entry is needed.
4. **Build the candidate, not the slice.** The candidate is the integrated state as it
   would be after this merge: everything merged so far, this slice's files, and the shared
   files recomposed. Verify the candidate at the same rungs the final product is held to.
   Only on a pass does the merge land. The integrated state never holds unverified files.
5. **Run the siblings' tests that this merge could break.** On the candidate, run every
   registered test whose owner is not downstream of this slice. Tests owned by this slice's
   dependants are re-run by those dependants right after the merge; running them twice
   buys nothing.
6. **When a sibling's test fails, run the control.** Run the same test, at the same seed
   and settings, on the integrated state **without** this slice's files.
   - **Control passes:** this slice broke it. Refuse the merge, fail the round as for any
     failed check, and write a note naming both slices and the test, so the next round's
     brief says what it broke and whose test caught it.
   - **Control fails too:** the failure predates this slice. Let the merge go on and record
     the standing failure against its owner. Charging it to this slice would spend a round
     teaching a builder to fix code it does not own and cannot see.
   - **Control could not run:** attribution is unknown. Hold the merge without charging the
     slice a round, and report the gap. An unknown attribution is not a licence to merge.

## Decision rules

- **When a slice passes its own checks in isolation, that is the slice's claim, not the
  merge verdict.** A slice verified alone has proved it works on a tree that will never
  exist. Only the candidate is the tree that will.
- **When the test is not deterministic, give candidate and control the same repetitions.**
  A single pass of a noisy control blames the slice by luck. A test that depends on the
  wall clock or the machine's load is run more than once on each side, and a failure on
  both sides that the machine explains is not charged to either slice.
- **When the control is cheap, run it; when it is not, scope when it runs.** The expensive
  case is a full sibling suite at every merge. Run the sibling tests at merges that
  re-open or re-merge a slice, where a regression is most likely, and say which policy a
  run used. Never skip the candidate verification itself.
- **Refuse the merge; do not merge and rewind.** A refused merge leaves the integrated
  state exactly as verified. A merged-then-reverted one has been briefly wrong for every
  sibling that read it in between.
- **The note names the owner of the failing test, not only the slice that was refused.**
  The owner is who will be asked to change the test if the test is the thing that is wrong.

## What it changes

The loop's two recovery strategies stop competing. Rewind needs one writer; a verified
candidate merge does not, because no unverified state ever becomes shared. A wide pool of
builders can then run with isolated workspaces and a serial merge queue: building is
parallel, joining is one at a time, and only joining touches the integrated state.

## When not to use this

- **With a single builder.** There is no sibling whose test this slice could break, and the
  candidate is the slice's own workspace. Ordinary verification and rollback suffice.
- **When the work cannot be cut into disjoint scopes.** If every slice must edit the same
  core files, the loop does not have parallel work. Serialise it rather than pretending
  scopes are disjoint and resolving collisions after the fact.
- **When the shared file cannot be composed from contributions.** A shared file whose
  content is real authored logic rather than a list of registrations has an owner. Make it
  one slice's scope and make the other slices depend on that slice.
