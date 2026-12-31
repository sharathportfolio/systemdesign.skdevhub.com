# Uber

## Extended technical design

### Scope and requirements

Match riders and nearby drivers and maintain trip state. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 250 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 50 location or ride operations. Assume 40,000,000 newly retained records per day at 128 bytes each, 1,500 transferred bytes per representative operation, and 7 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 50,000,000 | 1,500,000,000 | 18,250,000,000 |
| New records | 40,000,000 | 1,200,000,000 | 14,600,000,000 |
| Logical ingestion (GB) | 5.120 | 153.600 | 1,868.800 |
| Representative delivery (GB) | 75.000 | 2,250.000 | 27,375.000 |

- Average = 50,000,000 / 86,400 = 578.70 operations/s; 3× peak = 1,736.11/s.
- Retained logical bytes = 5,120,000,000 × 7 = 35.840 GB. Three complete copies = 107.520 GB before index/backup overhead.
- A sample cache of 1,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.166 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 0.868 MB/s; estimate upload and replication separately. Separate high-frequency location writes from occasional trip creation.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(1,736.11 / 1,000) = 2. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /rides; PATCH /drivers/location
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Location ingest"]
  N1["Location ingest"] --> N2["Geo index"]
  N2["Geo index"] --> N3["Matching service"]
  N3["Matching service"] --> N4["Trip store"]
```

Geo-partitioned hot location index; strongly consistent trip state and reservation store; event stream for telemetry.

### Critical read path

Query nearby available drivers using geocells, refine distance and ETA; filter stale locations.

### Critical write path

Ingest location with timestamp/sequence; create ride intent, atomically reserve one driver, transition ride state with version checks.

### Data model and indexes

```
Ride state
ride_id → rider, driver, state, version
```

Driver location, timestamp, availability, ride ID, state, version. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Atomically reserve driver and reject stale location updates.

### Security and failure recovery

Expire stale driver availability, retry matching after timeout, fence assignments to prevent double booking. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Location staleness, double assignment, hotspots; atomic reservation and geographic partitioning.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹24,072/month or ₹288,860/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

Geo-partitioned hot location index; strongly consistent trip state and reservation store; event stream for telemetry. The primary design trade-off is location staleness, double assignment, hotspots; atomic reservation and geographic partitioning. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
