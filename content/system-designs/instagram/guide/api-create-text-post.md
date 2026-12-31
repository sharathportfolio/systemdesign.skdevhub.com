# API create text post

Instagram Newsfeed

## Design

Validate text and authenticated author. Return a post ID after durable acceptance.

## Flow

```text
Client > POST /v1/posts > Post service
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 8.
