# API · View property

**Airbnb System Design · API Design**

Reference: AirBnB System Design PDF, pp. 13–14.

## Property details

Return listing metadata, photos, nightly price and availability snapshot.

```text
Guest → GET /v1/properties/{id} → Property service
```

## Media

Use separate media URLs and lazy loading.

```text
Guest → CDN → Object storage
```

## Engineering takeaway

Use authorization for unpublished listings and include pricing currency.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
