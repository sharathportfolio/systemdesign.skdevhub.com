# Throughput

Notification System

## Design

50M daily requests average about 579/s. Include internal reads and delivery attempts separately.

## Flow

```text
1000 clients > 50000 notifications per client/day > 50M/day
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 6-7.
