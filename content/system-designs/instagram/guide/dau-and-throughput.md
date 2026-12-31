# DAU and throughput

Instagram Newsfeed

## Design

The source assumes 10% post once daily and 100 post views per user. Batch feed responses and distinguish views from API requests.

## Flow

```text
500M DAU > 50M creators; 500M DAU > 50B daily views
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 4.
