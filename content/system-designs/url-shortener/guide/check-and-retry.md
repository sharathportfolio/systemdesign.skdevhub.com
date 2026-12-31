# Check and retry

URL Shortener System Design

## Design

A separate existence check races with concurrent writers. Rely on a unique constraint or conditional write.

## Flow

```text
Candidate code > Atomic insert > Retry on conflict
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 16.
