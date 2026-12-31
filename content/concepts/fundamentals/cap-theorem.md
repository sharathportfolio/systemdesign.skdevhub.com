# CAP theorem

## Technical reference

During a network partition, a distributed system cannot guarantee both linearizable consistency and availability for all operations.

Under a network partition, choose whether each operation may return stale data or must refuse requests to preserve linearizability. CAP is not a generic instruction to choose any two features at all times.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Latency, Throughput, Scalability, Vertical scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
