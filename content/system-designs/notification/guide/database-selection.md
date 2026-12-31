# Database selection

Notification System

## Design

Choose storage by access patterns, consistency and retention.

## Flow

```text
User service > User store; Notification service > Delivery store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 34-35.
