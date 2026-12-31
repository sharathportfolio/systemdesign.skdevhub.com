# HLD · One-to-one messaging

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 20–22.

## Online delivery

Persist before forwarding. Resolve receiver device and route to its current gateway.

```text
Sender → Handler A → Message service → Message DB
Handler A → Connection directory → Handler B → Recipient
```

## Disconnect race

A transport send can fail after lookup; durable pending messages remain available.

```text
Handler A → Handler B → Disconnected recipient
```

## Engineering takeaway

Use recipient acknowledgements, not socket writes, as delivery evidence.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
