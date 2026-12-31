# 13. Validation & prioritization

Validate user details and distinguish urgency.

**Reference:** pp. 19–20.

## Validation

Check user and destination from authoritative records, request content and sender permissions.

## Priority

OTP and security alerts before promotional work. Priority requires worker capacity or queues; it is not a global delivery ordering guarantee.

## Visual scenes

### Validation

Check identity, destination and request content.

```text
Client > API gateway > Validation service > UsersInfo DB
```

### Priority

Urgent notifications need independent scheduling.

```text
Validated request > Prioritization > High priority + Normal priority + Low priority
```

