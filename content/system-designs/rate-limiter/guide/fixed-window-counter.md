# Fixed window counter

Rate Limiter System Design

## Design

Count within fixed windows. Requests near a boundary can exceed the intended rolling rate.

## Flow

```text
Request > Time window key > Atomic increment > Decision
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 20-21.
