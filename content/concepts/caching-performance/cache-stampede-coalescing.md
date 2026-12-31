# Cache stampede & coalescing

## Technical reference

Concurrent misses can overload a database; coalesce requests and stagger expiry.

When a popular key expires, coalesce identical misses and add TTL jitter. Cap fallback concurrency so cache failures do not overload the database.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Caching & Redis, Cache hit & miss, Cache-aside, Read-through & write-through.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
