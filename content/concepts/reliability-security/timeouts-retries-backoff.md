# Timeouts, retries & backoff

## Technical reference

Bound wait time and retry transient failures with jitter and retry budgets.

Budget timeouts end-to-end; retry only eligible transient errors with jitter and bounded attempts. Retrying non-idempotent operations may duplicate effects.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Rate limiting, Token bucket & leaky bucket, Circuit breaker, Fault tolerance & failover.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
