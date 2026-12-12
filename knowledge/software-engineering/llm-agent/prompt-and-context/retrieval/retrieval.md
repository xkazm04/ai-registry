---
layer: golden-path
type: golden-path
subject: retrieval
status: reconciled
techniques:
  - retrieval-triggering
  - query-decomposition-before-the-lanes
  - evidence-class-picks-the-track
  - chunking-and-indexing
  - embedding-lifecycle
  - hybrid-lane-fusion
  - named-period-vote
  - relationship-proximity-lane
  - structural-centrality-lane
  - second-pass-rescoring
  - ranking-budgets
  - relevance-floors
  - padded-slots-are-misses
  - retrieval-evaluation
---

# Retrieval & vector search

Retrieval is the machinery that, given a query and a corpus too large to hand
over whole, assembles the **small slice most worth the consumer's attention** —
ranked, deduplicated, and honest about its own confidence. The consumer varies:
a person scanning a results pane (the [search](../../../ui-surfaces/data-display/search/search.md) subject
owns that surface), an agent whose finite context is being packed
([recall-injection](../agent-memory/techniques/recall-injection.md) consumes
the ranked slice this subject produces), a downstream summarizer or ranker.
The engine underneath is the same, and so are its failure modes.

The boundary matters because the neighboring subjects own the ends of the
pipe: [agent-memory](../agent-memory/agent-memory.md) decides what gets
*stored* and how beliefs consolidate and decay; [search](../../../ui-surfaces/data-display/search/search.md)
owns the user-facing query grammar and presentation. Retrieval owns everything
between: how the corpus is cut and indexed, which lanes answer a query, how
their incomparable scores fuse into one order, where the honesty thresholds
sit, and how any of it is known to work.

## Before the query: whether to retrieve at all

Everything below begins at *query*, and something upstream had to decide there
should be one. Left unmodelled that decision defaults to “always”, which spends
context budget on requests that never pointed outward and injects material the
consumer will read as evidence — or it defaults to “whenever this call site
remembered to”, which is the same decision made three incompatible ways.

Retrieve when the request depends on something the model cannot be assumed to
carry: a named specific belonging to this corpus, a period past the knowledge
horizon, a precision it cannot be trusted to hold, or an explicit ask. Skip
when the request is answerable from general competence. The errors are
asymmetric — a false skip yields a confident ungrounded answer, a false
retrieve yields waste the floors already exist to absorb — so the threshold
sits off the midpoint, and a permissive first pass with a retrieve-after-the-
fact escalation usually beats an expensive classifier. **A skip is not an
empty result and neither is an outage**, which makes this stage three-valued
for the same reason the floor is.
[retrieval-triggering](./techniques/retrieval-triggering.md) owns the decision,
its reason codes, and its calibration.

## No single lane suffices

The founding fact of this subject is that the two dominant matching families
fail in *different* places, and each one's blind spot is the other's strength:

- **Lexical matching** (term and token overlap against an inverted index) is
  precise, cheap, explainable — and blind to vocabulary mismatch. The user
  says "sign-in", the document says "authentication", and the strongest
  possible answer scores zero. It also cannot see paraphrase, translation, or
  description-of-a-thing-by-its-effects.
- **Semantic matching** (embedding vectors, nearest-neighbor distance) sees
  through vocabulary to meaning — and is blind exactly where lexical is sharp:
  exact identifiers, error codes, rare proper nouns, negation, and short
  queries whose embedding is mostly noise. It is also unexplainable at the
  single-result level: "cosine distance 0.31" justifies nothing to a reader.

Because the failures are complementary, **hybrid fusion is the default
posture, not the upgrade path**. A system that ships vector-only retrieval has
chosen to fail on every query containing an identifier; a system that ships
lexical-only has chosen to fail on every query phrased in the user's words
instead of the corpus's. Additional lanes earn seats the same way: a recency
lane covers "what just happened", which both matchers systematically
under-rank; a pinned always-include tier covers items whose relevance is
constitutional rather than query-dependent. Where the corpus stores typed
relations, a fifth seat covers the item that matches *nothing* about the
query and is one edge from something that does — the objection to the top
hit, the constraint behind the decision — which no similarity matcher can
reach; it is unlike the others in being a function of results rather than of
the query, and
[relationship-proximity-lane](./techniques/relationship-proximity-lane.md)
holds the consequences, including the one that qualifies the paragraph below.
A sixth seat goes further still: where the corpus's items reference each other
by name, its own link structure ranks them with **no query and no seed at
all** — the item everything else depends on, which every query-conditioned
lane under-ranks precisely because a request names what it wants changed
rather than what that rests on. It is the only lane whose order exists before
the question does, and
[structural-centrality-lane](./techniques/structural-centrality-lane.md) owns
it, including why its graph is derived from content rather than stored as
edges and why it must not be fused as a peer of the proximity lane.
And a new lane must be a strict
*addition*: run alongside the existing lanes and unioned in, so the richer
configuration is a superset of the leaner one — never a replacement whose own
blind spot silently costs recall the old path had. The craft of combining
them — normalization, deduplication, tiering — is
[hybrid-lane-fusion](./techniques/hybrid-lane-fusion.md).

One scale-honesty check before any of this machinery is bought: **below a
certain corpus size, retrieval is the wrong tool entirely.** A few hundred
documents fit in an auto-maintained, human-readable index the consumer can
*browse* — deterministic, explainable, and free of every lifecycle cost this
subject describes. Retrieval earns its complexity when the corpus outgrows
navigation, not before; a system that reaches for embeddings at fifty
documents has bought the mixed-model failure mode for nothing.

## The embedding is a derivation with a lifecycle

A stored vector is not data; it is a **derivation** of four inputs — the
content, the model that embedded it, that model's version, and the
preprocessing applied — and it is valid only while all four are known. Two
vectors are comparable only if they came from the same model; a distance
computed across models is a number-shaped lie, and a corpus with mixed-model
vectors is *silently* broken: every query still returns k results, ordered by
noise, with no error anywhere. This is the subject's most dangerous defect
class precisely because nothing fails.

The discipline that prevents it is lifecycle management, not care: stamp model
identity on every vector at write time, guard every read against the active
model's stamp, and treat a model change as a **reindex event with a named
backfill path** — the
[derivation-names-recomputation](../../../_laws.md#derivation-names-recomputation)
law applied to geometry. The
full discipline, including dimension changes and what to do while a backfill
is in flight, is [embedding-lifecycle](./techniques/embedding-lifecycle.md).

## Budgets, not quotas

The consumer grants retrieval a bounded allocation — rows in a pane, tokens in
a context window. The wrong way to spend it is fixed per-lane quotas ("five
lexical, five vector, three recent"): quotas waste seats when a lane is dry
and starve the best lane when it is rich, and the waste is invisible because
the total always looks full. The right shape is a **shared budget allocated by
relevance across lanes**: each lane overfetches candidates, fusion produces
one honest order, and the budget is cut once, at the end, in the consumer's
own units. Guaranteed minimums exist only for tiers whose value is
non-comparable (the always-include tier), and even those spend from the same
budget. The mechanics — overfetch factors, cross-lane dedup, size-aware
cutting — are [ranking-budgets](./techniques/ranking-budgets.md).

## The floor: honest emptiness beats confident irrelevance

Nearest-neighbor retrieval has a property lexical retrieval does not: it
**always returns k results**, no matter how irrelevant, because "nearest" is
defined even in an empty neighborhood. Returning the least-bad k when nothing
is relevant is a lie with a compounding cost — the consumer (human or agent)
treats presence in the slice as evidence of relevance, and downstream
reasoning builds on noise. Every lane therefore carries a **relevance floor**:
a threshold below which the honest answer is fewer results, or none. And an
empty answer must be distinguishable from a broken lane — "nothing qualified"
and "the embedder was unavailable, so only lexical lanes ran" are different
claims the consumer needs told apart. Floors, degraded modes, and the
three-way empty are [relevance-floors](./techniques/relevance-floors.md). The
"always returns k" property has a mechanical twin: an engine asked for more
neighbours than the index holds pads the answer with a sentinel identifier, and a
positional lookup turns the filler into copies of the last passage
([padded-slots-are-misses](./techniques/padded-slots-are-misses.md)).

## Measured or imaginary

Retrieval quality cannot be assessed by looking at output. Any query returns
*something*; plausible-looking slices are the failure mode, not the exception,
and every tuning knob (chunk size, lane weights, floors, overfetch factors)
changes quality in directions intuition cannot rank. A retrieval system
without a labeled query set and ranking metrics run against the production
path **has an imaginary quality level** — the team knows how it feels, not how
it performs, and every refactor is a coin flip. The evaluation discipline —
labeled sets, metrics with predicates, leak checks between tuning and
measurement, regression gates on quality — is
[retrieval-evaluation](./techniques/retrieval-evaluation.md); the surrounding
machinery for running such gates repeatedly belongs to the eval-harness
subject.

## The pipeline: two planes

Everything above arranges into two planes that meet at the index:

**Ingest time** — source → structure-aware chunks → per-chunk identity
(content-addressed, so re-ingest is an idempotent upsert, not a duplicate) →
per-lane index writes (tokens to the inverted index, stamped vectors to the
vector index) → maintenance obligations (deletions reach every index; drift
between source and index is detectable and has a named rebuild). This plane is
[chunking-and-indexing](./techniques/chunking-and-indexing.md).

**Query time** — query → decomposition into abstraction tiers → per-lane
execution with overfetch → per-lane floors →
fusion into one order with cross-lane dedup → budget cut in consumer units →
the slice, each item carrying provenance (which source, which lanes matched,
what standing). The first arrow is the stage most pipelines omit: where the
corpus is indexed at more than one level of abstraction, the query must be
split into the keys each level answers — specifics to the index of individual
entries, themes to the index of relations and summaries — so that lane choice
is a property of the decomposed query rather than of a mode flag the caller
supplied, and
[query-decomposition-before-the-lanes](./techniques/query-decomposition-before-the-lanes.md)
owns it, including the undecomposed baseline that must remain a first-class
mode. A query can also carry a key that no index answers at all: a period ("back in
March"). It addresses when each item was said, so it is fused as a down-weighted vote over
the candidates the lanes fetched, never applied as a filter, and resolved against the
asker's clock ([named-period-vote](./techniques/named-period-vote.md)). Provenance is not decoration: it is what lets the consumer of
the slice justify, verify, or discount each item — the same discipline the
memory subject demands when it labels recalled beliefs before injection.

## The techniques

- [retrieval-triggering](./techniques/retrieval-triggering.md) — whether to consult
  the corpus at all, the four triggers, skip-versus-empty, late retrieval.
- [query-decomposition-before-the-lanes](./techniques/query-decomposition-before-the-lanes.md)
  — abstraction tiers, tier-to-lane policy instead of a caller's mode flag,
  the empty-versus-absent decomposition, caching, and the undecomposed
  baseline as a first-class mode.
- [evidence-class-picks-the-track](./techniques/evidence-class-picks-the-track.md)
  — one recording read as transcript, audio or frames: the question's evidence
  class picks the track before any read, a cheap answer to another class is
  unread, and a timeline gap is the only failure a cheap track can show.
- [chunking-and-indexing](./techniques/chunking-and-indexing.md) — boundaries by
  structure, content-hash identity, idempotent re-ingest, index maintenance
  and drift repair.
- [embedding-lifecycle](./techniques/embedding-lifecycle.md) — model stamping,
  read guards, reindex/backfill flows, dimension changes, life without an
  embedder.
- [hybrid-lane-fusion](./techniques/hybrid-lane-fusion.md) — lane roster, score
  normalization across incomparable scales, fusion strategies, tiers, dedup.
- [named-period-vote](./techniques/named-period-vote.md) — a period named in the
  question as a weighted vote over fetched candidates: why not a filter, the weight
  chosen against the cut, the depth that bounds it, the asker's clock, and why it is
  not supersedence.
- [relationship-proximity-lane](./techniques/relationship-proximity-lane.md) —
  expansion along typed relations, why it is not a peer lane, correlated
  evidence, per-relation policy, and when a stored graph earns no seat.
- [structural-centrality-lane](./techniques/structural-centrality-lane.md) —
  the corpus's own link structure as a lane, derived graphs, personalization
  over filtering, discriminative edge weights, and the curated importance
  field that has gone constant.
- [second-pass-rescoring](./techniques/second-pass-rescoring.md) — a reranker
  over the fused pool, the lanes whose evidence it cannot read, promote-only
  admission, the rescoring window as a shortlist, and what a trimmer placed
  after it inherits.
- [ranking-budgets](./techniques/ranking-budgets.md) — shared budget vs per-lane
  quotas, overfetch-then-select, size-aware cuts, diversity, and the search
  that replaces the greedy pack when admission cost is non-additive.
- [relevance-floors](./techniques/relevance-floors.md) — thresholds, honest
  empties, degraded modes, fallback lanes.
- [padded-slots-are-misses](./techniques/padded-slots-are-misses.md) — a
  fixed-width result padded with a sentinel, the positional lookup that reads it
  as the last document, and why the answer is a shorter list, never a refill.
- [retrieval-evaluation](./techniques/retrieval-evaluation.md) — labeled query
  sets, ranking metrics, leak checks, regression gates.
