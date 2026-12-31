# HLD · Message status

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 28–30.

## Delivery lifecycle

Return state changes asynchronously to the sender after corresponding acknowledgments.

```text
Sender → Message service → Sent
Recipient → Receipt service → Delivered → Read
```

## Status persistence

Persist receipt state monotonically; tolerate retries and reordering.

```text
Receipt event → Receipt DB → Sender gateway → Sender
```

## Engineering takeaway

Read state may be disabled by user preference; do not infer it.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
