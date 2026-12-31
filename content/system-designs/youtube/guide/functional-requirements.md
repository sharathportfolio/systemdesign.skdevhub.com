# Functional requirements

YouTube System Design

## Design

Creators upload video and receive processing status. Viewers stream across supported devices.

## Flow

```text
Creator > Upload service; Viewer > Playback service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 2-3.
