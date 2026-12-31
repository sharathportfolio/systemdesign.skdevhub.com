# What is a URL shortener

URL Shortener System Design

## Design

A short code maps to a destination URL stored by the service.

## Flow

```text
Long URL > Short link > Redirect
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 3.
