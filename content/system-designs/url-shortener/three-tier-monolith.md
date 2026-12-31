# Three-tier Monolith

## Extended technical reference

Module boundaries: create, redirect, analytics and administration. PostgreSQL enforces UNIQUE(short_code); Redis cache-aside accelerates lookup. A transactional outbox can publish click events asynchronously; a background worker aggregates. Deploy the application behind a health-checked load balancer in two zones, private database and cache. Roll back application releases independently of forward-compatible schema migrations.
