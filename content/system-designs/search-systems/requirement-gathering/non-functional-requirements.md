# Non-functional requirements

**Search Systems Design · Requirement Gathering**

Reference: Search Systems Design PDF, pp. 5.

## Fast reads

Support high query volume with bounded pagination and latency under peak traffic.

```text
User → Gateway → Search service → Index shards
```

## Freshness

The source proposes 99.9999% availability; define measurable SLO and index freshness targets.

```text
Post change → Index ingestion → Search results
```

## Engineering takeaway

Search can tolerate bounded indexing delay, but deleted or private content needs stricter visibility enforcement.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
