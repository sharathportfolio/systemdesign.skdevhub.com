# Kafka buffering

Distributed Logging System

## Design

Partition by a suitable key, replicate brokers and monitor consumer lag. At-least-once delivery can produce duplicates.

## Flow

```text
Agents > Kafka partitions > Consumers
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 6.
