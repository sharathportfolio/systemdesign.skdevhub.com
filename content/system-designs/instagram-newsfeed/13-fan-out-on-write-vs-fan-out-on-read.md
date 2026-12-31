# 13. Fan-Out on Write vs Fan-Out on Read

## Fan-Out on Write

Precompute feeds when posts are created.

### Advantages

- Fast feed reads
- Less work when opening the newsfeed
- Good for users with manageable follower counts

### Disadvantages

- High write amplification
- Expensive for celebrity accounts
- Additional feed storage

## Fan-Out on Read

Generate or merge posts when users request their feeds.

### Advantages

- Less feed write amplification
- Better for accounts with millions of followers

### Disadvantages

- More work during feed reads
- Potentially higher read latency

## Hybrid Approach

A practical optimization is:

**Normal users:** Fan-out on write.

**Celebrity users:** Fan-out on read.

Example:

```text
Normal User Creates Post
          |
          v
Distribute to Followers' Feeds
```

```text
Celebrity Creates Post
          |
          v
Save Post
          |
          v
Merge Recent Celebrity Posts
When Followers Read Their Feeds
```

This hybrid approach is an additional design consideration beyond the source's basic fan-out architecture.

---
