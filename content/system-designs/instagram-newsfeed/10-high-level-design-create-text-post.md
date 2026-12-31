# 10. High-Level Design — Create Text Post

## Basic Flow

```text
Client
   |
   v
API Gateway
   |
   v
Post Writer Service
   |
   v
Posts DB
```

## Steps

1. User writes a post.
2. Client sends `POST /v1/posts`.
3. API Gateway routes the request.
4. Post Writer Service validates and saves the post.
5. Posts DB stores the data.
6. Client receives confirmation.

At this point, the post is stored.

But how do followers see the post?

That is the next challenge.

---
