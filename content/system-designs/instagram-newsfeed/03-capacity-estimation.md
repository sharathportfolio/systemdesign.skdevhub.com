# 3. Step 2 — Capacity Estimation

## Why Capacity Estimation?

Capacity estimation helps determine:

- Number of application servers
- Database capacity
- Storage requirements
- Cache memory requirements
- Network bandwidth
- Read/write traffic
- Infrastructure costs

Without capacity estimation, we might underestimate traffic or select an unsuitable architecture.

---

## 3.1 DAU and MAU

Assumptions from our design:

| Metric | Value |
|---|---|
| DAU | 500 million |
| MAU | 2 billion |

DAU = Daily Active Users

MAU = Monthly Active Users

---

## 3.2 Throughput Estimation

Throughput measures how many requests or operations the system handles per second.

We need to estimate:

1. Write operations
2. Read operations

### Write Operations

Main write activities:

- Creating posts
- Following users
- Liking posts
- Commenting on posts

### Post Creation

Assumption:

10% of DAU create one post per day.

```text
Total DAU = 500 million

Users creating posts = 10%

Daily Posts = 500M × 10%

Daily Posts = 50 million
```

### Write Requests Per Second

```text
Write RPS = Daily Posts / 86,400

Write RPS = 50,000,000 / 86,400

Write RPS ≈ 579
```

**Result: Approximately 579 post-creation requests/second.**

This excludes likes, comments, follows, and internal feed updates.

---

## 3.3 Read Throughput

Assumption:

Each active user views 100 posts per day.

```text
DAU = 500 million

Posts viewed per user = 100

Total Post Views = 500M × 100

Total Post Views = 50 billion/day
```

### Average Post Reads Per Second

```text
Read Operations = 50B / 86,400

Read Operations ≈ 578,704/sec
```

**Result: Approximately 579K post views/second.**

### Important Clarification

A post view is not necessarily one API request.

For example:

```text
GET /v1/feeds/me?limit=20
```

One API request may return 20 posts.

If all 50 billion post views were served in batches of 20:

```text
Feed Requests Per Day = 50B / 20

= 2.5 billion requests/day
```

```text
Average Feed RPS = 2.5B / 86,400

≈ 28,935 RPS
```

This is a simplified estimate. Actual feed requests depend on scrolling, caching, pagination, and repeated views.

---
