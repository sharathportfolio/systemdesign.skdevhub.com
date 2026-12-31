# API · One-to-one messaging

**WhatsApp System Design · API Design**

Reference: WhatsApp System Design PDF, pp. 7–10.

## Connection handshake

Authenticate a secure WebSocket connection; multiplex events with typed messages.

```text
Client → HTTPS upgrade → WebSocket gateway
```

## Send event

Include conversation ID, client message ID and ciphertext. Acknowledge only durable acceptance.

```text
Sender → message.send → Durable acceptance → message.ack
```

## Engineering takeaway

Retry with the same idempotency key; a connected socket is not delivery proof.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
