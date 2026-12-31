# Network & bandwidth

**Airbnb System Design · Capacity Estimation**

Reference: AirBnB System Design PDF, pp. 7–8.

## Ingress

Full-payload write assumption gives ~14.61 GB/day, ~0.17 MB/s average.

```text
Owner + Guest → API → Stored payload
```

## Egress

10 × 500 KB per search and 500 KB per view yields 17.64 TB/day or ~204.17 MB/s average before CDN effects.

```text
Search + Property views → CDN + API → Guest
```

## Engineering takeaway

Return thumbnails and bounded pages; estimate origin and CDN traffic separately.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
