# Hybrid fan-out

## Technical reference

Push ordinary-account posts and pull high-follower posts at read time.

Push ordinary posts and pull celebrity posts when reading. Merge with a stable cursor and enforce current visibility; choose thresholds from measured cost.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Message queues, Producers, consumers & workers, Kafka, Pub/sub.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
