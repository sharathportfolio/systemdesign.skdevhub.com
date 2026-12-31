# 21. Media Processing

Instagram supports different devices and network conditions.

The same original image or video may not be appropriate for every user.

## Problem

A high-resolution video may load slowly on a weak internet connection.

## Solution

Generate multiple media formats and resolutions.

### Architecture

```text
Original Media
      |
      v
Object Storage
      |
      v
Media Processing Service
      |
      +----> Low Resolution
      |
      +----> Medium Resolution
      |
      +----> High Resolution
      |
      v
Object Storage
      |
      v
CDN
      |
      v
Client
```

## Steps

1. Client uploads original media.
2. Object Storage stores the file.
3. Media Processing Service processes the file.
4. Different versions are generated.
5. Processed versions are stored.
6. CDN delivers the appropriate version.

### Example

```text
Slow Internet   -> 480p

Medium Internet -> 720p

Fast Internet   -> 1080p
```

For videos, adaptive bitrate streaming can switch between encoded renditions during playback.

This improves the viewing experience.

---
