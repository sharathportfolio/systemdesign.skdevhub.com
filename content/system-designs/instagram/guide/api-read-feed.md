# API read feed

Instagram Newsfeed

## Design

Use cursor pagination and filter content against current visibility.

## Flow

```text
Client > GET /v1/feed > Feed reader
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 13.
