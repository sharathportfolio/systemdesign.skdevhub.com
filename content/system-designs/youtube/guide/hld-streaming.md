# HLD streaming

YouTube System Design

## Design

Serve cacheable segments at edge locations and adapt bitrate to network conditions.

## Flow

```text
Viewer > Playback API > Manifest; Viewer > CDN > Video segments
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 20-22.
