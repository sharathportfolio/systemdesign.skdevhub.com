# Why shorten URLs

URL Shortener System Design

## Design

Short links support sharing and optional analytics. Protect against malicious destinations.

## Flow

```text
Publisher > Short link > Reader
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 3-4.
