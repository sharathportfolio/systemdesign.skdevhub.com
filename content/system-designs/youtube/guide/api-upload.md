# API upload

YouTube System Design

## Design

Authorize upload, create a video record and issue a scoped multipart upload URL.

## Flow

```text
Creator > POST /v1/videos > Upload URL; Creator > Object storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 9-11.
