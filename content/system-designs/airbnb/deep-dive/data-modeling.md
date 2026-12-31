# Data modeling

**Airbnb System Design · Deep Dive**

Reference: AirBnB System Design PDF, pp. 31–32.

## Listing schema

Property ID is the primary key; index fields used for property queries.

```text
Property owner → Properties → Availability + Media
```

## Booking schema

Index guest and owner history; enforce non-overlap of blocking reservations per property.

```text
Guest + Owner → Bookings → Inventory dates
```

## Engineering takeaway

Store money in integer minor units; dates use check-in inclusive and check-out exclusive.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
