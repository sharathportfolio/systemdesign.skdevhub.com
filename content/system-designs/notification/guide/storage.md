# Storage

Notification System

## Design

At 30% SMS 500 B, 40% email 5 KB and 30% push 1 KB, 50M/day produces 122.5 GB/day before overhead.

## Flow

```text
Notifications > SMS + Email + Push > Payload store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 8.
