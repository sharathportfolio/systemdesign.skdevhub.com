# Docker

## Operational reference

**Category:** Containers. Images package runtime dependencies and containers isolate processes.

### Access patterns and use cases

Repeatable application packaging. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

VMs for stronger isolation boundaries. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
docker build -t app:local .
docker run --rm -p 8080:8080 app:local
```

### References

[Official documentation](https://docs.docker.com/)
