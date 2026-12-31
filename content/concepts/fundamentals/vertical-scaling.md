# Vertical scaling

## Technical reference

Increase capacity of an existing machine; limited by machine size and failure domain.

Increase CPU, memory or disk throughput on one machine. Useful for a small relational database; capacity ceiling and restart risk limit the approach.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Latency, Throughput, Scalability, Horizontal scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
