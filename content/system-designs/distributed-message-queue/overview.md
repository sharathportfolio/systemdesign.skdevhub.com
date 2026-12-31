# Distributed Message Queue

## Extended technical design

### Scope and requirements

Persist messages and support consumers, acknowledgements and replay. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 100 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 100 messages. Assume 100,000,000 newly retained records per day at 1,024 bytes each, 1,024 transferred bytes per representative operation, and 7 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 100,000,000 | 3,000,000,000 | 36,500,000,000 |
| New records | 100,000,000 | 3,000,000,000 | 36,500,000,000 |
| Logical ingestion (GB) | 102.400 | 3,072.000 | 37,376.000 |
| Representative delivery (GB) | 102.400 | 3,072.000 | 37,376.000 |

- Average = 100,000,000 / 86,400 = 1,157.41 operations/s; 3× peak = 3,472.22/s.
- Retained logical bytes = 102,400,000,000 × 7 = 716.800 GB. Three complete copies = 2,150.400 GB before index/backup overhead.
- A sample cache of 100,000 metadata keys × 128 bytes × 1.3 overhead = 0.017 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 1.185 MB/s; estimate upload and replication separately. Estimate bytes/sec × retention × copies, plus catch-up throughput.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(3,472.22 / 1,000) = 4. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /topics/{id}/messages; GET /topics/{id}/messages
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Producer"] --> N1["Partition leader"]
  N1["Partition leader"] --> N2["Replicated log"]
  N2["Replicated log"] --> N3["Consumer group"]
```

Partitioned append-only replicated log, elected leader and consumer checkpoint store.

### Critical read path

Consumer fetches ordered partition batch from offset; commits checkpoint after processing.

### Critical write path

Producer sends with idempotency identity; append and replicate before acknowledgment, subject to durability settings.

### Data model and indexes

```
Log partition
(topic, partition, offset) → payload
```

Topic, partition, offset, payload, consumer checkpoint; ordering per partition. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Replicate acknowledged messages; track consumer checkpoints.

### Security and failure recovery

Fence old leader, rebalance consumers and replay uncommitted offsets; enforce retention and backpressure. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Leader failures, poison messages, slow consumers; replication, backpressure and bounded retention.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹38,010/month or ₹456,115/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Partitioned append-only replicated log, elected leader and consumer checkpoint store. The primary design trade-off is leader failures, poison messages, slow consumers; replication, backpressure and bounded retention. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
