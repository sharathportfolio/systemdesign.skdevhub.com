# Sliding window log

Rate Limiter System Design

## Design

Store accepted timestamps for precise rolling limits at a higher memory cost.

## Flow

```text
Request > Remove expired timestamps > Count > Add if allowed
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 22-23.
