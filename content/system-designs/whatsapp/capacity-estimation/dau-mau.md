# DAU & MAU

**WhatsApp System Design · Capacity Estimation**

Reference: WhatsApp System Design PDF, pp. 3–4.

## Audience

The source assumes 1 billion daily and 2 billion monthly active users.

```text
2B MAU → 1B DAU
```

## Connections

Concurrent connections are not DAU; estimate devices, peak connected fraction and handler capacity.

```text
Active devices → Concurrent connections → WebSocket fleet
```

## Engineering takeaway

Measure session duration and regional distribution.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
