# 20. Data modeling

Design the main storage records and access keys.

**Reference:** pp. 34–35.

## Proposed schema

users(user_id PK, email, phone); devices(device_id PK, user_id, platform, token); preferences(user_id PK, categories, channels, version); notifications(notification_id PK, client_id, idempotency_key, user_id, channel, status, expires_at); attempts(attempt_id PK, notification_id, provider, status); outbox(event_id PK, notification_id, payload).

## Indexes

Unique client_id + idempotency_key; user_id lookup; status + next_attempt_at for scheduled work. Protect contact data and device tokens.

## Visual scenes

### User records

Lookup by userId.

```text
Validation > UsersInfo table > User contact data
```

### Preference records

Lookup by userId.

```text
Preferences service > UserPreference document > Channel policy
```

### Notification records

Extension: track delivery and idempotency.

```text
Notification request > Notification record > Delivery attempts
```

