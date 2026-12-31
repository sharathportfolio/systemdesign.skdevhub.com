# Network bandwidth

YouTube System Design

## Design

Source assumes 600 MB per play, giving 600 PB/day of egress. Actual bytes depend on watch duration and adaptive bitrate.

## Flow

```text
Upload > Object storage; Viewer > CDN > Segments
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 8.
