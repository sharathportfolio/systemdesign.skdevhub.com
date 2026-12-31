# Elasticsearch

## Operational reference

**Category:** Search engine. Inverted indexes and shards enable text search and aggregations.

### Access patterns and use cases

Catalog and log search. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

OpenSearch or database text search; maintain index freshness. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

Follow the installation and configuration guide for the selected version. Use a non-production environment, enable least-privilege access, run a representative workload and verify metrics before rollout.

### References

[Official documentation](https://www.elastic.co/docs)
