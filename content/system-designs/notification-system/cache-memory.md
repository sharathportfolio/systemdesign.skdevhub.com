# 08. Cache memory

Estimate hot user and preference data.

**Reference:** p. 9.

## Source heuristic

1% of 122.5 GB/day = 1.225 GB.

## Engineering clarification

Cache is resident memory, not GB/day. Use distinct hot keys, object sizes, overhead and TTL; validate hit rate and freshness.

## Visual scenes

### Cache hit

Reuse eligible cached information.

```text
Validation > Redis cache > User details
```

### Cache miss

Fetch and populate eligible cache entries.

```text
Validation > Cache miss > User database
```

