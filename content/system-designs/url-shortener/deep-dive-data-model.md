# Deep Dive & Data Model

## Extended technical reference

Use short_code VARCHAR(16) PRIMARY KEY, destination_url TEXT NOT NULL, owner_id, created_at, expires_at, status; index owner_id + created_at for management. Base62 encodes allocated integers; seven fixed-length characters give 62^7 = 3,521,614,606,208 values. For random codes enforce unique conditional insertion and bounded retries. On cache miss fetch authoritative record, validate status and expiry, populate bounded TTL. Disable link by updating the store then invalidating versioned cache entries.
