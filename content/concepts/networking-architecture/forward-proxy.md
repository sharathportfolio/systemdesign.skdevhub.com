# Forward proxy

## Technical reference

Acts on behalf of clients when reaching upstream destinations.

A forward proxy acts on behalf of clients, e.g. outbound policy or controlled internet access. It differs from reverse proxies that represent servers.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

DNS, HTTP & HTTPS, TCP & UDP, Load balancer.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
