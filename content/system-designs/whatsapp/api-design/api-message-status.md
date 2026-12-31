# API · Message status

**WhatsApp System Design · API Design**

Reference: WhatsApp System Design PDF, pp. 10–11.

## Delivered event

Delivered means a recipient device acknowledged; sent means durable acceptance.

```text
Recipient → message.delivered → Status service → Sender
```

## Read event

Read is a separate state, subject to privacy settings; apply monotonically.

```text
Recipient → message.read → Receipt store → Sender
```

## Engineering takeaway

Deduplicate receipts; separate status per recipient/device where required.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
