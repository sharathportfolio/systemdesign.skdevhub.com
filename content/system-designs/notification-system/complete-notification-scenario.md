# 21. Complete notification scenario

Follow seven notifications through the source example.

**Reference:** pp. 35–40.

## Source scenario

Seven requests → six after rate limit → five after validation → three after preference filtering → dispatch.

## Important distinction

This simulated success is illustrative, not a real provider delivery guarantee.

## Visual scenes

### Incoming

All seven requests arrive.

```text
Client > API gateway > 7 notifications
```

### Rate limiter

One promotional Android push exceeds its quota.

```text
API gateway > Rate limiter > 6 remaining
```

### Validation

The shipping SMS has invalid destination information.

```text
Rate limiter > Validation > 5 remaining
```

### Preferences

Launch email and order confirmation email are suppressed.

```text
Validation > Preferences > 3 remaining
```

### Priority & queues

Security alert and OTP high; password reset medium in the source example.

```text
Prioritization > SMS queue + Email queue + iOS queue
```

### Provider dispatch

Route each remaining request to its matching provider.

```text
Priority router > SMS queue + Email queue + iOS queue > Channel workers > Providers > Recipients
```

### Delivery outcome

Three successful deliveries are assumed by the source example.

```text
Provider > Recipient > Delivery status
```

