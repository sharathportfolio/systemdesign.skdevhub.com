# 25. Final System Design Summary

## Functional Requirements

- Create posts
- Follow / unfollow users
- View newsfeed
- Like posts
- Comment on posts
- Receive notifications

## Non-Functional Requirements

- 99.999% availability target
- Eventual consistency for feed updates
- 1–2 second feed-loading target
- Global scalability
- Extensibility
- Fast rendering

## Capacity Estimation

| Metric | Estimated Value |
|---|---:|
| DAU | 500 million |
| MAU | 2 billion |
| New Posts/Day | 50 million |
| Post Creation RPS | ~579 |
| Post Views/Day | 50 billion |
| Post Views/Second | ~579K |
| Storage/Day | 216 TB |
| Storage/10 Years | ~788 PB |
| Ingress | ~2.5 GB/s |
| Theoretical Egress | ~2.5 TB/s |

These values are based on the stated assumptions and are not production measurements.

## Main Design Decisions

| Requirement | Design Decision |
|---|---|
| Fast newsfeed loading | Precomputed feeds + cache |
| Asynchronous feed updates | Message Queue |
| Scalable feed generation | Newsfeed Generator Workers |
| Post storage | Posts DB |
| Follow relationships | Follow DB |
| Fast like counts | Likes Cache |
| Image/video storage | Object Storage |
| Fast media delivery | CDN |
| Efficient uploads | Pre-Signed URLs |
| Different network speeds | Media Processing |
| Celebrity fan-out | Hybrid fan-out strategy |

---
