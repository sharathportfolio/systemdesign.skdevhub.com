# HLD fan-out on write

Instagram Newsfeed

## Design

Precompute feed references for ordinary accounts; batch fan-out and deduplicate.

## Flow

```text
Post writer > Outbox > Feed workers > Follower inboxes
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 17-18.
