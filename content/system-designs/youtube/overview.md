# YouTube

## Extended technical design

### Scope and requirements

Upload, transcode and stream videos with metadata and search. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 300 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 10,000,000 active clients/work units daily, each issuing 20 video starts. Assume 100,000 newly retained records per day at 100,000,000 bytes each, 1,500,000 transferred bytes per representative operation, and 365 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 200,000,000 | 6,000,000,000 | 73,000,000,000 |
| New records | 100,000 | 3,000,000 | 36,500,000 |
| Logical ingestion (GB) | 10,000.000 | 300,000.000 | 3,650,000.000 |
| Representative delivery (GB) | 300,000.000 | 9,000,000.000 | 109,500,000.000 |

- Average = 200,000,000 / 86,400 = 2,314.81 operations/s; 3× peak = 6,944.44/s.
- Retained logical bytes = 10,000,000,000,000 × 365 = 3,650,000.000 GB. Three complete copies = 10,950,000.000 GB before index/backup overhead.
- A sample cache of 1,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.166 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 3,472.222 MB/s; estimate upload and replication separately. Model original and derived media separately; egress depends on watch duration.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(6,944.44 / 1,000) = 7. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /uploads; GET /videos/{id}
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Uploader"] --> N1["Object storage"]
  N1["Object storage"] --> N2["Transcode queue"]
  N2["Transcode queue"] --> N3["Workers"]
  N3["Workers"] --> N4["CDN"]
```

Object storage for originals and renditions, transcode queue, workers, metadata database and CDN.

### Critical read path

Check visibility, return manifest and CDN references; player selects bitrate and requests chunks.

### Critical write path

Upload directly with signed URLs, validate object, queue transcode, publish only completed renditions.

### Data model and indexes

```
Video renditions
video_id → original, rendition manifest, visibility
```

Video ID, owner, rendition manifests, processing state, visibility. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Upload directly; queue transcoding; publish only ready renditions.

### Security and failure recovery

Retry failed encodes idempotently; prioritize jobs and isolate viral CDN cache misses. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Transcode backlog, viral traffic, moderation; adaptive bitrate and CDN origin protection.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹79,321,000/month or ₹951,852,000/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Object storage for originals and renditions, transcode queue, workers, metadata database and CDN. The primary design trade-off is transcode backlog, viral traffic, moderation; adaptive bitrate and CDN origin protection. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
