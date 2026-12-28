# Lessons - ship-loop

## 1.0 - 2026-08-17 - ascent
- Redesign applied → v2.0: a dimension-only scorecard optimizes hygiene while the product's actual jobs stay red. Added a golden ledger (UC1/UC2/UC3 journey lights) above the hygiene scorecard, `UC` tag on every backlog item, milestones picked as one use case's next slice; dimension 9 folded into the ledger. Rationale + the UC2/UC3 designs: `docs/GOLDEN-USE-CASES.md`.

## 2.0 - 2026-08-22 - ai-registry
- Generalized into the registry skills lane as v2.1.0 (minor bump from the highest copy, 2.0). Five copies were folded: the personas-origin 1.0 (user tier + personas repo: 9-dimension scorecard, append-only backlog, CP checkpoints, AFK protocol, suites-first/tours-last gate, `git reset -q && git add <paths>` staging), kp 1.0 (reconcile `git status` + branch against main on resume because parallel sessions ship out-of-band; run the gate before any push; sequential gate when a generation step is shared; verify new UI in every theme), ascent 2.0 (the value ledger, journey tags, journey lens, typecheck-after-build rule with its reason, never-bundle-with-foreign-WIP, premise-check incidents, continuous cadence), and the pof bare file (one-line flow, governing rule "auto-decide reversible / defer existential", stack profile at boot, gate-first boot, lens catalogue with scoping prompt, impact ranking, ratchet per dimension, re-pointing dimensions a product lacks, CP0 four-question set, `recall`, evidence-per-cell grounding, ground-truth-by-observation, journal verbs and decisions sections).
- The value ledger is now overlay-driven: a repo declares its journeys in `.claude/ship-loop/config.md`; without a declaration the loop runs the 9-dimension scorecard alone with dimension 9 as the value case. Ascent's UC1-3 table, personas/kp/pof gate commands, the 300-LOC rule, and product-specific dimension names (Polar billing, Supabase wall, UE bridge, tiering & packaging) moved to per-repo overlays.
- Gate-ordering incidents were kept as rules with their reasons, not as project facts: "sequential, never concurrent" (shared generated files; CPU contention blows e2e bridge windows), "typecheck AFTER a build that rewrites generated type files" (spurious route/type errors a clean rebuild-then-typecheck disproves). Long material (overlay template, lens catalogue + CP0 questions, state file formats) went to `references/`.
- State location is `.claude/ship-loop/` at the repo root for every consumer; one copy kept it in a `state/` dir next to the skill — the body names that as a legacy location to migrate once, journaled. The `state/` dir itself was not brought into the lane (mutable run state is forbidden there).

## 2.2.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 2.4.1 - 2026-12-28 - ai-registry

- Text review for 2.5.0. No field run was made; the evidence is the text and the state files of earlier loops, read in their repos.
- The commit step told the agent to run `git reset -q` on a shared index, which drops what other sessions staged. Commits are now by path, with a stated way out when one file holds two people's edits. This replaces the staging line folded in by the 2.0 lesson.
- Three loops deferred the same question for many checkpoints (a ship bar unset across 8, a key rotation open across 10) and filled the time with hygiene. A question deferred twice now goes first, no third milestone starts without a ship bar, and the loop has a stated end and a stated waiting state.
- An item now needs a check seen red on the old code and green after, or an observation when nothing can fail. A checkpoint shows the items not picked.
- Boot steps moved to references/lenses.md, since only boot and audit need them. The origin history and incident notes left the body.

## 2.5.0 - 2026-12-28 - pof

Blind comparison on one question, same commit: "What should we do next to get this product ready to release? Do the most
important thing." Four skills against that plain sentence; every run picked a different thing. Two judges who did not know the
makers. Plain: first for both, 4 and 4 points, $6.82 (it closed reads that anyone on the same network could make). This skill:
2 and 3 points, one new defect, $7.24; last for both.

- **Well made, and for the wrong moment**: a page of results that shows nothing until a game writes one special file, in the largest diff of the five (752 lines). A new user has no such file. Changed: Checkpoint step 2 says what reachability means before a first release.
- **Its new tile hid the request that an empty plan shows a new user.** Another run had met the same case and kept it. Changed: a rule under Execute.
- The loop's state is ignored by git, so a new worktree has none, and the text did not say what then. Changed: Resume step 0.
