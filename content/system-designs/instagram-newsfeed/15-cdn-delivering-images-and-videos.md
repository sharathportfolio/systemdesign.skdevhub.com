# 15. CDN — Delivering Images and Videos

CDN stands for Content Delivery Network.

A CDN stores cacheable content at edge locations closer to users.

## Flow

```text
Instagram Client
       |
       v
      CDN
       |
       +-- Cache HIT
       |      |
       |      v
       |   Return Media
       |
       +-- Cache MISS
              |
              v
         Object Storage
              |
              v
         Return Media
```

## Why Use CDN?

- Reduces media loading time
- Reduces origin traffic
- Improves global performance
- Supports high-volume content delivery

### Example

A user in India requests an image.

Instead of always fetching the image from a distant origin server, a nearby CDN edge may serve the cached content.

---
