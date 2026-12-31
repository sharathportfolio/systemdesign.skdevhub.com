# Base62 encoding

URL Shortener System Design

## Design

Repeated division and remainder produce a compact representation using an agreed alphabet. Encoding is reversible and does not hide IDs.

## Flow

```text
Integer ID > Divide by 62 > Base62 string
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 21-22.
