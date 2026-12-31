# Basic flow

Rate Limiter System Design

## Design

Return HTTP 429 for a rejected request and provide Retry-After when a meaningful delay is known.

## Flow

```text
Request > Identify key > Evaluate quota > Allow + Reject
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 11.
