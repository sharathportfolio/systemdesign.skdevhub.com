# 22. Retries, deduplication & failure recovery

Proposed production reliability extension.

**Reference:** Proposed extension (not in PDF).

## Delivery semantics

At-least-once internal processing; duplicate mitigation, not an absolute exactly-once guarantee across external providers.

## Operational metrics

Queue age, attempt latency, retry rate, DLQ depth, provider acceptance, verified delivery where available, per-channel quotas.

## Security

Authenticate callbacks, keep secrets outside payloads, redact OTP and personal information, enforce TTL and consent.

## Visual scenes

### Durable acceptance

Store the request and event atomically.

```text
API > Transactional record and outbox > Broker > Worker
```

### Retry

Bound retries by expiry and deadline.

```text
Provider transient failure > Backoff and jitter > Retry queue > Worker
```

### Dead letter

Record failures and investigate.

```text
Permanent failure or exhausted retries > DLQ > Review or safe redrive
```

### Deduplication

Use stable keys and provider idempotency where supported.

```text
Repeated delivery attempt > Idempotency check > Send or suppress duplicate
```

### Status

Track acceptance, reported delivery and failure distinctly.

```text
Provider callback > Authenticate callback > Update delivery record
```

