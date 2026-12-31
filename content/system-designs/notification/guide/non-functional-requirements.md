# Non-functional requirements

Notification System

## Design

Define delivery latency, availability, retry limits and capacity for 1,000 clients and up to 100M notifications/day.

## Flow

```text
Gateway > Durable acceptance > Delivery workers
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 5.
