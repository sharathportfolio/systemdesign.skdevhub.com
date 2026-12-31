# 12. Problems with basic design

Identify single-server failure and workload contention.

**Reference:** pp. 16–18.

## Problems

Single point of failure, volatile local data, shared processing bottlenecks.

## Improvement

Load balancing, durable database and specialized responsibilities. Modules may initially remain in a monolith.

## Visual scenes

### Single server

A single instance concentrates work and failure.

```text
Clients > Single notification server > Delivery providers
```

### Improved

Replicate the service and persist data.

```text
Clients > Load balancer > Notification A + Notification B > Database
```

