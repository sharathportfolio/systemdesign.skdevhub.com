# DAU and throughput

Rate Limiter System Design

## Design

Estimate daily requests and divide by 86,400. Measure burst traffic and cardinality separately.

## Flow

```text
Daily users > Requests per user > Average RPS > Peak RPS
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 7.
