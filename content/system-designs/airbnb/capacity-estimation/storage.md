# Storage

**Airbnb System Design · Capacity Estimation**

Reference: AirBnB System Design PDF, pp. 5–6.

## Property payload

500 KB per listing (450 KB images, 50 KB other data). Counting every create/update as new full data gives ~14.29 GB/day.

```text
Listing → Metadata DB + Object storage
```

## Booking payload

1 KB per booking gives ~326.67 MB/day; total ~14.61 GB/day under full-copy assumptions.

```text
New bookings → Booking DB → Retention
```

## Engineering takeaway

Updates may overwrite existing objects; count retention/versioning and replicas explicitly.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
