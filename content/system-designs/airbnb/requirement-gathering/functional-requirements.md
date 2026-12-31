# Functional requirements

**Airbnb System Design · Requirement Gathering**

Reference: AirBnB System Design PDF, pp. 2–3.

## Owner operations

Owners publish and update listings, images, nightly prices and availability, then view reservations.

```text
Owner → Property service → Listing + Availability + Booking history
```

## Guest operations

Guests filter properties, inspect listings, reserve dates and view their own bookings.

```text
Guest → Search → Property details → Booking → History
```

## Engineering takeaway

Out of scope for this design: reviews, recommendations and payout settlement.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
