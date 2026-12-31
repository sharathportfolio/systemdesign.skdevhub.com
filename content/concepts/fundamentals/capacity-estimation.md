# Capacity estimation

## Technical reference

Use workload assumptions and measured capacity to size infrastructure.

Separate user activity, API calls and internal work. Multiply DAU by actions per user, divide by 86,400, then calculate record sizes and retention. Link to the planner for assumptions.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Latency, Throughput, Scalability, Vertical scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
