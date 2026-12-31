# Rate limiter introduction

Rate Limiter System Design

## Design

Apply a policy to each request key and allow, delay or reject traffic according to the policy.

## Flow

```text
Client > Rate limiter > API server
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 3-4.
