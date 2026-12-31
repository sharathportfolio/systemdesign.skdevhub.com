# ACID & BASE

## Technical reference

ACID describes transaction properties; BASE is a broad eventual-consistency-oriented design philosophy.

ACID describes transaction guarantees; BASE emphasizes availability and eventual convergence. The actual database and isolation level determine which anomalies are allowed.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

SQL vs NoSQL, Database indexing, Compound indexes, Replication.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
