# Load balancer

## Technical reference

Distributes traffic across healthy service instances.

Layer 4 balances connections; Layer 7 can route by HTTP path. Health checks and connection draining protect rolling deployments; sticky sessions can skew load.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

DNS, HTTP & HTTPS, TCP & UDP, Forward proxy.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
