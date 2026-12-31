# User preferences

Notification System

## Design

Check consent per channel and category. Treat mandatory transactional messages according to policy.

## Flow

```text
Notification > Preference service > Eligible + Suppressed
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 21-22.
