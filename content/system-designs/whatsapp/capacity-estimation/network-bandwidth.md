# Network & bandwidth

**WhatsApp System Design · Capacity Estimation**

Reference: WhatsApp System Design PDF, pp. 6–7.

## Ingress payload

Corrected logical payload model gives ~300.81 MB/s average ingress for source assumptions.

```text
Sender → Encrypted message + Media → Backend
```

## Egress fanout

Egress depends on delivery fan-out, downloads, retries and media caching; equal read/write counts do not establish equal bytes.

```text
Message + Media → Recipient devices → Egress
```

## Engineering takeaway

Calculate media traffic and WebSocket control frames separately.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
