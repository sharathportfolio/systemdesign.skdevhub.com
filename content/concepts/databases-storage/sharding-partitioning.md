# Sharding & partitioning

## Technical reference

Divide a data set across partitions to distribute storage and workload.

Choose a partition key matching read/write access patterns; hashing balances many independent keys, range partitions support ordered scans. Rebalancing adds network and storage work.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

SQL vs NoSQL, ACID & BASE, Database indexing, Compound indexes.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
