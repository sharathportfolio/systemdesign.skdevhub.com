# Final create design

URL Shortener System Design

## Design

Persist the code mapping before returning it. Decide how aliases, expiration and retries work.

## Flow

```text
Client > Create service > ID allocator > Encoder > Mapping store > Client
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 23.
