# 23. Important Bottlenecks

## 23.1 Celebrity Fan-Out Problem

Suppose a celebrity has 100 million followers.

If we use fan-out on write:

```text
1 New Post
    |
    v
100 Million Feed Updates
```

This creates a massive write workload.

### Solution

Use a hybrid fan-out approach.

- Normal users: Fan-out on write
- Celebrity users: Fan-out on read

---

## 23.2 Cache Failure

What happens if Redis becomes unavailable?

### Problem

Requests may suddenly hit Feeds DB.

### Solutions

- Redis replication
- Redis Cluster
- Database fallback
- Rate limiting
- Graceful degradation
- Request coalescing

---

## 23.3 Message Queue Failure

What if feed generation workers stop?

### Problem

New posts may not appear in followers' feeds.

### Solutions

- Durable message queues
- Retry mechanisms
- Dead-letter queues
- Monitoring
- Idempotent event processing

---

## 23.4 Database Overload

What if millions of users request feeds simultaneously?

### Solutions

- Cache frequently accessed feeds
- Partition data
- Use read replicas where suitable
- Optimize queries
- Add capacity based on load testing

---

## 23.5 Duplicate Events

A message queue may deliver the same event more than once.

### Problem

The same post could be inserted twice into a user's feed.

### Solution

Make feed updates idempotent.

Example:

```text
Feed Entry Identity:

(userId, postId)
```

Before inserting, ensure the entry does not already exist.

---
