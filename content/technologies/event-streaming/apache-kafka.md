# Apache Kafka

## Operational reference

**Category:** Event streaming. Partitioned durable logs with consumer offsets and replay.

### Access patterns and use cases

Feed events and analytics. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

SQS or RabbitMQ for task queues; order is per partition. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
# inspect consumer group lag
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group feed-workers
```

### References

[Official documentation](https://kafka.apache.org/documentation/)
