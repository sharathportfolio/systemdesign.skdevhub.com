# API like and comment

Instagram Newsfeed

## Design

Use idempotent like operations and unique comment IDs.

## Flow

```text
Client > Like service + Comment service > Interaction store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 11.
