# 2. Step 1 — Requirement Gathering

Before choosing technologies, understand what the system must do and how well it should perform.

Requirements are divided into:

1. Functional Requirements (FR)
2. Non-Functional Requirements (NFR)

## 2.1 Functional Requirements

Functional requirements define **WHAT the system should do**.

| Feature | Description |
|---|---|
| Create Post | Create or edit text, image, and video posts |
| Follow / Unfollow | Follow or unfollow another user |
| Newsfeed | View posts from followed accounts |
| Like | Like another user's post |
| Comment | Comment on another user's post |
| Notification | Notify post owners about likes and comments |

### Newsfeed Ordering

For this design, posts appear in reverse chronological order.

```text
Newest Post
    |
    v
Older Post
    |
    v
Oldest Post
```

**Scope:** We are designing a chronological feed, not Instagram's complete production recommendation algorithm.

---

## 2.2 Non-Functional Requirements

Non-functional requirements define **HOW WELL the system should perform**.

### Availability

Target:

```text
99.999% uptime
```

The system should remain accessible even when some servers fail.

Possible techniques:

- Load balancing
- Database replication
- Multiple availability zones
- Automatic failover

### Eventual Consistency

A newly created post does not necessarily need to appear in every follower's feed immediately.

Example:

```text
User A creates a post
        |
        v
Post saved successfully
        |
        v
Feed generation starts
        |
        v
Followers see the post
```

Target propagation delay:

```text
1–2 seconds under normal conditions
```

This is a performance goal, not a guarantee provided automatically by eventual consistency.

### Low Latency

Target newsfeed loading time:

```text
1–2 seconds
```

To achieve this:

- Precompute newsfeeds
- Use Redis caching
- Optimize database access
- Deliver media through a CDN

### Scalability

Assumed scale:

```text
Daily Active Users  = 500 million
Monthly Active Users = 2 billion
```

The system should support users from different geographic regions.

### Extensibility

The architecture should allow future features such as:

- Comment replies
- Post recommendations
- Advertisements
- Stories

### Usability

The newsfeed should render quickly and smoothly.

Users should not experience unnecessary delays when opening posts or scrolling through the feed.

---
