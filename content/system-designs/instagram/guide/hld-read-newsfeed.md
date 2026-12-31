# HLD read newsfeed

Instagram Newsfeed

## Design

Merge precomputed and on-read candidates. Enforce visibility and stable pagination.

## Flow

```text
Reader > Feed service > Inbox cache > Post metadata; Feed service > Celebrity posts > Merge
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 22-23.
