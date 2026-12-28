# Lessons - flake-register

## 0.2.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 0.4.2 - 2026-12-28 - ai-registry

- Text review for 0.5.0. No field run: this skill has no recorded use.
- "Is it flaky" now asks for counts, alone and inside the suite, on one unchanged commit, with a table that says what each result points at.
- Most runners have no mute, so a `muted` entry must name the job that still runs the test. Without that job it is a skipped test under a better name.
- The register had no default location, so two runs could start two files. It is now `docs/flake-register.md` unless the repo already has one.
