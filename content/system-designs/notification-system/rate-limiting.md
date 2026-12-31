# 14. Rate limiting

Control notification frequency per user.

**Reference:** pp. 20–22.

## Source policy

Delay or discard excess promotional notifications.

## Extension

Separate client ingress limits from per-user category quotas. Authenticate before using quota keys; reserve or count quota only according to a defined policy.

## Visual scenes

### Allowed

Pass notifications within policy.

```text
Request > Rate limiter > Validation service
```

### Exceeded

Prevent notification overload.

```text
Request > Rate limiter > Delay or reject
```

### Counters

Extension: use atomic scoped counters.

```text
Rate limiter > Redis atomic counter > Quota decision
```

