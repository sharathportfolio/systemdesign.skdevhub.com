# Throughput

**Search Systems Design · Capacity Estimation**

Reference: Search Systems Design PDF, pp. 6.

## Query volume

500M/86,400 ≈ 5,787 QPS on average; peaks require a separate multiplier.

```text
100M users → 5 searches each → 500M daily searches
```

## Amplification

A single search may contact several shards and fetch multiple documents.

```text
Search request → Shard fanout → Merged results
```

## Engineering takeaway

Use measured shard fan-out, cache efficiency and peak QPS.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
