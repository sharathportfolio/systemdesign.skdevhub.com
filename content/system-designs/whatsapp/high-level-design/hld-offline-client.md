# HLD · Offline client

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 22–24.

## Store pending

Persist accepted messages while the recipient is offline.

```text
Sender → Message service → Pending message DB
```

## Reconnect & sync

Use a cursor or sequence to recover unacknowledged messages and acknowledge after receipt.

```text
Recipient → WebSocket handler → Pending message DB → Recipient
```

## Engineering takeaway

Deduplicate reconnect replay and enforce retention.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
