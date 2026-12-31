# HLD · WebSocket connection

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 15–20.

## Handshake

HTTP/1.1 upgrade establishes persistent full-duplex transport after authentication.

```text
Client → Gateway → WebSocket handler → HTTP 101
```

## Connection mapping

Map device to current handler using expiring connection registrations.

```text
Handler → Connection manager → Lease cache
```

## Engineering takeaway

Shard mappings and fence stale sessions on reconnect.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
