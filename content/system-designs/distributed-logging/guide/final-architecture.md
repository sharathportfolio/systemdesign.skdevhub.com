# Final architecture

Distributed Logging System

## Design

Separate collection, processing, storage and query. Enforce tenant access, retention and sensitive-data redaction.

## Flow

```text
Service > Agent > Kafka > Flink > Search index > Dashboard; Flink > Metrics store > Alert evaluator
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 11.
