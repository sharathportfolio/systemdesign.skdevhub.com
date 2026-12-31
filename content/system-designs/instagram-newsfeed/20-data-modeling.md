# 20. Data Modeling

## 20.1 Posts Schema

```json
{
  "postId": "post_123",
  "userId": "user_456",
  "text": "My first post",
  "mediaUrls": [
    "https://cdn.example.com/photo.jpg"
  ],
  "timestamp": 1720748150
}
```

### Important Fields

- postId
- userId
- text
- mediaUrls
- timestamp

### Index

```text
postId
```

This allows fast post lookup.

An additional index on `(userId, timestamp)` can support retrieving recent posts from a specific user.

---

## 20.2 Feeds Schema

```json
{
  "userId": "user_123",
  "feedItems": [
    {
      "postId": "post_789",
      "timestamp": 1720748150
    },
    {
      "postId": "post_456",
      "timestamp": 1720748100
    }
  ]
}
```

### Index

```text
userId
```

The source stores richer post data inside feed entries.

An alternative is to store mostly post references, reducing duplication.

For large-scale systems, avoid storing an unbounded feed array in one database record.

---

## 20.3 Comments Schema

```json
{
  "commentId": "comment_123",
  "userId": "user_456",
  "postId": "post_789",
  "comment": "Amazing photo!",
  "timestamp": 1720748150
}
```

### Index

```text
postId
```

For efficient pagination, a compound index such as `(postId, timestamp)` may be useful.

---

## 20.4 Likes Schema

```json
{
  "likeId": "like_123",
  "userId": "user_456",
  "postId": "post_789",
  "timestamp": 1720748150
}
```

### Common Queries

- Count likes for a post.
- Find users who liked a post.
- Check whether a user already liked a post.

Useful access keys:

```text
postId

(postId, userId)
```

The pair `(postId, userId)` can help enforce one like per user per post.

---

## 20.5 Follow Schema

```json
{
  "userId": "user_123",
  "followers": [
    "user_456",
    "user_789"
  ],
  "followees": [
    "user_111",
    "user_222"
  ]
}
```

### Common Queries

- Find followers of a user.
- Find accounts followed by a user.

For large-scale implementations, follower relationships should be stored in a structure that supports pagination and efficient lookups rather than relying on unlimited arrays.

---
