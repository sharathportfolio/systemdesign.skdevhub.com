# Throughput

**WhatsApp System Design · Capacity Estimation**

Reference: WhatsApp System Design PDF, pp. 4–5.

## Logical messages

Logical message ingress ≈115,741/s average.

```text
1B users → 10 messages/day → 10B messages/day
```

## Database operations

Three writes per message imply 30B operations/day ≈347,222/s; source also assumes 3 reads.

```text
Messages → Initial write + Delivered update + Read update
```

## Engineering takeaway

Receipt writes and group fan-out are amplification, not extra copies of message content.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
