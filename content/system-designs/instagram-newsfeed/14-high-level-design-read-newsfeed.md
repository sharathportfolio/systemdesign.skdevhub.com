# 14. High-Level Design — Read Newsfeed

Once feeds are precomputed, reading becomes much simpler.

## Architecture

```text
Client
   |
   v
API Gateway
   |
   v
Newsfeed Reader Service
   |
   v
Feed Cache
   |
   +-- HIT --> Return Feed
   |
   +-- MISS --> Feeds DB
                    |
                    v
                 Return Feed
```

## Steps

1. User opens Instagram.
2. Client requests the newsfeed.
3. API Gateway routes the request.
4. Newsfeed Reader checks Feed Cache.
5. If data exists, return it.
6. Otherwise, retrieve it from Feeds DB.
7. Return feed metadata to the client.

### Important

The newsfeed response should contain media references rather than entire image or video files.

Example:

```json
{
  "posts": [
    {
      "postId": "post_123",
      "userId": "user_456",
      "caption": "Hello!",
      "mediaUrl": "https://cdn.example.com/photo.jpg"
    }
  ]
}
```

The client uses the media URL to fetch the image or video separately.

---
