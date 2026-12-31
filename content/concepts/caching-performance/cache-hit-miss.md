# Cache hit & miss

## Technical reference

A hit serves cached data; a miss requires fetching or computing the data.

On a miss, load the authoritative value and populate the cache. Monitor hit ratio and miss latency separately; a high hit ratio can conceal slow origin requests.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Caching & Redis, Cache-aside, Read-through & write-through, Write-back.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
