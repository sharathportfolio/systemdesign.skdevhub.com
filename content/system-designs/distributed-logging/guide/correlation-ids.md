# Correlation IDs

Distributed Logging System

## Design

Propagate a trace or correlation ID through requests and include it in each log record.

## Flow

```text
Client > Gateway > Service A > Service B
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Distributed Logging System Design, pp. 4.
