# Database selection

**WhatsApp System Design · Deep Dive**

Reference: WhatsApp System Design PDF, pp. 35–36.

## Message access

Choose a store supporting ordered conversation reads and durable write throughput.

```text
Conversation ID → Partitioned message DB
```

## Other state

Membership lookup and user presence have different access patterns.

```text
Group service → Group DB
Presence service → Last seen DB + Lease cache
```

## Engineering takeaway

NoSQL is not universally faster; enforce consistency for authorization and deduplication.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
