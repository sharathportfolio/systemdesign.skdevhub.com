# Data modeling

**WhatsApp System Design · Deep Dive**

Reference: WhatsApp System Design PDF, pp. 36–37.

## Messages and receipts

Partition by conversation or inbox according to query needs; index message ID and sequence.

```text
Conversation → Messages → Recipient receipts
```

## Membership and presence

Support membership versioning, device IDs, expiring connection leases and pending delivery cursor.

```text
Group → Membership records
User → Device sessions + Last seen
```

## Engineering takeaway

Avoid one unbounded group-membership value; handle large hot partitions.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
