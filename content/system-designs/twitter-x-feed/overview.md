# Twitter / X Feed

## Extended technical design

### Scope and requirements

Serve chronological or ranked timelines at scale. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 250 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 10,000,000 active clients/work units daily, each issuing 100 timeline impressions. Assume 20,000,000 newly retained records per day at 1,200 bytes each, 2,000 transferred bytes per representative operation, and 365 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 1,000,000,000 | 30,000,000,000 | 365,000,000,000 |
| New records | 20,000,000 | 600,000,000 | 7,300,000,000 |
| Logical ingestion (GB) | 24.000 | 720.000 | 8,760.000 |
| Representative delivery (GB) | 2,000.000 | 60,000.000 | 730,000.000 |

- Average = 1,000,000,000 / 86,400 = 11,574.07 operations/s; 3× peak = 34,722.22/s.
- Retained logical bytes = 24,000,000,000 × 365 = 8,760.000 GB. Three complete copies = 26,280.000 GB before index/backup overhead.
- A sample cache of 10,000,000 metadata keys × 128 bytes × 1.3 overhead = 1.664 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 23.148 MB/s; estimate upload and replication separately. Count post views separately from API requests and fan-out writes.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(34,722.22 / 1,000) = 35. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /posts; GET /timeline?cursor=…
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Post service"]
  N1["Post service"] --> N2["Event stream"]
  N2["Event stream"] --> N3["Fan-out workers"]
  N3["Fan-out workers"] --> N4["Timeline store"]
```

Post store and timeline store partitioned by user, Kafka workers, hybrid fan-out, Redis and CDN.

### Critical read path

Load precomputed references, merge celebrity posts with stable timestamp/post ID cursor, filter blocked/deleted items.

### Critical write path

Persist post and event, distribute references to normal followers, merge pull-only authors at read time.

### Data model and indexes

```
Timeline projection
(user_id, timestamp, post_id) → post reference
```

Post ID, author, timestamp; timeline entries keyed by user and cursor. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Hybrid fan-out and stable cursors; remove deleted and private posts.

### Security and failure recovery

Bound fan-out jobs and feed size; monitor lag and repair missing entries from authoritative post log. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Celebrity fan-out, deletion propagation, hot partitions; hybrid fan-out and bounded timelines.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹602,520/month or ₹7,230,240/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Post store and timeline store partitioned by user, Kafka workers, hybrid fan-out, Redis and CDN. The primary design trade-off is celebrity fan-out, deletion propagation, hot partitions; hybrid fan-out and bounded timelines. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
