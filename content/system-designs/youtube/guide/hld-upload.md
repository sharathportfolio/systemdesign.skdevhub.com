# HLD upload

YouTube System Design

## Design

Validate completion and enqueue processing after the object is available.

## Flow

```text
Creator > Upload service > Signed URL; Creator > Object storage > Upload event
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 15-17.
