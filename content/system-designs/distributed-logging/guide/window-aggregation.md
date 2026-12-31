# Window aggregation

Distributed Logging System

## Design

Tumbling windows do not overlap; hopping windows overlap on a schedule; sliding windows depend on the engine semantics. Account for late events.

## Flow

```text
Log events > Event-time windows > Aggregates > Metrics store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 8.
