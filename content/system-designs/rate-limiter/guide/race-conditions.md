# Race conditions

Rate Limiter System Design

## Design

Use an atomic operation or transaction for check-and-update. Specify fail-open or fail-closed behavior by endpoint.

## Flow

```text
Concurrent requests > Atomic state update > Single decision
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 28.
