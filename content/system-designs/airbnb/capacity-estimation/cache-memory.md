# Cache memory

**Airbnb System Design · Capacity Estimation**

Reference: AirBnB System Design PDF, pp. 6–7.

## Cache reads

The PDF estimates 5% of daily payload as ~0.73 GB; this is a heuristic, not a capacity guarantee.

```text
Guest → Property cache → Listing DB
```

## Working set

Estimate distinct hot metadata objects, payload size, memory overhead and TTL. Images are better served from object storage/CDN.

```text
Hot listings → Object count → Cache memory
```

## Engineering takeaway

Cache must not authorize final reservation availability.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
