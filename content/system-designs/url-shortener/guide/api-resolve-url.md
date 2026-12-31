# API resolve URL

URL Shortener System Design

## Design

Return a redirect for an active mapping and 404 or 410 for unavailable links.

## Flow

```text
Browser > GET /{code} > Redirect service > Location header
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 11.
