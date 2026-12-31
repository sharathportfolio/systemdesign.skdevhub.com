# Rate limiting

## Technical reference

Restrict request volume per identity or scope using explicit quotas.

Set a policy per tenant or identity and endpoint. Return 429 and suitable retry information; distributed counters trade exactness for availability.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Token bucket & leaky bucket, Timeouts, retries & backoff, Circuit breaker, Fault tolerance & failover.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
