# HLD · View property

**Airbnb System Design · High-Level Design**

Reference: AirBnB System Design PDF, pp. 25–26.

## Details

Fetch the selected listing from cache or the authoritative DB on miss.

```text
Guest → Gateway → Property service → Metadata cache → Property DB
```

## Images

Deliver large media independently from metadata requests.

```text
Guest → CDN → Object storage
```

## Engineering takeaway

Invalidate cache after listing updates; reprice on booking.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
