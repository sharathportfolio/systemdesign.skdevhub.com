# DAU & MAU

**Airbnb System Design · Capacity Estimation**

Reference: AirBnB System Design PDF, pp. 4.

## User segments

The source assumes 10M DAU and 100M MAU; 2% of daily users are owners.

```text
10M DAU → 200K owners + 9.8M guests
```

## Activity

Owner and guest event frequencies differ, so estimate each path separately.

```text
Owners → Listing changes
Guests → Search + Property views + Booking
```

## Engineering takeaway

DAU and MAU count unique active users, not concurrent connections.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
