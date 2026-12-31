# MySQL

## Operational reference

**Category:** Relational database. InnoDB uses transactional storage and B-tree indexes.

### Access patterns and use cases

Accounts and catalogs. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

PostgreSQL; choose by workload and operations. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
CREATE INDEX idx_orders_customer ON orders(customer_id, created_at);
EXPLAIN SELECT * FROM orders WHERE customer_id = 42;
```

### References

[Official documentation](https://dev.mysql.com/doc/)
