# Generate short URL

URL Shortener System Design

## Design

Generate a code, atomically store its mapping and return the short URL.

## Flow

```text
Client > Create service > Code generator > Mapping store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 12.
