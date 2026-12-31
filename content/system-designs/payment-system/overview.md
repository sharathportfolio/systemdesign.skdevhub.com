# Payment System

## Extended technical design

### Scope and requirements

Track payment intents, settlement and refunds with auditability. Define correctness at the authoritative write boundary, bounded retries and predictable overload behavior. This is a proposed educational architecture, not the internal architecture of a named commercial service. Target illustrative p99 API latency of 350 ms for the critical metadata operation; large media and external provider completion have separate SLOs. Use 99.9% as a starting availability objective, subject to product requirements.

### Capacity and time periods

Assume 1,000,000 active clients/work units daily, each issuing 2 payment intents. Assume 2,000,000 newly retained records per day at 1,500 bytes each, 1,000 transferred bytes per representative operation, and 365 days of retention. These independent inputs are synthetic; do not interpret all operations as writes or API calls.

| Metric | Daily | 30 days | 365 days |
|---|---:|---:|---:|
| Workload operations | 2,000,000 | 60,000,000 | 730,000,000 |
| New records | 2,000,000 | 60,000,000 | 730,000,000 |
| Logical ingestion (GB) | 3.000 | 90.000 | 1,095.000 |
| Representative delivery (GB) | 2.000 | 60.000 | 730.000 |

- Average = 2,000,000 / 86,400 = 23.15 operations/s; 3× peak = 69.44/s.
- Retained logical bytes = 3,000,000,000 × 365 = 1,095.000 GB. Three complete copies = 3,285.000 GB before index/backup overhead.
- A sample cache of 100,000 metadata keys × 128 bytes × 1.3 overhead = 0.017 GB per copy. This excludes full media and must be checked against actual entry memory.
- Representative egress = 0.023 MB/s; estimate upload and replication separately. Prefer consistency and auditability over accepting ambiguous duplicate payments.
- Assuming tested safe capacity of 1,000 operations/s per instance, lower-bound count = ceil(69.44 / 1,000) = 1. Add failover capacity based on zone loss and measured dependencies.

### API contracts and validation

```
POST /payment-intents; POST /refunds
```

Use a request identifier, structured errors (`400` invalid input, `403` not authorized, `404` unavailable resource, `429` quota, `503` temporary overload), idempotency for retriable mutations, and scoped authentication at service boundaries. For lists use an opaque bounded cursor. Avoid trusting client-supplied identity or unbounded payloads.

### Component architecture

```mermaid
flowchart LR
  N0["Client"] --> N1["Payment API"]
  N1["Payment API"] --> N2["Ledger"]
  N2["Ledger"] --> N3["Provider"]
  N3["Provider"] --> N4["Reconciliation"]
```

SQL transactional payment and double-entry ledger, outbox, provider adapter and reconciliation queue.

### Critical read path

Read payment state by owner and intent ID; ledger is authoritative for accounting.

### Critical write path

Create idempotent intent, reserve state, call provider with stable key, verify callback, append balanced ledger entries atomically.

### Data model and indexes

```
Ledger
entry_id → account, amount_minor, currency, payment_id
```

Payment ID, idempotency key, currency, amount in minor units, immutable ledger entries. Enforce unique logical identities at the authoritative store and choose partition keys from actual access patterns. Avoid unbounded arrays and cross-shard scans. Treat cache or projections as rebuildable unless their durability contract explicitly says otherwise.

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

A timeout is an unknown outcome, not automatically a failure. Retry only when the operation is safe or idempotent; add deadlines, exponential backoff and jitter. Append balanced entries and reconcile uncertain provider outcomes.

### Security and failure recovery

Unknown outcome stays pending; reconcile with provider before retry; alert on nonzero ledger imbalance. Keep data plane credentials scoped, encrypt traffic, redact sensitive payloads from logs, and validate resource ownership. Set a recovery point and recovery time objective; exercise restore and failover under load. Uncertain provider results, duplicate callbacks, reconciliation gaps; verify signatures and reconcile.

### Deployment and cost model

Place stateless entry and workers in separate scaling groups; route through health-checked endpoints. Use private network access for data stores, zone-aware replica placement and independent backups. Keep alarms for error rate, p99 latency, saturation and workload-specific lag. A deliberately simplified monthly INR model uses ₹3,000 per instance, ₹2 per retained logical GB-month and ₹8 per delivered GB: about ₹5,670/month or ₹68,040/year. This is not cloud pricing and excludes copies, managed services, taxes and regional charges. Use the planner for actual unit prices and scenarios.

### Technical summary

SQL transactional payment and double-entry ledger, outbox, provider adapter and reconciliation queue. The primary design trade-off is uncertain provider results, duplicate callbacks, reconciliation gaps; verify signatures and reconcile. Confirm assumptions via load tests, trace the critical path, and keep data ownership and recovery procedures explicit.
