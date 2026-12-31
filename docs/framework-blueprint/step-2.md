# 8. STEP 3: API Design

API design defines how clients communicate with backend services.

For every API, specify:

1. HTTP method
2. Endpoint
3. Request parameters
4. Request body
5. Response body
6. Status codes
7. Authentication requirements

## Example: Social Media Application

### Create Post

```http
POST /api/v1/posts
```

Request:

```json
{
  "content": "Hello World!",
  "mediaUrls": [
    "https://example.com/image.jpg"
  ]
}
```

Response:

```json
{
  "id": "post_123",
  "content": "Hello World!",
  "createdAt": "2026-11-18T10:00:00Z"
}
```

Status:

```text
201 Created
```

### Get Newsfeed

```http
GET /api/v1/feed?limit=20
```

Response:

```json
{
  "posts": [
    {
      "id": "post_123",
      "content": "Hello World!",
      "authorId": "user_1"
    }
  ],
  "nextCursor": "cursor_abc"
}
```

### Like Post

```http
POST /api/v1/posts/{postId}/likes
```

### Remove Like

```http
DELETE /api/v1/posts/{postId}/likes
```

### Get User Profile

```http
GET /api/v1/users/{userId}
```

---

## API Design Best Practices

- Use meaningful resource names
- Use correct HTTP methods
- Use consistent response formats
- Support pagination
- Validate input
- Implement authentication
- Apply rate limiting
- Handle errors consistently
- Consider idempotency
- Version APIs when necessary

### Common HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create or submit data |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Remove a resource |

### Common Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

---

