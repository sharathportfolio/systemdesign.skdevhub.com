# 17. Scaling Strategies

## 17.1 Load Balancing

A load balancer distributes incoming requests across multiple servers.

```text
             Users
               |
               v
          Load Balancer
               |
      +--------+--------+
      |        |        |
      v        v        v
   Server 1 Server 2 Server 3
```

Benefits:

- Better resource utilization
- Fault tolerance
- Improved availability
- Horizontal scaling

---

## 17.2 Database Replication

Replication maintains copies of data across database nodes.

Example:

```text
         Primary Database
                |
        +-------+-------+
        |               |
        v               v
    Replica 1       Replica 2
```

Possible usage:

- Writes go to primary
- Reads may go to replicas

Benefits:

- Read scalability
- Redundancy
- Improved availability

Challenges:

- Replication lag
- Failover complexity
- Consistency management

---

## 17.3 Database Sharding

Sharding distributes data across multiple database partitions or nodes.

Example:

```text
             Users
               |
               v
           Shard Router
               |
       +-------+-------+
       |       |       |
       v       v       v
    Shard 1 Shard 2 Shard 3
```

Possible shard key:

```text
user_id
```

Example:

```text
hash(user_id) % number_of_shards
```

This illustrates simple hash-based distribution.

Production systems often use more sophisticated partitioning strategies to reduce data movement during scaling.

Benefits:

- Distributes storage
- Distributes query load
- Supports larger datasets

Challenges:

- Cross-shard queries
- Rebalancing
- Hot partitions
- Distributed transactions

---

## 17.4 CDN (Content Delivery Network)

A CDN caches static and cacheable content closer to users.

Common content:

- Images
- Videos
- JavaScript files
- CSS files
- Static documents

### Example

Without CDN:

```text
India User
    |
    v
Origin Server in USA
```

With CDN:

```text
India User
    |
    v
Nearby CDN Edge
    |
    v
Cached Content
```

Benefits:

- Lower latency
- Reduced origin load
- Improved global delivery
- Lower origin bandwidth usage

---

## 17.5 Message Queues

Message queues help decouple services and support asynchronous processing.

Examples:

- RabbitMQ
- Amazon SQS
- Apache Kafka (distributed event streaming)

### Example: Video Upload

```text
User Uploads Video
        |
        v
Upload Service
        |
        v
Object Storage
        |
        v
Event / Message Queue
        |
        v
Video Processing Workers
        |
        v
Transcoded Video
        |
        v
CDN / Storage
```

Benefits:

- Asynchronous processing
- Better fault isolation
- Traffic buffering
- Independent worker scaling

Important considerations:

- Message retries
- Duplicate processing
- Idempotency
- Ordering
- Dead-letter queues
- Backpressure

---


## STEP 6: Identify Bottlenecks

Ask:

- What happens if traffic increases 10x?
- What if Redis becomes unavailable?
- What if the database primary fails?
- What if a message queue is overloaded?
- What if one region goes offline?
- What if millions of users access the same content?

Explain possible solutions and tradeoffs.

---

## STEP 7: Discuss Tradeoffs

Every architecture has tradeoffs.

Examples:

| Decision | Benefit | Tradeoff |
|---|---|---|
| Redis caching | Low latency | Stale data and memory cost |
| Read replicas | Read scalability | Replication lag |
| Sharding | Horizontal data scaling | Operational complexity |
| Microservices | Independent deployment | Distributed-system complexity |
| CDN | Faster global delivery | Cache invalidation |
| Async processing | Fast request acknowledgment | Eventual completion |
| Multi-region deployment | Regional resilience | Higher cost and complexity |

A technical design explains **why** a particular decision is appropriate.

---


# 19. Complete System Design Checklist

## Requirements

- Identify users
- Define functional requirements
- Define non-functional requirements
- Clarify scope
- Define performance targets

## Capacity Estimation

- DAU and MAU
- Average RPS
- Peak RPS
- Read/write ratio
- Storage requirements
- Cache requirements
- Network bandwidth
- Server capacity

## API Design

- HTTP methods
- Endpoints
- Request/response contracts
- Authentication
- Pagination
- Rate limiting
- Error handling

## High-Level Design

- Client architecture
- Load balancing
- Application services
- Database
- Caching
- Message queues
- Object storage
- CDN

## Deep Dive

- Database indexing
- Replication
- Sharding
- Cache invalidation
- Consistency model
- Failure handling
- Monitoring
- Security
- Disaster recovery

## Final Validation

- Can the system handle peak traffic?
- Can it scale horizontally?
- Are there single points of failure?
- Can it recover from failures?
- Is the data sufficiently durable?
- Are latency targets realistic?
- Is the architecture cost-efficient?
- Have major tradeoffs been explained?

---

