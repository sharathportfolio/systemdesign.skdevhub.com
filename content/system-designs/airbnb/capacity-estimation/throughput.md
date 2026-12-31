# Throughput

**Airbnb System Design · Capacity Estimation**

Reference: AirBnB System Design PDF, pp. 4–5, 8.

## Writes

200K owners / 7 = 28,571 changes/day; 9.8M guests / 30 = 326,667 booking requests/day.

```text
Owners → Listing writes
Guests → Booking writes
```

## Reads

Source read assumptions: 2.94M searches and 5.88M property views/day. Estimate booking history separately.

```text
Guests → Search + Property details
```

## Engineering takeaway

Use peak factor, cache hit rate and read/write amplification to size backend resources.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
