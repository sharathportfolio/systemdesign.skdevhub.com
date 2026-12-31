# DAU and throughput

URL Shortener System Design

## Design

Estimate create and redirect rates independently, including peak factors.

## Flow

```text
Users > Links per user > Writes; Redirect traffic > Reads
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 6.
