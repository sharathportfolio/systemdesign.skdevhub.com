# Data modeling

Instagram Newsfeed

## Design

Index author and creation time, conversation or post interactions, and both directions of follow edges.

## Flow

```text
User > Follow edges; Post > Comments + Likes + Media
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 29-31.
