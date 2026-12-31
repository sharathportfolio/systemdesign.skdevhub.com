# DNS

## Technical reference

Resolves domain names to records that help clients locate services.

Resolvers cache records until TTL; low TTL helps planned changes but increases lookup traffic. Verify authoritative records and resolver results independently.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

HTTP & HTTPS, TCP & UDP, Load balancer, Forward proxy.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
