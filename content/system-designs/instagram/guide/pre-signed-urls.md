# Pre-signed URLs

Instagram Newsfeed

## Design

Scope uploads to an object key, size and expiration. Verify the completed object before attaching it.

## Flow

```text
Client > Authorization > Short-lived upload URL > Object storage
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 32-33.
