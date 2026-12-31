# Web Crawler

## Extended technical design

### Scope and requirements

Discover, fetch and index permitted web pages at controlled rates. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 1000 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 100,000 active clients/work units daily, each issuing 100 fetch tasks. Assume 10,000,000 newly retained records per day at 200,000 bytes each, 200,000 transferred bytes per representative operation, and 30 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 10,000,000 | 300,000,000 | 3,650,000,000 |
| New records | 10,000,000 | 300,000,000 | 3,650,000,000 |
| Logical ingestion (GB) | 2,000.000 | 60,000.000 | 730,000.000 |
| Representative delivery (GB) | 2,000.000 | 60,000.000 | 730,000.000 |

- Average = 10,000,000 / 86,400 = 115.74 operations/s; 3× peak = 347.22/s.
- Retained logical bytes = 2,000,000,000,000 × 30 = 60,000.000 GB. Three complete copies = 180,000.000 GB before index/backup overhead.
- A sample cache of 1,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.166 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 23.148 MB/s; estimate upload and replication separately. Estimate fetched bytes, host concurrency and queue backlog.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(347.22 / 1,000) = 1. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /crawl-jobs; GET /jobs/{id}
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Seed URLs"] --> N1["Frontier"]
  N1["Frontier"] --> N2["Fetcher"]
  N2["Fetcher"] --> N3["Parser"]
  N3["Parser"] --> N4["Index"]
```

Durable frontier keyed by normalized URL and host, per-host schedulers, object store, search index.

### Critical read path

Inspect job status by ID; serve search queries from index, not crawler frontier.

### Critical write path

Normalize URL, enforce robots policy, enqueue per-host task, fetch with timeout, deduplicate content hash, index asynchronously.

### Data model and indexes

```
Crawl frontier
canonical_url → last_fetch, next_fetch, status
```

Canonical URL, host, crawl time, content hash, robots policy; dedupe URLs. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

### Sequence and retry semantics

```mermaid
sequenceDiagram
  participant C as Client
  participant A as Entry service
  participant S as Authoritative component
  C->>A: Request with identity
  A->>S: Validate and execute bounded operation
  S-->>A: Durable result or explicit failure
  A-->>C: Response with request ID
```

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Deduplicate before enqueue; obey host limits and robots rules.

### Security and failure recovery

Backoff failed hosts; block private-network destinations; cap depth, payload and retry budget. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Infinite URL spaces, slow hosts, duplicate content; per-host politeness and bounded queues.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹603,000/month or ₹7,236,000/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Durable frontier keyed by normalized URL and host, per-host schedulers, object store, search index. The primary design trade-off is infinite URL spaces, slow hosts, duplicate content; per-host politeness and bounded queues. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
