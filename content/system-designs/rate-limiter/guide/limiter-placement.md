# Limiter placement

Rate Limiter System Design

## Design

Enforce edge limits early; application limits can use authenticated resource-specific context.

## Flow

```text
Client > Gateway > Rate limiter > API service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 9-10.
