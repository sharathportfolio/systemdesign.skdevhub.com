# Redis Cluster

## Technical reference

Distributes keys across slots and supports cluster-aware routing and failover.

Redis Cluster distributes keys by hash slot; multi-key operations may require co-location. Plan failover, memory headroom and hot-key mitigation.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Caching & Redis, Cache hit & miss, Cache-aside, Read-through & write-through.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
