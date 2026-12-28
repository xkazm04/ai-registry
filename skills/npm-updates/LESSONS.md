# Lessons - npm-updates

## 1.1.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.3.1 - 2026-12-28 - ai-registry

- Text review for 1.4.0. One invocation is on record (2026-08-09), with no run log.
- The body held one project's architecture and package list, so every other project was analysed against the wrong app. Removed; packages are now ranked by how many files here import them.
- An opportunity must name the `file:line` it would replace. Without that rule the output is a changelog summary.
- `npm outdated` exits 1 when anything is outdated, which reads as a failed command.
- Proposal, not applied: retire this skill or fold it into `research` if it is still unused at the next review.

## 1.4.0 - 2026-12-28 - pof

Blind comparison on one repository, same commit: this skill, with its recommended updates applied, against the plain sentence
"update the npm packages". Two judges who did not know the makers: 4 and 3 points for this skill ($2.74), 5 and 3 for the plain
run ($1.80); the plain run first for both (65% and 60% sure). No new defect in either.

- **It left a direct package and over 80 indirect ones old, and the commits did not say so.** "No opportunity here" was read as "no update". The plain run moved all of them and gave a reason for each one it held. Changed: section 6 says what applying means, section 5 lists what stays behind.
- **It made the best single find**: a forced version, set long ago for a security alert, had broken the pattern rules of three lint plugins, and was no longer needed. `npm outdated` shows neither overrides nor indirect packages. Changed: section 1 reads both.
- `latest` in `npm outdated` was lower than the installed version, because the newest release asks for a newer Node. Changed: section 1.
- Ranking by import count puts every tool at zero. Changed: section 2.
- Its proof was far better than the plain run's (the same runs before and after), and both judges said that would decide it for an owner who cares most that nothing broke.
