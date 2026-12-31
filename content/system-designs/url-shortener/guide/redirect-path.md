# Redirect path

URL Shortener System Design

## Design

On a cache miss load the mapping, populate the cache and return the redirect. Invalidate changed or expired mappings.

## Flow

```text
Browser > Redirect service > Cache > Mapping store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 24, 27-28.
