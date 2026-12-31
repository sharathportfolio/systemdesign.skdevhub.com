# API Design

## Extended technical reference

Use POST /v1/urls with {"destination":"https://example.com","expiresAt":null}. Return 201 with {"code":"abc1234","shortUrl":"https://sho.rt/abc1234"}. Enforce http/https schemes, maximum URL length, alias uniqueness, expiry and ownership. GET /abc1234 returns 302 and Location; missing or inactive returns 404 or 410. Use an idempotency key for repeated creation requests. Analytics endpoint returns bounded aggregates.
