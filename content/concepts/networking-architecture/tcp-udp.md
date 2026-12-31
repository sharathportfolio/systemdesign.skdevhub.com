# TCP & UDP

## Technical reference

TCP offers ordered reliable byte streams; UDP sends datagrams without built-in delivery guarantees.

TCP is an ordered reliable byte stream; UDP offers datagrams without built-in delivery guarantees. QUIC builds reliable streams over UDP. Pick according to transport requirements.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

DNS, HTTP & HTTPS, Load balancer, Forward proxy.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
