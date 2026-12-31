# HLD create text post

Instagram Newsfeed

## Design

Store the post and publish a durable event for downstream processing.

## Flow

```text
Client > Gateway > Post writer > Posts DB
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 16.
