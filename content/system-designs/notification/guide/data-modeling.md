# Data modeling

Notification System

## Design

Index by client idempotency key and notification ID. Protect destination data.

## Flow

```text
User > Preferences; Notification > Delivery attempts + Outbox
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 35.
