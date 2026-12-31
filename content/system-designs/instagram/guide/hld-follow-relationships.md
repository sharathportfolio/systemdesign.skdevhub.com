# HLD follow relationships

Instagram Newsfeed

## Design

Maintain follower and following access paths and process relationship changes.

## Flow

```text
Gateway > Follow service > Relationship store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 14-15.
