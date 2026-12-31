# E-commerce System

## Extended technical design

### Scope and requirements

Browse catalog, reserve inventory and place orders. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 300 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 30 catalog or order operations. Assume 300,000 newly retained records per day at 2,000 bytes each, 15,000 transferred bytes per representative operation, and 365 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 30,000,000 | 900,000,000 | 10,950,000,000 |
| New records | 300,000 | 9,000,000 | 109,500,000 |
| Logical ingestion (GB) | 0.600 | 18.000 | 219.000 |
| Representative delivery (GB) | 450.000 | 13,500.000 | 164,250.000 |

- Average = 30,000,000 / 86,400 = 347.22 operations/s; 3× peak = 1,041.67/s.
- Retained logical bytes = 600,000,000 × 365 = 219.000 GB. Three complete copies = 657.000 GB before index/backup overhead.
- A sample cache of 1,000,000 metadata keys × 128 bytes × 1.3 overhead = 0.166 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 5.208 MB/s; estimate upload and replication separately. Peak checkout writes may be far lower than catalog reads; size separately.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(1,041.67 / 1,000) = 2. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
GET /products; POST /orders
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Gateway"]
  N1["Gateway"] --> N2["Order service"]
  N2["Order service"] --> N3["Inventory service"]
  N3["Inventory service"] --> N4["Payment adapter"]
```

SQL order and inventory services, cache catalog, outbox queue for order lifecycle; search index for browse.

### Critical read path

Read search/indexed catalog, check stock at checkout instead of trusting cache.

### Critical write path

Create order intent, atomically reserve stock, request payment with idempotency key, commit or compensate reservation.

### Data model and indexes

```
Inventory reservation
(sku, warehouse) → stock, reservation_id
```

SKU stock, reservation expiry, order state, idempotency key; use a saga for cross-service transitions. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Reserve atomically; payment and release use explicit order states.

### Security and failure recovery

Reconcile uncertain provider results, release expired reservations, never decrement stock twice. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Overselling, duplicate payments, stale catalog; reserve atomically and reconcile external outcomes.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹114,438/month or ₹1,373,256/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

SQL order and inventory services, cache catalog, outbox queue for order lifecycle; search index for browse. The primary design trade-off is overselling, duplicate payments, stale catalog; reserve atomically and reconcile external outcomes. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
