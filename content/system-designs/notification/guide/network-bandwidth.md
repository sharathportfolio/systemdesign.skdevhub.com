# Network bandwidth

Notification System

## Design

122.5 GB/day is about 1.42 MB/s; a 15% suppression assumption gives about 1.21 MB/s outbound payload.

## Flow

```text
Ingress payload > Processing > Eligible delivery payload
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 9.
