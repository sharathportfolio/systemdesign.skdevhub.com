# SQL vs NoSQL

## Technical reference

Choose data stores by access patterns, consistency, constraints and operational needs.

Relational constraints and joins suit structured transactional workflows; NoSQL access patterns may favor partitioned key or document reads. Neither category alone determines performance.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

ACID & BASE, Database indexing, Compound indexes, Replication.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
