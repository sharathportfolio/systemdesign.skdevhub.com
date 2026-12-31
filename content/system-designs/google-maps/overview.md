# Google Maps

## Extended technical design

### Scope and requirements

Find places and calculate routes over a road graph. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 350 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 20 map or route calls. Assume 5,000,000 newly retained records per day at 256 bytes each, 50,000 transferred bytes per representative operation, and 30 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 20,000,000 | 600,000,000 | 7,300,000,000 |
| New records | 5,000,000 | 150,000,000 | 1,825,000,000 |
| Logical ingestion (GB) | 1.280 | 38.400 | 467.200 |
| Representative delivery (GB) | 1,000.000 | 30,000.000 | 365,000.000 |

- Average = 20,000,000 / 86,400 = 231.48 operations/s; 3× peak = 694.44/s.
- Retained logical bytes = 1,280,000,000 × 30 = 38.400 GB. Three complete copies = 115.200 GB before index/backup overhead.
- A sample cache of 5,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.832 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 11.574 MB/s; estimate upload and replication separately. Model tile egress, routing CPU and traffic ingest independently.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(694.44 / 1,000) = 1. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
GET /places?q=…; GET /routes?from=…&to=…
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Map API"]
  N1["Map API"] --> N2["Routing engine"]
  N2["Routing engine"] --> N3["Road graph"]
  N3["Road graph"] --> N4["Traffic stream"]
```

Versioned road graph and tile object store/CDN, partitioned routing workers, traffic-event stream and place search.

### Critical read path

Retrieve place candidates or route from graph snapshot; use heuristic shortest path and traffic weights.

### Critical write path

Validate traffic report, aggregate events, publish versioned updates; rebuild road graph offline.

### Data model and indexes

```
Routing graph
edge_id → endpoints, distance, travel-time version
```

Road vertices and edges, travel weights, restrictions, tiles and traffic versions. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Use cached road graph snapshots and bounded traffic updates.

### Security and failure recovery

Fallback to recent graph snapshot when live traffic fails; expose freshness and cap expensive routing requests. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Stale traffic, route computation cost, tile bursts; precompute indexes and cache appropriate results.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹243,077/month or ₹2,916,922/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Versioned road graph and tile object store/CDN, partitioned routing workers, traffic-event stream and place search. The primary design trade-off is stale traffic, route computation cost, tile bursts; precompute indexes and cache appropriate results. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
