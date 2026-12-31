# Reorganizing services

Notification System

## Design

Decouple policy checks and delivery. Persist accepted work and track delivery attempts.

## Flow

```text
Gateway > Validation > Preferences > Priority router > Channel queues
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 24-28.
