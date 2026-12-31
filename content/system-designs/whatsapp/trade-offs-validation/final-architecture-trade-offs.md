# Final architecture & trade-offs

**WhatsApp System Design · Trade-offs & Validation**

Engineering extension: design validation and trade-offs.

## Real-time architecture

Keep durable storage, connection routing, media and group fan-out separated.

```text
Sender → Gateway A → Message service → Message DB → Outbox → Delivery workers → Gateway B → Recipient
Delivery workers → Connection directory
Gateway A → Presence cache
Sender → Object storage
Delivery workers → Membership DB
```

## Failure recovery

Use bounded retries, cursor recovery, backpressure and monitoring of queue age and end-to-end delivery latency.

```text
Network failure → Reconnect → Pending sync → Deduplication → Receipt update
```

## Engineering takeaway

Validate device reconnection, duplicate receipt, retention and slow recipient scenarios.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
