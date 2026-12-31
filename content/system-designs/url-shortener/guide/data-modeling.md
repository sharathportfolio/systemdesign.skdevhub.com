# Data modeling

URL Shortener System Design

## Design

Store code, destination, owner and timestamps. Index the short code and define expiration cleanup.

## Flow

```text
Short code > URL mapping > Destination + Expiry
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 26.
