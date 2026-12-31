# Throughput

YouTube System Design

## Design

Average uploads are about 4.63/s and plays about 11,574/s. Segment requests add separate load.

## Flow

```text
100M users > 1 upload per 250 users > 400K uploads/day; Viewers > 10 plays/day > 1B plays/day
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Youtube System Design, pp. 5.
