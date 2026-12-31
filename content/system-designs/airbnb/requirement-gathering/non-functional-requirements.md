# Non-functional requirements

**Airbnb System Design · Requirement Gathering**

Reference: AirBnB System Design PDF, pp. 3.

## Correctness

Only one active reservation may occupy a property's overlapping dates. Availability and latency objectives must be defined separately.

```text
Guest A + Guest B → Reservation transaction → Inventory DB
```

## Availability

The PDF proposes 99.999% uptime. Treat it as an aspirational SLO; test failover and define measurement boundaries.

```text
Clients → Gateway → Service A + Service B
```

## Engineering takeaway

Search may be eventually consistent, but booking confirmation needs atomic conflict prevention.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
