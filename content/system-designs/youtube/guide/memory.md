# Memory

YouTube System Design

## Design

Cache hot metadata and manifests. Video segments belong in CDN and object storage; daily payload percentage is only a heuristic.

## Flow

```text
Popular video metadata > Cache > Metadata DB
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 7.
