# Data modeling

**Search Systems Design · Deep Dive**

Reference: Search Systems Design PDF, pp. 21–22.

## Posts

Use IDs, visibility metadata and creation time to fetch and filter documents.

```text
Post ID → Document → Author + Text + Created at
```

## Index

Shard the index, store positions if phrase matching is needed; apply versions and tombstones.

```text
Normalized term → Posting lists → Document IDs + Positions
```

## Engineering takeaway

Avoid one indefinitely growing key for common terms.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
