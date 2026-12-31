# Elasticsearch

**Search Systems Design · Deep Dive**

Reference: Search Systems Design PDF, pp. 25–26.

## Index documents

Use an engine with analyzers, inverted indexes, shards and replicas to combine discovery and ranking.

```text
Post events → Ingestion worker → Search cluster
```

## Distributed search

Each shard returns candidates; coordinating node merges responses.

```text
Query → Coordinating node → Shard A + Shard B + Shard C → Merge top K
```

## Engineering takeaway

Near-real-time refresh is not immediate consistency; benchmark mappings, shards and refresh configuration.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.
