# Graceful degradation

## Technical reference

Keep critical features available when nonessential dependencies fail.

Serve a simpler cached feed or defer analytics during dependency failure, but never bypass authorization. Communicate degraded behavior and monitor recovery.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Rate limiting, Token bucket & leaky bucket, Timeouts, retries & backoff, Circuit breaker.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
