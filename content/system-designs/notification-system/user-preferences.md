# 15. User preferences

Respect channel choices and notification categories.

**Reference:** pp. 22–24.

## Source example

A user allows only three promotional notifications per month.

## Extension

Recheck consent for delayed sends; use explicit quiet hours, category settings and channel fallback policy. Do not silently reroute without permission.

## Visual scenes

### Allowed

Check opted-in channel and category.

```text
Notification > Preferences service > Eligible delivery
```

### Filtered

Record suppression without sending.

```text
Notification > Preferences service > Suppressed
```

### Lookup

Use authoritative preference data and safe freshness rules.

```text
Preferences service > Cache > Preferences DB
```

