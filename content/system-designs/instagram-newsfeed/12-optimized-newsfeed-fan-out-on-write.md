# 12. Optimized Newsfeed — Fan-Out on Write

This is the central optimization in the source design.

## What Is Fan-Out on Write?

When a user creates a post, the system distributes the post reference to followers' feeds in the background.

Instead of computing the feed when a follower opens it, we prepare the feed earlier.

## Architecture

```text
                Client
                   |
                   v
              API Gateway
                   |
                   v
           Post Writer Service
                   |
          +--------+--------+
          |                 |
          v                 v
       Posts DB        Message Queue
                            |
                            v
                    Newsfeed Generator
                            |
                  +---------+---------+
                  |                   |
                  v                   v
               Follow DB           Posts DB
                  |                   |
                  +---------+---------+
                            |
                            v
                         Feeds DB
                            |
                            v
                       Feed Cache
```

## Step-by-Step Flow

### Step 1: Create Post

User creates a post.

```http
POST /v1/posts
```

### Step 2: Save Post

Post Writer Service stores the post in Posts DB.

### Step 3: Publish Event

Post Writer Service publishes an event to the Message Queue.

Example:

```json
{
  "eventType": "POST_CREATED",
  "postId": "post_123",
  "userId": "user_456"
}
```

### Step 4: Consume Event

Newsfeed Generator consumes the event.

### Step 5: Fetch Post

Newsfeed Generator retrieves post information from Posts DB.

### Step 6: Find Followers

Newsfeed Generator queries Follow DB.

Example:

```text
User A has followers:

User B
User C
User D
```

### Step 7: Update Feeds

The new post is added to the followers' feeds.

```text
Feed of User B -> Post A

Feed of User C -> Post A

Feed of User D -> Post A
```

### Step 8: Update Cache

Feed Cache is updated or invalidated.

Now followers can retrieve the new feed quickly.

---

## Why Use a Message Queue?

Without a queue:

```text
Create Post
    |
    v
Save Post
    |
    v
Update Millions of Feeds
    |
    v
Return Response
```

This would make post creation very slow.

With a queue:

```text
Create Post
    |
    v
Save Post
    |
    v
Publish Event
    |
    v
Return Response

Meanwhile:

Message Queue
    |
    v
Newsfeed Workers
    |
    v
Update Followers' Feeds
```

### Benefits

- Asynchronous processing
- Faster post creation
- Independent scaling
- Traffic buffering
- Better separation of responsibilities

### Reliability Consideration

A production implementation should ensure that a post is not saved without its corresponding event being reliably published.

A transactional outbox is one possible solution.

---
