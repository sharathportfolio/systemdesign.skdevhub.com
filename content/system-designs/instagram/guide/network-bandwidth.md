# Network bandwidth

Instagram Newsfeed

## Design

Source payload ingress is 216 TB/day. Full-media egress assumes every view transfers the entire post, an upper-bound model.

## Flow

```text
Media upload > Object storage; Viewer > CDN > Media origin
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 7.
