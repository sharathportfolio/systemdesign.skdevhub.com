# Storage

Instagram Newsfeed

## Design

The source assumes 20% text at 100 KB, 60% images at 0.5 MB, 20% video at 20 MB. Weighted mean is 4.32 MB and 50M posts give 216 TB/day.

## Flow

```text
Post payload > Text + Image + Video > Object storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 5.
