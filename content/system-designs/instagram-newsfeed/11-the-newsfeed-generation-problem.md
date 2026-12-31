# 11. The Newsfeed Generation Problem

## Naive Approach: Generate Feed on Every Read

When User A opens their newsfeed:

1. Find all accounts followed by User A.
2. Fetch recent posts from those accounts.
3. Sort posts by timestamp.
4. Return the posts.

### Architecture

```text
Client
   |
   v
Newsfeed Reader Service
   |
   +----> Follow DB
   |         |
   |         v
   |     Followed Users
   |
   +----> Posts DB
   |         |
   |         v
   |     Fetch Posts
   |
   v
Sort by Timestamp
   |
   v
Return Newsfeed
```

## Problem

Every time a user opens the newsfeed, the system must:

- Query the Follow DB
- Query the Posts DB
- Merge posts
- Sort results

At very large scale, this can become expensive.

### Better Solution

**Precompute newsfeeds instead of generating the complete feed on every request.**

---
