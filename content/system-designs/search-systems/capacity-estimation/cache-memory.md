# Cache memory

**Search Systems Design · Capacity Estimation**

Reference: Search Systems Design PDF, pp. 7.

## Source estimate

PDF uses 5% of daily data volume for cache; useful only as a starting assumption.

```text
20 GB/day → 5% heuristic → 1 GB
```

## Hot queries

Cache repeat normalized queries with freshness, authorization context and TTL.

```text
Query → Search cache → Search service
```

## Engineering takeaway

Measure reuse and working set; do not cache private results across users.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
