# Lessons - ci-triage

## 0.2.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 0.4.2 - 2026-12-28 - ai-registry

- Text review for 0.5.0. No field run: this skill has no recorded use.
- New first step: match the commit yourself, read only a decided run, and check whether the base branch is red too. Run listings filtered by branch or commit have returned stale and empty pages while the runs existed.
- One re-run is now allowed as evidence, with both run ids recorded. Pressing it until it goes green is still not triage.
- "Fixed" now has a definition: the command that failed passes, on more than zero files, and the run for that exact commit was read.
- The refusal list, the NOT line and the two-attempt stop are unchanged.
