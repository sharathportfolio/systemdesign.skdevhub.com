# Non-functional requirements

Instagram Newsfeed

## Design

Define feed latency, availability and bounded propagation delay. Access control must apply to private posts.

## Flow

```text
Reader > Feed service > Cache + Post store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 3.
