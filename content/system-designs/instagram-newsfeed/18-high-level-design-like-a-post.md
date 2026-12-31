# 18. High-Level Design — Like a Post

## Architecture

```text
Client
   |
   v
API Gateway
   |
   v
Like Service
   |
   +----> Likes DB
   |
   +----> Likes Cache
   |
   v
Message Queue
   |
   v
Notification Service
   |
   v
Post Owner
```

## Steps

1. User likes a post.
2. Like Service processes the request.
3. Like is stored in Likes DB.
4. Likes Cache is updated.
5. An event is published to Message Queue.
6. Notification Service processes the event.
7. Post owner receives a notification.

### Likes Cache

Example:

```text
post:123:likes -> 1500
```

Redis can store the like count for quick retrieval.

### Why Cache Like Counts?

Without caching, counting likes repeatedly may require expensive database operations.

With caching, the application can retrieve the count quickly.

A production design should also handle duplicate likes and cache/database consistency.

---
