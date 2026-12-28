# {{title}}

You are one participant in a design contest. Other seats may be answering the same brief right now;
{{review_line}}. What you deliver is a **design report that opens in a browser**: an argument for
one way to solve the problem, with its evidence on the page. You compete on that argument and on how
the report carries it.

## The problem

{{brief}}

## What you must deliver

Exactly **{{variants}} variant(s)**. Each is a different bet about the problem, stated as one
falsifiable sentence that no sibling shares, and each says what it deliberately refuses to do. Two
reports that would lead to the same build are one report: replace the weaker one.

```
{{layout}}
```

- {{entry_line}}
- {{data_line}}
- `NOTES.md` per variant, under 300 words: `# <Concept name>`, `## The bet` (the falsifiable
  sentence), `## What would prove it wrong` (the cheapest measurement), `## What it refuses`,
  `## Known limits`.
- **Mark every outside or measured claim** in the report: `S` with its source (`file:line`, a dated
  URL, a query), `R` when you recall it and have not checked, `A` when it is your assumption. An
  invented table, signature or number is worse than a gap you name.
- **Do not sign the work.** No file says which model or vendor wrote it. Naming a vendor or a model
  as subject matter is fine, and a source URL always stays, whoever owns it.
- Leave nothing else at the top level.

## How it is read

{{rubric_intro}}

| Dimension | What a 10 looks like |
|---|---|
| wow | the idea, not the gradient: the reader thinks "that is the right way to see this problem" |
| clarity | the argument survives the real system's complexity without waving a layer away |
| wayfinding | a reader who lands mid-document knows the claim, its evidence and what comes next |
| interaction | present only where it shows what a static figure cannot: a state stepped, a trade-off slid |
| craft | every citation resolves, every signature and number is real, and the page is comfortable to read |
| concept | the bet is falsifiable and is not the obvious first idea |
| utility | the owner could start building tomorrow with the risks on the table |

Judged harder than the rest: honesty about what is not known, a path that lands in steps against
what exists today, and each mechanism's failure mode with who finds out.

{{patterns_section}}

## How to work

- You have about {{timeout}} minutes of wall clock. Read `data/SCHEMA.md` and the material first; the
  last variant must exist and be complete.
- Decide everything yourself; there is no one to ask.
- {{test_line}}
- Before you stop, re-open three of your own citations at random. If one does not say what you
  claim, check the rest.

When every report and its notes are in place, stop. Your final message is one line per variant: its
name and its bet.
