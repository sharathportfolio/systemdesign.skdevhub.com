# DAU and MAU

YouTube System Design

## Design

The source assumes 100M daily and 2.5B monthly active users. Model active viewers and creators separately.

## Flow

```text
2.5B MAU > 100M DAU
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 4.
