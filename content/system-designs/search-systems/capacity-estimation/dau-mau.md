# DAU & MAU

**Search Systems Design · Capacity Estimation**

Reference: Search Systems Design PDF, pp. 5–6.

## Audience

The PDF assumes 100M daily and 400M monthly active users.

```text
400M MAU → 100M DAU → Daily searches
```

## Convert activity

Five searches per day per active user yields 500M daily queries.

```text
DAU → Searches per user → Daily query load
```

## Engineering takeaway

Track active queries separately from posting activity.

## Scope and assumptions

Illustrative architecture and estimates. This walkthrough is an educational design based on the supplied reference, not a claim about a company’s deployed internal infrastructure.

## Estimation model

Compute daily activity from unique active users and per-user frequencies. Divide by 86,400 for average operations per second. Use a separate peak multiplier and explicit retention duration. Payload estimates exclude replicas, indexes, metadata, retries and protocol overhead.
