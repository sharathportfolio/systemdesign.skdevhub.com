# 19. Database selection

Choose data stores from access patterns and guarantees.

**Reference:** pp. 33–34.

## Source decision

UsersInfo DB: SQL. UserPreference DB: NoSQL. Index by userId.

## Engineering clarification

Do not assume NoSQL is universally faster. PostgreSQL JSONB may also suit preferences; benchmark alternatives.

## Visual scenes

### User info

Source selects SQL for structured user records.

```text
Validation > User lookup > SQL database
```

### Preferences

Source selects NoSQL for evolving preference documents.

```text
Preference service > Lookup by userId > Document database
```

### Delivery records

Extension: preserve request and delivery lifecycle.

```text
Notification API > Notification database > Outbox
```

