# Pastebin

## Extended technical design

### Scope and requirements

Create and retrieve text snippets with expiry and visibility controls. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 100 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 3 paste reads. Assume 100,000 newly retained records per day at 10,000 bytes each, 10,000 transferred bytes per representative operation, and 30 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 3,000,000 | 90,000,000 | 1,095,000,000 |
| New records | 100,000 | 3,000,000 | 36,500,000 |
| Logical ingestion (GB) | 1.000 | 30.000 | 365.000 |
| Representative delivery (GB) | 30.000 | 900.000 | 10,950.000 |

- Average = 3,000,000 / 86,400 = 34.72 operations/s; 3× peak = 104.17/s.
- Retained logical bytes = 1,000,000,000 × 30 = 30.000 GB. Three complete copies = 90.000 GB before index/backup overhead.
- A sample cache of 300,000 metadata keys × 128 bytes × 1.3 overhead = 0.050 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 0.347 MB/s; estimate upload and replication separately. Estimate payload storage from new pastes × average bytes × retention.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(104.17 / 1,000) = 1. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /pastes; GET /pastes/{id}
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["API"]
  N1["API"] --> N2["Cache"]
  N2["Cache"] --> N3["Metadata DB"]
  N3["Metadata DB"] --> N4["Object storage"]
```

Relational metadata with unique paste IDs; object storage for large text; Redis only for authorized cacheable reads.

### Critical read path

Validate visibility and expiry; read cache or metadata/object, return text with safe content type.

### Critical write path

Validate size, generate ID, upload payload, commit metadata; sweep orphan objects.

### Data model and indexes

```
Snippet lookup
paste_id → object_key, expires_at, visibility
```

Paste ID, owner, object key, expiry, visibility. Store large payloads separately. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Enforce visibility on every read; TTL cache must not outlive access policy.

### Security and failure recovery

Expire metadata first, invalidate cached entries, purge objects asynchronously; rate-limit abusive creation. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Abuse, hot links, expiration races; enforce authorization before serving private snippets.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹10,260/month or ₹123,120/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Relational metadata with unique paste IDs; object storage for large text; Redis only for authorized cacheable reads. The primary design trade-off is abuse, hot links, expiration races; enforce authorization before serving private snippets. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
