# Network & bandwidth

**Search Systems Design · Capacity Estimation**

Reference: Search Systems Design PDF, pp. 7–8.

## Ingress

20 GB/day ≈ 231 KB/s in source payload-only model.

```text
Post ingest → Document store
```

## Egress

Average egress ≈ 11.57 MB/s, before overhead and metadata.

```text
500M searches → 10 results × 200 B → 1 TB/day
```

## Engineering takeaway

Index replication and inter-shard traffic are additional.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
