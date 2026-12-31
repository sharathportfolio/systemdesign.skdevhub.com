# Non-functional requirements

Distributed Logging System

## Design

The PDF targets 300k logs/s, 5 TB/day, 200 search QPS and 99.9% availability. Define p95 ingest ≤25 ms and search ≤100 ms as illustrative objectives.

## Flow

```text
Agents > Durable buffer > Storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 3.
