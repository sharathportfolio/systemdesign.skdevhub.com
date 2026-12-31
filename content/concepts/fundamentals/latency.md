# Latency

## Technical reference

Time taken for an operation; use p95 and p99 to expose slow requests.

Measure client-visible time from request start to usable response; budget network, queue and processing time independently. A 200 ms mean can conceal a 2 s p99. Reduce the slowest dependency before adding servers.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Throughput, Scalability, Vertical scaling, Horizontal scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
