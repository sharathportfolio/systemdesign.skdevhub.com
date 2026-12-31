# Scalability

## Technical reference

Ability to handle growing demand by increasing resources or improving efficiency.

Test traffic at 1×, 2× and 4×, observing p99 and saturation. Stateless application workers can scale horizontally; shared database locks may still bottleneck.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Latency, Throughput, Vertical scaling, Horizontal scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
