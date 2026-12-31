# Final architecture & trade-offs

**Airbnb System Design · Trade-offs & Validation**

Engineering extension: design validation and trade-offs.

## Complete topology

Separate authoritative inventory from search, listings, payment and delivery.

```text
Owner → Gateway → Property service → Property DB → Outbox → Search index
Guest → Gateway → Search service → Search index
Gateway → Booking service → Inventory DB
Booking service → Payment provider
Owner → Object storage → CDN
```

## Failure recovery

Handle duplicate webhooks, expired holds, index delay and failed notifications.

```text
Payment callback → Booking service → Inventory transaction → Outbox → Search index + Notification service
```

## Engineering takeaway

Validate overlapping dates, concurrency, recovery and cost before calling the design production-ready.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate concurrent booking

Test overlapping and disjoint date ranges, repeat the same request ID, expire a hold, and retry a payment callback. Require atomic enforcement of the no-overlap invariant.
