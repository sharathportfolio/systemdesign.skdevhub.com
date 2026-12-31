# Concurrent booking updates

**Airbnb System Design · Deep Dive**

Reference: AirBnB System Design PDF, pp. 33–36.

## Race condition

Read-then-write without an atomic constraint can allow both users to reserve the same dates.

```text
Guest A + Guest B → Availability check → Conflicting writes
```

## Atomic winner

Use row-level locks or conditional version updates with a non-overlap invariant. A failed contender receives 409.

```text
Guest A + Guest B → Inventory transaction → Confirmed + Conflict
```

## Engineering takeaway

Optimistic locking is not just a second read; the commit must atomically enforce the invariant.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate concurrent booking

Test overlapping and disjoint date ranges, repeat the same request ID, expire a hold, and retry a payment callback. Require atomic enforcement of the no-overlap invariant.
