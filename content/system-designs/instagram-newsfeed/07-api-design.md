# 7. Step 3 — API Design

We will use REST APIs.

Each API defines:

- HTTP method
- Endpoint
- Request body
- Response
- Authentication

## API Summary

| Action | Method | Endpoint |
|---|---|---|
| Create Post | POST | `/v1/posts` |
| Create Comment | POST | `/v1/comments` |
| Like Post | POST | `/v1/likes` |
| Follow User | POST | `/v1/follow` |
| Read Newsfeed | GET | `/v1/feeds/{userId}` |

These endpoints follow the source design.

---

## 7.1 Create a Text Post

### Endpoint

```http
POST /v1/posts
```

### Request Body

```json
{
  "userId": "user_123",
  "text": "My first Instagram post!",
  "hashtags": ["travel", "fun"]
}
```

### Flow

```text
Client
   |
   | POST /v1/posts
   v
API Gateway
   |
   v
Post Writer Service
   |
   v
Posts Database
```

The backend stores the post and returns confirmation.

In a production API, user identity should be verified using authentication rather than trusting an arbitrary `userId` supplied by the client.

---

## 7.2 Create an Image or Video Post

### Endpoint

```http
POST /v1/posts
```

### Request Body

```json
{
  "userId": "user_123",
  "mediaUrl": "https://cdn.example.com/image.jpg",
  "description": "Enjoying the beach!",
  "hashtags": ["beach", "travel"]
}
```

The media file is uploaded separately.

The post API stores a reference to the uploaded file.

---

## 7.3 Comment on a Post

### Endpoint

```http
POST /v1/comments
```

### Request Body

```json
{
  "userId": "user_123",
  "postId": "post_456",
  "comment": "Beautiful picture!"
}
```

The Comment Service saves the comment and triggers a notification event.

---

## 7.4 Like a Post

### Endpoint

```http
POST /v1/likes
```

### Request Body

```json
{
  "userId": "user_123",
  "postId": "post_456"
}
```

The Like Service records the like and updates the likes cache.

---

## 7.5 Follow a User

### Endpoint

```http
POST /v1/follow
```

### Request Body

```json
{
  "followerId": "user_123",
  "followeeId": "user_456"
}
```

The Follow Service stores the relationship.

---

## 7.6 Read Newsfeed

### Endpoint

```http
GET /v1/feeds/{userId}
```

### Example

```http
GET /v1/feeds/user_123
```

The Newsfeed Reader Service returns posts from followed accounts.

For large feeds, pagination should be added:

```http
GET /v1/feeds/user_123?limit=20&cursor=abc
```

---
