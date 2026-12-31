# 11. Basic notification flow

Start with the simplest delivery architecture.

**Reference:** pp. 12–16.

## Responsibility

Common validation and request recording, followed by specialized delivery.

## Provider boundary

APNs, FCM, Twilio and Mailchimp appear in the source. Provider acceptance is not proof of user receipt.

## Visual scenes

### Basic

A single system handles all delivery channels.

```text
Client apps > Notification system > SMS + Email + iOS push + Android push
```

### iOS

Delegate platform delivery.

```text
Client > Notification handler > APNs > iOS device
```

### Android

Use the platform-specific provider.

```text
Client > Notification handler > FCM > Android device
```

### SMS

Use telecom provider integration.

```text
Client > Notification handler > Twilio > Phone
```

### Email

The source uses Mailchimp as an example.

```text
Client > Notification handler > Email provider > Inbox
```

