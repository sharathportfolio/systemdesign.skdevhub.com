# Graph database

## Technical reference

Models entities as nodes and relationships as edges; useful for traversal.

Store users as vertices and follows as edges; adjacency queries can also be implemented with indexed edge tables. Select graph storage only when traversal patterns justify it.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

SQL vs NoSQL, ACID & BASE, Database indexing, Compound indexes.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
