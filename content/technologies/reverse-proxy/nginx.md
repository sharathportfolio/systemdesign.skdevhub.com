# NGINX

## Operational reference

**Category:** Reverse proxy. Routes and balances HTTP connections, can terminate TLS.

### Access patterns and use cases

Ingress and static serving. Start with the documented consistency and durability guarantees rather than relying on generic product category assumptions. Establish resource budgets, ownership, authentication and backup/restore procedures appropriate to this component.

### Scaling and trade-offs

HAProxy; tune limits and timeouts. Compare realistic latency percentiles, throughput and recovery under a representative workload. Account for operational effort and cost, not only maximum advertised performance.

### Implementation and configuration

```text
location /api/ {
  proxy_pass http://backend;
  proxy_read_timeout 5s;
}
```

### References

[Official documentation](https://nginx.org/en/docs/)
