# Basic flow

Notification System

## Design

A synchronous design couples request latency to providers and makes retries difficult.

## Flow

```text
Client > Gateway > Notification service > Provider
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 12-16.
