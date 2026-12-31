# API · Online status

**WhatsApp System Design · API Design**

Reference: WhatsApp System Design PDF, pp. 11–12.

## Heartbeat

Renew a bounded session lease; avoid persistent writes for every heartbeat.

```text
Client → presence.heartbeat → Presence store
```

## Presence query

Return online state and last seen only when privacy rules allow.

```text
Friend → presence.subscribe → Permission check → Presence service
```

## Engineering takeaway

Presence is best-effort and can lag on mobile disconnects.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
