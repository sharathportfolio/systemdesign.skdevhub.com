# Channel delivery

Notification System

## Design

Use channel-specific workers and external providers for delivery.

## Flow

```text
Priority router > SMS queue + Email queue + Push queue
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 22-23.
