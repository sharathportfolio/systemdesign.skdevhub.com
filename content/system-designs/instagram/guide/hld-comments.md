# HLD comments

Instagram Newsfeed

## Design

Persist comments before publishing notifications. Paginate comment threads.

## Flow

```text
Client > Comment service > Comment store > Outbox > Notification service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 24-25.
