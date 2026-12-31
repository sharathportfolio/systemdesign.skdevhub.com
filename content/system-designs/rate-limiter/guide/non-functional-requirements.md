# Non-functional requirements

Rate Limiter System Design

## Design

Keep decision latency low and define failure behavior, consistency and availability.

## Flow

```text
Gateway > Local policy + Shared state > API
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 6.
