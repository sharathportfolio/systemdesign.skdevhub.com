# 04. Non-functional requirements

Define measurable quality objectives.

**Reference:** p. 5.

## Source target

99.99999% uptime; almost immediate urgent delivery; global traffic; 1,000 clients, 50M DAU and up to 100M notifications/day.

## Engineering clarification

Seven-nines implies about 3.15 seconds annual downtime. Treat it as an aspirational source target, not a guaranteed SLA. Define API acceptance separately from provider acceptance and device delivery.

## Proposed measurable objectives

Example: p95 API acceptance under 200 ms; p95 OTP provider acceptance under 2 s; expiry and per-channel delivery metrics. At-least-once processing with deduplication; no absolute end-to-end exactly-once claim.

## Visual scenes

### Availability

Redundancy helps meet availability goals.

```text
Clients > Load balancer > Healthy API A + Healthy API B
```

### Reliability

Durable acceptance and bounded retry help prevent loss.

```text
Accepted request > Durable queue > Delivery worker
```

