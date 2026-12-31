# HLD · View bookings

**Airbnb System Design · High-Level Design**

Reference: AirBnB System Design PDF, pp. 21–22, 29.

## History query

Query by owner ID with authorization and pagination.

```text
Owner → Gateway → Booking service → Booking DB
```

## Guest view

Query bookings by guest ID using a dedicated index.

```text
Guest → Gateway → Booking service → Booking DB
```

## Engineering takeaway

Privacy and strongly consistent booking state are more important than a stale cache.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
