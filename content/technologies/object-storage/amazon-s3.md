# Amazon S3

## Operational reference

**Category:** Object storage. Objects and keys support durable storage and direct signed uploads.

### Access patterns and use cases

Images, video, backups. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Google Cloud Storage; not a relational database. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
# Inspect configuration (requires AWS credentials)
aws s3api get-bucket-versioning --bucket YOUR_BUCKET
```

### References

[Official documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)
