# 9. STEP 4: High-Level Design (HLD)

High-level design describes the overall system architecture.

It focuses on major components and how they communicate.

## Common Components

- Client applications
- DNS
- CDN
- Load balancer
- API gateway
- Application servers
- Databases
- Cache
- Message queue
- Object storage
- Background workers

## Example: Social Media Newsfeed

```text
                 USERS
                   |
                   v
              DNS / CDN
                   |
                   v
             Load Balancer
                   |
                   v
              API Gateway
                   |
                   v
           Application Servers
                   |
          +--------+---------+
          |        |         |
          v        v         v
        Redis   Database   Message Queue
        Cache                |
                             v
                      Background Workers
```

### Request Flow

1. User opens the application.
2. Client sends an API request.
3. Load balancer routes the request.
4. Application server processes the request.
5. Server checks Redis cache.
6. If data exists, return cached data.
7. Otherwise, fetch data from the database.
8. Optionally populate the cache.
9. Return the response to the client.

This is a simplified architecture.

Production systems may also require authentication, monitoring, service discovery, and failure-handling mechanisms.

---

