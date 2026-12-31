# 19. Step 5 — Database Selection

The source proposes the following databases.

| Database | Suggested Type | Main Purpose |
|---|---|---|
| Posts DB | NoSQL | Store post metadata |
| Feeds DB | NoSQL | Store user feed entries |
| Comments DB | NoSQL | Store comments |
| Likes DB | NoSQL | Store likes |
| Follow DB | Graph DB | Store user relationships |

These are design choices, not mandatory technologies.

## Why NoSQL for Posts DB?

- Flexible post metadata
- Simple post ID lookups
- Large number of posts
- Horizontal scaling requirements

## Why NoSQL for Feeds DB?

- Access feeds using user ID
- High read throughput
- Large number of feed entries
- Partitioning by user ID

## Why NoSQL for Comments DB?

- Large number of comments
- Queries primarily by post ID
- Potential support for nested comments

## Why NoSQL for Likes DB?

- High-volume like events
- Lookups by post ID
- Like counts and user-like relationships

## Why Graph DB for Follow DB?

Relationships can be represented as:

```text
User A ---> User B
User A ---> User C
User D ---> User B
```

Graph databases are designed for relationship traversal.

### Important Clarification

A graph database is not required for follower relationships.

A relational or distributed key-value database with suitable indexes can also support follower/followee queries efficiently.

Choose based on scale, query patterns, and operational requirements.

---
