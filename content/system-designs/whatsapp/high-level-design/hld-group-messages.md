# HLD · Group messages

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 33–34.

## Group send

Persist group message once before fan-out.

```text
Sender → Gateway → Message service → Message DB → Outbox
```

## Fan-out

Resolve eligible recipients, deliver online and retain pending references for offline devices.

```text
Outbox → Group worker → Membership DB
Group worker → Handler A + Handler B + Offline inbox
```

## Engineering takeaway

Large groups need batching, membership versions and recipient-level status.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
