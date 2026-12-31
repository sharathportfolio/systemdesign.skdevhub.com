# 5. Cache Memory Estimation

## Why Do We Need Cache?

Fetching data directly from databases can increase latency.

Instead, we store frequently accessed data in memory.

Example:

```text
Client
   |
   v
Newsfeed Service
   |
   v
Redis Cache
   |
   +-- HIT --> Return Feed
   |
   +-- MISS --> Feeds Database
                    |
                    v
                 Redis
                    |
                    v
                 Client
```

## Initial Cache Estimate

The source uses 1% of daily storage as a rough estimate.

```text
Daily Storage = 216 TB

Cache Estimate = 1%

216 TB × 0.01 = 2.16 TB
```

**Initial estimate: Approximately 2.16 TB.**

### Important Clarification

Cache size should not normally be calculated as a fixed percentage of uploaded media storage.

For our newsfeed, Redis primarily needs to store:

- Feed post IDs
- Frequently accessed post metadata
- Like counts
- Other hot data

Actual cache sizing depends on the hot dataset, number of entries, TTL, and Redis memory overhead.

We generally do not store full videos in Redis.

---
