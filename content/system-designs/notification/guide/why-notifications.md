# Why notifications

Notification System

## Design

Send relevant updates while respecting consent and frequency.

## Flow

```text
Order event + Security event > Notification service > Recipient
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 3-4.
