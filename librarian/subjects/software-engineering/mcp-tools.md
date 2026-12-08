---
domain: software-engineering
subject: mcp-tools
last_touched: 2026-12-08
touched_by: harvest
dry_streak: 0
---

# mcp-tools

Subject note. Part of [[index]]; graded against [[standard]].

## Touch log

### 2026-08-22 - `/research`, from a practitioner deep-dive

Gained `orchestration-to-tool-migration` (6 -> 7 techniques). Source:
[[2026-08-22-inside-deepwiki]].

The subject governed how a tool is shaped - schema, transport, scoping, result trust -
and not what earns a place on the surface at all. That answer is not stable: it is
derived from model capability, which moves, so pipelines accumulate scaffolding
compensating for limitations that have since lifted.

Home was the run's hardest call. `agent-chaining` owns event-wired peer-to-peer chains
and `fleet-orchestration` owns session supervision; neither is the orchestration/agency
dial. Recorded here because the next run to meet a finding of this shape will face the
same question, and the answer is that the tool surface is where the dial is visible.

### 2026-08-22 - external reconcile, [[2026-08-22-5]]

Gained `node--transport-selection` against
`modelcontextprotocol/typescript-sdk` @ `3924de9` (2.0.0-alpha line) — second
stack; the single-stack debt is cleared. Hint held and was strengthened: the
dual-era tree makes the technique's claims visible as a literal diff.

### 2026-08-24 - `/deepen`, source-driven (MCP roadmap post, 2026-08-22)

Counter-evidence pass against the golden path and both spec-facing techniques
came back **all-confirmed** — every standing claim (stateless sessions, MRTR
elicitation, sampling/logging deprecation, handle discipline, task handles)
matches the shipped 2026-07-28 spec as reported by multiple independent
secondary sources. No corrections needed; that is the result.

Two earned widenings, both from *shipped* spec rather than roadmap
speculation:

- `authentication-and-scoping` gained **client identity** (CIMD replacing
  dynamic client registration, mandatory RFC 9207 issuer validation,
  issuer-bound credentials, DPoP-bound tokens) — a real coverage gap: the
  technique governed tokens and scopes but not how a client proves who it is.
  Includes a dated (2026-08) note on the open non-interactive-agent-identity
  question and the honest interim pattern.
- `transport-selection` gained a dated **horizon section** on the declared
  HTTP-over-stdio unification: framing is the mutable layer (keep it behind
  an SDK seam), the identity/reach decision logic is durable. Added because
  it changes what a consumer building a server today should invest in, not
  because the roadmap is spec.

Declined as not-knowledge: SDK developer-experience priority (tooling churn),
and writing any roadmap item into a technique as if it were standing spec.

## Open leads

- **The seam with `prompt-assembly/context-reachability`**, landed the same run: granting
  a tool changes what context is worth injecting. Two subjects, one boundary, opposite
  sides. Worth one deliberate read before either is deepened.
- **The orchestration/agency dial is under-covered corpus-wide.** Two of three picks this
  run were about it. That is a `/deepen` target on its own rather than something to wait
  for a source to raise.

From the 2026-08 roadmap (each with a return condition — none is spec yet):

- **Tasks extension (SEP-2663) → core promotion.** Golden path already
  describes the poll-based handle correctly. Return when a spec release
  actually promotes it (quarterly cadence; check ~2026-11) — at that point
  "extension" wording in the golden path becomes stale.
- **Server-initiated events (webhooks/channels).** Would soften the standing
  claim that "polling remains the correctness path." Return when the
  Triggers & Events WG ships something normative; until then the claim is
  correct and load-bearing.
- **Agent identity via workload identity federation / token exchange.**
  The auth technique now carries the dated open-question note; return when
  a SEP lands to replace the interim pre-provisioned-token pattern.
- **Progressive discovery for 100+ tool catalogs.** The practice is already
  in the golden path and client-integration as host-side discipline; return
  when a protocol-level mechanism ships, which would move it from "host
  curation" to "wire feature."

From the reconcile (convergence rule applies):

- The transport decides what silence means: same timeout, capability signal on
  one transport, availability signal on the other — the decision table needs
  the row.
- Per-request self-description is an HTTP obligation, not universal —
  parenthood guarantees one peer whose era cannot change.
- Era/version lists as physically separate artifacts, never one list filtered
  at use.
- A probe should run on a disposable sibling, so a server that dies on an
  unrecognized request is classified, not lost.
- Documented opt-in security (deprecate the in-transport check, ship a pure
  helper, tell the consumer to mount it) — proposed by the worker as a
  possible LAW-layer theme (safe defaults vs composable defaults); needs more
  sightings before a law is even drafted.

## Cross-subject proposals

- Strong uncovered evidence for node--client-integration (auth seams, response
  cache, a shipped v1→v2 codemod) — banked for a future wave.
- createMcpHandler + listenRouter + serverEventBus → a node counterpart for
  server-composition.

## Standing debt

- **Never swept by `/librarian`.**

## Declines

None.

## Applied to the technique layer

- 2026-08-22-8: **checks on unless deliberately removed** (opt-in-guard family) applied to `transport-selection` ([[2026-08-22-8]]).
- 2026-08-22-10: `transport-selection` now cites the promoted `absent-guard-is-loud` law ([[2026-08-22-10]]).


## 2026-08-27 - /intake, from an open-tree vendor repository ([[2026-08-27-openexecutive-virtual-executive]])

Gained `egress-argument-gating` (7 -> 8 techniques). Registered bidirectionally.

**Found by the asymmetry hunt, and it is a clean instance of it.**
`authentication-and-scoping` models the inbound question in full - who is calling, what
may they reach. The outbound question gets **one bullet** inside
`untrusted-result-handling`: *constrain which tools can move data out*. That is a policy,
not a mechanism. Both files "cover" the seam and score identically to a slug map; only
opening both shows that one has a model and the other has a sentence.
`security/credential-vault/brokered-egress` is a different concern - whether the caller
may hold the secret, not who may receive the resource - and is not a duplicate.

What the gateway in the source demonstrated that one bullet cannot:

- **Two orthogonal scans, each blind where the other sees.** A value-shaped scan (every
  string value, identifier-shaped tokens must resolve to the allow-list) survives unknown
  field names, which is its whole purpose over a third-party schema. A key-shaped scan
  survives capabilities modelled as booleans or enums, which carry no identifier for the
  value scan to find. The gateway **writes its own residual hole down** - a novel key name
  carrying a non-string value - and that practice went into the technique, because a gate
  whose limits are unstated is read as total.
- **Strategy is chosen by whether the argument surface is enumerable**, and both
  strategies live in one file: a stable tool gets a *key* allow-list (an unknown key is
  where a recipient smuggles in via a raw blob or custom headers); an unstable one gets
  the value scan. Prefer the loud failure wherever the schema permits it.
- **A principal allow-list cannot express a population.** The sharpest sentence in the
  repository. A roster answers *is this person permitted*; a share-to-anyone or a
  whole-domain grant has no principal, so the check finds nothing to reject and returns
  allowed - the widest possible grant passing cleanly through a well-formed check asked
  the wrong question. Refused categorically, by a rule that runs *before* the allow-list.
- **The gate is directional.** Narrowing access stays permitted; only widening trips it.
  A gate that refuses the operation blocks the remediation as firmly as the breach.

Boundary stated in the document rather than linked: this is a host-side gate on the call,
and it does not replace the server-side entitlement check that `gate-sees-target` already
requires - the host is the only party that knows the sanctioned set, the server the only
one that can read the resource.

## Open leads

- **Tool-server process topology follows tenancy cardinality.** The source co-locates a
  tool server as a child process rather than a separate service, argued from the product
  being single-tenant - one install, one organisation, one account - so the server is
  inherently one-per-install. Adjacent to `transport-selection`. Return when a second
  source argues topology from cardinality; one instance is a habit, two is a rule.

## 2026-08-31 - reference-index run

Touched by [[2026-08-31-voltagent-agent-papers]]. One amendment to
`untrusted-result-handling`, from **Family B** (two independent sightings).

The technique's premise - tool output as attacker-influenced text delivered into the
decision-maker's working memory - selects one direction of the arbitration, and every
mechanism in the file implements only that one: fence, attribute, never re-promote,
validate shape, gate egress. All of them lower a result's weight; none raises it. The
excluded case is the honest tool returning a correct result that contradicts the model's
prior, where the prior wins by default.

The literature disagrees on which side actually wins, and **the disagreement is the
finding** rather than something to resolve by majority: the arbitration outcome varies
by model, by setup and by conflict type, so a system implementing distrust alone has not
picked a conservative tiebreaker - it has picked an unpredictable one. Below some
capability line the failure is lopsided: a small model will call a tool correctly and
then answer from its prior anyway, with nothing in the transcript recording that it did.

The golden path claims the tool boundary is a trust boundary "in both directions" and
both of its stated directions run the same way; it also calls this technique the one
least optional in the set. Enumeration hunt, paid.

Applied to `personas` as `structural-only`: the agent layer contains **no arbitration
vocabulary at all** - conflict, contradiction, disagreement, mismatch, any spelling,
zero hits. A codebase does not grow a decision it has no word for.

## 2026-08-31 — `/intake` (`semantica`)

8 techniques, unchanged — amended `transport-selection` rather than minting a
competing technique beside it. **Triage had this as a new technique and Phase 6
downgraded it**, which is the honest outcome: the file already says "the output
channel is sacred… a stray print statement into the framed channel corrupts the
conversation — the classic first bug of every hand-rolled server."

What the amendment adds is the half author discipline cannot reach. "Do not print"
is a rule a server author can keep about their own source and cannot keep about
their dependencies: the source's incident was a progress indicator **inside an
export routine**, three layers down, fixed process-wide at startup rather than by
removing a print. Two properties the corpus did not carry: the failure presents as a
**hang** expiring on a timeout (300 s on an empty graph), not as a parse error, so it
is diagnosed as a slow tool; and it is **load-dependent**, so it passes every small
test and fails on the user's real input. The mirror obligation on the library author
— attach a console display only for a real terminal — is stated too, since a library
that decorates a redirected stream is corrupting log files as well as protocols.

Phase 7.5: **unapplied, and stated rather than manufactured.** The amendment governs
the process that *is* a stdio server; every fleet project is on the host side. The
host half was checked anyway and is clean — 6 spawn sites, stdout and stderr piped
separately at all of them, never merged, confirming `output-normalization`'s
existing rule. A simulation over invented server code was declined. Return
condition: the first managed project shipping a stdio protocol server.


## 2026-09-02 - intake `deer-flow` ([[2026-09-02-deer-flow]], run intake-deer-flow-0902)

**New technique `write-freshness-gate`** - the second host-side gate over tool
calls beside `egress-argument-gating`. A write to an existing artifact is
admitted only with proof the model saw its current version: a full-content
hash stamped on the read result, compared against the file now. The four
properties that make it an agent technique rather than a restatement of
optimistic concurrency: the proof lives on the read message so context loss
is proof loss, structurally; writes never refresh it, so consecutive edits
force a re-read; check-and-write is one critical section per (writer, path)
so a same-turn parallel duplicate is refused deterministically; and the gate
fails open with a log on its own breakage and closed only on a stale mark
(the in-path split from quality-gates' unmeasurable-criteria).

**Home contested and decided.** The concept grep found no subject owning an
agent's edit tools. The general stale-writer discipline lives in
concurrency-guards (attempt-attribution) and client-state
(optimistic-write-path), and the technique says so; this subject holds the
model-facing gate because the tool boundary is the trust boundary and the
gate stands on it.

**Unapplied.** No managed project exposes its own write tool to a model; the
one tool server in the fleet publishes feature-matrix and harness tools only.
Return: a managed project that grows a write tool over shared artifacts.

Untriaged with anchors in the source note: command-substitution audit by
*position* rather than pattern (value position captures, command position
executes, an interpreter's code-string flag is an execution context anywhere,
heredoc bodies are data) - no subject owns command auditing and this is the
nearest gate shape.


## 2026-09-02 - boundary sentence from intake `deer-flow` v2 ([[2026-09-02-deer-flow-v2]], run intake-deer-flow-0902-v2)

The scope paragraph's "plugin systems that load code into the host's address
space" now says where that ground lives: `agent-runtime-assembly` owns
in-process plugin loading (operator-tier-code-loading, host-routes-win) and
the host's custody of long-running tool work (bounded-projection-of-external-work).
This subject keeps the wire half - "long-running work gets a durable handle,
not a held connection" - and stops at the host's door, as its golden path
already said. Edited under the content lock; one paragraph, no other change.

### 2026-09-03 - `/intake`, from a vendor's official MCP server monorepo

Gained three techniques (9 -> 12) and two amendments. Source: [[2026-09-03-microsoft-mcp]].

**`catalog-projection-modes`** is the one that mattered. The subject already framed
sprawl correctly - "Sprawl is a quality defect, not a cosmetic one" - but framed it
entirely as *selection quality*, a soft statistical cost, and assigned the remedy
(progressive discovery) to the host. The source is a publisher whose host does neither:
one widely deployed editor host refuses any request carrying more than 128 tools summed
across every installed server, so the catalog budget is hard, external, and shared with
servers the publisher cannot see. Over the line nothing works. It answers with four
projections of one command tree, and flipped its own default from ~128 tools to 25 as a
documented breaking change - a publisher spending a breaking change to shrink its own
catalog is the strongest available evidence that catalog size is a quality property.

The technique had to be written *against* `tool-schema-design`, which says one tool one
operation and calls an `action` argument a way of hiding operations from selection. That
rule is right, and it was reached in a world with no ceiling. The discriminator now sits
in the golden path's sprawl section: is the budget yours? Two sub-rules carry the weight -
operations may be merged only when their safety annotations are equal on every axis (or
the merged tool's consent tier is a lie), and policy must be re-checked at the *resolved*
operation, because under compression the listing no longer names what is invoked and a
listing-only filter gates nothing.

**`tool-identity-vs-tool-name`** was the thinnest of the three and was kept separate
deliberately. `tool-schema-design` addresses the two readers of a *call*; identity has
neither reader - it addresses a third party the schema document never contemplates, the
operator correlating a tool across time. Filed as a bullet there it would not be found by
anyone whose symptom is "my rename split the telemetry".

**`sanctioned-session-state`** is the case the golden path asserts away. The path is
correct that the protocol removed sessions and that a handle is not authentication; it
left no room for the deployment that genuinely must route a caller back to its state. The
source ships that capability arguing against itself in its own documentation, opt-in
twice so no transitive dependency can acquire it, and regenerates the owner identity per
process - a deliberate inversion of `identity-survives-reuse`, argued rather than hidden,
because an owner identity that survives restart is exactly what makes a stale record
indistinguishable from a live one.

Amendments: `tool-schema-design` gained the third authority (schema vs *handler use* - an
argument the handler never reads is a contract lie no schema/validator unification can
detect, and the source paid ~50 breaking-change PRs to retire them) and a carve for
conditional requiredness; `client-integration` gained the server's half of the elicitation
contract, where the real defect lives - a client returns accept even when the user picked
reject, because the choice is in the declared payload field and not the envelope.

Four leads and eleven untriaged rows with anchors are in the source note.

## 2026-09-04 - intake, `zvec-grep` (vendor repository)

Two techniques from the agent-surface half of a search tool that exposes one
engine to both a human CLI and an agent over MCP (commit `7d73ca1`).

- **`caller-differentiated-capability`.** `catalog-projection-modes` publishes
  one tree at several resolutions and requires that nothing downstream differ;
  this is the case where the difference is deliberate and downstream. The agent's
  option set is a strict subset of the human's, and the subtraction is chosen by
  an *invariant* (every path resolves inside the root) rather than by what looks
  risky - so symlink following and the output-format flags go, while matching,
  context, glob, type and regex-engine options all stay. The refusal names the
  surface, not just the option.
- **`fluent-syntax-bounded-grammar`.** Zero corpus-wide hits for the concept
  before this run. When the operation has a notation the model writes better
  than it fills in forms, take the string, **parse it yourself**, and admit only
  the fragment the operation needs - here one trailing output bound, because the
  tool's contract is exhaustive-by-default. The whitelist is a whitelist, never
  a denylist over a shell grammar.

**The amendment came from a fleet tree, not the source.** A `not-better` apply
row against a research runtime that already implements the first technique at
both its rules produced a third: its token gate enumerates **four** verdicts,
because an expired grant and an unknown token are different facts and collapsing
them would make a leaked token indistinguishable from an ordinary late call -
both of which look like a guard working correctly. `caller-differentiated-capability`
now carries "The refusals are a channel, and they must not collapse either."

**`fluent-syntax-bounded-grammar` is landed and unapplied**: no fleet project
takes a notation rather than a schema from a model. Return when one does.
## 2026-09-04 - the transport rung (from `Sylinko/Everywhere`, applied on `tracklight`)

`tool-schema-design` gained a second exit from the schema, and the shape is the one the
subject keeps producing: **an enumeration that denied too much.** The file named
conditional requiredness as "the one constraint that leaves the schema" and carved the
boundary tightly - "formats, ranges, enums and unconditional requiredness stay". A
consumer that forwards tools to an endpoint accepting a *narrower subset* than the
schema was authored in must strip exactly formats and ranges, and there the rule
resolves to the worst outcome available: enforced by nobody and invisible to the model,
strictly weaker than the prose it was steering away from. The amendment replaces
"schema over prose" with **place each constraint on the highest rung the transport
carries** - exact lowering that keeps enforcement, demotion into the description where
no equivalent exists, and silence as the outcome to make impossible rather than choose.

Two things came from the *applied* tree rather than the mined one, and they are the
better half. A generated catalog of 64 tools and 203 parameters, published with six
schema keywords and no bounds at all, demotes constraints to prose as house style and
carries **the reason with the bound** - "clamped to 4..=90, below the evidence floor a
trend cannot be presented" - which the mined source does not; it emits a bare
`Constraints: minimum=1, maxItems=10.` The reader on the prose rung reasons, so a bare
numeral wastes the rung. And the structural fact nobody built that tree to prove: its
pinned tool contract covers names, types and required sets and **not descriptions**, so
a surface that demotes as policy has routed its load-bearing constraints into the one
part of the published surface with no drift guard. Demotion trades silent
non-enforcement for silent drift, and the amendment now says so.

Applications: `rust--tool-schema-design` (the publisher side, A=1 -> B=0, shipped) and
`dotnet--tool-schema-design` (the consumer side - the allowlist, the reference-integrity
gate that must run *after* pruning because pruning is what orphans a definition, and the
alternation merge whose lost exclusivity is recorded nowhere).

Twelve untriaged design candidates from the same tree - two clusters with existing homes
in `native-shell-integration` and `terminal-multiplexing` - are in the source note with
their forces and anchors.

## 2026-09-04 - boundary record only, no change to this subject (run `intake-ghcost-2`)

`server-composition` states, under "Change is announced, not assumed", that a
list-changed notification's entire content is "re-list" and that **the notification
deliberately carries no payload** - the listing remains the single authority and the
notification is only an invalidation hint.

`agent-runtime-assembly/bounded-projection-of-external-work` now states the opposite
for its own case: a completion delivery carries the result inline. Both are correct,
and the discriminator is written on that side rather than duplicated here:

> A notification that **invalidates a mutable authority** carries no payload - it would
> be a racing copy of something that can already be stale, and the reader must re-read
> anyway. A notification that **announces a completed, immutable result its producer
> already holds** carries it - the result *is* the authority. The test is one question:
> told only that something happened, would the reader have to go somewhere else for the
> truth?

`server-composition`'s rule is the first branch and needs no edit: a tool listing is
mutable by construction, which is exactly why the notification defers to it. This note
exists so a later run recognises the shape instead of re-litigating it, and so the
apparent contradiction between the two subjects reads as a boundary rather than a
defect. A field test of the discriminator across another tree's completion path found
8 branches over 7 call sites matching it, with one refinement worth carrying if this
subject ever restates the rule: **the discriminator applies per fact, not per
notification** - one message may carry one fact and point at another.

No knowledge file in this subject was modified by this run; another session was live
in `mcp-tools` at the time.


## 2026-09-04 - the subject claimed a revision it did not document (run `intake-mcp-1`)

Source: the Model Context Protocol specification repository at `e76e9c5`, mined
because the operator routed a vendor blog post to the standard it describes.

**Six load-bearing statements reproduced the 2025-06-18 protocol while the golden
path claimed to describe 2026-07-28.** Each was verified against normative text,
the wire schema, and the diff across three published revisions in one checkout -
not from a worker's report. The error-channel rule was the worst of them: input
validation was filed as a protocol error, which the standard reversed fifteen
months before the revision this subject claims to document, and the corrected
discriminator is not "did the call happen" but **who can act on the answer** -
provable because the same failure changes channel between a user-invoked prompt
and a model-invoked tool.

**The provenance is the finding worth carrying forward.** That section was
written by the round-5 mine of a large vendor *implementation catalog*. Mining
implementations of a standard teaches you its architecture, and this subject's
architecture section is correct. It does not teach you the rules, because an
implementation shows one vendor's reading and a reading is not a citation. **A
subject forged from implementations of a published standard carries a standing
debt against the standard itself**, and nothing in the method currently creates
one - `rescan_when` attaches to the source that was mined, so a repository
re-scan re-checks the repository and never the specification behind it.

Three techniques added, all consequences of one force (statelessness removed the
container, so everything leaning on it had to be re-derived):
`suspendable-request-classes`, `sealed-continuation-state`,
`enumeration-without-a-scope`. `server-composition` gained list ordering as a
prompt-cache determinant and the sharing half of a discovery hint.

**One structural lesson about this corpus, not about the source.** The
`requestState` mechanism was already here - fully, accurately, with the HMAC
envelope and the TTL and the principal binding - inside a *dated application*
about one SDK's transport, framed as "echoed back as an ordinary argument",
which is the vocabulary of the rule it is an exception to. The gap was placement,
not coverage. **An application can carry a mechanism its subject never learned,
and nothing structural surfaces it**, because applications are read as evidence
for techniques rather than as candidates to become them.

Contention: `intake-stencil-harness` claimed this subject at its Phase 6 while
this run was at Phase 9. This run's writes were complete and are committed first;
the sibling re-enters behind them on the `techniques:` list.


## 2026-09-04 - wan2gp (intake)

Two amendments, both found by reading this subject's files for their **unqualified
sentences** before drafting anything, and both landing on the scope those sentences
suppress.

- `write-freshness-gate` said "Writes never refresh marks" and called it "the whole
  cure for drift". The reason it gives is sound for appends and substring replaces,
  whose result depends on content the writer did not supply — and does not reach a
  whole-artifact write, where the writer holds the authoritative copy and a readback
  returns its own argument. The amendment gives the mechanical discriminator and the
  two conditions that make a refresh honest (server-verified evidence in the result;
  source completeness reported separately from write success).
- `catalog-projection-modes` made a routing tool self-teaching for the *operation
  name* and stopped there, leaving the model holding a name and inventing its
  arguments — the failing first call that section exists to prevent, arriving one
  round trip later. The second rung answers the omitted `arguments` with that
  operation's schema, which is how the file's own claim that "the original rule
  stands" inside a compressed server becomes true: the constraint is served as a
  result because the listing is what the budget took away.

**The subject-level fact worth recording, which is not about either amendment.**
Both landings are `unapplied` fleet-side, and the search was done rather than
assumed: six trees, per-project `git grep`, **zero agent-facing write tools and zero
compressed catalogs**. All twelve of this subject's applications are external stacks.
That is not an accident of one run — **this fleet consumes MCP and this subject is
written for publishers**, so its apply rows can only ever be source-tree applications
until a fleet project starts publishing. A later run should read this paragraph
instead of re-searching six trees.

**Return condition on that fact** (it is a cached absence and must expire like any
lead): when a managed project publishes an agent-facing write tool over shared
artifacts, or runs a tool catalog against a host ceiling it does not control.

Two source-tree applications landed instead, both recording where the source does
**not** meet the standard: it has no freshness gate at all, and its per-action
`access` tiers — which correctly classify blast radius — never cross the wire as
behaviour annotations, so the honest annotation set the technique demands is already
computable there and simply is not published.

Board: 2 siblings live by Phase 7, neither holding these two technique files;
`check` was clear immediately before the first write.

## 2026-09-04 - lead from the `/deepen` batch ([[2026-09-04-1]])

- **The task extension as wire facts.** The protocol's task extension (2025-11,
  experimental) carries `execution.taskSupport` required/optional/forbidden, a
  receiver-overridable TTL that deletes a task *and its result* regardless of status,
  and a model-immediate-response path. `spec--enumeration-without-a-scope` mentions
  tasks; the lifecycle contract is not modelled here. The consuming side (a purged
  result read as *expired unread*) landed in agent-runtime-assembly/
  bounded-projection-of-external-work today. Return condition: an intake of the
  extension's specification text, or a fleet server that advertises taskSupport.


## 2026-09-09 - the tool surface is not the session ([[2026-09-09-resolve-native-mcp]])

A vendor moved a formerly third-party tool server into a **single-seat editing
application** and a practitioner ran it against real long-form projects. Two
landings, both saying the same thing from opposite sides.

- **Amendment to `caller-differentiated-capability`** - subtraction holds within a
  surface, not within a host. The technique holds its invariant by subtraction
  ("a capability the schema does not accept cannot be smuggled through a check
  somebody forgets to run") and closes by putting destructive operations off the
  agent catalog entirely. The source routes around an absent API function by
  **driving the screen**, and around an earlier one by composing an external
  binary with the single exposed call. The fetch (1 of 3, the only one spent)
  established the part that made it a landing: such a control surface is
  **schema-less by construction**, declarable in the same tool set as
  purpose-built tools, with application-level mitigations rather than schema
  validation - so it cannot be given a dispatch door, and subtraction has nothing
  to attach to. Absence from the catalog bounds what the model can *request*;
  only absence from the host bounds what it can *cause*.

- **New technique `ambient-selection-is-not-an-argument`** - the subject presumes
  a server in front of a *service*. In front of a single-seat application the
  natural argument is "the currently selected timeline": cross-call state the
  server cannot mint because it does not own it. The golden path's "a cart, a
  workflow, a cursor" means a pagination cursor; this one is the human's. The
  load-bearing half is what holds the invariant today - the application is
  single-threaded against its automation surface, so the operator is locked out
  for the duration, and that undeclared mutual exclusion is the only reason the
  selection cannot move mid-run. `write-freshness-gate` cannot reach it: its
  proof is a hash of content the model read, and here nothing was read.

**Obligation 3 of the new technique was corrected the same day by the apply step.**
The politicas `live-wrap.mjs` tool already resolves an ambient page reference
explicitly and refuses *conditionally* - only where the absence could change this
answer, computed as a predicate over the target the caller did name - against the
technique's original demand for an unconditional refusal. The tree was right and
the corpus was wrong; the technique now carries the sharper rule. Recorded as
`not-better` in the applied ledger, which is what that verdict is for.

Board: 4 siblings live by Phase 7, none holding this subject; `check` clear
immediately before the first write, and the `content` lock taken twice for the
two golden-path edits.

### 2026-09-17 - `/harvest backlog` wave 5, one technique + one application

`command-audit-by-position`. `fluent-syntax-bounded-grammar` handles the case where the host owns the notation and can admit a closed fragment. This is the inverse and the one that actually guards a process boundary: **a person configured a real command naming a real program, and the host must run it**, so no closed grammar exists. What goes in its place is almost always a character denylist, and it is a proxy for a parse. Five positions decide what a token means - command, code-string, code-source, value, data - and the two a denylist cannot tell apart are the ones that matter: **the same remote reference is configuration in value position and remote code execution in code-source position.** The gate measured here had it exactly backwards, because its prefix scan looked for the reference at the start of a token while the flag name comes first. Two findings worth carrying anywhere this shape appears. **A flag is not a flag**: the same two characters are a code string on one interpreter and a syntax check on another, so the sets are per program or the gate either misses executions or refuses ordinary validation commands - and a team that hits the second turns the gate off. And **the verb table is part of the model**: leave a runner's subcommand out and the audit shifts one position left, reading the real entry point as a server argument, which is a data position where remote references are deliberately allowed. That is how the positional gate failed on its own first run. The residual the measurement forced, and the reason the rule's literal form is wrong: **position is a property of a parse, and a transport that re-parses does not inherit it.** Deleting the character set re-opened every transport-created hole. So it is demoted to a fact about the executor and kept for those transports. The audit bounds how a command executes, never what the executing program then does.
## 2026-09-18 - intake, small-business plugin ([[2026-09-18-kwp-small-business]])

New technique `one-server-many-registrations`: one server reachable under two
names at once, because the host registered it again under an extension's scope.
It is the third case beside rename over time (tool-identity-vs-tool-name) and two
servers with one name (client-integration). Primary: the harness binary (2.1.276)
refuses a mock directory named for a plugin-scoped server it cannot enumerate,
because the tool names "would be granted against the real thing".

Applied to personas as an experiment: the reflect parser keys tools on the
registration segment and splits one product into two keys. It is latent on this
machine (0 plugin-scoped calls in 10,294). No fix was shipped, because the plugin
segment cannot be parsed reliably. That is the technique's first rule.

Board: 0 siblings live; `check` clear before the write.

## 2026-09-20 - intake, a typed-decision model review ([[2026-09-20-jev-system-1-agentic-loop]])

Amendment to `catalog-projection-modes`: **the second budget.** Everything the
technique had was written against a ceiling somebody else imposes - a host that
refuses the request past N tool definitions. A description-only catalog published
into a model's standing prompt has no such ceiling, which is what invites the
per-request selector the file forbids, and the file's two reasons for forbidding
it (incident reproducibility, and a per-principal listing cache) do not reach the
argument that actually decides it.

The deciding argument is a different cache. A standing catalog sits in the stable
prefix and is served at the cache's **read** multiplier every turn after the
first, so removing it saves `r x listing` and not `listing`. A listing that varies
per request is volatile at its own offset, so everything downstream is rewritten
at the **write** multiplier every turn, costing `(w - r) x downstream`. Both terms
are per-request: there is no horizon over which it repays, which makes it a
standing per-turn loss rather than a break-even. The file's rule survives in its
own lane and inverts in the new one, under one placement condition - deletion from
the prefix plus injection last is the only placement that saves anything, and what
it saves is flat in session length.

The discriminator came out of the sweep rather than out of the source: the
in-place placement wins at `r = 1` and nowhere else, i.e. only where no prefix
cache exists. Where the prefix is cached the naive arithmetic is inverted; where
it is not, it is simply correct.

Second section, `the prize is capped and the floor is not`: a listing's recall is
exact because every capability is named, and a selector's is whatever it measures,
so a per-request projection trades capability reach for prefix cost. Measured on
this registry's own catalog - 70 packages, 40,003 characters, ~10,001 tokens - the
prize is 813 base-units per turn against a floor that gives up the selector's miss
rate. Recorded `not-better` in the applied ledger, which is what that verdict is
for. Application `claude-code--catalog-projection-modes`.

Boundary stated from one side only, by the rule for contested homes:
`prompt-assembly/cache-breakpoint-allocation` owns the volatility-admission
mechanism this reasons with, and `agent-instruction-files/line-earning` owns the
face-value price model this corrects ("the line's price is its tokens times every
future session" - true, and a tenth of that once the prefix is cached). Neither
was edited; a later run reading either should recognise the shape rather than
re-litigate it.

Board: 3 siblings live at Phase 1, none holding this subject; `check` clear
immediately before the write. 0 of 3 fetches.

## 2026-09-23 - [[2026-09-23-1]]

Lead drain (run lib-0923). L114 AMEND + APPLICATION (`tool-schema-design`: how a publisher verifies its behaviour annotations, and where that check stops), L115 AMEND (`catalog-projection-modes`: group hiding is the one capability-losing projection - full surface by default, discovery never hidden, a hidden call refused by naming its group), L152 AMEND + APPLICATION (`authentication-and-scoping`: token identity is the minted id, never the label; a transitional dual-match names its own end). **L163 DECLINE here** - covered by `connector-catalog/catalog-as-data` (roles are for machines, categories for humans); a connector-catalog application from the personas measurement is a candidate.

**Impact** (stale verdicts before this landing, from the map rebuilt at the run start): personas 1.

## 2026-10-06 - [[2026-10-06-microsoft-mcp-v2]]

Upstream delta re-scan of the source this subject's projection, identity and session-state
techniques were written from (`bc2a3b4e..b7533190`, 194 commits, 33 days). **No technique
or golden-path change.** The delta moved toward four rules this subject already states,
and the evidence went into applications:

- `dotnet--catalog-projection-modes` re-pinned. The single-mode fail-open finding was
  **withdrawn as current** (closed upstream by #3466) and kept as history. Added: the
  per-loader `--tool` substring match (#3837) and namespace-filter gap (#3749), and the
  annotation-equality rule forcing #3202's destructive query tools into a new curated
  group. The equality assertion now gates CI through a test; completeness is still
  DEBUG-only.
- `dotnet--tool-identity-vs-tool-name` re-pinned. "Nothing checks uniqueness"
  **withdrawn**: #3614 added a constructed-surface, non-empty uniqueness test. Recorded:
  six malformed ids grandfathered (identity over format), a whole-area rename keeping
  30/30 ids, and #3202 keeping ids across a read-only-to-destructive change (the
  predicted lapse, against the tree's own checklist).
- `dotnet--sanctioned-session-state` re-pinned; the package had no commits. Three
  citations that were already wrong at the first pin were corrected.
- New second witness `dotnet--tool-schema-design--microsoft-mcp`: one month of a
  publisher correcting its behaviour hints (#3614, #3818, #3202, #3772, eight
  unread-parameter retirements).

Untriaged in this subject, with anchors in the source note (rows 8-11): the idempotent
axis carrying two meanings, one predicate per policy across loaders,
a wrong operation name answered with names only, and create-only with preserve-on-omit
(contested with `write-freshness-gate`).

### 2026-10-14 - intake rtk-ai/vox (run intake-vox-1014)

Catch, recorded as `applications/rust--caller-differentiated-capability--vox.md`: a speech
tool whose agent door never builds the command line's output-path option (an arbitrary
file write), with both doors resolved through one function after a stored preference
once reached only one of them. Half-violation of `tool-schema-design`: two schema
parameters no backend reads, kept and labelled "no effect yet".

### 2026-10-15 - intake coding_agent_session_search (run dle-004-1015, series DLE-004)

Gained `budgeted-partial-response` (one wall-clock budget per agent-facing call: shed named sections before the deadline, report uninspected sections as unknown, name a recovery probe that differs from the failed call, never let a budget-emptied result exit as success). Promoted from partial after the director opened the source lines and read `output-budget-signal` and `bounded-projection-of-external-work`, neither of which models a tool response that sheds and names its recovery. Applications: the source (`rust--budgeted-partial-response--cass.md`, it fixed the empty-success exit for one mode only) and personas (experiment, unmeasurable: a 64 MiB fold cap returns partial rollups silently, 4 of 4 sessions above it undercount tokens 11-66%). Also `rust--fluent-syntax-bounded-grammar--cass.md`: a tree with about two dozen argv correction layers whose own incident record supports the technique against itself.

### 2026-11-06 - intake jamiepine/voicebox delta 51f49de..8af7efe (run intake-voicebox-1106)

Gained `name-grammar-of-the-narrowest-hop`: the protocol allows dots and 128 characters, the function-calling grammars between host and model allow neither, and a validating host refuses the whole listing on one bad name; validate once over the listed catalog and never list a relayed foreign name verbatim. Primary fetched: the protocol's 2025-11-25 "Tool Names" section. Applications: `python--name-grammar-of-the-narrowest-hop.md` (a dotted namespace refused whole, renamed in one breaking release, no alias, still no check) and `rust--name-grammar-of-the-narrowest-hop--personas.md` (experiment, not-better: a bridge that validates page names against the wide grammar and is immune only because it dispatches them by argument; its declared next change would list them). Fleet scan: 13 trees, no non-conforming static tool name.

## 2026-11-10 - /harvest backlog 6-018 ([[2026-09-04-stencil-harness-playbook]], /shift filler)

Amended `catalog-projection-modes`, split verdict, blind-ab. Half 1 better: every projection,
withholding included, is schema-shaped, and the discriminator the technique lacked is the shape of
the work, not the size of the catalog. Work open-ended in composition (call count set by data not
yet read, intermediate results feeding the next call) gets a code surface beside the schema tools,
generated from the one registry, sandboxed to the bindings with a call and wall-clock budget,
policy checked at each resolved operation, one program tool per annotation class. A fixed chain
with nothing to read between calls is a missing operation; a fixed sequence the model reads and
decides between keeps its schema tools. Three probes from real tool servers in the fleet (an
open-ended composition on a 36-tool server; a bounded 13-tool protocol as the over-correction
floor; an unmeasured latency claim), 2 draws per arm, rubric and floor written first, blind judge
with planted controls; arms and judge single-family, so provisional. P1 +3.0 (10, 10 against 8, 6);
the first draft broke the P2 floor in one draw by folding a protocol the model reads between calls,
and the repaired draft (the fourth table row) held it in both draws and still scored 10 on P1 in its
one draw. Caveat: P1's first criterion rewards a program surface by construction; the unamended arm
built a closed query tool instead, which the corpus already endorses, so part of the gap is the
draft changing the call. Half 2 not-better: the latency claim was already measured and lost (backlog
c35, a schema-deferring host, generation rate within noise); the draft carries that result and
asks for an on-host measurement before anyone quotes the cost. The claim sits in the note's
Deferred section, not Untriaged. Return: the first fleet tool server that grows a program tool.

### 2026-12-08 - `/shift` cluster context-cost-claims

`price-the-lookup-before-deferring-a-tool`, from [[2026-12-08-headroom]]. The subject told hosts to load more on demand and
never priced the demand. The convergence point rests on a vendor guide that keeps the most used tools loaded, opened in
the run. The older account in `bounded-projection-of-external-work` covers only the price of a pass, so it was not the
reason for the point. Application `claude-code--...` carries the per-tool and per-server exemption settings. Return: a
paired run with this registry's query tool loaded.
