# HLD · Images, videos & documents

**WhatsApp System Design · High-Level Design**

Reference: WhatsApp System Design PDF, pp. 26–28.

## Upload media

Encrypt attachment on device and upload ciphertext using a scoped URL.

```text
Sender → Media service → Upload URL
Sender → Object storage
```

## Deliver reference

Send encrypted media reference and keys through the secure conversation protocol.

```text
Sender → Message service → Message DB
Recipient → Authorized download → Object storage
```

## Engineering takeaway

Apply expiry, size limits and retention; server must not assume plaintext access.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Validate message reliability

Test offline delivery, reconnect, duplicate logical messages, out-of-order receipts and privacy behavior. Persist before acknowledgment.
