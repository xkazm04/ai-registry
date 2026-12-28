# Delegation: agents, engines and the one writer

Read this before delegating any pass to an agent or an engine, and before scripting a write to
a catalog.

## What each unit travels with

A delegated unit carries a declared field set, not ad-hoc prose
(`translation-pipeline-topology/prompt-context-contract`): the text; its key; the
human-written context note; the surface; sibling units; memory matches **with their scores**
(a match without a score reads as "copy this"; a fuzzy match is a suggestion, never a write,
and short strings reuse only at near-identity -
`translation-pipeline-topology/fuzzy-reuse-under-a-threshold`); the glossary terms
**occurring in this unit**, not the glossary; the target's plural categories; deterministic
findings already on the unit; the placeholder map (name, type, example); and the action: fill,
review or align.

- Whatever is derivable by code (plural rule, placeholder map, findings, occurring terms) is
  **attached by the pipeline, never asked of the writer**.
- Exemplars ride as **prior turns**, not system prose. Reject an example whose placeholders do
  not survive the round trip: it teaches the engine to break the skeleton.
- Language rules reach an engine as an instruction map keyed by locale, resolved **exact, then
  regional fallback, then base language** (`pt-BR`, else another `pt-*`, else `pt`). Without
  that order a regional variant silently gets no rules. Compress the subject's anchors plus the
  house choices to the engine's instruction budget (one vendor caps it at ten instructions of
  300 characters). Register can ride as a formal or informal locale variant where the engine
  has one.
- Feed each worker its locale's technique files. The expertise is in the rules, so a smaller
  model can recognize and cite them.

## Batches

- 60-90 keys, by namespace. Group near-identical sources first (edit distance under about 30%
  of the longer string) so related strings share one context.
- List the files no batch owns (page metadata, type files, one-off tables) and give them to the
  merge step. A sweep that is complete within its slice still strands the siblings outside it.
- A term that needs one house ruling is **parked in every batch**. The common failure is one
  batch deferring a term that its neighbour applied anyway.

## The one writer

**Agents never edit a catalog.** Two agents writing one file silently lose keys. Each agent
writes its own scratch file; one script merges them and is the only writer. Review passes
return **sparse patches** (changed keys only), so a clean value cannot be rewritten by
accident.

The merge script is a gate. It refuses to write unless, for every proposed value: the key
exists in the source catalog and is not marked locked or preserved; every locale is present and a string; the value compiles under
the project's real parser; its **set** of argument names, rich tags and `select` case names
equals the SOURCE value's; every requested item came back non-empty; and the house typography
rules hold.

- **Take argument names from the parser's syntax tree, never from a `{word}` regex**, and
  compare sets, not counts. A regex reads plural branch bodies as placeholders, so the gate
  rejects exactly the plural expansions the pass existed to make.
- Dry-run it, read the problem list, then write.
- **Identity tokens, not positions.** Every item carries its id in request and response; one
  damaged item re-keys every later value when you match by order. Prefer a transport the
  target's quotation marks cannot terminate
  (`translation-pipeline-topology/serialization-transport-safety`).
- **Per-item failure memory.** Re-request only the rejected item, naming what was wrong
  ("placeholder `{count}` missing").
- First check that the file **round-trips byte-exactly** through your writer (for JSON,
  `JSON.stringify(obj, null, 2)` plus the trailing newline). If not, edit surgically: a
  reformatted catalog buries the real change.

## After the batches, in this order

1. **Coverage.** An agent asked to audit 190 keys may audit 130 and report honestly that it
   did. Ask each batch for the number it reviewed, compare with the batch size, and re-run the
   short batches with inputs regenerated from the CURRENT catalog (an old snapshot reverts the
   first pass). Tell the re-run that finding little is a success. First passes have come back
   near 89%.
2. **Adversarial check.** One reviewer per locale, who wrote none of it, reads the merged
   patch before it is written and looks for *systematic* misapplication, not single strings:
   a rule applied in some batches and not in others, a term swept against a recorded ruling, a
   form that is ungrammatical in the case it was dropped into. It returns the changes to hold
   back, with reasons. Report proposed, held back and written. One sweep held back
   178 of 1,297 proposed changes, most of them the first kind.
3. **Terminology consolidation.** Agents on disjoint batches cannot see each other, so one
   concept picks up two words. For each glossary row, find keys whose SOURCE uses the term and
   whose locale value lacks the canonical rendering, matched on a diacritics-folded stem
   (inflection and compounds defeat whole-word matching). Hand the misses to one agent per
   locale as **candidates, not violations**: most are another sense, a sanctioned split or a
   restructured sentence (about 1,400 candidates once gave 75 real fixes). Never let a script
   rewrite from this signal. Record every ruling, including "no sweep", in the glossary.
4. Run the contract's gates on the written catalog.
