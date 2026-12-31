# 09. Network & bandwidth

Estimate ingress and egress payload rates.

**Reference:** p. 9.

## Source baseline

122.5 GB/day ingress ≈ 1.418 MB/s; 104.125 GB/day egress ≈ 1.205 MB/s.

## Extension

Distinguish byte rate from notification count. Equal average size of filtered and delivered items is assumed; retries, headers and internal traffic excluded.

## Visual scenes

### Ingress

Estimate inbound payload volume.

```text
Clients > Notification API > Persistent data
```

### Egress

Assume 15% filtering in the source model.

```text
Eligible notifications > Providers > Recipients
```

