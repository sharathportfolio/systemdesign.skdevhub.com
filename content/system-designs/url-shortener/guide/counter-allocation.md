# Counter allocation

URL Shortener System Design

## Design

Lease non-overlapping ranges to workers. Coordinate allocation durably and never reuse ranges after uncertain failure.

## Flow

```text
Allocator > ID range A + ID range B > Base62 encoder > Mapping store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 17-20.
