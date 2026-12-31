# 1. Introduction to System Design

System design is the process of defining the architecture, components, databases, APIs, infrastructure, and communication mechanisms required to build a software application.

The primary goal is to design systems that are:

- Scalable
- Reliable
- Highly available
- Secure
- Maintainable
- Cost-efficient
- High-performing

## Example Systems

- YouTube
- Instagram
- WhatsApp
- Netflix
- Twitter / X
- Uber
- Amazon
- URL Shortener
- Notification System

Every system has different requirements.

For example:

**Instagram**
- High read traffic
- Newsfeed generation
- Image and video storage
- Likes and comments
- Content recommendations

**WhatsApp**
- Real-time messaging
- Low latency
- High availability
- Reliable message delivery

**YouTube**
- Large-scale video storage
- Video processing
- Adaptive video streaming
- Global content delivery
- High bandwidth requirements

---

# 2. STEP 1: Requirement Gathering

Before designing any system, understand the problem.

Do not immediately jump into choosing databases, microservices, or technologies.

First, clarify what the system needs to accomplish.

## Important Questions

1. What does the system do?
2. Who are the users?
3. What are the must-have features?
4. What features are out of scope?
5. How many users will use the system?
6. What performance is expected?
7. What availability is required?
8. Are there any security requirements?

Requirements are divided into two categories:

1. Functional Requirements
2. Non-Functional Requirements

---

# 3. Functional Requirements (FR)

Functional requirements describe **WHAT the system should do**.

They define the features and operations available to users.

## Example: Instagram

The system should allow users to:

- Register and log in
- Create posts
- Upload images and videos
- Follow and unfollow users
- Like posts
- Comment on posts
- View a personalized newsfeed
- Search for users
- Receive notifications

## Example: YouTube

The system should allow users to:

- Upload videos
- Watch videos
- Like and dislike videos
- Comment on videos
- Subscribe to channels
- Search for videos
- View recommendations

---

# 4. Non-Functional Requirements (NFR)

Non-functional requirements describe **HOW WELL the system should perform**.

They define the quality, performance, reliability, and operational expectations of the system.

## 4.1 Availability

Availability measures how often the system is accessible and operational.

Example requirement:

> The system should provide 99.99% availability.

### Availability Levels

| Availability | Approx. Downtime / Year |
|---|---|
| 99% | 3.65 days |
| 99.9% | 8.76 hours |
| 99.99% | 52.56 minutes |
| 99.999% | 5.26 minutes |

### How to Improve Availability

- Load balancing
- Server redundancy
- Database replication
- Automatic failover
- Multi-zone deployment
- Health checks
- Disaster recovery

**Example:**

If one application server fails, another healthy server should continue serving requests.

---

## 4.2 Consistency

Consistency describes how data updates become visible across different parts of a distributed system.

### Strong Consistency

After a successful write, subsequent reads observe the latest committed value.

Example:

- Bank balance updates
- Financial transactions
- Inventory reservations

### Eventual Consistency

After an update, replicas may temporarily contain older data.

If no new updates occur and the system recovers from failures, replicas eventually converge.

Example:

A user uploads a post.

The post may take a short time to appear in followers' feeds.

A possible product requirement:

> New posts should appear in followers' feeds within 2 seconds under normal conditions.

**Important:** Eventual consistency itself does not guarantee a 2-second delay.

The delay must be defined as a separate performance target.

### When to Use

Strong consistency:
- Financial transactions
- Critical account updates
- Inventory correctness

Eventual consistency:
- Social media feeds
- View counters
- Likes
- Analytics dashboards
- Search indexing

---

## 4.3 Low Latency

Latency is the time required to process and respond to a request.

Example:

When a user clicks the Home button, the newsfeed should load quickly.

### Example Performance Targets

| Operation | Example Target |
|---|---|
| API response | p95 < 200 ms |
| Newsfeed loading | p95 < 2 seconds |
| Search suggestions | p95 < 150 ms |
| Sending a message | p95 < 300 ms |

These are illustrative targets, not universal standards.

### How to Reduce Latency

- Caching
- Database indexing
- Content Delivery Network (CDN)
- Efficient database queries
- Connection pooling
- Load balancing
- Reducing unnecessary network calls

### Percentile Latency

**p95 latency = 200 ms**

This means 95% of measured requests complete within 200 ms.

**p99 latency = 500 ms**

This means 99% of measured requests complete within 500 ms.

Percentiles are often more useful than averages because they expose slow requests.

---

## 4.4 Scalability

Scalability is the ability of a system to handle increasing traffic, users, and data.

Example:

A video streaming platform should support:

- Millions of viewers
- Thousands of simultaneous uploads
- Increasing storage requirements
- Global users
- Traffic spikes during popular events

### Vertical Scaling

Increase the resources of an existing server.

Examples:

- Increase RAM
- Increase CPU
- Upgrade storage

Advantages:
- Simple to implement
- Fewer infrastructure changes

Disadvantages:
- Hardware limits
- Potential single point of failure
- Expensive at large scale

### Horizontal Scaling

Add more servers to distribute the workload.

Example:

1 server → 5 servers → 20 servers

Advantages:
- Better scalability
- Improved fault tolerance
- Supports large traffic volumes

Disadvantages:
- More infrastructure complexity
- Requires load balancing
- Distributed data management

---

## 4.5 Extensibility

Extensibility means the system can support new features without requiring major architectural changes.

Example:

An Instagram-like application initially supports:

- Posts
- Likes
- Comments

Later, we want to introduce:

- Comment replies
- Post recommendations
- Advertisements
- Stories
- Live streaming

A well-designed architecture should make these additions manageable.

### How to Improve Extensibility

- Modular architecture
- Clear API contracts
- Loose coupling
- Separation of concerns
- Event-driven communication
- Well-defined service boundaries

---

## 4.6 Usability

Usability measures how easy and intuitive the application is for users.

Example:

For a newsfeed system:

- Content should be easy to discover
- Navigation should be intuitive
- Loading indicators should provide feedback
- Errors should be understandable
- The interface should be accessible

Usability focuses on the effectiveness and ease of interaction.

---

## 4.7 User Experience (UX)

User experience describes the overall quality of interaction with the application.

Example: Video Streaming

If a user has a strong internet connection, the system should provide high-quality video when supported by the device and available content.

If the connection becomes slower, the system should adapt.

### Adaptive Bitrate Streaming

Video quality automatically changes based on:

- Network speed
- Device capabilities
- Buffer health
- Available video resolutions

Example:

Fast internet → 1080p or 4K

Moderate internet → 720p

Slow internet → 360p or 240p

This helps reduce buffering.

---

## 4.8 Security

Security protects the system, users, and stored information from unauthorized access.

### Important Security Requirements

- Authentication
- Authorization
- HTTPS / TLS
- Data encryption
- Input validation
- Rate limiting
- Secure password hashing
- Access control
- Audit logging

### Example: Video Platform

Creators upload videos.

The system should:

- Prevent unauthorized access to private videos
- Protect user accounts
- Validate uploaded files
- Restrict access based on permissions
- Use signed URLs for protected media

**Note:** Encryption and access control reduce unauthorized access but cannot completely eliminate piracy.

---

## 4.9 Storage Reliability

Storage reliability ensures that stored information remains durable and recoverable.

Example:

A creator uploads a video.

The system should not permanently lose the video because one storage server fails.

### Techniques

- Data replication
- Backups
- Object storage
- Checksums
- Multi-zone redundancy
- Disaster recovery
- Restore testing

### Reliability vs Availability

**Availability:** Can users access the system?

**Durability:** Will stored data survive failures?

A system can be available while temporarily serving stale data.

A system can also preserve data while being temporarily unavailable.

---

