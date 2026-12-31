# Send notification API

Notification System

## Design

Authenticate the client, validate content and use an idempotency key. Return a notification ID with 202.

## Flow

```text
Client > POST /v1/notifications > Durable acceptance
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 10-11.
