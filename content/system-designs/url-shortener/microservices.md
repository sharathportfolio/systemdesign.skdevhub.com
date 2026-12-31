# Microservices

## Extended technical reference

Split redirect service from creation when their scaling, latency or ownership requirements diverge. Use an authoritative mapping service, event broker for clicks, analytics store for aggregates, and a gateway with route-specific quotas. Avoid synchronous analytics calls on redirects. Define timeout budgets and shared idempotency IDs. Deploy services in separate autoscaling pools with observable dependencies.
