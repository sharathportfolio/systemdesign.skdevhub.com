# MongoDB

## Operational reference

**Category:** Document database. BSON documents, indexes and shard keys model aggregate-shaped data.

### Access patterns and use cases

Flexible metadata. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

PostgreSQL JSON or DynamoDB; avoid unbounded arrays. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
db.posts.createIndex({authorId: 1, createdAt: -1})
```

### References

[Official documentation](https://www.mongodb.com/docs/)
