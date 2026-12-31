# Netflix

## Extended technical design

### Scope and requirements

Serve licensed video playback with adaptive streaming and resilient catalog. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 300 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 10,000,000 active clients/work units daily, each issuing 3 playback sessions. Assume 50,000 newly retained records per day at 2,000 bytes each, 1,500,000 transferred bytes per representative operation, and 90 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 30,000,000 | 900,000,000 | 10,950,000,000 |
| New records | 50,000 | 1,500,000 | 18,250,000 |
| Logical ingestion (GB) | 0.100 | 3.000 | 36.500 |
| Representative delivery (GB) | 45,000.000 | 1,350,000.000 | 16,425,000.000 |

- Average = 30,000,000 / 86,400 = 347.22 operations/s; 3× peak = 1,041.67/s.
- Retained logical bytes = 100,000,000 × 90 = 9.000 GB. Three complete copies = 27.000 GB before index/backup overhead.
- A sample cache of 1,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.166 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 520.833 MB/s; estimate upload and replication separately. Estimate concurrent viewers × average delivered bitrate.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(1,041.67 / 1,000) = 2. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
GET /catalog; POST /playback-sessions
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Playback API"]
  N1["Playback API"] --> N2["Manifest service"]
  N2["Manifest service"] --> N3["CDN"]
  N3["CDN"] --> N4["Origin"]
```

Catalog and entitlement database, playback control API, origin object store and CDN; separate control/media paths.

### Critical read path

Check regional rights and device entitlement; issue short-lived playback token and manifest; player requests chunks.

### Critical write path

Publish validated catalog/renditions and record session start/telemetry asynchronously.

### Data model and indexes

```
Playback entitlement
session_id → title, region, rights, expiry
```

Title, entitlement, device, rendition manifest, playback session. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Check entitlement before issuing media access; adapt bitrate by player.

### Security and failure recovery

Use cached catalog during optional service outage, maintain entitlement checks, retry alternate CDN path. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Regional outages, bandwidth shifts, content rights; edge caching, entitlement checks, bitrate adaptation.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹10,806,018/month or ₹129,672,216/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Catalog and entitlement database, playback control API, origin object store and CDN; separate control/media paths. The primary design trade-off is regional outages, bandwidth shifts, content rights; edge caching, entitlement checks, bitrate adaptation. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
