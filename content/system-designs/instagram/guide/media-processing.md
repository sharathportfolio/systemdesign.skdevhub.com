# Media processing

Instagram Newsfeed

## Design

Validate file type, transcode supported variants and mark assets ready. Retry idempotently.

## Flow

```text
Upload > Object storage > Processing queue > Transcode > CDN
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 32-33.
