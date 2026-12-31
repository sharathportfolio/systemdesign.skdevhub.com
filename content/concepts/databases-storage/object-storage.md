# Object storage

## Technical reference

Stores large objects by key, separately from application metadata.

Objects are retrieved by key; use metadata databases for searchable attributes. Store media separately, use lifecycle rules and restrict private objects.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

SQL vs NoSQL, ACID & BASE, Database indexing, Compound indexes.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
