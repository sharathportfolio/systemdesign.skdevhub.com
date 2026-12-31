# HLD · Final one-to-one design

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 24–26.

## Durable send

Store once, publish reliably, and retry delivery independently.

```text
Sender → Gateway A → Message service → Message DB → Outbox → Delivery worker
```

## Route to recipient

Resolve current device routes, deliver online or leave pending for later sync.

```text
Delivery worker → Connection directory → Gateway B → Recipient
```

## Engineering takeaway

Avoid all-to-all gateway meshes when a partitioned routing layer is sufficient.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
