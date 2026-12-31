# Storage

URL Shortener System Design

## Design

Multiply new mappings per day by bytes per record and retention. Include indexes and replicas separately.

## Flow

```text
Mappings > Record size > Retention
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 7.
