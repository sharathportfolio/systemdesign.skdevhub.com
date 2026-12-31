# 01. System overview

Deliver timely notifications from multiple client applications.

**Reference:** pp. 2–4.

## Actors

Client: a service requesting a notification. User: the recipient.

## Channels

SMS, email and app push notifications.

## Design scope

Accept, validate, prioritize, filter and deliver notification requests.

## Visual scenes

### Overview

Separate the systems that produce events from the people who receive notifications.

```text
Client apps > Notification system > SMS + Email + iOS push + Android push
```

### Delivery

Use channel-specific delivery mechanisms.

```text
Application event > Notification handler > Delivery provider > Recipient
```

