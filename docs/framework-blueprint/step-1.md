# 5. STEP 2: Capacity Estimation

Capacity estimation determines the infrastructure resources required to support expected system usage.

It helps answer:

- How many servers are required?
- How many databases are needed?
- How much storage is required?
- How much cache memory is required?
- How much network bandwidth is required?
- What traffic peaks should we expect?
- How much will the infrastructure cost?

Capacity estimation helps us understand the **scale of the problem** before choosing an architecture.

---

# 6. Why Capacity Estimation Matters

## 6.1 Determine Infrastructure Requirements

Capacity estimation helps identify:

- Application server capacity
- Database capacity
- Cache capacity
- Storage capacity
- Network requirements

Instead of guessing the infrastructure, we calculate an approximate starting point.

---

## 6.2 Cost Management

Infrastructure costs depend on:

- Compute resources
- Database resources
- Storage
- Bandwidth
- Cache memory
- Replication
- Monitoring

Overestimating capacity can waste money.

Underestimating capacity can cause outages and performance problems.

The goal is to balance performance and cost.

---

## 6.3 Hardware and Technology Selection

Capacity estimation helps determine:

- CPU requirements
- RAM requirements
- Disk capacity
- SSD vs HDD
- Network throughput
- Server instance types

Example:

A caching system may require memory-optimized servers.

A video processing system may require CPU- or GPU-intensive workers.

---

## 6.4 Identify Read-Heavy vs Write-Heavy Systems

### Read-Heavy System

A system where read requests significantly exceed write requests.

Examples:

- News websites
- Product catalogs
- Public profiles
- Video metadata retrieval

Possible optimizations:

- Redis caching
- Database indexing
- Read replicas
- CDN
- Query optimization

PostgreSQL with indexing and read replicas can be a good option.

### Write-Heavy System

A system receiving a large number of writes.

Examples:

- Event logging
- Telemetry ingestion
- IoT data collection
- Activity tracking

Possible technologies:

- Apache Cassandra
- Kafka for event ingestion
- Partitioned databases
- Batched writes

Cassandra can be suitable for high-volume distributed writes with appropriate access patterns.

**Important:**

Read-heavy does not automatically mean SQL.

Write-heavy does not automatically mean NoSQL.

Database selection also depends on query patterns, consistency, transactions, data relationships, and operational requirements.

---

## 6.5 Prevent Architectural Failures

Without capacity estimation, developers may:

1. Select an unsuitable database
2. Underestimate peak traffic
3. Allocate insufficient memory
4. Underestimate storage growth
5. Ignore bandwidth costs
6. Create database bottlenecks
7. Build systems that fail during peak usage

Capacity estimation ensures that the proposed architecture has a realistic chance of handling production traffic.

However, estimates must be validated through load testing and real-world monitoring.

---

# 7. Capacity Estimation: Important Metrics

## 7.1 Daily Active Users (DAU)

The number of unique users who use the application in one day.

Example:

DAU = 1,000,000 users

## 7.2 Monthly Active Users (MAU)

The number of unique users who use the application in one month.

Example:

MAU = 10,000,000 users

MAU is not the sum of DAU because the same user may be active on multiple days.

---

## 7.3 Throughput

Throughput measures how many operations the system processes per unit of time.

Common metrics:

- Requests per second (RPS)
- Queries per second (QPS)
- Writes per second
- Reads per second
- Events per second

### Example

Assumptions:

DAU = 1,000,000

Requests per user per day = 100

Total daily requests:

```text
1,000,000 × 100
= 100,000,000 requests/day
```

Average RPS:

```text
RPS = Total Daily Requests / 86,400

RPS = 100,000,000 / 86,400

RPS ≈ 1,157
```

Average traffic is approximately:

**1,157 requests/second**

### Peak Traffic

Real-world traffic is not evenly distributed.

Assume peak traffic is 5 times average traffic.

```text
Peak RPS = Average RPS × Peak Factor

Peak RPS = 1,157 × 5

Peak RPS ≈ 5,785
```

The architecture should be evaluated against peak traffic, not just average traffic.

---

## 7.4 Read and Write Throughput

Assume:

Total requests = 100 million/day

Read requests = 80%

Write requests = 20%

### Read Requests

```text
Daily Reads = 100M × 0.80
            = 80M

Read RPS = 80M / 86,400
         ≈ 926
```

### Write Requests

```text
Daily Writes = 100M × 0.20
             = 20M

Write RPS = 20M / 86,400
          ≈ 231
```

### Read-to-Write Ratio

```text
Read : Write = 80 : 20

Read : Write = 4 : 1
```

This is a read-heavy workload.

Possible optimizations:

- Redis
- Read replicas
- Database indexing
- CDN for cacheable content

---

## 7.5 Storage Estimation

Storage estimation calculates how much data the system will generate over time.

### Formula

```text
Daily Storage =
    Number of New Records × Average Record Size
```

### Example: Social Media Posts

Assume:

New posts per day = 1,000,000

Average metadata size = 2 KB

```text
Daily Storage = 1,000,000 × 2 KB

Daily Storage ≈ 2 GB/day
```

### Yearly Storage

```text
Yearly Storage = 2 GB × 365

Yearly Storage ≈ 730 GB
```

This estimates logical post metadata only.

Real storage requirements may also include:

- Database indexes
- Replication
- Backups
- Logs
- Media files
- Storage overhead

### Replication Example

If data is replicated three times:

```text
730 GB × 3 = 2.19 TB
```

Approximately 2.19 TB of physical storage is required for those copies, excluding additional overhead.

---

## 7.6 Cache Memory Estimation

Cache memory stores frequently accessed data to reduce latency and database load.

### Example

Assume:

Daily reads = 80 million

Frequently accessed data = 20% of the distinct working dataset

Estimated hot dataset = 10 GB

If we want to cache this dataset:

```text
Required Cache Data ≈ 10 GB
```

Additional memory is needed for:

- Key metadata
- Redis internal structures
- Fragmentation
- Operational headroom

The final memory allocation should be based on measured object sizes and workload behavior.

**Important:** A percentage of requests is not directly equal to a percentage of dataset bytes.

Cache sizing depends on the actual working set, object sizes, TTLs, and eviction policy.

---

## 7.7 Network and Bandwidth Estimation

Bandwidth measures how much data moves through the network per second.

Two important directions:

### Ingress

Data entering the system.

Examples:

- Image uploads
- Video uploads
- API requests
- File uploads

### Egress

Data leaving the system.

Examples:

- Video streaming
- Image downloads
- API responses
- CDN delivery

### Formula

```text
Bandwidth (bytes/sec) =
    Requests/sec × Average Payload Size
```

### Example

Assume:

Peak RPS = 5,000

Average response size = 100 KB

```text
Bandwidth = 5,000 × 100 KB

Bandwidth = 500,000 KB/sec

Bandwidth ≈ 500 MB/sec
```

Convert to bits:

```text
500 MB/sec × 8 ≈ 4 Gbps
```

Approximate outgoing bandwidth:

**4 Gbps**

This is payload throughput and excludes protocol overhead, retransmissions, and other network traffic.

For video platforms, bandwidth can become one of the largest infrastructure costs.

---

## 7.8 Server Estimation

Assume:

Peak traffic = 6,000 RPS

One application server can reliably handle 500 RPS at the desired latency.

Target utilization = 70%

### Formula

```text
Required Servers =
    Peak RPS / (Server Capacity × Target Utilization)
```

### Calculation

```text
Required Servers =
    6,000 / (500 × 0.70)

= 17.14
```

Round up:

**18 application servers**

This is an initial estimate.

Additional redundancy may be required to survive server or availability-zone failures.

Real server capacity should be measured through benchmarking and load testing.

---

