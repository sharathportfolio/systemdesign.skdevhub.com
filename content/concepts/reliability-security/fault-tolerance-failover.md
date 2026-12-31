# Fault tolerance & failover

## Technical reference

Continue service or recover using redundant components and failure detection.

Replicate critical state and route around failures. Test actual failover and recovery; redundancy that shares one failure domain is insufficient.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Rate limiting, Token bucket & leaky bucket, Timeouts, retries & backoff, Circuit breaker.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
