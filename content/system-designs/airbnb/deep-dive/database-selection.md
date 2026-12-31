# Database selection

**Airbnb System Design · Deep Dive**

Reference: AirBnB System Design PDF, pp. 30–31.

## Authoritative data

Structured listings and reservations benefit from constraints and transactions.

```text
Property service → SQL property DB
Booking service → SQL booking DB
```

## Specialized stores

Separate access patterns when justified by scale.

```text
Search service → Search index
Media service → Object storage
Property service → Cache
```

## Engineering takeaway

SQL vs NoSQL is a workload decision, not a universal performance ranking.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
