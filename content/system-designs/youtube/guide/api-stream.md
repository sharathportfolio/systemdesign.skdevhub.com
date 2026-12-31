# API stream

YouTube System Design

## Design

Authorize access and return a manifest URL with available quality variants.

## Flow

```text
Viewer > GET /v1/videos/{id} > Playback manifest > CDN
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 12-14.
