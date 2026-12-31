# 1. System Overview

## What Are We Designing?

We are designing the **Instagram Newsfeed System**.

Users should be able to:

- Create text, image, and video posts.
- Follow and unfollow other users.
- View posts from followed accounts.
- Like and comment on posts.
- Receive notifications for likes and comments.

The main challenge is:

**How can we generate and serve a personalized newsfeed quickly for hundreds of millions of users?**

## System Design Roadmap

```text
1. Requirement Gathering
        |
        v
2. Capacity Estimation
        |
        v
3. API Design
        |
        v
4. High-Level Design
        |
        v
5. Deep Dive
        |
        +-- Database Selection
        +-- Data Modeling
        +-- Newsfeed Generation
        +-- Caching
        +-- Media Processing
        +-- Pre-Signed URLs
        |
        v
6. Bottlenecks and Tradeoffs
```

---
