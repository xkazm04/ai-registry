# Lessons - npm-updates

## 1.1.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.3.1 - 2026-12-28 - ai-registry

- Text review for 1.4.0. One invocation is on record (2026-08-09), with no run log.
- The body held one project's architecture and package list, so every other project was analysed against the wrong app. Removed; packages are now ranked by how many files here import them.
- An opportunity must name the `file:line` it would replace. Without that rule the output is a changelog summary.
- `npm outdated` exits 1 when anything is outdated, which reads as a failed command.
- Proposal, not applied: retire this skill or fold it into `research` if it is still unused at the next review.
