# Token bucket & leaky bucket

## Technical reference

Token bucket allows bounded bursts; leaky bucket smooths output under a configured model.

Token buckets allow bounded bursts plus sustained refill; a leaky-bucket scheduler smooths output. Update distributed bucket state atomically.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Rate limiting, Timeouts, retries & backoff, Circuit breaker, Fault tolerance & failover.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
