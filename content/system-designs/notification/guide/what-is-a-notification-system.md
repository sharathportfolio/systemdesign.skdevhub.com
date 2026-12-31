# What is a notification system

Notification System

## Design

Accept notification requests and route eligible messages to SMS, email or push channels.

## Flow

```text
Client service > Notification API > Delivery provider > Recipient
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Notification System Design(1), pp. 3.
