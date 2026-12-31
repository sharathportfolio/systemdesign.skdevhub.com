# Functional requirements

URL Shortener System Design

## Design

Create links, resolve codes and handle unknown or expired links.

## Flow

```text
User > Create link > Mapping store; Reader > Redirect service > Destination
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Tinyurl System Design, pp. 5.
