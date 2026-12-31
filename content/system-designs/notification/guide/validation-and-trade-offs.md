# Validation and trade-offs

Notification System

## Design

Test duplicate requests, provider failures, expired messages and consent changes.

## Flow

```text
Provider callback > Status service > Delivery store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), engineering extension.
