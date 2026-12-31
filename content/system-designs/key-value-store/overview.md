# Key-Value Store

## Extended technical design

### Scope and requirements

Provide get, put and delete across a partitioned replicated cluster. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 30 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 100 key operations. Assume 20,000,000 newly retained records per day at 1,024 bytes each, 1,024 transferred bytes per representative operation, and 90 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 100,000,000 | 3,000,000,000 | 36,500,000,000 |
| New records | 20,000,000 | 600,000,000 | 7,300,000,000 |
| Logical ingestion (GB) | 20.480 | 614.400 | 7,475.200 |
| Representative delivery (GB) | 102.400 | 3,072.000 | 37,376.000 |

- Average = 100,000,000 / 86,400 = 1,157.41 operations/s; 3× peak = 3,472.22/s.
- Retained logical bytes = 20,480,000,000 × 90 = 1,843.200 GB. Three complete copies = 5,529.600 GB before index/backup overhead.
- A sample cache of 10,000,000 metadata keys × 128 bytes × 1.3 overhead = 1.664 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 1.185 MB/s; estimate upload and replication separately. Measure per-shard read/write load and repair bandwidth.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(3,472.22 / 1,000) = 4. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
GET /kv/{key}; PUT /kv/{key}
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Coordinator"]
  N1["Coordinator"] --> N2["Partition router"]
  N2["Partition router"] --> N3["Replicas"]
```

Partitioned replicated log and LSM-tree or B-tree local stores; use a consensus group per shard for strong writes.

### Critical read path

Route key hash to shard; read leader or defined read quorum; return version.

### Critical write path

Leader appends versioned update, replicates to required quorum, then acknowledges; delete creates tombstone.

### Data model and indexes

```
Partition routing
key → value, version, tombstone
```

Key, value, version, tombstone; hash partition; choose quorum semantics explicitly. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Use conditional writes and replicas according to consistency requirements.

### Security and failure recovery

On leader failure elect a fenced leader; repair replicas without resurrecting expired tombstones. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Hot keys, split brain, repair, tombstone cleanup; consistency versus availability during partitions.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹40,262/month or ₹483,149/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Partitioned replicated log and LSM-tree or B-tree local stores; use a consensus group per shard for strong writes. The primary design trade-off is hot keys, split brain, repair, tombstone cleanup; consistency versus availability during partitions. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
