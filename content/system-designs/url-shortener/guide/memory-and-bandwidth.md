# Memory and bandwidth

URL Shortener System Design

## Design

Size cache from hot mappings and measure redirect payload and destination traffic separately.

## Flow

```text
Hot codes > Cache; Redirect responses > Network
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 8.
