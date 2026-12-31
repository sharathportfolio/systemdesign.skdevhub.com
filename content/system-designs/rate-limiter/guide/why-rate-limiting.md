# Why rate limiting

Rate Limiter System Design

## Design

Bound abuse and accidental overload while preserving capacity for legitimate users.

## Flow

```text
Burst traffic > Admission control > Healthy service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 4-5.
