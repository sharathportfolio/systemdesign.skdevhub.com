# HLD · Search properties

**Airbnb System Design · High-Level Design**

Reference: AirBnB System Design PDF, pp. 22–25.

## Baseline scan

Direct filtering is simple but complex queries can overload transactional storage.

```text
Guest → Search service → Property DB
```

## Indexing

Asynchronously index city, price, amenities and availability to support scalable filters.

```text
Property DB → Outbox → Search ingestion → Search index
Guest → Search service → Search index
```

## Engineering takeaway

Track index lag and use versioned upserts; a search result is not a booking guarantee.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate the search path

Check exact matches, typos, empty result sets, paging and ranking stability. Track indexing lag and ensure stale or unauthorized documents do not leak.
