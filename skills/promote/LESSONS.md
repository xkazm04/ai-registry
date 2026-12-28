# Lessons - promote

## 1.1.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.3.1 - 2026-12-28 - ai-registry

Text review, no field run. Redesigned as 2.0.0.

- **Every step pointed at a door that no longer exists.** The host application removed its in-app knowledge
  library on 2026-09-14 (backend, frontend and tables) because the registry is the knowledge authority. From
  then on a run wrote a result file nothing could ingest and told the operator to click a menu that was gone.
  Nothing failed, so nothing said so.
- The skill now files one lead in `.ai/registry-leads.jsonl`, the door the other skills already use, and proves
  delivery with the collector's dry run. `--land` covers the case where the registry checkout is in scope.
- Kept: the three questions, the refusal, one pattern per run, the duplicate and prior-decline checks, "proposed,
  not adopted". Dropped: the application's topic taxonomy, its field list and `--kind` / `--topic`.
- New: count where the pattern does not hold, look for the case that breaks it, and query the registry before
  writing. A lead without those makes the reviewer redo the work.
- A skill that names one application's screens breaks when that application moves. The body names none now.
