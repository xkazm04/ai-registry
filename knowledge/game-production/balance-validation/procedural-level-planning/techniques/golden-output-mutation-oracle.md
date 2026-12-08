---
layer: technique
type: technique
subject: procedural-level-planning
technique: golden-output-mutation-oracle
status: forged
laws: [an-instrument-proves-it-had-input, unmeasured-is-not-a-pass]
shared_with: []
use_when: [asking whether a generator's checks would notice a fault in it, a generator has stored golden outputs and thin unit tests, quoting how well a generator is tested]
---

# The golden output as the mutation oracle

The concern: a level or world generator passes its tests, and the question is whether
those tests would notice if the generator were wrong. For generators the answer is usually
no, and it is invisible. Unit tests mapped to a generator exercise its helpers on small
hand-built inputs: a lane offset, a sampler, a bounds check. A fault in a placement
threshold, a probability bound or a skipped decoration pass changes the world the
generator produces and touches none of those inputs. The instrument that sees such a fault
is the one that compares the produced world with a stored reference: the golden list of
per-chunk output hashes that already guards the generator's determinism. Mutation testing
with that list as the oracle measures what the checks can actually see.

In one measured case, the unit tests mapped to a street-dressing generator killed none of
ten mutants, and the golden-output oracle killed 238 of the 256 scored mutants of
the same file.

## Procedure

**1. Mutate committed code only, in a disposable workspace at the current revision.**
Export or check out the committed generator into a separate workspace outside the working
checkout, mutate there, and remove that workspace by its exact recorded path when done.
Never mutate the live checkout. A crash midway leaves a planted fault in someone's tree.
Mutating uncommitted work also measures a revision nobody can name.

**2. Prove the baseline first.** Every selected oracle must pass on the unmutated file
before any mutant runs. A red baseline is an infrastructure failure. Stop the run and
report no score.

**3. Plant one single-line fault per mutant.** Comparison flips, boundary shifts,
arithmetic swaps, literal nudges, boolean inversions, deleted call statements, constant
returns. Sample deterministically, seeded by the file's identity, so the same command
gives the same mutant set and two runs can be compared.

**4. Judge each mutant by the oracle chain, cheapest first.** Run the mapped tests first
if they exist. Only survivors go on to regeneration against the golden list. Order the
golden comparison to fail fast: the header and the first chunk before the rest, and a
second regeneration for byte-identical determinism only when every chunk matched.

**5. Classify, and score only what was decided.**
- *Killed*: an assertion failed, a chunk hash drifted from the golden list, the second
  regeneration differed, or the generator raised a runtime error.
- *Survived*: every selected oracle passed, which for regeneration means a clean exit and
  its explicit success marker.
- *Invalid*: the mutant does not compile or load. Excluded from the score.
- *Timeout*: the per-mutant budget expired and the process tree was killed. Excluded from
  the score.

The score is killed ÷ (killed + survived). Invalid and timed-out mutants are counted and
reported but neither help nor hurt. A mutant that never ran tells you nothing about the
oracle. Neither does one that hung: the comparison never finished. If the question is instead
whether a test run would notice the fault, a hang confirmed as the mutant's own counts as noticed.

**6. Size the per-mutant budget from the baseline.** A multiple of the clean baseline's
duration with a floor, because a fixed short budget turns slow kills into timeouts. On a
contended machine a deleted call that loops can take several times its quiet-machine time
before the oracle kills it.

**7. Run negative controls against the live oracle.** A planted hang, a planted crash, a
planted parse error and the clean file must come back as timeout, killed, invalid and
survived, each within its stated time. Until they do, the classification itself is
unproven.

**8. Triage the survivors by reading them.** Most survivors are equivalent mutants: a
change to a random draw's bound that a continuous draw almost never meets, or a division
by a value that is always plus or minus one. The rest mark a branch that no golden scenario
reaches. The remedy for those is a golden scenario that reaches the branch, not a unit test
for the line.

## Decision rules

- **Quote the kill rate with its denominator, never a count of planted faults.** "Caught
  every planted fault" describes the faults someone thought of. Hand-planted faults remain
  valid as controls and are not a score.
- **When no test maps to the generator, use the golden oracle alone.** It skips the mapping
  step and is the only oracle that can answer.
- **When unit tests kill little and the golden oracle kills much**, the tests guard the
  helpers and the goldens guard the generator. Say so in the test plan, rather than adding
  line-level tests to raise a number.
- **When the goldens are re-blessed**, re-run the mutation score. A reference that moved
  for a deliberate change is still an oracle. A reference re-blessed to absorb drift nobody
  explained has stopped being one.

## When not to use

A generator without stored golden outputs has no oracle of this kind. Pin goldens first.
A generator that is not deterministic would have every mutant killed by noise. Prove
byte-identical regeneration before scoring anything. The cost is one regeneration per
mutant, so on a large generator sample with a stated count and quote the sample size beside
the score.
