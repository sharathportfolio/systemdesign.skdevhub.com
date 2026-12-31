# 17. Reorganizing services

Filter unnecessary work before prioritization.

**Reference:** pp. 28–30.

## Source change

Move rate limiting early and prioritization after filtering.

## Engineering clarification

A cheap authenticated ingress limiter can precede expensive checks; final user quotas should not be consumed by invalid or opted-out notifications unless policy explicitly counts attempts.

## Visual scenes

### Original order

Sorting rejected work wastes resources.

```text
Gateway > Validation > Prioritization > Rate limiter > Preferences
```

### Source improved order

Perform early screening before scheduling.

```text
Gateway > Rate limiter > Validation > Preferences > Prioritization
```

### Safer production order

Extension: distinguish trusted ingress checks from user quotas.

```text
Auth and schema > Ingress limiter > Validation > Preferences > User quota > Priority
```

