# Database selection

URL Shortener System Design

## Design

Choose a durable key lookup store with unique code enforcement. Cache is optional.

## Flow

```text
Create service > Durable mapping DB; Redirect service > Cache
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 25.
