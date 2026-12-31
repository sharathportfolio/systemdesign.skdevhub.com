# API follow and unfollow

Instagram Newsfeed

## Design

Authorize follow actions, update edges and invalidate affected feed state.

## Flow

```text
Client > Follow service > Relationship store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 12.
