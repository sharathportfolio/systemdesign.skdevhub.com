# Log collection

Distributed Logging System

## Design

Collect locally with an agent on each host. Buffer and checkpoint offsets; bound disk use during outages.

## Flow

```text
Service > Local log > Agent > Kafka
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 5.
