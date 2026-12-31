# Counter storage

Rate Limiter System Design

## Design

Shared counters require atomic updates and expiration. Local counters can be approximate across instances.

## Flow

```text
Gateway A + Gateway B > Atomic counter store > Decision
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 12.
