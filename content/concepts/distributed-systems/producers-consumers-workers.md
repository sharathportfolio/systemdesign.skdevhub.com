# Producers, consumers & workers

## Technical reference

Producers publish work; consumers read it; workers execute tasks.

Producers publish messages; consumers process and acknowledge them; workers can scale with queue lag. Partition ordering and idempotency affect parallelism.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Message queues, Kafka, Pub/sub, Event-driven architecture.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
