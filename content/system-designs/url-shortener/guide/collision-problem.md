# Collision problem

URL Shortener System Design

## Design

Two destinations must not share one code. Enforce uniqueness in the authoritative store.

## Flow

```text
Generator > Duplicate code > Unique constraint > Retry
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 13-14.
