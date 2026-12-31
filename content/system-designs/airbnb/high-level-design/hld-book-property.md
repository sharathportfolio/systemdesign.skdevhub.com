# HLD · Book property

**Airbnb System Design · High-Level Design**

Reference: AirBnB System Design PDF, pp. 26–29.

## Reserve and pay

Create an atomic hold, process payment separately and complete only when verified.

```text
Guest → Booking service → Inventory DB
Guest → Payment provider → Booking service
```

## Propagate confirmation

Update the search index and notify both parties after durable confirmation.

```text
Booking DB → Outbox → Event broker → Search ingestion + Notification service
```

## Engineering takeaway

Never hold a database lock across a remote payment call; handle expiry and refund compensation.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate concurrent booking

Test overlapping and disjoint date ranges, repeat the same request ID, expire a hold, and retry a payment callback. Require atomic enforcement of the no-overlap invariant.
