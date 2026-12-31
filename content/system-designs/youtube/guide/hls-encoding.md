# HLS encoding

YouTube System Design

## Design

A master playlist lists variants and media playlists list segments. The player selects based on throughput and buffer.

## Flow

```text
Source video > Multiple bitrates > HLS segments + Manifest > Player
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 27-29.
