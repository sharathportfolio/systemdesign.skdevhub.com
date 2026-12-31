# Leaky bucket

Rate Limiter System Design

## Design

A queue drained at a steady rate smooths bursts. Define overflow and maximum waiting time.

## Flow

```text
Incoming requests > Bounded queue > Constant drain > Service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Rate Limiter System Design, pp. 18-19.
