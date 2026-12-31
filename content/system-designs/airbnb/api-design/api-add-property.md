# API · Add property

**Airbnb System Design · API Design**

Reference: AirBnB System Design PDF, pp. 9–10.

## Create listing

Accept validated location, description, price, available dates, amenities and uploaded image references.

```text
Owner → POST /v1/properties → Property service → DB
```

## Upload assets

Issue short-lived authorized upload URLs; persist object IDs after validating completed uploads.

```text
Owner → Upload URL → Object storage
```

## Engineering takeaway

Use authenticated owner identity rather than trusting owner_id from the body.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
