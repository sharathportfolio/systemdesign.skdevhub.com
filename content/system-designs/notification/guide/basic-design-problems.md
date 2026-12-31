# Basic design problems

Notification System

## Design

Separate intake from delivery and bound retries to prevent cascading failures.

## Flow

```text
Slow provider > Blocking worker > Growing backlog
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 17-18.
