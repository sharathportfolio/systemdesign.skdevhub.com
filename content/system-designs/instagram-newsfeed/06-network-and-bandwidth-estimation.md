# 6. Network and Bandwidth Estimation

Bandwidth estimates the amount of data entering and leaving the system.

## 6.1 Ingress

Ingress = Data entering the system.

Examples:

- Image uploads
- Video uploads
- Text post creation

Daily incoming data:

```text
216 TB/day
```

Average ingress:

```text
216 TB / 86,400

≈ 2.5 GB/sec
```

**Result: Approximately 2.5 GB/s.**

---

## 6.2 Egress

Egress = Data leaving the system.

Examples:

- Newsfeed responses
- Image downloads
- Video streaming

Average post size:

```text
(20% × 100 KB)
+
(60% × 0.5 MB)
+
(20% × 20 MB)

≈ 4.32 MB
```

Assume every post view transfers the entire post payload.

```text
50 billion × 4.32 MB

= 216 PB/day
```

Average outgoing bandwidth:

```text
216 PB / 86,400

≈ 2.5 TB/sec
```

**Result: Approximately 2.5 TB/s.**

### Important Clarification

This is a simplified theoretical estimate.

Actual egress depends on:

- CDN caching
- Video compression
- Partial video playback
- Adaptive bitrate streaming
- Media resolution
- Repeated content
- Client-side caching

Newsfeed API metadata and actual media delivery should be estimated separately.

---
