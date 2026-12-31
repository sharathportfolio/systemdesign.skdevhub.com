# Data modeling

YouTube System Design

## Design

Model video status, duration, owner, storage keys and rendition metadata.

## Flow

```text
Video > Renditions + Processing jobs + Manifest
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 26-27.
