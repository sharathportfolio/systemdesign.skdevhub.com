# 07. Storage

Estimate channel payload storage and retention.

**Reference:** pp. 7–8.

## Source sizes

SMS 500 B; email 5 KB; push 1 KB. 50M/day gives 7.5 + 100 + 15 = 122.5 GB/day.

## Retention

10 years = 447.125 TB notification data (365 days/year). User data 80 GB; preferences 200 GB. Exact total 447.405 TB before overhead; source uses rounded 447.28 TB.

## Extension

Set retention per data class. Account for indexes, attempts, replication, backups and deletion.

## Visual scenes

### Channel split

Channel payloads have different sizes.

```text
Notifications > SMS (30%) + Email (40%) + Push (30%) > Storage
```

