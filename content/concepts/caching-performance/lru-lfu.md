# LRU & LFU

## Technical reference

Evict less recently or less frequently used entries respectively.

LRU evicts less recently used data; LFU favors frequently accessed entries. Compare actual hit ratios against workload patterns rather than assuming one policy is optimal.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Caching & Redis, Cache hit & miss, Cache-aside, Read-through & write-through.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
