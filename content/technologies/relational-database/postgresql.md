# PostgreSQL

## Operational reference

**Category:** Relational database. SQL, MVCC, WAL and indexes support transactions and rich queries.

### Access patterns and use cases

Orders, URL metadata, constraints. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Cassandra for partitioned access; avoid cross-shard joins at high scale. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
CREATE INDEX posts_author_time ON posts(author_id, created_at DESC);
EXPLAIN ANALYZE SELECT * FROM posts WHERE author_id = 42 ORDER BY created_at DESC LIMIT 20;
```

### References

[Official documentation](https://www.postgresql.org/docs/)
