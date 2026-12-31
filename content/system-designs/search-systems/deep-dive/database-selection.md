# Database selection

**Search Systems Design · Deep Dive**

Reference: Search Systems Design PDF, pp. 20–21.

## Source documents

ID lookups can suit a partitioned document/key-value store.

```text
Post ID → Document store
```

## Search index

An inverted index is more appropriate for ranked text search than a raw key-value data model alone.

```text
Search terms → Search engine → Matching IDs
```

## Engineering takeaway

Choose by access patterns, durability, cost and measured performance.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
