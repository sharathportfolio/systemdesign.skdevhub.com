# 16. Channel-specific delivery

Separate channel adapters and provider dependencies.

**Reference:** pp. 24–28.

## Why separate

Protocols, payload formats, capacity and errors differ by channel.

## Extension

Independent concurrency limits, retry rules, credential storage and provider receipts.

## Visual scenes

### iOS push

Use platform-specific sender.

```text
Channel router > iOS sender > APNs > iOS device
```

### Android push

Use Android delivery adapter.

```text
Channel router > Android sender > FCM > Android device
```

### SMS

Use a dedicated SMS sender.

```text
Channel router > SMS sender > Twilio > Mobile phone
```

### Email

Use a dedicated email adapter.

```text
Channel router > Email sender > Email provider > Inbox
```

