# End-to-end encryption

**WhatsApp System Design · Deep Dive**

Reference: WhatsApp System Design PDF, pp. 38–40.

## Encrypt locally

Servers should only receive encrypted content; endpoints handle keys.

```text
Plaintext → Sender encryption → Ciphertext → Backend
```

## Decrypt locally

Use a vetted end-to-end protocol supporting authenticated key exchange, forward secrecy and device membership.

```text
Backend → Recipient ciphertext → Recipient decryption → Plaintext
```

## Engineering takeaway

Illustrative flow only; metadata and endpoint compromise remain risks. Do not implement custom cryptography.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
