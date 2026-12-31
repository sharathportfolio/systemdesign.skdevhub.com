# API · Group messaging

**WhatsApp System Design · API Design**

Reference: WhatsApp System Design PDF, pp. 12–15.

## Send group event

Authorize group membership and persist ciphertext with a stable message ID.

```text
Sender → group.message.send → Membership check → Message service
```

## Distribution

Deliver only to eligible members and their active devices.

```text
Group event → Fanout worker → Member A + Member B
```

## Engineering takeaway

Use per-recipient delivery receipts and bound group fan-out.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
