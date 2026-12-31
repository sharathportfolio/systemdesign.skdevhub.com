# Database selection

YouTube System Design

## Design

Store searchable metadata in a database and large binary assets in object storage.

## Flow

```text
Video service > Metadata DB; Media service > Object storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 25-26.
