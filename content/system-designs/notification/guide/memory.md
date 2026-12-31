# Memory

Notification System

## Design

Size cache for distinct hot user preferences and TTL. Daily bytes alone do not determine memory.

## Flow

```text
Active preferences > Cache > Preference store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 9.
