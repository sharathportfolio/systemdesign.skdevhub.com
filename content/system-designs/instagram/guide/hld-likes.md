# HLD likes

Instagram Newsfeed

## Design

Use a unique user and post key; reconcile asynchronous counts.

## Flow

```text
Client > Like service > Unique like record > Counter update
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 26.
