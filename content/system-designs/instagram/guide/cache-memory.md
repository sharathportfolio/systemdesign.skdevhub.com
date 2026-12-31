# Cache memory

Instagram Newsfeed

## Design

Estimate distinct hot entries and bytes. A fraction of daily storage is a rough heuristic, not measured memory.

## Flow

```text
Hot post IDs > Feed cache > Metadata cache
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 6.
