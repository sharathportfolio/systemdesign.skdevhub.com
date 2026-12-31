# Functional requirements

Rate Limiter System Design

## Design

Support configurable limits per user, client or route and return an explicit rejection when exhausted.

## Flow

```text
Request > Identity + Route > Policy > Decision
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 5-6.
