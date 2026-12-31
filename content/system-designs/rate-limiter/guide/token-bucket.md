# Token bucket

Rate Limiter System Design

## Design

Refill tokens at a fixed rate up to capacity. An available token admits a request and permits controlled bursts.

## Flow

```text
Request > Refill tokens > Consume token > Allow + Reject
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 14-17.
