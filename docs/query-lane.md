# The query lane - the registry's front door

How an agent finds the one technique a decision needs, without paying for the corpus to
find it. One query core ([`scripts/lib/registry-query.mjs`](../scripts/lib/registry-query.mjs))
behind three faces: an MCP server for agents, a CLI for shells and skills, and a benchmark
arm that proves a ranking change before it lands.

> **Query first, then open the one document the hit names.** `index.json` is a
> script-facing address book: a script resolves a field from it; an agent never Reads,
> greps or slices it.

## Why

The read path used to be "read `knowledge/<domain>/index.json`". Measured, that instruction
did not survive contact with agents:

- **The index is too big to read.** `software-engineering/index.json` is 397K tokens
  (chars/4); `game-production` 117K and `recruiting` 98K. No agent in the local transcript
  set ever Read one whole.
- **So every session rebuilt a query layer by hand.** Across 3,594 local Claude Code
  transcripts, agents sliced an index with ad-hoc `node -e`, python and grep 477 times,
  against 53 calls of the real router (`research-map.mjs`). Each slice is a one-off
  parser with its own bugs, and none returns a technique's path or its rule.
- **The router had a blind spot.** `research-map.mjs` scores slugs and `use_when` from the
  index, which drops document bodies. A concept that lives only in prose is unreachable
  through it by any query, and the result set stays full while it happens: "shared custody"
  returned forty confident rows without the owning subject, where a body-aware search put
  it at two; "groundedness verification" missed the eight-technique build that owns it
  (`research-map.mjs` header, measured 2026-08-31 and 2026-09-06).
- **And the docs disagreed.** AGENTS.md and README said "read index.json"; the always-on
  access rule said "grep `use_when`"; `/consult` said "always route with the script". An
  agent handed three stories improvises a fourth.

This lane is that query layer, built once, and every agent-facing surface now tells the
same story: AGENTS.md, README, `rules/ai-registry-access.md` (always-on in every connected
project) and `skills/consult`.

## The projection and its cache

The core builds a **projection** of each bundle: one entry per golden path
(`kind: subject`), per technique (`kind: technique`) and per law (`kind: law`), each with its
repo-relative `path`, its `title`, a one-line `gist` (title plus the first sentence of the
first paragraph), its `use_when` triggers and its laws. Alongside it sits a BM25 postings list
over the fields and the document **bodies**, which is what closes the prose blind spot.
Field weights and the tokenizer are documented in the core's header.

**Combination rule.** Ranking is tiers, then signals, then a tiebreak, in that order:

1. **Exact tier.** A query term that, case- and separator-folded (`-`, `_` and whitespace are
   one), equals a row's subject slug, technique slug, `subject/technique` address,
   `domain/subject[/technique]` address or document path puts that row in the exact tier,
   which sorts above every other row; such hits carry `exact address:<term>` in `why`. Law
   rows never enter it. The tier is a precedence, not a weight: a document that merely
   mentions a slug never outranks the row that owns it.
2. **Signals, within a tier.** BM25F over title, `use_when`, gist, headings and body, plus the
   phrase, body-phrase and adjacent-pair bonuses.
3. **Tiebreak.** Technique, then subject, then law, then path, then slug, so the order is total.

A natural-language query equals no address and ranks by signals alone. Do not patch one query
with a further additive bonus: a fix that cannot be stated as a change to this rule is a fit.

- **Generated and local.** Markdown and frontmatter stay the source of truth. The cache is
  `.cache/registry-route/<domain>.json`, gitignored: a committed projection would add the
  per-commit churn the generated indexes already carry.
- **Fingerprinted, never trusted stale.** Each bundle's cache carries a sha256 over the
  sorted (path, size, mtime) of its `.md` files and `index.json`. A moved fingerprint
  rebuilds that bundle only; a dirty working tree invalidates correctly. An unwritable cache
  degrades to in-memory with a note on stderr; it never fails a query.
- **Budgeted.** A query stops adding hits at `top` (default 8) or `budget_tokens` (default
  1500, estimated as chars/4 of the serialized hits, the same estimator `ledger-read.mjs`
  uses), whichever binds first, and says `truncated` when hits were left. An empty result
  carries `empty_reason`; an honest empty is an answer, and a reason to rephrase once.

- **A cut read says what is left.** `registry_read` and `--read` stop at `max_tokens` on a
  line boundary. The closing marker, inside the cap, gives the remaining tokens and the
  `unread:` sections, nearest first, as many as fit 400 characters; pass one as `section`.
  A cut inside one section says to raise `max_tokens`. A heading used twice in a document
  reaches only its first section.

Wire shapes (`Entry`, `Hit`, `Result`, `Doc`) are declared in the core's header. Every field
is always present.

## CLI

```sh
node <registry>/scripts/registry-query.mjs "deciding whether a green audit means accessible"
node <registry>/scripts/registry-query.mjs --terms "rate limiting, retry budget" --domain software-engineering --top 5
node <registry>/scripts/registry-query.mjs "<terms>" --json          # the Result object
node <registry>/scripts/registry-query.mjs --read <path> [--section "<heading>"] [--max-tokens 2000]
node <registry>/scripts/registry-query.mjs --subject <slug> [--domain <bundle>]
```

Default output is two lines per hit:

```
1. technique <domain>/<subject>/<technique> - <gist>
   <path> | when: <use_when; ...>
```

## MCP server

[`scripts/registry-mcp.mjs`](../scripts/registry-mcp.mjs) serves the same core over MCP
stdio (newline-delimited JSON-RPC 2.0; stdout carries protocol only, logs go to stderr). It
negotiates protocol versions `2025-11-25`, `2025-06-18`, `2025-03-26` and `2024-11-05`,
answering any other request with the newest. The projection loads lazily on the first tool
call, stays in memory, and is re-checked against the fingerprints at most once a minute, so
a long-lived session sees techniques landed after it started.

| Tool | Params | Answers | Size |
| --- | --- | --- | --- |
| `registry_query` | `terms` (string or string[]), `domain?`, `top?`, `budget_tokens?` | ranked hits: kind, domain/subject/technique, path, gist, `use_when`, why it matched. Text plus `structuredContent` (a `Result`, declared by `outputSchema`) | ~1.5K tokens default |
| `registry_read` | `path`, `section?`, `max_tokens?` | one published document, or one `## ` section of it; a first line lists its sections, and a cut reply ends with a marker naming the ones not shown to their end | ~2K tokens default |
| `registry_subject` | `subject`, `domain?` | a subject's golden path entry plus every technique's gist and triggers | a few hundred to ~2K |
| `registry_ledger` | `command`, `file`, and ledger-read's options in snake_case (`where`, `since`, `last`, `fields`, `table`, `match`, `after_table`, `last_paragraphs`, `max_tokens`, `cursor`, `json`) | bounded, paged reads over the shared markdown ledgers | ~2K tokens default |

`registry_ledger` calls `ledger-read.mjs`'s exported `runQuery` in-process: that function
is the CLI minus file I/O and exit, so the tool keeps the CLI's exact cursor and refusal
semantics without a node start per call. It serves repo-relative, **git-tracked** `.md`
files only - an untracked vault note (`.architect/`, `.spark/`, scratch) is private
evidence and is refused - and refuses `..`, absolute paths, links out of the checkout and
`*.local.*` files. `registry_read` refuses paths outside
the published lanes and any `*.local.*` file.

Errors: an unknown method is `-32601`; an unknown tool or arguments that fail the input
schema are `-32602`; a tool that fails while running returns a result with `isError: true`
and a text explanation, so the agent can read it and recover.

Tool names and params are wire contract. `SERVER_VERSION` in the server (reported as
`serverInfo.version`) is semver: a renamed tool or param, or a changed result shape, is a
major bump.

## Consult log

Opening a document is the act the access rule asks for, so the front door records it.
A successful `registry_read` of a knowledge document, a `registry_subject` card, and the
CLI's `--read` / `--subject` each append one line to `.ai/consults.jsonl` in the project
being worked on, which is what [`consult-check`](../scripts/consult-check.mjs) counts as
coverage. Without it a session that queried and read correctly was still recorded
`outcome:"missed"`. A search (`registry_query`, a plain CLI query) is not a consult and
never logs; neither is a failed read, an unknown subject, or a read of something that is
not a subject's document (`_laws.md`, a recipe, a doc).

```json
{"ts":"2026-11-07T10:00:00Z","bundle":"software-engineering","subjects":["table"],"techniques":["client-server-split"],"deviations":null,"from":"registry-query"}
```

Bare slugs only, never a path. There is no `outcome` field (consult-check skips only
`"missed"`). `deviations` is `null`, not the hand-written `0`: signals-collect reads a
one-subject row's count as that subject's current state, so a `0` from a read would erase
a real shortfall a skill recorded earlier.

- **Which project.** The process's working directory, not `--root` (that is the registry
  being served). The MCP server inherits the cwd of the client that launched it, so a
  server started from a project's `.mcp.json` logs to that project. The row goes to the
  main checkout (`git rev-parse --git-common-dir` minus `/.git`), so a linked worktree
  logs where the project's own ledger lives.
- **When it stays silent.** Not inside a git checkout; the checkout has no
  `.ai/manifest.yaml` (a repo that never subscribed gets no stray `.ai/`); or the opt-out
  `REGISTRY_CONSULT_LOG=0` (`false` and `off` also work) is set in the environment.
- **Safety.** Append-only, one line, never a rewrite. A failed write is swallowed and the
  read still answers.

Implementation: [`scripts/lib/consult-log.mjs`](../scripts/lib/consult-log.mjs).

## Query log and miss mining

A search is not a consult, so the consult log cannot say whether a search was answered.
The query log can. Every `registry_query` over MCP and every plain CLI query (not
`--read`, not `--subject`) appends one line to `.ai/queries.local.jsonl` in the project
being worked on:

```json
{"ts":"2026-11-09T10:00:00Z","terms":["paged list cursor offset versus keyset"],"domain":null,"top":8,"hits":["software-engineering/table/pagination","software-engineering/table"],"empty":false,"from":"registry-mcp"}
```

`hits` holds at most the first five hit addresses in rank order, as
`<domain>/<subject>[/<technique>]` slugs; a law hit names no subject and is left out. No
paths. `from` is `registry-mcp` or `registry-query` (the CLI).

- **Which project, and when it stays silent.** The same rules as the consult log: the
  caller's working directory, resolved to the main checkout; nothing outside a git
  checkout, nothing without `.ai/manifest.yaml`. One more: the file is written only when
  `git check-ignore` says the checkout ignores `.ai/queries.local.jsonl`, because query
  text carries the project's own words. The managed `.gitignore` block that
  `link-registry.mjs` writes lists that path; a checkout that does not ignore it gets no
  log and no stray untracked file.
- **Opt-out.** `REGISTRY_QUERY_LOG=0` (`false`, `off` and `no` also work) silences the query
  log; `REGISTRY_CONSULT_LOG=0` silences both logs.
- **Safety.** Append-only, one line; a failed write is swallowed and the search still
  answers. The MCP server resolves the target at most once a minute, not per call.
- **It never leaves the machine.** No script collects it into the registry, and it is
  ignored in the project. It is read only by the operator-side report below.

[`scripts/query-misses.mjs`](../scripts/query-misses.mjs) joins a project's query log with
its `.ai/consults.jsonl` by time and classifies each search by what came next within the
window: `hit@k` (the next read was a subject in its hits, at rank k), `miss` (the next read
was a subject it did not return; that read is the label), `requery` (another search came
first), `abandoned` (nothing). It prints the counts and each labelled miss as a
routing-bench candidate row. It writes nothing and exits 2 when either log is absent.

```sh
node scripts/query-misses.mjs --project-root <project checkout> [--window-min 10] [--json]
```

**Growing the bench.** A labelled miss, or a candidate from
[`scripts/experiments/mine-routing-queries.mjs`](../scripts/experiments/mine-routing-queries.mjs)
over local transcripts (`--screen <fixture>` applies the protocol and prints how many
candidates survive each rule), becomes a fixture row only under this protocol:

- The label is the document the session went on to read, never a router's pick.
- Query text is scrubbed of project names, paths and private details; a query that cannot
  be made public-safe without changing its meaning is dropped.
- No near-duplicate of an existing row; at most three rows per owning subject.
- Every new row carries `"split": "dev"` or `"split": "heldout"` from `splitFor(id)` in
  `routing-bench.mjs` (a stable hash). The original 38 rows carry none and count as heldout.

`routing-bench.mjs --split dev|heldout|all` picks the rows scored (default `heldout`); when
a selection mixes the original rows with grown ones the report adds a per-cohort line, and
the floor test stays pinned to the original 38 by id. Tune against `dev`; report `heldout`.

## Install

The server's root is the checkout it lives in; `--root <dir>` or `AI_REGISTRY_DIR`
overrides it. It exits 2 at start if that root has no `knowledge/` lane.

User scope, once per machine (every project sees the tools):

```sh
claude mcp add --scope user ai-registry -- node <absolute path to registry>/scripts/registry-mcp.mjs
```

Project scope, committed in the consuming project's `.mcp.json` so every contributor gets
it (Claude Code expands `${VAR:-default}`, so the sibling-checkout default needs no machine
path; each contributor approves a project-scope server once):

```json
{
  "mcpServers": {
    "ai-registry": {
      "type": "stdio",
      "command": "node",
      "args": ["${AI_REGISTRY_DIR:-../ai-registry}/scripts/registry-mcp.mjs"]
    }
  }
}
```

Without the server, the CLI is the same front door, and the access rule names both.

**Leave `registry_query` deferred.** Claude Code loads a server tool's schema on demand, and
`alwaysLoad` would exempt it. Replayed over seven weeks of local transcripts (2026-12-08), 27
of the 1,588 that could see the tool looked it up, and loading its 380 tokens everywhere would
have cost about 12 times what the lookups did. Reopen this if the use rate passes roughly one
session in five, or if a paired run shows that agents consult more, and decide better, with the
tool loaded: deferral may itself be what keeps the rate low.

## Verify

```sh
claude mcp list                                        # ai-registry: ... Connected
node --test scripts/tests/registry-mcp.test.mjs        # protocol, tools, round-trip, real-core smoke
node scripts/routing-bench.mjs --arms research-map,research-map-prose,registry-query,registry-query-top3
```

The bench ([`scripts/routing-bench.mjs`](../scripts/routing-bench.mjs)) runs a fixed set of
real routing queries mined from transcripts (fixture under `scripts/fixtures/routing-bench/`)
and reports recall@1/@5 on the owning subject, technique@5, tokens returned, and a
decision-cost model (tokens returned plus the documents an agent must open to reach the
right technique). **A change to ranking, fields or budgets lands only if it beats the
current arm on that fixture.** Never tune against the fixture itself; that turns the
measurement into a fit. `scripts/tests/routing-bench.test.mjs` holds a held-out floor on the
registry-query arm (r@1 and r@5, one query below the 2026-11-07 measurement: 25/38 and 31/38),
measured on the original 38 rows by id; the rows grown since are reported beside it (see
"Query log and miss mining").

A one-shot smoke without a client:

```sh
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18"}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"registry_query","arguments":{"terms":"deciding whether a green audit means accessible"}}}' \
  | node scripts/registry-mcp.mjs
```

## What stays where it was

`research-map.mjs` stays for placement (the HOME of a new subject), which `/intake` and
`/harvest` still call it for; `/research` does not. `consult-check`'s fallback for paths
in no mapped context no longer spawns it: it calls the query core in-process (scoped to
the project's declared bundles, one query per path token, each token's best subject first). `index.json` remains the generated
address book that scripts, `/conform` and the generators read. What changed is the agent's
first move: a query, not a read.
