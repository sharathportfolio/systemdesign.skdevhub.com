# Throughput

## Technical reference

Completed operations per time interval. Estimate average and peak rates separately.

Count successful completions as well as offered load. At 50M operations/day the mean is 579/s; burst load needs separate measurement. Throughput stops rising once a bottleneck saturates.

### Applying the concept

Use it when the measured access pattern, failure mode or service objective justifies it. Start by measuring an explicit baseline and define success in terms of the relevant latency, correctness or resource constraint. For a system design, document which component owns the state and what happens if the dependency is slow or unavailable. Compare the baseline against the proposed design using the same workload.

### Related reference topics

Latency, Scalability, Vertical scaling, Horizontal scaling.

### Further reading

[Google SRE book](https://sre.google/books/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html).
