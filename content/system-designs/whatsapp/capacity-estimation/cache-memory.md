# Cache memory

**WhatsApp System Design · Capacity Estimation**

Reference: WhatsApp System Design PDF, pp. 6.

## Presence

Cache connection leases and presence so routing does not query durable storage for each message.

```text
Heartbeat → Connection cache → Gateway lookup
```

## Working set

Source's 0.5% daily payload heuristic is not a sound presence cache sizing rule.

```text
Active connections → Entry size → Memory
```

## Engineering takeaway

Model active devices, TTL, overhead, replication and hot conversation data separately.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
