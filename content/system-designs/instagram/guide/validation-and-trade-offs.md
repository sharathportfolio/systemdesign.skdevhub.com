# Validation and trade-offs

Instagram Newsfeed

## Design

Compare write amplification, freshness, hot accounts and read latency. Test block and privacy changes.

## Flow

```text
New post > Fan-out on write + Fan-out on read > Feed merge
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, engineering extension.
