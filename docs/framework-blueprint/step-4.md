# 10. STEP 5: Deep Dive / Detailed Design

After completing the high-level design, explore the most challenging components.

## Important Topics

### Database Design

- Schema design
- Primary keys
- Foreign keys
- Indexing
- Partitioning
- Sharding
- Replication

### Caching

- Cache-aside
- Write-through
- Write-behind
- TTL
- Cache invalidation
- Eviction policies

### Distributed Systems

- Consistency models
- Replication
- Leader election
- Distributed transactions
- Fault tolerance
- Idempotency

### Performance

- Query optimization
- Connection pooling
- Async processing
- Batch processing
- Load balancing

### Reliability

- Retries
- Timeouts
- Circuit breakers
- Dead-letter queues
- Disaster recovery

### Observability

- Logging
- Metrics
- Distributed tracing
- Alerts
- Health checks

---

# 11. Database Selection

Database selection is one of the most important system design decisions.

Choose a database based on workload and data requirements.

## Questions to Ask

1. Is the data structured or flexible?
2. Do we need complex queries?
3. Do we need joins?
4. Are ACID transactions required?
5. What is the read/write ratio?
6. How much data will we store?
7. What consistency guarantees are required?
8. What are the expected access patterns?
9. How will the database scale?

---

# 12. SQL vs NoSQL

## SQL Databases

Examples:

- PostgreSQL
- MySQL
- SQL Server

### Characteristics

- Relational data model
- Defined schema
- SQL queries
- Joins
- ACID transactions
- Strong data integrity capabilities

### Best Use Cases

- Banking
- E-commerce orders
- Payment systems
- Inventory management
- Applications with complex relationships

### Example

```sql
SELECT
    users.name,
    orders.total
FROM users
JOIN orders
    ON users.id = orders.user_id
WHERE orders.total > 1000;
```

SQL databases are particularly useful when relationships and transactional correctness matter.

---

## NoSQL Databases

Examples:

- MongoDB
- Cassandra
- DynamoDB
- Redis

NoSQL is a broad category containing different database models.

### Types

**Document databases**
- MongoDB

**Wide-column databases**
- Cassandra

**Key-value databases**
- Redis
- DynamoDB

**Graph databases**
- Neo4j

### Common Characteristics

Depending on the database:

- Flexible data models
- Horizontal scaling capabilities
- Distributed storage
- High-throughput access patterns
- Specialized query models

### Best Use Cases

- Event ingestion
- Large-scale key-value lookups
- Flexible document storage
- Distributed telemetry
- Specific high-volume workloads

---

## SQL vs NoSQL Comparison

| Requirement | Common Starting Point |
|---|---|
| Complex joins | SQL |
| Relational data | SQL |
| Multi-row ACID transactions | SQL |
| Financial transactions | SQL |
| Flexible documents | Document NoSQL |
| Large-scale event writes | Cassandra |
| Fast key-value access | Redis |
| Graph relationships | Graph DB |
| Globally distributed key-value data | DynamoDB / similar |

### Important Corrections

**Myth 1: NoSQL is always faster.**

False.

Performance depends on indexes, queries, data model, hardware, and workload.

**Myth 2: SQL cannot scale horizontally.**

False.

SQL systems can use partitioning, sharding, distributed SQL, and read replicas.

**Myth 3: Frequently changing data requires NoSQL.**

False.

Update frequency alone does not determine database selection.

**Myth 4: NoSQL does not support ACID.**

False.

Some NoSQL databases support transactions with varying scopes and guarantees.

---

# 13. Why Cache Memory?

Accessing data directly from a database may involve:

- Network communication
- Disk access
- Query execution
- Index traversal
- Data serialization

Repeatedly querying the database for the same data can increase latency and database load.

Caching stores frequently accessed or expensive-to-compute data in a faster storage layer.

## Benefits of Caching

- Lower response latency
- Reduced database load
- Improved throughput
- Better scalability
- Reduced repeated computation

## Example

Without Cache:

```text
Client
  |
  v
Application Server
  |
  v
Database
  |
  v
Response
```

With Cache:

```text
Client
  |
  v
Application Server
  |
  v
Redis Cache
  |
  +-- Cache Hit --> Return Data
  |
  +-- Cache Miss
          |
          v
       Database
          |
          v
      Update Cache
          |
          v
       Response
```

---

# 14. Redis Architecture

Redis is an in-memory data store commonly used for:

- Caching
- Session storage
- Rate limiting
- Counters
- Leaderboards
- Queues and streams

Redis primarily serves data from RAM.

It can optionally persist data to disk for recovery.

## 14.1 RAM (Memory)

Redis keeps its active dataset in memory.

Advantages:

- Very fast access
- Low latency
- High throughput

Disadvantages:

- RAM is relatively expensive
- Dataset size is constrained by available memory
- Memory pressure requires careful management

---

## 14.2 Disk Persistence

Redis can save data to disk using persistence mechanisms.

Disk persistence is mainly used for recovery, not as the normal access path for cached keys.

Two important mechanisms:

1. RDB snapshots
2. AOF persistence

---

# 15. Redis Persistence

## 15.1 RDB (Redis Database Snapshot)

RDB periodically saves a snapshot of the Redis dataset.

The default snapshot file is commonly named:

```text
dump.rdb
```

### How It Works

```text
Redis Memory
     |
     v
Snapshot Created
     |
     v
RDB File on Disk
     |
     v
Redis Restart
     |
     v
Load Snapshot
```

### Example

Assume snapshots are taken every 5 minutes.

```text
10:00 -> Snapshot
10:05 -> Snapshot
10:10 -> Snapshot
10:12 -> Redis crashes
```

If the latest valid snapshot was created at 10:10, changes after that snapshot may be lost.

### Advantages

- Compact backups
- Faster recovery for many workloads
- Lower ongoing disk-write overhead

### Disadvantages

- Possible loss of recent changes
- Snapshot creation consumes resources

---

## 15.2 AOF (Append Only File)

AOF records write operations so Redis can reconstruct the dataset after restarting.

### Example

```text
SET user:1 "John"

SET user:2 "Alex"

INCR post:views:100
```

These operations can be recorded in the append-only log.

During recovery, Redis replays the persisted operations.

### AOF Durability Policies

**appendfsync always**

Synchronize every write operation to disk.

- Stronger durability
- Higher overhead

**appendfsync everysec**

Synchronize approximately once per second.

- Common performance/durability tradeoff
- Recent writes may be lost during a crash

**appendfsync no**

Let the operating system determine synchronization timing.

- Less synchronization overhead
- Potentially larger data-loss window

### RDB vs AOF

| Feature | RDB | AOF |
|---|---|---|
| Mechanism | Dataset snapshots | Write-operation log |
| Recovery | Load snapshot | Replay persisted operations |
| Data loss risk | Since last snapshot | Depends on fsync policy |
| File size | Often smaller | Often larger |
| Performance overhead | Periodic snapshot work | Ongoing write logging |

Redis can use both RDB and AOF.

**Important:** Persistence improves recoverability but does not replace replication, backups, or a complete durability strategy.

---

# 16. Cache Selection and Strategies

Caching requires more than choosing Redis.

We must decide:

- What data to cache
- How long to cache it
- When to invalidate it
- What happens on a cache miss
- How to handle stale data
- How to handle cache failures

## 16.1 Cache-Aside (Lazy Loading)

The application checks the cache first.

If the data is missing, it loads the data from the database and stores it in the cache.

```text
Request
   |
   v
Check Cache
   |
   +-- HIT --> Return Data
   |
   +-- MISS --> Query Database
                    |
                    v
                Update Cache
                    |
                    v
                Return Data
```

### Advantages

- Simple
- Only requested data gets cached
- Good for read-heavy workloads

### Disadvantages

- Cache misses are slower
- Stale data is possible
- Cache stampedes can occur

---

## 16.2 Write-Through Cache

Data is written through the caching layer to the database.

```text
Application
     |
     v
Caching Layer
     |
     v
Database
```

The write is considered successful only after the required storage operations succeed.

### Advantages

- Cache and database can remain synchronized
- Subsequent reads are fast

### Disadvantages

- Higher write latency
- Cache may store rarely accessed data
- Failure handling is more complex

---

## 16.3 Write-Behind (Write-Back)

Data is written to the cache first.

Database updates happen asynchronously.

```text
Application
     |
     v
Cache
     |
     v
Async Database Write
```

### Advantages

- Fast writes
- Supports batching

### Disadvantages

- Risk of data loss before persistence
- More complex recovery
- Requires durable buffering for critical data

---

## 16.4 Cache Eviction Policies

When cache memory becomes full, some entries may need to be removed.

### LRU

Least Recently Used.

Removes entries that have not been accessed recently.

### LFU

Least Frequently Used.

Removes entries accessed least frequently.

### TTL

Time To Live.

Defines how long a cached entry remains valid.

Example:

```text
Cache Key: user:123

TTL: 300 seconds
```

The entry expires after approximately 5 minutes.

TTL is an expiration mechanism, not a complete eviction policy by itself.

---

## 16.5 Common Cache Problems

### Cache Stampede

Many requests attempt to regenerate the same expired or missing data simultaneously.

Solutions:

- Request coalescing
- Locking
- TTL jitter
- Stale-while-revalidate

### Cache Penetration

Requests repeatedly ask for nonexistent data.

Solutions:

- Negative caching
- Input validation
- Bloom filters where appropriate

### Cache Avalanche

Many cache entries expire around the same time, creating a sudden database load.

Solutions:

- Randomized TTL
- Cache warming
- Rate limiting
- Staggered expiration

### Stale Cache

The cache returns outdated information.

Solutions:

- Invalidate on writes
- Version cache keys
- Use TTL
- Event-based invalidation

---

