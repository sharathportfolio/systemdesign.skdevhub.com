# HLD · Online status

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 31–33.

## Presence updates

Use expiry to detect missing heartbeats; record last activity deliberately.

```text
Client → Heartbeats → Lease cache → Online
```

## Read status

Publish only authorized presence updates to subscribed users.

```text
Observer → Presence service → Privacy check → Online or last seen
```

## Engineering takeaway

Presence is approximate, not a strict current truth.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
