# Cache-aside

## Technical reference

Application reads cache first, then retrieves source data and populates cache on misses.

Read cache first, then database, then set a bounded TTL. On updates invalidate after committing data; mitigate races with versioned values or expiration.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Caching & Redis, Cache hit & miss, Read-through & write-through, Write-back.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
