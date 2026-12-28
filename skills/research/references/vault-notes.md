# Vault files (Phases 0, 9 and 10)

Read before the first write to the vault. `$VAULT` includes the overlay's `vault_subdir`.

## Bootstrap (Phase 0, when `00 - Index.md` is missing)

Create `Research/`, `Lessons/`, `Patterns/`, and the two files below. Do not overwrite an index
another skill already wrote.

`00 - Index.md`:

```markdown
# {product} Memory Vault

Long-term memory for `/research` and other work on this repository.

- [[Research/]] - one note per run: `YYYY-MM-DD-{slug}.md`
- [[Lessons/]] - what was declined and why: `YYYY-MM-DD-research.md`, append-only, one block per run
- [[Patterns/]] - rules seen in 3 or more runs ([[Patterns/user-preferences|user preferences]])
```

`Patterns/user-preferences.md`: a title and the line `_No patterns yet._`

## Research note (Phase 9)

`Research/{YYYY-MM-DD}-{slug}.md`. `{slug}`: the source title, or the first 4 words of raw text, in
kebab-case, at most 40 characters.

```markdown
---
date: 2026-04-07
source_type: youtube|article|spec|repository|product|text
source_url: <url or "pasted">
source_title: "<title>"
focus: all|code|<bucket>
total_extracted: 12
total_after_relevance: 7
accepted: [1, 3, 4]
declined: [2, 5, 6, 7]
already_existed: 5
triage: user|delegated
commits: [<sha>]
handoff: <path>            # omit when none
web_augmentations:         # Phase 2.5; omit when it did not run
  - { name: "ToolName", url: "https://...", kind: "tool" }
---

# {Source title}

{2-3 sentences on what the source covered}

## Ideas

### [1] {title} - accepted -> {action taken}
**Source anchor:** "{quote}" / [HH:MM:SS]
**Evidence:** `src/foo/bar.ts:42`
**Check:** {the command that failed before and passes now, or "unproven"}

### [2] {title} - declined
**Source anchor:** ...
**Evidence:** ...
**Decline reason:** {filled in Phase 10}

## Already existed
- {idea} -> `file:line` {and why this repository's version is the better one, when it is}

## Prior art
- covered in [[2026-04-15-some-note]] - accepted, no delta

## Cross-references
- [[{other note}]] - {the delta between them}
```

## Lessons block (Phase 10b)

```markdown
## Run: {timestamp} - {source title}

Source: {url}
Accepted: [1, 3, 4]
Declined: [2, 5, 6, 7]

### Decline reasons
- [2] {reason}

### Self-reflection
- Resonated: {pattern}
- Did not: {pattern}
- Use more / less next time: {observation}
```

The self-reflection is your own assessment, not the user's.

## `Patterns/descoped-reopenable.md` (Phase 10f; create if missing)

```markdown
# Descoped But Reopenable

Findings stopped by an external blocker. Phase 3 of later runs checks each trigger against its source.

### {YYYY-MM-DD} - {finding title}
- **Source run:** [[{research note}]]
- **Reason:** {the user's words, verbatim, or your assessment}
- **Blocker:** {what has to change}
- **Reconsider trigger:** {a concrete signal, such as "vendor ships X" or "project Z reaches 1.0"}
```
