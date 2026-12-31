# HLD · Add property

**Airbnb System Design · High-Level Design**

Reference: AirBnB System Design PDF, pp. 18–21.

## Upload

Upload media directly to object storage using a scoped URL; verify object metadata before publication.

```text
Owner → Property service → Upload URL
Owner → Object storage → CDN
```

## Publish

Write listing and publication event atomically; consumers prepare search documents.

```text
Owner → Gateway → Property service → Property DB → Outbox
```

## Engineering takeaway

Do not store large binary images in the listing database.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
