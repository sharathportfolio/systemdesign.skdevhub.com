# HLD upload processing

YouTube System Design

## Design

Track job state and retries. Publish playable content only after required renditions are ready.

## Flow

```text
Upload event > Workflow engine > Transcode workers > Output storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 17-19.
