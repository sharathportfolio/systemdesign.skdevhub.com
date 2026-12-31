# 18. Message queues & decoupling

Separate accepted work from provider delivery.

**Reference:** pp. 30–33.

## Source improvement

Queues between prioritization and notification senders enable independent consumption and recovery.

## Extension

Per-channel and priority queues, durable outbox, backoff, expiry, dead-letter queue and idempotency. Queue persistence alone does not guarantee no loss.

## Visual scenes

### Coupled

A synchronous dependency can delay upstream work.

```text
Prioritization > Sender > Slow provider
```

### Decoupled

A durable queue buffers work while senders scale.

```text
Prioritization > Durable channel queue > Sender worker > Provider
```

### Complete architecture

Independent queues and workers isolate channel workload. Durable acceptance, acknowledgement and retry policies are required.

```text
Clients > API gateway > Rate limiter > Validation > Preferences > Priority router > SMS queue + Email queue + iOS queue + Android queue > Channel workers > Providers > Recipients
```

