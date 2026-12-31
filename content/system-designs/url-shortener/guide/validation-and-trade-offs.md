# Validation and trade-offs

URL Shortener System Design

## Design

Test hot links, collision retries, malicious destinations and cache failure. Avoid leaking private link data.

## Flow

```text
Load test > Redirect cache > Metrics; Abuse checks > Destination policy
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, engineering extension.
