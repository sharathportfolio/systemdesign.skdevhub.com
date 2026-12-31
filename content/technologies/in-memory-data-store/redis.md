# Redis

## Operational reference

**Category:** In-memory data store. Strings, hashes, sorted sets and TTL enable low-latency access.

### Access patterns and use cases

Cache, counters, rate limits. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Memcached; avoid treating volatile cache as the sole source of truth. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
SET url:abc https://example.com EX 300
GET url:abc
DEL url:abc
```

### References

[Official documentation](https://redis.io/docs/latest/)
