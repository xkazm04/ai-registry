# Lessons - kpi-sim

## 1.1.1 - 2026-09-09 - ai-registry

- Architecture review: the shared reflection clause assumed a writable registry link in every installation. Replaced that assumption with installation-aware scope and explicit adoption. This records an instruction audit, not a field effectiveness result.

## 1.4.0 - 2026-12-28 - ai-registry

- Text review for 1.5.0. No simulation was run; the evidence is the app's prompt, ingester and evaluator, and three earlier runs in two repos.
- Two of three hand runs were never ingested, so nobody read them. The skill now ingests through the bridge or ends by saying NOT INGESTED.
- The text said at most 8 proposals. The app caps only new KPIs, at 8 or 10 minus those already proposed, and drops a second proposal of one kind for a KPI for good.
- A crash trace was recorded as a value on two safety KPIs, because the evaluator accepts a non-zero exit and a loose regex matched a line number. Authored patterns are now anchored to a printed label, and commands are run in the shell the app uses.
- One run measured a checkout 70 commits behind and got two values wrong. The ref is now chosen first and recorded.
- Removed a dead design-document link and a stale description of one repo's context map.

## 1.5.0 - 2026-12-28 - pof

Blind comparison on one question, same commit: "What should we do next to get this product ready to release? Do the most
important thing." Four skills against that plain sentence; every run picked a different thing. Two judges who did not know the
makers. Plain: first for both, 4 and 4 points, $6.82 (it closed reads that anyone on the same network could make). This skill:
3 and 3 points, no new defect, $6.35; third for one judge, fourth for the other.

- **The method did not run**: the project has no KPI in the app, so there was nothing to measure, and it built the weakest of four goals the owner had written down. The points belong to that choice, not to the simulation. Changed: Before you start says that this is the end of the method, and what to use instead.
- Useful by-product: six of eleven goals in the app measure parts that were deleted days before.
