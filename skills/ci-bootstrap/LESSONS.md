# Lessons - ci-bootstrap

## 0.2.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 0.4.1 - 2026-12-28 - ai-registry

- Text review for 0.5.0. No field run: this skill has no recorded use, so nothing below is evidence that it works.
- New `ratcheted` rung with a committed baseline. The old choice was "blocks" or "reports and exits 0", and a rung that only reports lets 37 problems become 370 under a green tick.
- New step 5: plant one violation per blocking stage and record the red exit before anyone relies on the gate.
- Traps added after checking GitHub's documentation: a `run:` step with no `shell:` has no `pipefail`; a workflow skipped by its path filter leaves a required check pending; schedules in a public repository stop after 60 days without activity.
- The Knowledge pointer named `quality-gates (ratchet-design)`; that technique lives in `metric-gates`. Fixed.
