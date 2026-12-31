
# Instagram Newsfeed

> Design a scalable Instagram-like newsfeed that supports millions of users, fast feed loading, post creation, likes, comments, and notifications.

---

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

# 4. Storage Estimation

We need to estimate how much data users upload every day.

## Assumptions

| Post Type | Distribution | Average Size |
|---|---:|---:|
| Text | 20% | 100 KB |
| Image | 60% | 0.5 MB |
| Video | 20% | 20 MB |

Daily new posts:

```text
50 million
```

These are sizing assumptions from the design, not measured Instagram production statistics.

## 4.1 Text Storage

```text
Text Posts = 50M × 20%

= 10 million posts/day
```

```text
Storage = 10M × 100 KB

≈ 1 TB/day
```

## 4.2 Image Storage

```text
Image Posts = 50M × 60%

= 30 million posts/day
```

```text
Storage = 30M × 0.5 MB

≈ 15 TB/day
```

## 4.3 Video Storage

```text
Video Posts = 50M × 20%

= 10 million posts/day
```

```text
Storage = 10M × 20 MB

≈ 200 TB/day
```

## 4.4 Total Daily Storage

```text
Text   =   1 TB
Images =  15 TB
Videos = 200 TB
----------------
Total  = 216 TB/day
```

## 4.5 Storage for 10 Years

```text
216 TB × 365 × 10

= 788,400 TB

= 788.4 PB
```

**Result: Approximately 788 PB over 10 years.**

The source PDF rounds this to roughly 750 PB.

This is logical storage before accounting for:

- Replication
- Backups
- Video transcoding
- Multiple image resolutions
- Database indexes
- Storage overhead

---

# 5. Cache Memory Estimation

## Why Do We Need Cache?

Fetching data directly from databases can increase latency.

Instead, we store frequently accessed data in memory.

Example:

```text
Client
   |
   v
Newsfeed Service
   |
   v
Redis Cache
   |
   +-- HIT --> Return Feed
   |
   +-- MISS --> Feeds Database
                    |
                    v
                 Redis
                    |
                    v
                 Client
```

## Initial Cache Estimate

The source uses 1% of daily storage as a rough estimate.

```text
Daily Storage = 216 TB

Cache Estimate = 1%

216 TB × 0.01 = 2.16 TB
```

**Initial estimate: Approximately 2.16 TB.**

### Important Clarification

Cache size should not normally be calculated as a fixed percentage of uploaded media storage.

For our newsfeed, Redis primarily needs to store:

- Feed post IDs
- Frequently accessed post metadata
- Like counts
- Other hot data

Actual cache sizing depends on the hot dataset, number of entries, TTL, and Redis memory overhead.

We generally do not store full videos in Redis.

---

# 6. Network and Bandwidth Estimation

Bandwidth estimates the amount of data entering and leaving the system.

## 6.1 Ingress

Ingress = Data entering the system.

Examples:

- Image uploads
- Video uploads
- Text post creation

Daily incoming data:

```text
216 TB/day
```

Average ingress:

```text
216 TB / 86,400

≈ 2.5 GB/sec
```

**Result: Approximately 2.5 GB/s.**

---

## 6.2 Egress

Egress = Data leaving the system.

Examples:

- Newsfeed responses
- Image downloads
- Video streaming

Average post size:

```text
(20% × 100 KB)
+
(60% × 0.5 MB)
+
(20% × 20 MB)

≈ 4.32 MB
```

Assume every post view transfers the entire post payload.

```text
50 billion × 4.32 MB

= 216 PB/day
```

Average outgoing bandwidth:

```text
216 PB / 86,400

≈ 2.5 TB/sec
```

**Result: Approximately 2.5 TB/s.**

### Important Clarification

This is a simplified theoretical estimate.

Actual egress depends on:

- CDN caching
- Video compression
- Partial video playback
- Adaptive bitrate streaming
- Media resolution
- Repeated content
- Client-side caching

Newsfeed API metadata and actual media delivery should be estimated separately.

---

# 7. Step 3 — API Design

We will use REST APIs.

Each API defines:

- HTTP method
- Endpoint
- Request body
- Response
- Authentication

## API Summary

| Action | Method | Endpoint |
|---|---|---|
| Create Post | POST | `/v1/posts` |
| Create Comment | POST | `/v1/comments` |
| Like Post | POST | `/v1/likes` |
| Follow User | POST | `/v1/follow` |
| Read Newsfeed | GET | `/v1/feeds/{userId}` |

These endpoints follow the source design.

---

## 7.1 Create a Text Post

### Endpoint

```http
POST /v1/posts
```

### Request Body

```json
{
  "userId": "user_123",
  "text": "My first Instagram post!",
  "hashtags": ["travel", "fun"]
}
```

### Flow

```text
Client
   |
   | POST /v1/posts
   v
API Gateway
   |
   v
Post Writer Service
   |
   v
Posts Database
```

The backend stores the post and returns confirmation.

In a production API, user identity should be verified using authentication rather than trusting an arbitrary `userId` supplied by the client.

---

## 7.2 Create an Image or Video Post

### Endpoint

```http
POST /v1/posts
```

### Request Body

```json
{
  "userId": "user_123",
  "mediaUrl": "https://cdn.example.com/image.jpg",
  "description": "Enjoying the beach!",
  "hashtags": ["beach", "travel"]
}
```

The media file is uploaded separately.

The post API stores a reference to the uploaded file.

---

## 7.3 Comment on a Post

### Endpoint

```http
POST /v1/comments
```

### Request Body

```json
{
  "userId": "user_123",
  "postId": "post_456",
  "comment": "Beautiful picture!"
}
```

The Comment Service saves the comment and triggers a notification event.

---

## 7.4 Like a Post

### Endpoint

```http
POST /v1/likes
```

### Request Body

```json
{
  "userId": "user_123",
  "postId": "post_456"
}
```

The Like Service records the like and updates the likes cache.

---

## 7.5 Follow a User

### Endpoint

```http
POST /v1/follow
```

### Request Body

```json
{
  "followerId": "user_123",
  "followeeId": "user_456"
}
```

The Follow Service stores the relationship.

---

## 7.6 Read Newsfeed

### Endpoint

```http
GET /v1/feeds/{userId}
```

### Example

```http
GET /v1/feeds/user_123
```

The Newsfeed Reader Service returns posts from followed accounts.

For large feeds, pagination should be added:

```http
GET /v1/feeds/user_123?limit=20&cursor=abc
```

---

# 8. Step 4 — High-Level Design

## Main Architecture Components

| Component | Responsibility |
|---|---|
| API Gateway | Routes incoming requests |
| Load Balancer | Distributes traffic |
| Post Writer Service | Creates posts |
| Posts DB | Stores post metadata |
| Follow Service | Manages relationships |
| Follow DB | Stores follower relationships |
| Message Queue | Transfers asynchronous events |
| Newsfeed Generator | Builds follower feeds |
| Feeds DB | Stores generated feed entries |
| Feed Cache | Provides fast feed access |
| Newsfeed Reader | Retrieves user feeds |
| Object Storage | Stores images and videos |
| CDN | Delivers media efficiently |
| Notification Service | Sends notifications |

---

# 9. High-Level Design — Follow User

## Flow

```text
Client
   |
   | POST /v1/follow
   v
API Gateway
   |
   v
Load Balancer
   |
   v
Follow Service
   |
   v
Follow DB
```

## Steps

1. User clicks Follow.
2. Client sends a POST request.
3. API Gateway receives the request.
4. Request reaches the Follow Service.
5. Follow Service stores the relationship.
6. Client receives confirmation.

### Follow Database

The source design uses a Graph Database.

Example:

```text
User A ---- follows ----> User B

User C ---- follows ----> User B
```

A graph database models users as nodes and follow relationships as edges.

---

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

# 14. High-Level Design — Read Newsfeed

Once feeds are precomputed, reading becomes much simpler.

## Architecture

```text
Client
   |
   v
API Gateway
   |
   v
Newsfeed Reader Service
   |
   v
Feed Cache
   |
   +-- HIT --> Return Feed
   |
   +-- MISS --> Feeds DB
                    |
                    v
                 Return Feed
```

## Steps

1. User opens Instagram.
2. Client requests the newsfeed.
3. API Gateway routes the request.
4. Newsfeed Reader checks Feed Cache.
5. If data exists, return it.
6. Otherwise, retrieve it from Feeds DB.
7. Return feed metadata to the client.

### Important

The newsfeed response should contain media references rather than entire image or video files.

Example:

```json
{
  "posts": [
    {
      "postId": "post_123",
      "userId": "user_456",
      "caption": "Hello!",
      "mediaUrl": "https://cdn.example.com/photo.jpg"
    }
  ]
}
```

The client uses the media URL to fetch the image or video separately.

---

# 15. CDN — Delivering Images and Videos

CDN stands for Content Delivery Network.

A CDN stores cacheable content at edge locations closer to users.

## Flow

```text
Instagram Client
       |
       v
      CDN
       |
       +-- Cache HIT
       |      |
       |      v
       |   Return Media
       |
       +-- Cache MISS
              |
              v
         Object Storage
              |
              v
         Return Media
```

## Why Use CDN?

- Reduces media loading time
- Reduces origin traffic
- Improves global performance
- Supports high-volume content delivery

### Example

A user in India requests an image.

Instead of always fetching the image from a distant origin server, a nearby CDN edge may serve the cached content.

---

# 16. High-Level Design — Create Image or Video Post

Uploading large media files through application servers can consume significant bandwidth and resources.

The source design uses **Pre-Signed URLs**.

## Architecture

```text
Client
   |
   | Request Upload URL
   v
API Gateway
   |
   v
Pre-Signed URL Service
   |
   v
Return Temporary Upload URL
   |
   v
Client Uploads Media
   |
   v
Object Storage
   |
   v
Client Creates Post
   |
   v
Post Writer Service
   |
   v
Posts DB
   |
   v
Message Queue
   |
   v
Newsfeed Generator
```

## Step-by-Step Flow

### Step 1: Request Upload URL

Client requests a pre-signed URL.

### Step 2: Generate URL

Pre-Signed URL Service generates a temporary authorized upload URL.

### Step 3: Upload Media

Client uploads the image or video directly to Object Storage.

### Step 4: Get Media Reference

Client obtains the uploaded object's identifier or URL.

### Step 5: Create Post

Client sends the media reference to Post Writer Service.

### Step 6: Save Metadata

Post Writer Service saves the post metadata in Posts DB.

### Step 7: Publish Event

A post-created event is sent to Message Queue.

### Step 8: Generate Feeds

Newsfeed Generator updates followers' feeds.

---

# 17. High-Level Design — Comment on a Post

## Architecture

```text
Client
   |
   v
API Gateway
   |
   v
Comment Service
   |
   +----> Comments DB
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

1. User submits a comment.
2. Comment Service receives the request.
3. Comment is stored in Comments DB.
4. Client receives confirmation.
5. A comment-created event is published.
6. Notification Service consumes the event.
7. Post owner receives a notification.

Example event:

```json
{
  "eventType": "COMMENT_CREATED",
  "postId": "post_123",
  "commentId": "comment_456",
  "userId": "user_789"
}
```

---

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

# 20. Data Modeling

## 20.1 Posts Schema

```json
{
  "postId": "post_123",
  "userId": "user_456",
  "text": "My first post",
  "mediaUrls": [
    "https://cdn.example.com/photo.jpg"
  ],
  "timestamp": 1720748150
}
```

### Important Fields

- postId
- userId
- text
- mediaUrls
- timestamp

### Index

```text
postId
```

This allows fast post lookup.

An additional index on `(userId, timestamp)` can support retrieving recent posts from a specific user.

---

## 20.2 Feeds Schema

```json
{
  "userId": "user_123",
  "feedItems": [
    {
      "postId": "post_789",
      "timestamp": 1720748150
    },
    {
      "postId": "post_456",
      "timestamp": 1720748100
    }
  ]
}
```

### Index

```text
userId
```

The source stores richer post data inside feed entries.

An alternative is to store mostly post references, reducing duplication.

For large-scale systems, avoid storing an unbounded feed array in one database record.

---

## 20.3 Comments Schema

```json
{
  "commentId": "comment_123",
  "userId": "user_456",
  "postId": "post_789",
  "comment": "Amazing photo!",
  "timestamp": 1720748150
}
```

### Index

```text
postId
```

For efficient pagination, a compound index such as `(postId, timestamp)` may be useful.

---

## 20.4 Likes Schema

```json
{
  "likeId": "like_123",
  "userId": "user_456",
  "postId": "post_789",
  "timestamp": 1720748150
}
```

### Common Queries

- Count likes for a post.
- Find users who liked a post.
- Check whether a user already liked a post.

Useful access keys:

```text
postId

(postId, userId)
```

The pair `(postId, userId)` can help enforce one like per user per post.

---

## 20.5 Follow Schema

```json
{
  "userId": "user_123",
  "followers": [
    "user_456",
    "user_789"
  ],
  "followees": [
    "user_111",
    "user_222"
  ]
}
```

### Common Queries

- Find followers of a user.
- Find accounts followed by a user.

For large-scale implementations, follower relationships should be stored in a structure that supports pagination and efficient lookups rather than relying on unlimited arrays.

---

# 21. Media Processing

Instagram supports different devices and network conditions.

The same original image or video may not be appropriate for every user.

## Problem

A high-resolution video may load slowly on a weak internet connection.

## Solution

Generate multiple media formats and resolutions.

### Architecture

```text
Original Media
      |
      v
Object Storage
      |
      v
Media Processing Service
      |
      +----> Low Resolution
      |
      +----> Medium Resolution
      |
      +----> High Resolution
      |
      v
Object Storage
      |
      v
CDN
      |
      v
Client
```

## Steps

1. Client uploads original media.
2. Object Storage stores the file.
3. Media Processing Service processes the file.
4. Different versions are generated.
5. Processed versions are stored.
6. CDN delivers the appropriate version.

### Example

```text
Slow Internet   -> 480p

Medium Internet -> 720p

Fast Internet   -> 1080p
```

For videos, adaptive bitrate streaming can switch between encoded renditions during playback.

This improves the viewing experience.

---

# 22. Pre-Signed URLs

## What Is a Pre-Signed URL?

A pre-signed URL provides temporary permission to perform a specific operation on an object in storage.

Example:

```text
Upload an image to Amazon S3
```

The client can upload directly to storage without sending the full file through the application server.

## Why Use Pre-Signed URLs?

### 1. Reduced Server Load

Application servers do not need to proxy the entire media upload.

### 2. Better Scalability

Object storage handles large file transfers.

### 3. Temporary Access

The URL expires after a configured period.

### 4. Controlled Permissions

The URL can authorize a specific upload operation and object location.

## Example Flow

```text
Client
   |
   | Request Upload URL
   v
Backend
   |
   | Generate Signed URL
   v
Client
   |
   | Upload File
   v
Amazon S3
```

### Security Considerations

- Short expiration times
- Validate file types
- Limit upload sizes
- Authenticate upload requests
- Verify uploaded objects
- Use private storage when appropriate

A pre-signed URL should be treated as a temporary bearer credential.

---

# 23. Important Bottlenecks

## 23.1 Celebrity Fan-Out Problem

Suppose a celebrity has 100 million followers.

If we use fan-out on write:

```text
1 New Post
    |
    v
100 Million Feed Updates
```

This creates a massive write workload.

### Solution

Use a hybrid fan-out approach.

- Normal users: Fan-out on write
- Celebrity users: Fan-out on read

---

## 23.2 Cache Failure

What happens if Redis becomes unavailable?

### Problem

Requests may suddenly hit Feeds DB.

### Solutions

- Redis replication
- Redis Cluster
- Database fallback
- Rate limiting
- Graceful degradation
- Request coalescing

---

## 23.3 Message Queue Failure

What if feed generation workers stop?

### Problem

New posts may not appear in followers' feeds.

### Solutions

- Durable message queues
- Retry mechanisms
- Dead-letter queues
- Monitoring
- Idempotent event processing

---

## 23.4 Database Overload

What if millions of users request feeds simultaneously?

### Solutions

- Cache frequently accessed feeds
- Partition data
- Use read replicas where suitable
- Optimize queries
- Add capacity based on load testing

---

## 23.5 Duplicate Events

A message queue may deliver the same event more than once.

### Problem

The same post could be inserted twice into a user's feed.

### Solution

Make feed updates idempotent.

Example:

```text
Feed Entry Identity:

(userId, postId)
```

Before inserting, ensure the entry does not already exist.

---

# 24. Complete Instagram Newsfeed Architecture

```text
                        CLIENT
                           |
                           v
                      API GATEWAY
                           |
                           v
                      LOAD BALANCER
                           |
       +-------------------+-------------------+
       |                   |                   |
       v                   v                   v
  POST SERVICE       FOLLOW SERVICE      FEED READER
       |                   |                   |
       v                   v                   v
    POSTS DB            FOLLOW DB          FEED CACHE
       |                   |                   |
       |                   |                   v
       |                   |                FEEDS DB
       |
       v
   MESSAGE QUEUE
       |
       v
  NEWSFEED GENERATOR
       |
       +----------> FOLLOW DB
       |
       +----------> POSTS DB
       |
       v
    FEEDS DB
       |
       v
    FEED CACHE


MEDIA UPLOAD FLOW:

CLIENT
   |
   v
PRE-SIGNED URL SERVICE
   |
   v
OBJECT STORAGE
   |
   v
MEDIA PROCESSING
   |
   v
OBJECT STORAGE
   |
   v
CDN
   |
   v
CLIENT


LIKE / COMMENT FLOW:

CLIENT
   |
   v
LIKE / COMMENT SERVICE
   |
   +----> DATABASE
   |
   +----> CACHE (LIKE COUNTS)
   |
   v
MESSAGE QUEUE
   |
   v
NOTIFICATION SERVICE
   |
   v
POST OWNER
```

---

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

# Final Takeaway

The most important concept in Instagram Newsfeed System Design is:

**Precompute feeds asynchronously and serve them efficiently.**

```text
POST CREATION
      |
      v
SAVE POST
      |
      v
MESSAGE QUEUE
      |
      v
NEWSFEED GENERATOR
      |
      v
UPDATE FOLLOWERS' FEEDS
      |
      v
FEEDS DB + CACHE
      |
      v
FAST NEWSFEED READ
```

This design reduces work during feed reads, while asynchronous processing handles feed distribution in the background.

At very large scale, use hybrid fan-out, partitioned storage, reliable event processing, and appropriate caching strategies to control the cost of maintaining those feeds.
 