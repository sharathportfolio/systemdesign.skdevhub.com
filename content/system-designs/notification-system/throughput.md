# 06. Throughput

Estimate baseline and peak notification requests.

**Reference:** pp. 6–7.

## Formula

Daily notifications = clients × notifications/client/day. Average RPS = daily notifications / 86,400.

## Source estimate

50M/day ≈ 579 requests/sec (source truncates to 578). No explicit user-read API in the core flow. Validation and preference lookups still generate database reads.

## Visual scenes

### Average

Compute arrival rate from daily volume.

```text
Clients > Daily notifications > Average RPS
```

### Peak

Peak traffic is a planning assumption.

```text
Average RPS > Peak multiplier > Peak RPS
```

### Delivery

Internal reads and retries add workload.

```text
Accepted notifications > Filter policy > Delivery attempts
```

