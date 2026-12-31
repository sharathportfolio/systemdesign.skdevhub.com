# Non-functional requirements

URL Shortener System Design

## Design

Prioritize low redirect latency and availability. Define consistency for newly created links.

## Flow

```text
Reader > Cache > Mapping store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 5.
