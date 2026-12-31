# Backpressure & load shedding

## Technical reference

Limit work or reject lower-priority requests when resources are saturated.

Bound queues and concurrency, signal overload upstream, and shed low-priority work to protect critical paths. Never allow an unbounded backlog to exhaust memory.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Rate limiting, Token bucket & leaky bucket, Timeouts, retries & backoff, Circuit breaker.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
