# Non-functional requirements

**WhatsApp System Design · Requirement Gathering**

Reference: WhatsApp System Design PDF, pp. 3.

## Reliable delivery

Persist accepted messages and recover after disconnect; use a clearly defined delivery guarantee.

```text
Sender → Durable message store → Recipient
```

## Low latency

The PDF proposes 99.99999% uptime; treat as aspirational, define SLO by operation.

```text
User → Realtime gateway → Message service
```

## Engineering takeaway

Use per-conversation ordering, deduplication and explicit retention; encryption is a separate property.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
