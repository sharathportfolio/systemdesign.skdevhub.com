# API · Book property

**Airbnb System Design · API Design**

Reference: AirBnB System Design PDF, pp. 14–18.

## Create reservation hold

Reserve a short-lived hold and return session ID and checkout reference.

```text
Guest → POST /v1/booking-sessions → Inventory transaction
```

## Confirm

Verify provider outcome server-side, convert hold to confirmed reservation and return booking ID. Duplicate confirmations must be idempotent.

```text
Guest → Payment provider → Verified webhook → Booking service
```

## Engineering takeaway

The PDF describes payment before final booking; a hold reduces the risk of charging for unavailable inventory.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate concurrent booking

Test overlapping and disjoint date ranges, repeat the same request ID, expire a hold, and retry a payment callback. Require atomic enforcement of the no-overlap invariant.
