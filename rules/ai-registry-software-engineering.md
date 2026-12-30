# Software engineering - the subjects this registry carries

`software-engineering` - 249 subjects, 2043 techniques, 1536 applications.
Slugs only; open one with `registry_subject` (or `node <registry>/scripts/registry-query.mjs --subject <slug>`), never by reading `index.json` - the access rule beside this file describes the loop.

### ui-surfaces
- **data-display** - canvas-graph, data-viz, diff-comparison, feed, file-browsing, search, table
- **feedback-and-style** - accessibility, adaptive-fidelity-tiers, async-ui-states, design-tokens, motion, status-vocabulary, toasts-notifications
- **input-and-editing** - batch-undo-commit-window, draft-editing, drag-drop, form, keyboard-shortcuts, schema-driven-ui, ui-controls, undo-history, wizard-flows
- **published-surfaces** - authoring-block-vocabulary, docs-content-model, lazy-section-addressability, long-form-reading-surface, narrative-scroll-surface, page-transforming-extension, public-claim-provenance
- **shell-and-navigation** - app-shell, chat-transcript, guided-tours, kept-alive-screen-host, media-playback, modal-stack, session-resume

### client-architecture
- client-fetch-cache, client-state, demo-data-plane, hash-pinned-translation-pipeline, i18n, ipc-contract, native-shell-integration, page-load-pipeline, realtime-events, render-mount-pipeline

### llm-agent
- **companion** - companion-identity, companion-runtime, conversation-orchestration, talking-avatar
- **evaluation-and-cost** - cost-metering, eval-harness, judgment-guardbands, model-call-outcome-integrity, probe-confirmed-model-proposals, proof-carrying-agent-actions, time-travel-replay, tracing
- **experience** - agent-host-experience, device-first-hybrid-inference, model-composed-workspace
- **orchestration** - agent-chaining, durable-agent-operations, fleet-orchestration, hitl-approval, model-routing, plan-review, proactive-nudges, remediation-handoff, session-continuation, tenant-scoped-agent-runtime
- **prompt-and-context** - agent-instruction-files, agent-memory, context-hierarchy, llm-extracted-entity-graph, prompt-assembly, prompt-safety, retrieval, structured-output, tool-result-economy
- **runtime-and-io** - agent-addressable-ui, agent-browser-control, agent-cli-transport, agent-runtime-assembly, mcp-tools, sidecar-provisioning, streaming-output, subprocess-lifecycle, terminal-multiplexing, voice-io

### backend-platform
- **data-layer** - bounded-enumeration, data-access, embedded-db, migrations, read-serving-replicas, sync-replication, transactions-over-a-replicated-log
- **data-pipeline-semantics** - deferred-operation-fusion, deterministic-prefix-caching, index-free-random-access, keyed-sample-transforms, reversible-transform-pipelines, self-describing-data-envelopes
- **inference-serving** - cross-instance-cache-lease, paged-block-cache, persistent-batch-mutation, serving-process-topology
- **language-runtime** - embedded-tracing-collector, engine-binding-surface, engine-host-contract, engine-string-representation, guest-execution-bounding, guest-language-introspection, native-guest-interop, object-shape-representation, register-bytecode-execution, standards-layered-runtime
- **model-workflow-contracts** - accumulate-then-aggregate-metrics, declarative-object-graph-configs, federated-client-contracts, generated-workflow-candidates, self-describing-model-packages, windowed-inference-over-oversized-inputs, workflow-property-contracts
- **platform-observability** - alerting, metric-surface-contract, metrics-rollups, observability-telemetry, outbound-notifications
- **process-graph-runtime** - correlated-exchange-over-broadcast, data-plane-transport-selection, declared-process-graph, edge-queue-policy, fault-signal-propagation
- **resilience** - error-handling, multi-provider-gateway-plane, optional-dependency-degradation, rate-limiting, remote-capability-probing, retry-backoff, scale-investment-timing, self-healing, stream-proxy-hop, webhook-ingestion
- **work-execution** - admission-queue, background-jobs, concurrency-guards, delivery-guarantees, execution-state-checkpointing, job-coordination, pipeline-dag, scheduling

### operations
- **control-plane-operations** - convergence-loop-and-requeue, declarative-resource-lifecycle, watch-cache-and-resync
- **governance-and-records** - audit-logging, data-retention, entity-lifecycle, settings, versioning-snapshots
- **metered-billing** - deferred-finalization, subscription-billing-periods, subscription-proration, usage-aggregation-semantics, usage-event-ingestion, usage-pricing-models
- **service-operations** - conditional-service-composition, health-checks, node-boot-and-declarative-bootstrap, perf-instrumentation, plan-entitlements, quorum-and-recovery-procedures, scoring-rubrics, triage-queues, usage-analytics

### security
- **code-provenance** - decentralized-artifact-distribution, signed-artifacts, supply-chain
- **data-and-transport** - browser-credential-boundary, p2p-networking, telemetry-pii-redaction
- **extension-trust** - extension-trust-boundary, untrusted-extension-host
- **identity-and-access** - authorization, credential-vault, device-pairing

### integration
- **acquisition-and-ingest** - contested-acquisition, document-text-extraction, import-normalization, native-document-format, web-scraping
- **embedded-surfaces** - embedded-preview, markdown-vault, sql-console
- **external-systems** - cicd-monitoring, connector-catalog, digest-bound-operator-writes, templates-scaffolding

### engineering-process
- **build-and-release** - build-economics, codegen, compile-time-code-emission, packaging, release-pipeline, test-harness, test-input-generation, vendored-patch-stack
- **codebase-stewardship** - codebase-scanning, concurrent-vcs, dead-code, dependency-declaration, docs-sync, live-defect-debugging, machine-authored-documentation, module-design, repository-landing-document
- **continuous-integration** - ci-execution-trust, deployment-contract, earned-autonomy-tiers, machine-paced-delivery, pipeline-authoring, runner-fleet, swarm-development
- **standards-and-gates** - invariant-placement, knowledge-registry, metric-gates, multi-project, quality-gates, repo-manifest-standard, trust-base

### engineering-assessment
- **maturity-and-conformance** - conformance-checking, maturity-ladders, public-verdict-badge, readiness-passports
- **measurement-method** - analytics-time-windows, claimed-improvement-remeasurement, measurement-honesty, metric-forecasting, modelled-performance-estimates, peer-benchmarking, people-analytics-ethics
- **reporting-and-remediation** - adoption-measurement, delivery-analytics, executive-reporting, remediation-roadmaps

### secret-custody-and-issuance
- dynamic-secret-lifecycle, issuance-policy-ladder, priced-authority, seal-and-key-hierarchy
