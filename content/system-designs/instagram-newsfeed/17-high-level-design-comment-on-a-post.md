# 17. High-Level Design — Comment on a Post

## Architecture

```text
Client
   |
   v
API Gateway
   |
   v
Comment Service
   |
   +----> Comments DB
   |
   v
Message Queue
   |
   v
Notification Service
   |
   v
Post Owner
```

## Steps

1. User submits a comment.
2. Comment Service receives the request.
3. Comment is stored in Comments DB.
4. Client receives confirmation.
5. A comment-created event is published.
6. Notification Service consumes the event.
7. Post owner receives a notification.

Example event:

```json
{
  "eventType": "COMMENT_CREATED",
  "postId": "post_123",
  "commentId": "comment_456",
  "userId": "user_789"
}
```

---
