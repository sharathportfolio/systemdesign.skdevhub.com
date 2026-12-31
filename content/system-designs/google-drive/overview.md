# Google Drive

## Extended technical design

### Scope and requirements

Upload, synchronize, share and version files. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 300 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 20 file operations. Assume 2,000,000 newly retained records per day at 1,000,000 bytes each, 1,000,000 transferred bytes per representative operation, and 365 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 20,000,000 | 600,000,000 | 7,300,000,000 |
| New records | 2,000,000 | 60,000,000 | 730,000,000 |
| Logical ingestion (GB) | 2,000.000 | 60,000.000 | 730,000.000 |
| Representative delivery (GB) | 20,000.000 | 600,000.000 | 7,300,000.000 |

- Average = 20,000,000 / 86,400 = 231.48 operations/s; 3× peak = 694.44/s.
- Retained logical bytes = 2,000,000,000,000 × 365 = 730,000.000 GB. Three complete copies = 2,190,000.000 GB before index/backup overhead.
- A sample cache of 100,000 metadata keys × 128 bytes × 1.3 overhead = 0.017 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 231.481 MB/s; estimate upload and replication separately. Separate metadata operations from file bytes and version retention.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(694.44 / 1,000) = 1. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /uploads; GET /files/{id}; PATCH /files/{id}
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Metadata API"]
  N1["Metadata API"] --> N2["Object storage"]
  N2["Object storage"] --> N3["Change log"]
  N3["Change log"] --> N4["Sync workers"]
```

Relational metadata/version/ACL store and object storage; append-only change log for client sync.

### Critical read path

Authorize file/version access, issue time-bound download URL, return chunk manifest.

### Critical write path

Initiate upload, upload parts directly, verify checksum, conditionally commit metadata version; append change event.

### Data model and indexes

```
File versioning
(file_id, version) → object references, ACL
```

File ID, owner, ACL, version, content hash, chunk references; optimistic version checks. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Resumable upload; conditional metadata update; reconcile interrupted uploads.

### Security and failure recovery

Keep unfinished uploads with expiry; resolve conflicting updates using version preconditions and conflict copies. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Concurrent edits, interrupted uploads, permission changes; resumable uploads and conflict resolution.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹6,263,000/month or ₹75,156,000/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Relational metadata/version/ACL store and object storage; append-only change log for client sync. The primary design trade-off is concurrent edits, interrupted uploads, permission changes; resumable uploads and conflict resolution. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
