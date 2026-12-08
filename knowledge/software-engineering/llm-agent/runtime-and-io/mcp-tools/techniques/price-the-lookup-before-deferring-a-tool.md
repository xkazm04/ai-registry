---
layer: technique
type: technique
subject: mcp-tools
technique: price-the-lookup-before-deferring-a-tool
status: forged
laws: [limits-are-derived, count-carries-predicate]
shared_with: []
use_when: [deciding whether a tool schema stays loaded or sits behind a search step, a host defers every tool by default and one tool is used in most sessions, a publisher wants its tools exempt from deferral, a benchmark reports a saving from keeping tools loaded]
---

# Price the lookup before deferring a tool

[client-integration](./client-integration.md) gives the host progressive
discovery: show the model what the task plausibly needs and load more on demand.
[catalog-projection-modes](./catalog-projection-modes.md) prices the listing that
stays loaded. This technique prices the other branch. **Loading on demand can cost a
model pass, and a pass re-reads the whole conversation.** Whether a tool stays loaded
is therefore a comparison, made per tool, from measured use.

## The two costs

In units of the base input price, for one tool in one session:

- `k`: tokens in the tool's schema
- `w`, `r`: the cache write and read prices
- `N`: requests in the session; `t`: the request that looks the tool up
- `C`: context size at the lookup
- `p`: share of sessions that use the tool
- `a`: share of lookups that take a pass of their own

> loaded = `k × (w + r × (N − 1))`, paid in every session
> deferred = `p × (a × r × C + k × (w + r × (N − t − 1)))`, paid only where it is used
> **keep the tool loaded when the first is smaller**

For example, take a 400-token schema, 60 requests, a lookup at request 30 with 150
thousand tokens of context, `w` 1.25 and `r` 0.1. Loading costs 2,860 units a session.
A lookup in its own pass costs 16,660 where it happens. The break-even use rate is 17%,
or 31% if half the lookups ride along with other calls. Three things follow:

- **Use rate dominates.** The loaded cost falls on every session that can see the
  tool, including all those that never call it.
- **Late lookups cost more.** `C` grows, so a tool first needed deep in a long session
  is the expensive one to defer.
- **A lookup issued beside other useful calls adds no pass.** Count only the ones that
  did nothing else.

## What the evidence shows

A model vendor's guide gives the same direction as advice: keep the three to five most
frequently used tools loaded and defer the rest. It gives no price, so it cannot say
whether your fourth tool qualifies.

One project's billed comparison (2026-10, three runs an arm, medians) kept four tools
loaded and deferred the rest. It cost 10% less than the stock agent on a long task and
25% less on a short one. Read it as an upper bound. The four tools were exactly the ones
the task required, and no arm gave the stock agent the same four, so the effect is not
separated from the rest of the setup.

A replay of about 98,000 recorded agent requests gives the other side. Passes that did
nothing but look up a tool were 638, at a median context of 156 thousand tokens, and
re-reading for them was 0.37% of billed input. One tool of about 380 tokens was visible
in nearly every session and looked up in under 2% of them. Loading it everywhere would
have cost about 12 times what deferring it did.

## What the arithmetic leaves out

- **Use rate depends on the choice.** A tool the model sees only by name may be called
  less, so a low `p` measured under deferral can be the effect of deferral. If the tool
  matters for quality, test its use with it loaded.
- **Search quality.** A lookup by name loads what it asked for. Where the names were
  hidden, the same project saw two to five searches a task.
- **Output tokens and cache expiry.** Both are left out, and both add to whichever side
  has more passes.
- **A hard ceiling overrides the price.** Where the host refuses a request past a tool
  count, catalog-projection-modes decides.

## Decision rules

- Decide per tool, not per server, wherever the host allows it.
- Measure `p`, `a` and `C` from the host's own transcripts before asking for an
  exemption ([limits-are-derived](../../../../_laws.md#limits-are-derived)).
- Report a saving with the set that was loaded, how it was chosen, and the share of
  sessions that used it
  ([count-carries-predicate](../../../../_laws.md#count-carries-predicate)).
- Compare against the stock host with the same tools loaded. Without that arm the
  saving belongs to the whole setup.
- When the numbers are close, leave the tool deferred: a wrong exemption is paid in
  every session.

## When not to use it

A host that loads everything, or an agent whose few tools are its whole job, has no
lookup to price. Without a prefix cache, set `w` and `r` to 1 and the comparison still
holds.
