# Random generation

URL Shortener System Design

## Design

Use sufficiently long random codes with collision retries and a bounded retry policy.

## Flow

```text
Random generator > Base62 code > Unique insert
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 15.
