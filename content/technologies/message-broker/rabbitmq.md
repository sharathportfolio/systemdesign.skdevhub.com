# RabbitMQ

## Operational reference

**Category:** Message broker. Exchanges route messages to queues with acknowledgements.

### Access patterns and use cases

Background tasks. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Kafka for retained replay. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

Follow the installation and configuration guide for the selected version. Use a non-production environment, enable least-privilege access, run a representative workload and verify metrics before rollout.

### References

[Official documentation](https://www.rabbitmq.com/docs)
