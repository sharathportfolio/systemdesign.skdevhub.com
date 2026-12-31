# DynamoDB

## Operational reference

**Category:** Managed key-value/document database. Partition and sort keys define efficient access patterns.

### Access patterns and use cases

Serverless URL lookups. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Cassandra or relational stores; plan secondary indexes. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

Follow the installation and configuration guide for the selected version. Use a non-production environment, enable least-privilege access, run a representative workload and verify metrics before rollout.

### References

[Official documentation](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)
