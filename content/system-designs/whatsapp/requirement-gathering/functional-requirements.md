# Functional requirements

**WhatsApp System Design · Requirement Gathering**

Reference: WhatsApp System Design PDF, pp. 2.

## Conversation

Support one-to-one text and attachments with offline recovery.

```text
Sender → Messaging service → Recipient
```

## Groups & status

Support groups, sent/delivered/read state, online and last seen subject to privacy.

```text
User → Chat service → Group messaging + Delivery receipts + Presence
```

## Engineering takeaway

Voice/video calls and channels out of scope.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
