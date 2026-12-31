# API create URL

URL Shortener System Design

## Design

Validate the destination and return a generated short code. Support idempotency if needed.

## Flow

```text
Client > POST /v1/urls > Create service > Mapping store
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 9-10.
