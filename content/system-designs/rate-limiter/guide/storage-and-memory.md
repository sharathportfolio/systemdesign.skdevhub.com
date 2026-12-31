# Storage and memory

Rate Limiter System Design

## Design

Memory depends on distinct active keys, per-key state, expiry and replication. Daily request count alone is insufficient.

## Flow

```text
Active keys > Counter state > Memory budget
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 8.
