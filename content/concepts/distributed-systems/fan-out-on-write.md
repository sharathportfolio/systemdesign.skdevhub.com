# Fan-out on write

## Technical reference

Precompute feed entries on post creation; fast reads trade off against write amplification.

Precompute follower feed references on publication to reduce read work. Estimate writes as post count × eligible followers; limit the retained feed length.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Message queues, Producers, consumers & workers, Kafka, Pub/sub.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
