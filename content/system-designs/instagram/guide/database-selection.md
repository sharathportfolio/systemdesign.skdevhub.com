# Database selection

Instagram Newsfeed

## Design

Select stores by access patterns and guarantees. SQL and NoSQL can both serve high traffic when modeled appropriately.

## Flow

```text
Post service > Post DB; Feed service > Feed store; Follow service > Relationship DB
```

## Validation

Test peak load, failure recovery, authorization and duplicate handling. Measure latency and throughput under representative workloads.

## Reference

Instagram Newsfeed Design, pp. 27-28.
