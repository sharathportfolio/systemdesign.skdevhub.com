# Caching & Redis

## Technical reference

Reuse hot data to reduce database work and latency. Redis is an in-memory data store often used as a cache.

Cache frequently accessed URL mappings or feed IDs in Redis. Keep the database authoritative and size memory from hot entries plus allocator/replica overhead.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Cache hit & miss, Cache-aside, Read-through & write-through, Write-back.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
