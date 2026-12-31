# API · Search properties

**Airbnb System Design · API Design**

Reference: AirBnB System Design PDF, pp. 12–13.

## Search request

Accept city, check-in/out, price range, capacity and a cursor.

```text
Guest → GET /v1/properties/search → Search service
```

## Search results

Return bounded result summaries, not every image at full resolution.

```text
Search index → Candidate properties → Guest
```

## Engineering takeaway

Search availability is a hint; booking service revalidates inventory.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
