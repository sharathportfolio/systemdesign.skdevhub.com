# API · View bookings

**Airbnb System Design · API Design**

Reference: AirBnB System Design PDF, pp. 10–11.

## Owner history

Return only bookings for properties owned by the authorized owner.

```text
Owner → GET /v1/owners/{id}/bookings → Booking service
```

## Guest history

Return paginated booking IDs, dates, totals and status for the authorized guest.

```text
Guest → GET /v1/me/bookings → Booking service
```

## Engineering takeaway

Avoid returning unnecessary guest personal data; stable pagination matters.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
