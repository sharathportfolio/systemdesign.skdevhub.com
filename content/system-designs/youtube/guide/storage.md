# Storage

YouTube System Design

## Design

400K uploads at 600 MB produce 240 TB/day of originals. Ten years at constant rate gives 876 PB before variants and replicas.

## Flow

```text
Uploads > Original video > Encoded renditions > Object storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 6.
