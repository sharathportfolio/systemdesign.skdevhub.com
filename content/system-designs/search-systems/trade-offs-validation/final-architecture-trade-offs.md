# Final architecture & trade-offs

**Search Systems Design · Trade-offs & Validation**

Engineering extension: design validation and trade-offs.

## Read architecture

Keep correction optional, cache safe, and partial failure visible.

```text
Client → Gateway → Query service → Search shards → Rank merge → Client
Query service → Correction service
Query service → Query cache
```

## Index lifecycle

Replay events and reindex behind an atomic alias switch; avoid serving stale private content.

```text
Post DB → Outbox → Index workers → Search index
Post DB → Reindex job → New index
```

## Engineering takeaway

Trade off recall, precision, latency, index size and freshness. Validate with labeled queries and load testing.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
