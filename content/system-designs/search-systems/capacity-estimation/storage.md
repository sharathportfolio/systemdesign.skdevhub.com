# Storage

**Search Systems Design · Capacity Estimation**

Reference: Search Systems Design PDF, pp. 6–7.

## Document payload

100M text posts/day × 200 bytes = 20 GB/day; ten years = 73 TB logical payload.

```text
New posts → Document DB → Retention
```

## Index overhead

Index data, stored fields, replicas and deleted document segments increase physical storage.

```text
Post data → Tokenization → Inverted index
```

## Engineering takeaway

Model actual document and index bytes separately.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
