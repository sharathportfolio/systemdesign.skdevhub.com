# HLD · Suboptimal search

**Search Systems Design · High-Level Design**

Reference: Search Systems Design PDF, pp. 10–11.

## Full scan

Scanning each post for text is expensive as corpus grows.

```text
Query → Search service → Full document scan
```

## Measure cost

Compare query execution under increasing corpus size before replacing the baseline.

```text
More posts → Scan work → Higher latency
```

## Engineering takeaway

An index trades additional write/storage work for efficient retrieval.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
