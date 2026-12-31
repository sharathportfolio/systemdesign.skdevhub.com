# HLD · Final search design

**Search Systems Design · High-Level Design**

Reference: Search Systems Design PDF, pp. 18–19.

## Query path

Normalize, correct if needed, query shards and merge ranked results. Hydrate authorized documents.

```text
User → Gateway → Search service → Query cache → Index shards → Result merge → User
Search service → Query correction
```

## Write path

Use asynchronous indexing with retries, versions and tombstones for deletions.

```text
Post service → Document DB → Outbox → Index workers → Search index
```

## Engineering takeaway

Monitor p95/p99, cache hit rate, indexing lag and failed shard queries.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
