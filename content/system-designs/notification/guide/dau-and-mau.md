# DAU and MAU

Notification System

## Design

Source assumes 50M daily and 400M monthly active users.

## Flow

```text
400M MAU > 50M DAU; Client apps > Notification requests
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 6.
