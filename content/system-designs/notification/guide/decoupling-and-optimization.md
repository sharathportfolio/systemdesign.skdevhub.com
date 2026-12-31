# Decoupling and optimization

Notification System

## Design

Use bounded retries, provider throttling and idempotent callbacks.

## Flow

```text
Channel queues > Delivery workers > Provider; Failed delivery > Retry queue > Dead letter
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 29-33.
