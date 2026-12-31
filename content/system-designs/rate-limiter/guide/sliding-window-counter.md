# Sliding window counter

Rate Limiter System Design

## Design

Weight the previous window by its remaining overlap. This approximates a rolling count.

## Flow

```text
Previous count + Current count > Weighted estimate > Decision
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 24-27.
