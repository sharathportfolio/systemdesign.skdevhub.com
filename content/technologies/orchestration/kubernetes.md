# Kubernetes

## Operational reference

**Category:** Orchestration. Controllers reconcile desired state, schedule pods and expose services.

### Access patterns and use cases

Large container deployments. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

Managed containers or serverless for simpler workloads. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
kubectl get deployments,pods,services
kubectl rollout status deployment/app
```

### References

[Official documentation](https://kubernetes.io/docs/)
