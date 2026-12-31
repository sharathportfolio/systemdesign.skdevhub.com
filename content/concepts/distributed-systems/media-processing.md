# Media processing

## Technical reference

Generate validated, compressed and transcoded derivatives of uploads.

Upload originals, validate content, enqueue transformation, write renditions and publish metadata. Keep job IDs idempotent and serve only ready media.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Message queues, Producers, consumers & workers, Kafka, Pub/sub.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
