# Flink processing

Distributed Logging System

## Design

Checkpoint state and define watermark and late-event policies. Exactly-once guarantees depend on the complete sink integration.

## Flow

```text
Kafka > Decode > Key by service > Window > Aggregate > Sink
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 13-14.
