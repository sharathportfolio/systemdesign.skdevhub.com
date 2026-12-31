# 4. Storage Estimation

We need to estimate how much data users upload every day.

## Assumptions

| Post Type | Distribution | Average Size |
|---|---:|---:|
| Text | 20% | 100 KB |
| Image | 60% | 0.5 MB |
| Video | 20% | 20 MB |

Daily new posts:

```text
50 million
```

These are sizing assumptions from the design, not measured Instagram production statistics.

## 4.1 Text Storage

```text
Text Posts = 50M × 20%

= 10 million posts/day
```

```text
Storage = 10M × 100 KB

≈ 1 TB/day
```

## 4.2 Image Storage

```text
Image Posts = 50M × 60%

= 30 million posts/day
```

```text
Storage = 30M × 0.5 MB

≈ 15 TB/day
```

## 4.3 Video Storage

```text
Video Posts = 50M × 20%

= 10 million posts/day
```

```text
Storage = 10M × 20 MB

≈ 200 TB/day
```

## 4.4 Total Daily Storage

```text
Text   =   1 TB
Images =  15 TB
Videos = 200 TB
----------------
Total  = 216 TB/day
```

## 4.5 Storage for 10 Years

```text
216 TB × 365 × 10

= 788,400 TB

= 788.4 PB
```

**Result: Approximately 788 PB over 10 years.**

The source PDF rounds this to roughly 750 PB.

This is logical storage before accounting for:

- Replication
- Backups
- Video transcoding
- Multiple image resolutions
- Database indexes
- Storage overhead

---
