# Rate limiting

Notification System

## Design

Apply category-aware frequency rules with atomic counters.

## Flow

```text
Notification > Per-user quota > Allow + Suppress
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 20-21.
