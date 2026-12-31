# Storage

**WhatsApp System Design · Capacity Estimation**

Reference: WhatsApp System Design PDF, pp. 5–6.

## Payload

At 100 B text and 250 KB media, logical payload ≈25.99 TB/day, not ~78 TB unless storing three full payload copies.

```text
10B messages → 99% text + 1% media
```

## Retention

Ten years of full payload retention would be ~94.86 PB logical; actual retention depends on product policy.

```text
Payload → Retention → Replicas
```

## Engineering takeaway

Separate ciphertext, media, receipts, metadata and physical copies.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
