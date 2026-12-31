# HLD media upload

Instagram Newsfeed

## Design

Validate uploaded media and publish processed assets only after successful processing.

## Flow

```text
Client > Upload service > Signed URL; Client > Object storage > Media processor > CDN
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 19-21.
